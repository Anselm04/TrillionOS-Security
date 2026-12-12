import { authorizeAgentTask } from './agent-policy.mjs';

// Public reference lifecycle contract. Only trusted supervisors may call this.
// This is not a sandbox, credential store, or persistent authorization service.
export function createExecutionGuardian({ limits, clock = Date.now } = {}) {
  const keys = ['trackedRuns', 'activeRuns', 'tenantRuns', 'memoryMiB', 'tenantMemoryMiB'];
  if (!limits || keys.some(k => !Number.isSafeInteger(limits[k]) || limits[k] < 1 || limits[k] > 1_000_000)
      || limits.tenantRuns > limits.activeRuns || limits.activeRuns > limits.trackedRuns
      || limits.tenantMemoryMiB > limits.memoryMiB || typeof clock !== 'function') {
    throw new TypeError('invalid_guardian_configuration');
  }
  const cap = Object.freeze(Object.fromEntries(keys.map(k => [k, limits[k]])));
  const runs = new Map();
  const tokens = new WeakMap();
  let lastTime = -1;
  let clockFailed = false;
  const denied = reason => Object.freeze({ allowed: false, reason });

  function now() {
    if (clockFailed) return null;
    let value;
    try { value = clock(); } catch { clockFailed = true; return null; }
    if (!Number.isSafeInteger(value) || value < 0 || value < lastTime) {
      clockFailed = true;
      return null;
    }
    lastTime = value;
    return value;
  }

  function lookup(token) {
    return token && typeof token === 'object' ? tokens.get(token) : undefined;
  }

  function expire(time) {
    for (const record of runs.values()) {
      if (time < record.deadline) continue;
      if (record.state === 'reserved') record.state = 'closed';
      else if (record.state === 'dispatched') record.state = 'stopping';
    }
  }

  function authorization(context, time) {
    try { return authorizeAgentTask(context, time); }
    catch { return denied('invalid_security_context'); }
  }

  function matches(record, context, decision) {
    return decision.allowed && decision.tenantId === record.tenantId
      && decision.runId === record.runId && decision.capabilityId === record.capabilityId
      && context.principal.actorId === record.actorId && context.task.operation === record.operation
      && (context.task.operation === 'read' || context.task.approvalId === record.approvalId)
      && decision.maxRuntimeMs === record.runtimeMs && decision.maxMemoryMiB === record.memoryMiB;
  }

  function reserve(context) {
    const time = now();
    if (time === null) return denied('clock_untrusted');
    expire(time);
    const decision = authorization(context, time);
    if (!decision.allowed) return decision;
    if (time > Number.MAX_SAFE_INTEGER - decision.maxRuntimeMs) return denied('deadline_overflow');
    const key = JSON.stringify([decision.tenantId, decision.runId]);
    if (runs.has(key)) return denied('run_already_reserved');
    if (runs.size >= cap.trackedRuns) return denied('replay_registry_full');
    let active = 0, tenantActive = 0, memory = 0, tenantMemory = 0;
    for (const r of runs.values()) {
      if (r.state === 'closed') continue;
      active++; memory += r.memoryMiB;
      if (r.tenantId === decision.tenantId) { tenantActive++; tenantMemory += r.memoryMiB; }
    }
    if (active >= cap.activeRuns || tenantActive >= cap.tenantRuns
        || decision.maxMemoryMiB > cap.memoryMiB - memory
        || decision.maxMemoryMiB > cap.tenantMemoryMiB - tenantMemory) return denied('supervisor_capacity');
    const deadline = Math.min(time + decision.maxRuntimeMs, context.delegation.expiresAt);
    const token = Object.freeze(Object.create(null));
    const record = { tenantId: decision.tenantId, runId: decision.runId,
      capabilityId: decision.capabilityId, actorId: context.principal.actorId,
      operation: context.task.operation, approvalId: context.task.approvalId,
      runtimeMs: decision.maxRuntimeMs, memoryMiB: decision.maxMemoryMiB,
      deadline, state: 'reserved' };
    runs.set(key, record);
    tokens.set(token, record);
    return Object.freeze({ allowed: true, token, deadline });
  }

  function dispatch(token, freshContext) {
    const record = lookup(token);
    if (!record || record.state !== 'reserved') return denied('reservation_unavailable');
    const time = now();
    if (time === null) { record.state = 'closed'; return denied('clock_untrusted'); }
    expire(time);
    if (record.state !== 'reserved') return denied('reservation_expired');
    const decision = authorization(freshContext, time);
    if (!matches(record, freshContext, decision)) {
      record.state = 'closed';
      return denied('authorization_changed');
    }
    record.deadline = Math.min(record.deadline, freshContext.delegation.expiresAt);
    record.state = 'dispatched';
    return Object.freeze({ allowed: true, deadline: record.deadline, maxMemoryMiB: record.memoryMiB });
  }

  // Supervisory continuation decision, never a permit for another external effect.
  function review(token, freshContext) {
    const record = lookup(token);
    if (!record || record.state !== 'dispatched') return denied('not_running');
    const time = now();
    if (time === null) { record.state = 'stopping'; return denied('clock_untrusted'); }
    expire(time);
    if (record.state !== 'dispatched') return denied('execution_expired');
    const decision = authorization(freshContext, time);
    if (!matches(record, freshContext, decision)) {
      record.state = 'stopping';
      return denied('authorization_changed');
    }
    record.deadline = Math.min(record.deadline, freshContext.delegation.expiresAt);
    return Object.freeze({ allowed: true, deadline: record.deadline });
  }

  function cancel(token) {
    const record = lookup(token);
    if (!record || record.state === 'closed') return false;
    record.state = record.state === 'reserved' ? 'closed' : 'stopping';
    return true;
  }

  // Trusted supervisor calls this only after confirmed termination/no launch.
  // Cancellation and expiry alone never release a dispatched worker's capacity.
  function confirmStopped(token) {
    const record = lookup(token);
    if (!record || record.state === 'closed') return false;
    record.state = 'closed';
    return true;
  }

  return Object.freeze({ reserve, dispatch, review, cancel, confirmStopped });
}
