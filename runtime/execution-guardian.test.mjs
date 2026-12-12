import test from 'node:test';
import assert from 'node:assert/strict';
import { createExecutionGuardian } from './execution-guardian.mjs';

function context(tenant = 'tenant-a', run = 'run-1') {
  return { principal: { tenantId: tenant, actorId: 'actor', active: true },
    delegation: { tenantId: tenant, actorId: 'actor', runId: run, approved: true,
      revoked: false, expiresAt: 2000, capabilities: ['tool.read','tool.write'], approvalId: 'approval' },
    task: { tenantId: tenant, runId: run, capabilityId: 'tool.read', operation: 'read',
      maxRuntimeMs: 100, maxMemoryMiB: 64 },
    capability: { id: 'tool.read', operation: 'read' } };
}
function setup(overrides = {}) {
  let time = 1000;
  const g = createExecutionGuardian({ clock: () => time,
    limits: { trackedRuns: 8, activeRuns: 2, tenantRuns: 1, memoryMiB: 128, tenantMemoryMiB: 64, ...overrides } });
  return { g, time: n => { time = n; } };
}
test('reservation is one-shot, scoped, and replay remains denied after stop', () => {
  const { g } = setup(), c = context(), r = g.reserve(c);
  assert.equal(r.allowed, true);
  assert.equal(g.dispatch({}, c).allowed, false);
  assert.equal(g.dispatch(r.token, c).allowed, true);
  assert.equal(g.dispatch(r.token, c).allowed, false);
  assert.equal(g.confirmStopped(r.token), true);
  assert.equal(g.reserve(c).reason, 'run_already_reserved');
});
test('tenant and global capacity remain charged until confirmed termination', () => {
  const { g, time } = setup(), a = context(), b = context('tenant-b');
  const r = g.reserve(a), s = g.reserve(b);
  assert.equal(g.reserve(context('tenant-a','run-2')).reason, 'supervisor_capacity');
  assert.equal(g.reserve(context('tenant-c')).reason, 'supervisor_capacity');
  assert.equal(g.dispatch(r.token, a).allowed, true);
  assert.equal(g.dispatch(s.token, b).allowed, true);
  assert.equal(g.cancel(r.token), true);
  assert.equal(g.review(r.token,a).allowed,false);
  time(1100);
  assert.equal(g.reserve(context('tenant-c')).reason, 'supervisor_capacity');
  assert.equal(g.confirmStopped(r.token),true);
  assert.equal(g.reserve(context('tenant-c')).allowed,true);
});
test('fresh authorization rejects revocation, actor changes and scope escalation', () => {
  for (const change of [
    c => { c.delegation.revoked = true; },
    c => { c.principal.actorId = c.delegation.actorId = 'other'; },
    c => { c.task.maxRuntimeMs = 101; },
    c => { c.task.maxMemoryMiB = 128; },
    c => { c.task.capabilityId = c.capability.id = 'tool.write'; c.task.operation = c.capability.operation = 'write'; c.task.approvalId = 'approval'; }
  ]) {
    const { g } = setup(), r = g.reserve(context()), fresh = context();
    change(fresh);
    assert.equal(g.dispatch(r.token,fresh).allowed,false);
    assert.equal(g.dispatch(r.token,context()).allowed,false);
  }
});
test('write approval cannot be substituted even with fresh policy approval', () => {
  const { g } = setup(), c = context();
  c.task.capabilityId = c.capability.id = 'tool.write';
  c.task.operation = c.capability.operation = 'write';
  c.task.approvalId = 'approval';
  const r = g.reserve(c);
  c.task.approvalId = c.delegation.approvalId = 'new-approval';
  assert.equal(g.dispatch(r.token,c).reason,'authorization_changed');
});
test('reservation expiration releases unstarted capacity but not replay identity', () => {
  const { g,time } = setup(), c = context(), r = g.reserve(c);
  time(1100);
  assert.equal(g.dispatch(r.token,c).reason,'reservation_expired');
  assert.equal(g.reserve(c).reason,'run_already_reserved');
  assert.equal(g.reserve(context('tenant-a','run-2')).allowed,true);
});
test('fresh revocation stops continuation and does not free charged capacity', () => {
  const { g } = setup(), c = context(), r = g.reserve(c);
  assert.equal(g.dispatch(r.token,c).allowed,true);
  c.delegation.revoked = true;
  assert.equal(g.review(r.token,c).reason,'authorization_changed');
  assert.equal(g.reserve(context('tenant-a','run-2')).reason,'supervisor_capacity');
  assert.equal(g.confirmStopped(r.token),true);
});
test('delegation expiry is a hard deadline and cannot be extended', () => {
  const { g,time } = setup(), c = context();
  c.delegation.expiresAt = 1050;
  const r = g.reserve(c);
  c.delegation.expiresAt = 2000;
  assert.equal(g.dispatch(r.token,c).deadline,1050);
  time(1050);
  assert.equal(g.review(r.token,c).reason,'execution_expired');
});
test('clock rollback permanently fails closed for this supervisor', () => {
  const { g,time } = setup(), r = g.reserve(context());
  time(999);
  assert.equal(g.dispatch(r.token,context()).reason,'clock_untrusted');
  time(1500);
  assert.equal(g.reserve(context('tenant-b')).reason,'clock_untrusted');
});
test('bounded replay registry fails closed instead of evicting closed runs', () => {
  const { g } = setup({ trackedRuns: 2 });
  for (const id of ['a','b']) {
    const r = g.reserve(context('tenant-a',id));
    assert.equal(g.cancel(r.token),true);
  }
  assert.equal(g.reserve(context('tenant-a','c')).reason,'replay_registry_full');
});
test('configuration is explicit and copied, invalid limits are rejected', () => {
  assert.throws(() => createExecutionGuardian(), /invalid_guardian_configuration/);
  assert.throws(() => setup({ activeRuns: 0 }), /invalid_guardian_configuration/);
});
test('memory budget is enforced separately from slot count', () => {
  const { g } = setup({ tenantRuns: 2 });
  assert.equal(g.reserve(context()).allowed,true);
  assert.equal(g.reserve(context('tenant-a','run-2')).reason,'supervisor_capacity');
});
