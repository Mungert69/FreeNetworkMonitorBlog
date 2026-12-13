---
title: "Quantum supremacy and cybersecurity: what it means"
date: 2025-01-15T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumSupremacyWhatItMeansForCybersecurity-8XWSWHQ3NV.jpg
categories: ["Post-Quantum Security"]
featured: false
draft: false
questions:
  - "What is quantum supremacy?"
  - "Does it mean RSA is broken?"
  - "Is AES safe from quantum attacks?"
  - "What is harvest now, decrypt later?"
  - "What should organizations do now?"
answers:
  - "It is a benchmark milestone: a quantum device solved a narrow task faster than a practical classical machine. It is not a general-purpose quantum computer and it does not mean current encryption is broken. The more useful term is quantum computational advantage, because the claim depends on the task, the hardware and the classical comparison."
  - "No. Breaking RSA or ECC at real key sizes needs a large, fault-tolerant quantum computer running Shor's algorithm. Current devices are far from that scale. Quantum supremacy experiments use narrow sampling tasks, not cryptographic factoring. The risk is future, but the preparation is present."
  - "Grover's algorithm gives a quadratic speed-up for unstructured search, which roughly halves the effective security level of a symmetric key. AES-256 still has a large margin; AES-128 has less. Hashes are also affected in different ways. Longer keys and current guidance matter, but AES is not broken by a supremacy experiment."
  - "An attacker records encrypted traffic today and stores it until a cryptographically relevant quantum computer can decrypt it. Data that must stay confidential for years is exposed first. This is why the migration clock starts before the quantum computer exists."
  - "Inventory the cryptographic dependencies, classify long-lived data, test what each service actually negotiates, prioritise the exposed and long-lived systems, plan hybrid deployment and keep the checks recurring. Use NIST's post-quantum standards as the reference, and do not wait for a single vendor deadline."
---
Quantum supremacy is a benchmark milestone, not a countdown to broken encryption. It means a quantum device solved a narrow problem faster than a practical classical machine; it does not mean RSA is broken today. For cybersecurity, the useful question is when a cryptographically relevant quantum computer could run Shor's algorithm, and what to do before then.

**In Ready for Quantum**, the `quantum` endpoint tests recurring post-quantum TLS key exchange and `quantumcert` inspects certificate properties. They are evidence about a tested connection, not a certification of the whole organisation. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/) for the two properties and how to read them.

## What quantum supremacy actually means

The term usually refers to a quantum device performing a specific computational task faster than a practical classical computer. Google's 2019 Sycamore experiment used random circuit sampling, a narrow benchmark. It was a real milestone, but it was not a general-purpose computer and it did not factor an RSA key.

The claim also depends on the classical comparison. Better classical algorithms and more powerful classical hardware can narrow the gap. That is why many researchers prefer "quantum computational advantage" to "supremacy."

For cybersecurity, the milestone matters as evidence that quantum hardware is progressing. It does not, by itself, tell you when a cryptographically relevant machine will exist.

## Why cryptography is different

| Algorithm | What it does | Quantum effect |
|---|---|---|
| Shor's algorithm | Factors integers and solves discrete logarithms | Breaks RSA and ECC if run on a large, fault-tolerant machine |
| Grover's algorithm | Searches an unstructured space | Quadratic speed-up; roughly halves symmetric key security |
| Post-quantum algorithms | Rely on different mathematical problems | Designed to resist both classical and quantum attacks |

A supremacy experiment is not a cryptographically relevant quantum computer. Breaking RSA-2048 requires far more stable qubits and error correction than current devices provide. The timeline is uncertain; the direction is not.

## Harvest now, decrypt later

An attacker can record encrypted traffic today and store it until a cryptographically relevant quantum computer can decrypt it. Data that must stay confidential for years is exposed first: health records, financial data, source code, legal documents, long-lived credentials.

This is why the migration clock starts before the quantum computer exists. If a dataset must stay secret for ten years, the migration window is shorter than it looks.

## What is standardized

NIST has published the first post-quantum standards, including ML-KEM for key encapsulation and ML-DSA and SLH-DSA for signatures. Standards reduce uncertainty, but they do not migrate a service. You still need to know which libraries, certificates and protocols are in use, and what each endpoint can negotiate.

Hybrid schemes combine classical and post-quantum algorithms during the transition. They let you gain PQ protection without requiring every peer to support the new algorithm immediately. The trade-offs are larger keys, more handshake data and interoperability work.

## What to do now

1. **Inventory** the services, certificates, libraries and data flows that depend on RSA or ECC.
2. **Classify** which data must stay confidential for years.
3. **Test** what each service actually negotiates, from the agent that can reach it.
4. **Prioritise** long-lived, externally exposed systems first.
5. **Plan hybrid** deployment and a rollback path.
6. **Monitor** the tested properties after certificates, libraries and load balancers change.

The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks, and the [platform guide](https://readyforquantum.com/docs/platforms/) explains agent coverage.

## What Ready for Quantum can test

The `quantum` endpoint tests whether the service and the selected agent can negotiate the tested post-quantum key exchange. The `quantumcert` endpoint inspects the certificate for the tested PQ/hybrid property. A service can support one without the other.

A pass means the tested connection, port, agent and algorithm set passed. It does not mean every port, application or cryptographic dependency is migrated. A failure is a fact about the tested property, not automatically a vulnerability.

Ready for Quantum does not monitor QKD optical equipment. QKD and PQC are different technologies; do not use the terms interchangeably.

## Common misconceptions

- **"Quantum supremacy means RSA is broken."** No. It is a narrow benchmark, not a cryptographic break.
- **"Grover breaks AES."** It reduces the effective security level; it does not make AES-256 useless.
- **"PQC and QKD are the same."** PQC is software/protocol algorithms; QKD is a physical key-distribution technology.
- **"One successful check means we are quantum-safe."** It means one tested property passed. The phrase "quantum-safe" is not a certification.
- **"We can wait for the quantum computer."** Harvest-now risk starts with the data, not the machine.

## Limits

- The result applies to the tested service, port, agent and algorithm set.
- The agent's available algorithms depend on its libraries and configuration.
- A PQ key exchange does not make the certificate PQ, and the reverse.
- Application code, stored data, VPNs, email and code signing are outside a TLS check.
- The timeline for a cryptographically relevant quantum computer is uncertain.

## Next step

For the test workflow, read [how to test post-quantum TLS on your website](https://blog.readyforquantum.com/posts/preparingforquantumcomputingthreats/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=quantumsupremacywhatitmeansforcybersecurity) if you need more hosts, locations or retention for a recurring programme.
