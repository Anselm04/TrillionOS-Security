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

## Regulatory foresight and emerging research — owner-directed 2026-12-14

LOCKED acceptance refinements SSA-49–78; not new standalone subsystems or verified gaps. Reconcile against existing IDs and actual code before implementing. Enacted/applicable, enacted/future, proposal, guidance and research must be separately classified. Legal applicability and official versions require product-specific review. No malware, live deployment, spending or automatic legal certification authorized. Existing engineering order and tester-only boundary preserved.

- SSA-65 (refines SSA-04,05,10): Crypto inventory, agility and staged PQC migration, protocol/certificate/signature compatibility, long-lived confidentiality, safe rotation and rollback without downgrade; use reviewed standards and libraries.
- SSA-66 (refines SSA-02,03,06,10): Agent runtime trust boundaries: untrusted model output, skills, MCP/equivalent connectors and persistent memory; deny-by-default mediated tools, scoped capabilities, egress and data controls, signed provenance, resource caps and independent emergency controls.
- SSA-67 (refines SSA-05,08–10): Supplier/component trust, signed provenance, coordinated vulnerability disclosure, update support metadata, dependency replacement, isolated recovery and continuity drills; no mandatory vendor dependency.
- SSA-68 (refines SSA-02,06–08,11): Memory-safe implementation review and cyber-physical containment; independent safety authority, hardware/firmware common-cause analysis and benign fault testing; research inspiration only.

### Supplement ownership
- TrillionAI-Audit: SSA-49–56 — https://github.com/Anselm04/TrillionAI-Audit/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-TestLab: SSA-57–64 — https://github.com/Anselm04/TrillionAI-TestLab/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionOS-Security: SSA-65–68 — https://github.com/Anselm04/TrillionOS-Security/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Identity: SSA-69–71 — https://github.com/Anselm04/TrillionAI-Identity/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Observability: SSA-72–74 — https://github.com/Anselm04/TrillionAI-Observability/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Ecosystem-Core: SSA-75–78 — https://github.com/Anselm04/TrillionAI-Ecosystem-Core/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md

## Source snapshot — 2026-12-14
- EU CRA (enacted; reporting 2026-09-11; main obligations 2027-12-11): https://digital-strategy.ec.europa.eu/en/policies/cyber-resilience-act
- EU Cybersecurity Act 2 COM(2026)11 (proposal): https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=celex:52026PC0011
- EU AI Omnibus enacted amendment: https://eur-lex.europa.eu/eli/reg/2026/1744/oj/eng
- EU Quantum Act (November 2026 proposal) and PQC roadmap (guidance): https://digital-strategy.ec.europa.eu/en/library/proposal-quantum-act ; https://digital-strategy.ec.europa.eu/en/policies/post-quantum-cryptography
- EU DORA: https://finance.ec.europa.eu/regulation-and-supervision/financial-services-legislation/implementing-and-delegated-acts/digital-operational-resilience-regulation_en
- NZ IPP3A: https://www.privacy.org.nz/privacy-principles/3a/ ; NZ infrastructure consultation: https://www.dpmc.govt.nz/our-programmes/national-security/critical-infrastructure
- UK bill (pending status check before reliance): https://bills.parliament.uk/Bills/4035 ; UK PSTI: https://www.gov.uk/government/publications/the-uk-product-security-and-telecommunications-infrastructure-product-security-regime ; UK guidance: https://www.gov.uk/government/collections/cyber-security-codes-of-practice
- Australia smart-device rules: https://www.homeaffairs.gov.au/about-us/our-portfolios/cyber-security/security-standards-for-smart-devices
- DARPA formal methods: https://www.darpa.mil/research/research-spotlights/formal-methods ; PROVERS: https://www.darpa.mil/research/programs/pipelined-reasoning-of-verifiers-enabling-robust-systems ; CyPhER Forge: https://www.darpa.mil/events/2026/cypher-forge ; AIxCC results (2025): https://www.darpa.mil/news/2025/aixcc-results
- ENISA threat landscape 2026 (2025 observation period): https://www.enisa.europa.eu/publications/enisa-threat-landscape-2026
- NIST agent standards initiative: https://www.nist.gov/news-events/news/2026/02/announcing-ai-agent-standards-initiative-interoperable-and-secure ; OWASP agentic guidance: https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/ ; Canadian guidance: https://www.cyber.gc.ca/en/guidance/careful-adoption-agentic-ai

