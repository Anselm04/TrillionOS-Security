# TrillionOS-Security

**TrillionOS-Security** is an independent security-focused operating platform developed by **TrillionAI Tech Limited** on top of the official upstream **seL4 microkernel**.

## Canonical project naming

`TrillionOS-Security` is the sole authoritative security project name across the TrillionAI Tech ecosystem. Use `trillionos-security` or `TRILLIONOS_SECURITY` where machine identifiers require those formats. Legacy compatibility identifiers must not be represented as separate products. Preserve historical commits, signed evidence and existing security controls; changes to executable contracts require independent verification.

## Foundation

This project uses the official upstream seL4 project as its kernel foundation.

seL4 remains an independent open-source project with its own governance, licensing, trademarks, verification work, and release process.

Trillion-owned software is developed separately above the seL4 kernel boundary.

## Current Status

Active development.

The repository currently establishes and verifies the pinned upstream seL4 foundation used by this project.

No claim is made that the complete TrillionOS-Security platform is formally verified, independently certified, or production-ready unless and until supporting evidence exists for the exact configuration and scope concerned.

## Security

This public repository does not document proprietary security mechanisms, internal policy logic, hardening methods, privileged implementation details, private threat models, key-management details, or other confidential defensive information.

Security-sensitive implementation details are intentionally kept out of public documentation.

## Licensing

Trillion-owned source code remains proprietary unless explicitly released under a separate written licence.

Third-party software, including seL4, remains governed by its own applicable licence terms.

Nothing in this repository changes or overrides any third-party licence.

## Attribution

**TrillionOS-Security** is developed by TrillionAI Tech Limited.

**seL4** is an independent open-source microkernel project and is not owned by TrillionAI Tech Limited.


## Independent assurance

Evaluate applicable cryptographic standards, dependency provenance and memory safety using independent evidence and scoped verification. This reduces reliance on untested security claims. No assertion of platform-wide formal verification or immunity to compromise is made.

Qualification is tracked through the [TestLab independent testing requirements](https://github.com/Anselm04/TrillionAI-TestLab/blob/main/docs/TECHNOLOGY_INTELLIGENCE_QUALIFICATION.md). Existing implementation and test evidence must be reconciled before claiming completion.

## Deferred benchmark references

See [deferred benchmark reconciliation](docs/DEFERRED_BENCHMARK_RECONCILIATION.md) for the Future-reminders- crosswalk against existing requirements and the evidence boundary. This is not authorization to activate engineering.
