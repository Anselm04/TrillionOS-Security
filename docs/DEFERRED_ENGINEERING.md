# Deferred engineering requirements

Canonical engineering backlog: [Issue #1](https://github.com/Anselm04/TrillionOS-Security/issues/1). Preserve existing seL4 foundation and audit. This document records requirements only; no implementation or qualification is claimed.


## Owner-approved deferred engineering extension — 3 December 2026
Status: requirements only, not implemented or qualified. Preserve existing audit and seL4 scaffolding. Do not activate engineering until owner releases this deferred work after current priority products (Identity, TestLab, AppForge qualification). No spending, deployment, duplicate products or changes to the kernel foundation.

- [ ] Customer asset protection: independently recoverable tenant-scoped accounts, retained projects (completed, in progress and historical), business assets, ownership, privacy settings and authorised execution checkpoints.
- [ ] Financial continuity: durable independently protected payment, credit, usage, refund and subscription records; reconcile with authoritative providers, prevent duplicate charges/actions, and never require customers to pay again for legitimately purchased work lost through our failure. Target zero loss of acknowledged financial entitlements; measure and resolve exceptions.
- [ ] Independent ecosystem and customer backup/recovery: redundant encrypted offline copies in separate secure locations, continuous independent protection between rotations, tested clean-environment restoration, retention/deletion enforcement and scalable parallel recovery. Initial portable devices are a future procurement decision, not a capacity guarantee.
- [ ] Digital forensics and root-cause investigation: preserve independent tamper-evident evidence, establish incident chronology, determine verified compromise paths and failed defensive controls, assess affected customers and assets, distinguish facts from hypotheses, retain chain of custody and privacy.
- [ ] Controlled containment, remediation and recovery: independent verification of restored assets and security repairs, safe resumption of interrupted tasks, owner-authorised production restart, monitoring for recurrence. Recovery must remain possible if production TrillionOS-Security is unavailable.
- [ ] Owner-governed emergency recovery authority: reuse Identity and independently protected authorisation, scoped and revocable permissions, no universal bypass or unrestricted customer access.
- [ ] Integrate existing TrillionOS-Security, Identity, TestLab, Observability, Audit, Manager, Ecosystem Core and Universal Connect capabilities; audit actual source before implementing gaps.
- [ ] TestLab acceptance: simulated catastrophic loss, compromised infrastructure, corrupt or lost backups, financial reconciliation, tenant isolation, evidence integrity, replay prevention and million-account-scale recovery exercises; measure recovery time/data-loss bounds. No production-ready or zero-loss guarantee without evidence.

Public tracking is intentionally high-level. Keep proprietary mechanisms, threat models, credentials, customer data, key-management design and defensive implementation details in private controlled locations.

## Deferred benchmark reconciliation — 12 December 2026

See [the benchmark crosswalk](DEFERRED_BENCHMARK_RECONCILIATION.md) for mapped references and candidate acceptance refinements. Reuse SEC-01–SEC-17 and existing issues; preserve the current activation gate and do not duplicate implementation.
