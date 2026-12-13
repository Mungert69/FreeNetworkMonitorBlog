---
title: "Quantum readiness: a practical baseline for security teams"
date: 2025-05-01T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/OptimizingWebsitePerformanceThroughEffectiveMonitoring-LASIHD3F9O.jpg
categories: ["Post-Quantum Security", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What is quantum readiness?"
  - "Is there a certification?"
  - "What should we test first?"
  - "Why not wait?"
  - "What evidence should we keep?"
answers:
  - "It is an evidence programme, not a label. It means knowing where RSA and ECC are used, which data must stay confidential, what each service actually negotiates, which vendors support the new standards and who owns each migration. A readiness claim without that evidence is just marketing."
  - "There is no single certification that makes an organisation quantum-ready. NIST publishes algorithms, not an organisational certificate. Auditors and customers may ask for evidence, so keep the inventory, test results, owners and dates. Do not claim a certification you do not hold."
  - "Start with externally exposed services that handle long-lived confidential data. Test the TLS key exchange with `quantum` and the certificate property with `quantumcert`. Then widen to private services and the certificate, HSM and code-signing chains that the TLS check does not cover."
  - "Harvest-now, decrypt-later makes the risk present for long-lived data. Vendor and certificate replacement cycles are long. Waiting for a cryptographically relevant quantum computer leaves no time to inventory, test and migrate. The work is a programme, not a last-minute upgrade."
  - "Keep the target, port, agent, date, result and tested algorithm set for every check. Record the owner and the next action. A screenshot without the target and agent is weak evidence. A recurring host with history is stronger. Store the evidence where the auditor or customer can find it."
---
Quantum readiness is not a certificate or a single algorithm. It is an evidence programme: know where RSA and ECC are used, know which data must stay secret, test what each service actually negotiates, and keep the evidence current. This guide defines a minimum baseline a security team can defend.

**In Ready for Quantum**, the `quantum` endpoint tests recurring post-quantum TLS key exchange and `quantumcert` inspects certificate properties. They are evidence about a tested service, not a certification. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/).

## What quantum readiness is not

- It is not a product label or a one-off scan.
- It is not a guarantee that every cryptographic dependency is migrated.
- It is not a formal certification; NIST publishes algorithms, not an organisational certificate.
- It is not QKD. QKD is a separate key-distribution technology.
- It is not a reason to use the phrase "quantum-safe" as a blanket claim.

A readiness claim should point to evidence: what was tested, where, from which agent, on which date, and with which algorithm set.

## The minimum baseline

| Element | Minimum evidence |
|---|---|
| Inventory | Services, certificates, TLS terminators, libraries, HSMs and owners |
| Data classification | Which data must stay confidential, and for how long |
| Tested TLS | PQ key exchange and certificate results with agent and date |
| Vendor support | PQC roadmap and support dates for critical suppliers |
| Migration plan | Priority order, hybrid approach and rollback |
| Recurring checks | History and alerts for the tested properties |
| Ownership | A named owner for each service and certificate |

If any row is missing, the programme has a gap. A pass on one row does not cover the others.

## Why now

Harvest-now, decrypt-later makes the risk present for data that must stay confidential for years. An attacker can record encrypted traffic today and decrypt it later if the public-key exchange is broken.

Vendor and certificate replacement cycles are long. An HSM, load balancer or payment provider may take years to support the new algorithms. Waiting for a cryptographically relevant quantum computer leaves no time to inventory, test and migrate.

Regulatory and customer expectations are also moving. You do not need to invent a deadline to justify the inventory and the tests.

## Test the two TLS properties

A TLS connection uses two different cryptographic jobs:

- **Key exchange** establishes the shared secret.
- **Certificate signatures** authenticate the server.

A service can support a PQ key exchange while presenting a classical certificate, or the reverse. Test both:

- `quantum` for the key-exchange property.
- `quantumcert` for the certificate property.

A pass means the tested connection, port, agent and algorithm set passed. It does not mean every port, application or cryptographic dependency is migrated.

## Prioritise

| Priority | Criteria | First action |
|---|---|---|
| 1 | Long-lived confidential data + external exposure | Test key exchange and certificate; plan hybrid |
| 2 | Critical service with a short data lifetime | Test; schedule with the next renewal |
| 3 | Internal or legacy service | Inventory, isolate and plan replacement |
| 4 | No PQ dependency | Document the reason and review later |

Start with the service where a failure would matter most and where you can change the terminator or library. A successful pilot on a representative service is more useful than a broad scan with no owner.

## Keep the evidence

For each test, record:

- the target and port;
- the agent location;
- the date and time;
- the endpoint (`quantum`, `quantumcert` or `https`);
- the result and the tested algorithm set;
- the owner and the next action.

A screenshot without the target and agent is weak evidence. A recurring host with history is stronger. The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks, and the [platform guide](https://readyforquantum.com/docs/platforms/) explains agent coverage.

## Common failures

- Treating a single successful check as an organisation-wide certification.
- Testing only public websites and ignoring private services.
- Assuming every agent supports the same algorithms.
- Forgetting certificate renewals, load balancers and third parties.
- Running a one-off scan and never checking again.
- Claiming a migration is complete before the old algorithms are removed.

## Limits

- The result applies to the tested service, port, agent and algorithm set.
- A PQ key exchange does not make the certificate PQ, and the reverse.
- HSM, application code, VPNs, email and code signing are outside a TLS check.
- The timeline for a cryptographically relevant quantum computer is uncertain.
- A readiness programme is not a compliance certification.

## Next step

For the full sequence, read [post-quantum cryptography implementation roadmap](https://blog.readyforquantum.com/posts/postquantumcryptographyimplementationroadmap/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=whyquantumreadinessisthenewstandardincybersecurity) if you need more hosts, locations or retention for a recurring programme.