## Whole-stack assurance and proactive cyber resilience — owner-directed 2026-12-14

LOCKED acceptance refinements SSA-79–102; reconcile with existing SEC/FV/LANG/TI/SSA and product requirements before implementation. These are not verified missing capabilities, not a second architecture and not authorization for production deployment, malware creation, offensive operations or spending. Preserve the existing engineering order, exact revision evidence and TestLab tester-only contract. Apply according to supported hardware, intended use, legal scope and risk; no guarantee of detecting or preventing all attacks. Public-safe requirements only.

- SSA-79 (refines SSA-01–11,65–68): End-to-end trust-boundary inventory from physical environment, silicon/microcode, firmware/boot, DMA/IOMMU, kernel/hypervisor, drivers, runtimes, network, storage, APIs, apps and agents; record unsupported platforms and shared dependencies.
- SSA-80 (refines SSA-04,05,09): Firmware resilience per NIST SP 800-193: authenticated updates, independent integrity detection and trusted recovery; assess peripheral firmware, management controllers, secure/measured boot, attestation and hardware lifecycle.
- SSA-81 (refines SSA-02,03,06,10): Assess side channels, speculative execution, shared caches, timing leakage, physical tampering and hardware errata; qualify mitigations for exact hardware and workload, explicitly document residual risk.
- SSA-82 (refines SSA-06–08,11): Cyber resilience per NIST SP 800-160 v2 r1: anticipate, withstand, recover, adapt; predefined bounded defensive playbooks, local containment, safe degraded service and independently authorized recovery; no hack-back.
- SSA-83 (refines SSA-05,08,10,67): Zero-day containment through least privilege, default-deny interfaces, segmentation, execution integrity, controlled egress, temporary scoped mitigation with expiry, validated patch and rollback; no guarantee of predicting every attack.
- SSA-84 (refines SSA-07,08,11): Independent recovery trust, immutable/offline backups, clean restoration, power/network/clock/storage failure and shared-fate analysis; verify recovery objectives, data integrity and safety before resuming service.

### Supplement ownership
- TrillionOS-Security: SSA-79–84 — https://github.com/Anselm04/TrillionOS-Security/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-TestLab: SSA-85–90 — https://github.com/Anselm04/TrillionAI-TestLab/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Audit: SSA-91–94 — https://github.com/Anselm04/TrillionAI-Audit/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Identity: SSA-95–96 — https://github.com/Anselm04/TrillionAI-Identity/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Observability: SSA-97–99 — https://github.com/Anselm04/TrillionAI-Observability/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md
- TrillionAI-Ecosystem-Core: SSA-100–102 — https://github.com/Anselm04/TrillionAI-Ecosystem-Core/blob/main/docs/SOFTWARE_SAFETY_ASSURANCE_REQUIREMENTS.md

### References
- Boyd Multerer interview, 2:11–2:43 and 7:11–7:23: https://www.youtube.com/watch?v=M6X-9o0VhLQ
- NIST SP 800-160 Vol 2 Rev 1: https://csrc.nist.gov/pubs/sp/800/160/v2/r1/final
- NIST SP 800-193: https://csrc.nist.gov/pubs/sp/800/193/final
- NIST 2026 secure hardware workshop report announcement: https://csrc.nist.gov/News/2026/next-generation-secure-hardware-into-standards
- DARPA formal methods: https://www.darpa.mil/research/research-spotlights/formal-methods
- Vanta commercial benchmark (feature applicability and current evidence require review): https://www.vanta.com/
