---
title: "Quantum computing threats: is your encryption ready?"
date: 2025-04-09T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/SimplifyingPenetrationTestingWithAIAndMetasploit-LVPAEEQES7.jpg
categories: ["Post-Quantum Security", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What is the threat?"
  - "What is harvest now?"
  - "What should I test?"
  - "What changes first?"
  - "What are the limits?"
answers:
  - "A future quantum computer could break the public-key cryptography used to protect traffic and signatures today. The practical risk is not a sudden break; it is data captured now and decrypted later, plus signatures that can be forged later. That is the point."
  - "An adversary records encrypted traffic today and waits for a capable quantum computer. Long-lived secrets, credentials and personal data are the most exposed. That is why migration starts before the machine exists, and the reason to start early. Long-lived data is the first priority and the first migration."
  - "The TLS key exchange and the certificate signature. Use `quantum` for the session and `quantumcert` for the certificate. Test the public endpoint from the agent that represents your users. Test both properties separately and record the agent; a classical result is one data point."
  - "Key exchange is usually the first change because it protects the session. Certificate signatures follow, and they depend on the certificate authority and the client trust store. Inventory and crypto agility matter as much as the algorithm. Keep a classical fallback."
  - "A test covers one connection. A classical result is not proof that PQ is unavailable. Data at rest, code signing and embedded devices need their own plans. The checks do not monitor QKD. Keep the claim scoped to what you tested."
---
The quantum threat is usually described as a future event. The operational problem starts earlier: traffic captured today can be decrypted later. That makes long-lived data the first priority, not the last.

**In Ready for Quantum**, `quantum` and `quantumcert` test the two TLS properties. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The risk in plain terms

| Risk | Why it matters |
|---|---|
| Harvest now, decrypt later | Long-lived data is exposed before the break |
| Signature forgery later | Old signatures may stop being trustworthy |
| Inventory gaps | You cannot migrate what you cannot see |
| Algorithm lock-in | A slow change becomes urgent |

## What to test

- `quantum` for the session key exchange.
- `quantumcert` for the certificate property.
- OpenSSL for the protocol and chain detail.

Test both, because they can disagree.

## What changes first

1. Inventory the services and the data lifetime.
2. Prioritise long-lived, high-value traffic.
3. Enable hybrid key exchange where the stack supports it.
4. Plan the certificate and trust-store change.
5. Keep a classical fallback and a rollback path.

## Current standards

ML-KEM for key encapsulation; ML-DSA and SLH-DSA for signatures; HQC as a backup KEM. Use the standardised names, not the old candidate list.

## Limits

- One connection per check.
- Agent-dependent algorithm support.
- No data-at-rest or QKD coverage.
- A classical result is not proof of incapability.
- Migration needs inventory and policy.

## Next step

For the starting point, read [quantum readiness checks: a practical starting point](https://blog.readyforquantum.com/posts/howquantumreadinesscheckscansaveyournetworktoday/). To test a service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=quantumcomputingthreatsisyourencryptionready).
