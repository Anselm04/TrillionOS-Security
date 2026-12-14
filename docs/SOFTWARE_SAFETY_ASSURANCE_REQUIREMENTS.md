# Owner-approved software safety, security and regulatory assurance — 2026-12-14

Status: LOCKED REQUIREMENTS / SOURCE RECONCILIATION REQUIRED. This is a public-safe acceptance overlay, not a claim of implementation, certification or legal advice. Preserve existing SEC, FV, LANG, TI and Identity IDs and pinned evidence. Reuse existing implementations; map each SSA item to canonical existing IDs, source paths, tests, exact revision and independent evidence before engineering gaps. No duplicate subsystem, proprietary mechanism disclosure, malware creation, paid infrastructure or live safety-critical deployment authorized. Existing engineering sequence remains unchanged. Critical unresolved hazards or missing applicable evidence block release. Record applicability, rationale, owner, implementation, test/proof scope, assumptions, independent reviewer and residual risk. Status starts UNRECONCILED; never infer absence from inaccessible files. Legal requirements must be checked against current official texts and counsel before release.

## Local acceptance requirements

- SSA-01: Exact upstream seL4 release, patches, configuration, architecture, proof assumptions and binary provenance
- SSA-02: Minimal trusted computing base; capability least privilege, memory and DMA isolation, device-driver separation
- SSA-03: Authorized IPC and information-flow boundaries; revocation and confused-deputy prevention
- SSA-04: Hardware root of trust, authenticated/measured boot, attestation, protected keys and physical tamper threat model
- SSA-05: Signed updates, threshold authorization where appropriate, atomic installation, power-loss recovery, safe rollback and anti-rollback
- SSA-06: Independent safety authority, bounded execution and scheduling, watchdogs, resource exhaustion containment
- SSA-07: Common-cause failure analysis (power, firmware, clocks, buses, sensors, dependencies); independent safety lanes and verified transitions
- SSA-08: Fault containment, restart, degraded operation, recovery and offline continuity; no universal availability claim
- SSA-09: Secure device enrollment, remote lifecycle, revocation, maintenance interfaces and decommissioning
- SSA-10: Defensive vulnerability management, secure defaults, cryptographic agility and supply-chain integrity
- SSA-11: Platform-specific safety case, hardware-in-loop evidence, independent sector acceptance before physical deployment

## Cross-repository ownership
- TrillionOS-Security: SSA-01–11 — https://github.com/Anselm04/TrillionOS-Security/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-TestLab: SSA-12–21 — https://github.com/Anselm04/TrillionAI-TestLab/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Audit: SSA-22–33 — https://github.com/Anselm04/TrillionAI-Audit/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Identity: SSA-34–37 — https://github.com/Anselm04/TrillionAI-Identity/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Observability: SSA-38–41 — https://github.com/Anselm04/TrillionAI-Observability/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Ecosystem-Core: SSA-42–48 — https://github.com/Anselm04/TrillionAI-Ecosystem-Core/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md

## Source references
- Boyd Multerer interview (2023-11-21): https://www.youtube.com/watch?v=M6X-9o0VhLQ (full transcript reviewed; especially 1:22–2:43, 13:28–18:59, 21:11–22:05).
- DARPA HACMS linked demonstration: https://www.youtube.com/watch?v=OyqNpn6JpBk (available auto-caption transcript reviewed; demonstrated scope only).
- seL4 proof scope: https://sel4.systems/Verification/ ; https://docs.sel4.systems/projects/sel4/verified-configurations.html
- Research leads (further review required): https://www.kry10.com/ ; https://cymanii.org/ ; https://www.youtube.com/@UCIqVY1XFPOPIZ1z2A9TrmMA ; seL4 Munich 2022 and Minneapolis 2023 summit talks; DARPA HACMS and UNSW research. Do not claim complete transcript coverage of these collections.
- EU CRA: https://eur-lex.europa.eu/eli/reg/2024/2847/oj ; EU PLD: https://eur-lex.europa.eu/eli/dir/2024/2853/oj ; EU AI Act: https://eur-lex.europa.eu/eli/reg/2024/1689/oj (check amendments and national transposition).
- NZ legislation: https://www.legislation.govt.nz/ ; NIST SSDF: https://csrc.nist.gov/pubs/sp/800/218/final
