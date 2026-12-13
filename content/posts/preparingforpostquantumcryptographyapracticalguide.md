---
title: "Preparing for post-quantum cryptography: a practical guide"
date: 2025-04-17T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/TheFutureOfWebsiteSecurityInTheQuantumEra-SGJ8QDT6DW.jpg
categories: ["Post-Quantum Security", "Best Practices"]
featured: false
draft: false
questions:
  - "What is the first step?"
  - "How do I prioritise?"
  - "What is hybrid?"
  - "What about certificates?"
  - "What are the limits?"
answers:
  - "Inventory the cryptography you actually use: TLS endpoints, certificates, signing keys, VPNs and embedded devices. You cannot migrate what you cannot see. Start with a short list of services that carry long-lived or high-value data. Start small and be explicit."
  - "By data lifetime and exposure. Traffic that must stay secret for years is more urgent than a short-lived session. Internet-facing services are easier to test and often the first visible change. Pair the ranking with the effort to change each system."
  - "Hybrid combines a classical and a post-quantum algorithm so the connection stays secure if either holds. It is a practical transition step, not a permanent guarantee. Check that both ends and the client library support the combination. Test both ends."
  - "Certificates depend on the issuer and the trust store, not only your server. Test the property with `quantumcert`, plan the chain, and keep a classical fallback. A server change alone may not be enough if the client does not trust the new signature."
  - "A TLS check does not cover data at rest, code signing or embedded firmware. A classical result is not proof of incapability. Standards and library support change, so re-test after an upgrade. Record the uncertainty with the result and review it after every upgrade."
---
Post-quantum migration is a programme with a short first step: find out what you have. The algorithm choice matters, but inventory, prioritisation and rollback decide whether the migration lands.

**In Ready for Quantum**, `quantum` and `quantumcert` test the two TLS properties, and the chart stores the result. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The four phases

| Phase | Output |
|---|---|
| Inventory | Services, certificates, keys, devices |
| Prioritise | Data lifetime and exposure |
| Test | Key exchange and certificate separately |
| Roll back | A classical path if the change fails |

## Inventory questions

- Which services carry long-lived secrets?
- Which certificates and CAs are involved?
- Which clients and libraries must support the change?
- Which devices cannot be updated?
- Who owns each service?

## Hybrid as a transition

Hybrid key exchange keeps a classical algorithm beside the PQ one. It reduces the risk of a new-algorithm failure, but it is not a permanent answer. Plan the end state and the removal of the classical half.

## Certificates are slower

A certificate change depends on the issuer, the chain and the client trust store. Test with `quantumcert`, plan the rollout, and keep a fallback. A server-only change can break clients that do not trust the new signature.

## Limits

- TLS only.
- Agent-dependent support.
- No data-at-rest or firmware coverage.
- Standards change; re-test.
- A classical result is not proof of incapability.

## Next step

For the threat, read [quantum computing threats: is your encryption ready?](https://blog.readyforquantum.com/posts/quantumcomputingthreatsisyourencryptionready/). To inventory a service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=preparingforpostquantumcryptographyapracticalguide).
