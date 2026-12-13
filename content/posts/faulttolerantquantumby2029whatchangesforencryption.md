---
title: "Fault-tolerant quantum by 2029: what changes for encryption"
date: 2026-12-04T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumErrorCorrectionPavingTheWayForStableQuantumComputers-UI62LIMF0Y.jpg
categories: ["Post-Quantum Security", "Best Practices"]
featured: false
draft: false
questions:
  - "What did Quantinuum announce?"
  - "Does this break encryption now?"
  - "Why does it matter?"
  - "What should I do?"
  - "What are the limits?"
answers:
  - "Quantinuum reported 99.9995% logical fidelity in October 2026 and, on 2 December, the first universal fault-tolerant logical computation guided by real-time GPU decoding. The company says both strengthen its path to Apollo, a fully fault-tolerant machine planned for 2029. The roadmap is a plan."
  - "No. The results are experimental and the roadmap is a vendor plan, not a deployed cryptanalytic machine. The published research on lattice problems is far from practical against deployed ML-KEM and ML-DSA. Nothing you run today became breakable overnight. Treat it as a signal, not an event."
  - "A credible fault-tolerance path shortens the strategic timeline. Data captured now can be decrypted later, so the migration clock is driven by data lifetime and crypto agility, not by the day a machine is switched on. That is the operational point."
  - "Inventory the services with long-lived data, test PQ key exchange and certificate properties, prefer hybrid where supported, and plan the certificate and trust-store change. Always keep a classical fallback, record the result, keep a rollback path and re-test after upgrades."
  - "The dates are a vendor roadmap and may slip. A TLS check covers one connection and one agent; it does not cover data at rest, code signing or QKD. A classical result is not proof that PQ is unavailable. Say what you tested."
---

Quantinuum's recent results are a real milestone. They are not Q-Day. The company reported 99.9995% logical fidelity in October 2026 and, on 2 December, the first universal fault-tolerant logical computation guided by real-time GPU decoding. It says both strengthen its path to Apollo, a fully fault-tolerant machine planned for 2029.

That is a credible roadmap, not a deployed code-breaking machine. The encryption you run today did not become weak this week. The reason to act is the data you cannot re-protect later.

**In Ready for Quantum**, `quantum` tests PQ key exchange and `quantumcert` inspects the certificate property. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What was achieved

| Result | What it means |
|---|---|
| 99.9995% logical fidelity | About five errors per million operations |
| 10x improvement in a month | Error correction is scaling |
| Real-time GPU decoding | Correction keeps pace with a live computation |
| Apollo by 2029 | A vendor roadmap for fault tolerance |

The last row is the one to treat carefully. A roadmap is a plan, not a guarantee, and experimental results may not replicate at commercial scale.

## What it does not mean

- RSA and ECDSA are not broken today.
- ML-KEM and ML-DSA are not practically broken by the recent lattice research.
- Your TLS certificate does not need to change because of this announcement alone.
- The timeline is not a reason to panic; it is a reason to plan.

## Why the migration clock still moves

The risk is harvest now, decrypt later. An adversary can record encrypted traffic today and wait. Long-lived secrets, credentials and personal data are the most exposed. A migration started after the machine exists cannot protect the copies already taken.

The policy deadlines reinforce the direction: US national security systems are expected to support quantum-resistant algorithms for new commercial systems from 2027 and phase out legacy systems by 2030; federal high-value systems face 2030 for key establishment and 2031 for signatures; NIST expects quantum-vulnerable algorithms to be deprecated and removed by 2035.

## Test the TLS you have

1. Pick a service with long-lived data.
2. Run `quantum` from an agent with PQ support.
3. Run `quantumcert` for the certificate property.
4. Record the target, agent and date.
5. Repeat after a library or certificate change.

Use [monitoring the quantum transition](https://blog.readyforquantum.com/posts/monitoringthequantumtransition/) for the two-property distinction, and [preparing for post-quantum cryptography](https://blog.readyforquantum.com/posts/preparingforpostquantumcryptographyapracticalguide/) for the migration order.

## What not to claim

Do not say the machine breaks encryption today. Do not say a single check makes a service "quantum-safe". Say what was tested: "the connection negotiated a PQ key exchange from this agent on this date." That claim is defensible.

## Limits

- Vendor roadmap, not a guarantee.
- Experimental results, not commercial scale.
- One target and one agent per check.
- No data-at-rest, code-signing or QKD coverage.
- A classical result is not proof of incapability.

## Next step

For the threat context, read [quantum computing threats: is your encryption ready?](https://blog.readyforquantum.com/posts/quantumcomputingthreatsisyourencryptionready/). To test a service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=faulttolerantquantumby2029whatchangesforencryption).
