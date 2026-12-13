---
title: "Post-quantum algorithms: a CTO decision guide"
date: 2025-04-25T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumSafeAlgorithmsEveryCTOShouldKnow-VN6B389IPS.jpg
categories: ["Post-Quantum Security", "Best Practices"]
featured: false
draft: false
questions:
  - "Which PQC algorithms are standardized?"
  - "What are the main algorithm families?"
  - "What should a CTO do first?"
  - "Are old candidate lists still useful?"
  - "Does a TLS check prove migration?"
answers:
  - "NIST's first standards are ML-KEM (FIPS 203) for key encapsulation, ML-DSA (FIPS 204) for signatures and SLH-DSA (FIPS 205) for hash-based signatures. HQC was selected as a backup KEM, with standardization ongoing. Treat the standards as the reference, not a product list."
  - "The main families are lattice-based, code-based, hash-based, multivariate and isogeny-based. They rely on different hard problems and trade off key size, signature size, speed and maturity. Not every family has a standardized algorithm, and a family name is not a deployment plan."
  - "Build a cryptographic inventory, classify data by confidentiality lifetime, identify the owners of TLS terminators, certificates, HSMs and code signing, and ask vendors for their PQC roadmap. Then test the exposed, long-lived services and plan a hybrid pilot with a rollback path."
  - "Use them with caution. Kyber became ML-KEM, Dilithium became ML-DSA and SPHINCS+ became SLH-DSA. Rainbow and SIKE were weakened by cryptanalysis. A candidate list from an old article can send you to a scheme that is no longer the standard or no longer recommended."
  - "No. A TLS check establishes the tested property for one service, port, agent and algorithm set. It does not prove that the HSM, the application, the code-signing chain or a third party is migrated. Use it as one piece of evidence in a wider programme."
---
A CTO does not need to implement ML-KEM to lead a PQC programme, but should know which standards exist, where they fit, and what to ask vendors. The useful decisions are inventory, data lifetime, crypto agility and evidence — not a single algorithm choice.

**In Ready for Quantum**, the `quantum` endpoint tests recurring post-quantum TLS key exchange and `quantumcert` inspects certificate properties. That gives you evidence about a tested service; it does not certify the whole estate. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/).

## The standards that matter

| Standard | Based on | Use | Status |
|---|---|---|---|
| ML-KEM (FIPS 203) | Kyber | Key encapsulation and key exchange | Published |
| ML-DSA (FIPS 204) | Dilithium | Digital signatures | Published |
| SLH-DSA (FIPS 205) | SPHINCS+ | Hash-based signatures | Published |
| HQC | Code-based | Backup key encapsulation | Selected; standardization ongoing |

The names changed as the schemes moved into standards. Use the standard names in procurement and architecture documents; a vendor may still use the old name in its marketing.

## The families behind them

| Family | Typical use | Trade-off |
|---|---|---|
| Lattice | KEM and signatures | Good performance; larger keys than RSA for some parameters |
| Code-based | KEM | Large public keys; long history in some schemes |
| Hash-based | Signatures | Conservative assumptions; larger signatures |
| Multivariate | Signatures | Small signatures; some historical schemes broken |
| Isogeny | KEM research | Small keys; cryptanalytic history; limited standardization |

A family name is not a deployment plan. The specific standard, parameter set, library and protocol matter.

## What changed since the early candidate lists

- **Kyber → ML-KEM.** The standardized KEM is ML-KEM.
- **Dilithium → ML-DSA.** The standardized signature is ML-DSA.
- **SPHINCS+ → SLH-DSA.** The standardized hash-based signature is SLH-DSA.
- **Rainbow and SIKE** were weakened by cryptanalysis. Do not build a new programme around them.
- **Classic McEliece** is a code-based KEM with a long history, but it is not one of the first published standards.

An old blog post that lists "NIST finalists" may be describing a race that has already finished. Check the current standard, not the candidate list.

## What a CTO should ask

1. **Where do we use RSA or ECC?** TLS, certificates, VPNs, email, code signing, HSMs, stored data.
2. **How long must the data stay confidential?** That sets the migration priority.
3. **Which vendors support the standard?** Ask for a roadmap, not a logo.
4. **Do our HSMs and libraries support the new key types?** Replacement cycles can dominate the plan.
5. **What is the performance impact?** Test the real flow, not only a lab benchmark.
6. **Can we roll back?** Hybrid deployment needs a reversible path.
7. **Who owns each certificate and terminator?** A migration without an owner stalls.
8. **What evidence will we keep?** Tested service, port, agent, algorithm set and date.

## A 90-day decision plan

| Weeks | Focus | Output |
|---|---|---|
| 1–2 | Inventory the top services and owners | A working list, not a perfect CMDB |
| 3–4 | Classify data lifetime and exposure | Priority order |
| 5–6 | Test TLS key exchange and certificates | Evidence for the top services |
| 7–8 | Ask vendors and HSMs | Support dates and gaps |
| 9–10 | Pilot a hybrid deployment | Working flow and rollback |
| 11–12 | Decide the next quarter | Budget, owners and recurring checks |

The plan is deliberately small. A programme that starts with every system usually stalls; one that starts with ten services and a recurring check gets maintained.

## What Ready for Quantum can test

- `quantum` tests whether the service and agent negotiated the tested PQ/hybrid key exchange.
- `quantumcert` inspects the certificate for the tested PQ/hybrid property.
- `https` checks certificate trust and expiry.

It does not inspect HSM internals, application code, VPN configuration, email cryptography or a third party's internal systems. Those need their own evidence.

## Limits

- The result applies to the tested service, port, agent and algorithm set.
- Standards and vendor support continue to evolve; re-check before procurement.
- A PQ key exchange does not make the certificate PQ, and the reverse.
- A TLS check is not a compliance certification.
- The timeline for a cryptographically relevant quantum computer is uncertain.

## Next step

For the transaction-chain view, read [post-quantum algorithms for online transactions](https://blog.readyforquantum.com/posts/quantumsafealgorithmssecuringthefutureofonlinetransactions/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=quantumsafealgorithmseveryctoshouldknow) if you need more hosts, locations or retention for a recurring programme.
