# Execution guardian reference — lifecycle tranche

SEC-03/04/07: complement the existing admission evaluator with a bounded supervisor-side reservation and one-shot dispatch state machine. No duplicate identity or policy evaluator.

The supervisor supplies trusted, validated authorization snapshots directly from the existing authoritative services. Never accept these snapshots, tokens, resource accounting or termination confirmations from an agent or tenant. A reservation binds the original actor, tenant, run, capability, operation, approval and resource envelope. Dispatch re-evaluates fresh authorization and consumes the reservation once; continuation review is not authorization for a new side effect. Expiry or revocation requires stopping the worker. A dispatched worker retains charged capacity until a trusted termination confirmation. Closed run identities are retained up to an explicit bounded registry capacity; exhaustion or a clock failure denies further reservations.

This reference is synchronous and process-local: it provides no durable replay protection across restart, distributed quotas, independent kernel enforcement, actual process termination, credential mediation, network or filesystem isolation. Do not connect it to untrusted execution or live external effects until those boundaries exist. A trusted supervisor must obtain fresh authority and enforce the decision at the resource boundary. Production recovery, durable ledger, reliable clock, revocation delivery and enforcement require separate engineering. Public reference limits are explicitly supplied by the caller; no private operational configuration is included.

Run the offline reference tests with `node --test runtime/*.test.mjs`. Preserve the upstream kernel and existing admission contract.
