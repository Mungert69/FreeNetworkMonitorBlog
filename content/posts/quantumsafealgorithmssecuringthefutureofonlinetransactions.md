---
title: Post-quantum algorithms for online transactions
date: 2025-02-02T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumSafeAlgorithmsSecuringTheFutureOfOnlineTransactions-5V264818LD.jpg
categories: ["Post-Quantum Security"]
featured: false
draft: false
questions:
  - "What are post-quantum algorithms?"
  - "Where do they fit online transactions?"
  - "Do I need to replace RSA everywhere at once?"
  - "Will PQC slow transactions?"
  - "Does a PQ TLS check certify my payment flow?"
answers:
  - "They are cryptographic algorithms designed to resist attacks from classical and quantum computers. NIST's first standards include ML-KEM for key encapsulation and ML-DSA and SLH-DSA for signatures. They are not QKD; they run in software and protocols such as TLS, and they use different mathematical problems from RSA and ECC."
  - "They fit wherever RSA or ECC is used: the TLS key exchange, the certificate signature, the HSM or key store, code signing and long-lived stored data. A payment flow may use several of these at once, and each has its own owner and migration path. A TLS check covers only the connection it tests."
  - "No. Start with an inventory, prioritise long-lived and externally exposed data, and migrate in phases. Hybrid schemes combine classical and post-quantum algorithms during the transition. Test client and peer compatibility before a full rollout, and keep a rollback path. Keep the old path available until the new one is proven."
  - "It can add handshake data and CPU work because keys and signatures are larger. The effect depends on the algorithm, the implementation and the connection pattern. Measure the real flow rather than assuming a fixed percentage. A pilot on a representative service is more useful than a lab benchmark alone."
  - "No. A PQ TLS check establishes the tested property for one service, port, agent and algorithm set. It does not certify the payment application, the HSM, the tokenization scheme, the third parties or the stored data. Use it as one piece of evidence in a wider migration programme."
---
Online transactions depend on a chain: the TLS connection, the certificate, the payment API, the HSM and the code that signs releases. Post-quantum migration changes the algorithms in that chain; it is not a single library swap. This guide maps the chain and shows what to test first.

**In Ready for Quantum**, the `quantum` endpoint tests recurring post-quantum TLS key exchange and `quantumcert` inspects certificate properties. A pass is evidence about the tested connection, not a certification of the payment flow. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/).

## Where cryptography sits in a transaction

| Layer | Typical use | Migration question |
|---|---|---|
| Browser to web tier | TLS key exchange and certificate | Which PQ/hybrid group and signature can clients negotiate? |
| Web tier to payment API | TLS or mTLS | Do both peers support the new algorithms? |
| Certificate chain | Server authentication | Is the certificate signature PQ/hybrid? |
| HSM or key store | Key generation and signing | Does the device or service support the new key types? |
| Tokenization and stored data | Long-lived confidential data | How long must the data stay secret? |
| Code signing and releases | Software integrity | Which signature algorithm and verifier are supported? |

A single transaction can touch several of these. A change in one layer does not migrate the others.

## What PQC changes

NIST's first post-quantum standards include:

- **ML-KEM (FIPS 203):** key encapsulation for the connection's shared secret.
- **ML-DSA (FIPS 204):** digital signatures.
- **SLH-DSA (FIPS 205):** hash-based signatures with a different trade-off.

Hybrid schemes combine a classical algorithm with a post-quantum one during the transition. They let you gain PQ protection without requiring every peer to support the new algorithm immediately. The costs are larger keys, more handshake data and interoperability work.

A TLS connection has two separate jobs: key exchange and certificate signatures. A service can support a PQ key exchange while still presenting a classical certificate, or the reverse. Test both.

## What PQC does not change

- It does not change the business logic, fraud checks or authorization rules.
- It does not make a payment flow compliant with a standard by itself.
- It is not QKD. QKD distributes keys over a quantum channel; PQC runs in software and protocols.
- It does not remove the need for inventory, key management or incident response.
- It does not guarantee that every client, library or HSM supports the new algorithms.

## Test the chain

1. **Inventory** the TLS terminators, certificates, HSMs, libraries and third parties.
2. **Classify** which data must stay confidential for years.
3. **Test key exchange** with `quantum` from an agent that can reach the service.
4. **Test the certificate** with `quantumcert`.
5. **Test client compatibility** with the browsers, SDKs and payment partners you actually use.
6. **Test performance** on a representative flow, not only a lab host.
7. **Plan hybrid and rollback** before a full rollout.
8. **Monitor** after certificate renewals, library upgrades and load-balancer changes.

The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks, and the [platform guide](https://readyforquantum.com/docs/platforms/) explains agent coverage.

## Prioritise the work

Start with systems that combine long-lived confidential data and external exposure. A payment API that stores tokens for years is a different priority from an internal dashboard with a short session. Then move to certificates and HSMs that have a long replacement cycle.

Third parties matter. A payment provider or certificate authority may migrate on its own schedule. Ask for its PQC roadmap and test the integration rather than assuming the endpoint will change when you do.

## What Ready for Quantum can test

- `quantum` tests whether the service and agent negotiated the tested PQ/hybrid key exchange.
- `quantumcert` inspects the certificate for the tested PQ/hybrid property.
- `https` checks certificate trust and expiry.

It does not inspect the HSM internals, the payment application, the tokenization scheme or a third party's internal cryptography. Those need their own evidence.

## A practical roadmap

| Phase | Focus | Output |
|---|---|---|
| 1 | Inventory and data classification | A list of endpoints, certificates, HSMs and owners |
| 2 | Test the top services | PQ key exchange and certificate results with agent and date |
| 3 | Pilot a hybrid deployment | Working flow and rollback |
| 4 | Extend to certificates and HSMs | Replacement plan and owner |
| 5 | Make it recurring | History and alerts for the tested properties |

Do not wait for a single vendor deadline. The inventory and the tests take longer than the algorithm swap.

## Limits

- The result applies to the tested service, port, agent and algorithm set.
- Client and peer support varies; a server pass does not guarantee a browser or SDK can connect.
- HSM and payment-application internals are outside a TLS check.
- Larger keys can affect performance and middleboxes.
- The timeline for a cryptographically relevant quantum computer is uncertain.

## Next step

For the test workflow, read [how to test post-quantum TLS on your website](https://blog.readyforquantum.com/posts/preparingforquantumcomputingthreats/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=quantumsafealgorithmssecuringthefutureofonlinetransactions) if you need more hosts, locations or retention for a recurring programme.
