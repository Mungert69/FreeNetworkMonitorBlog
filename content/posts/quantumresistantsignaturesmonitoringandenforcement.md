---
title: "Post-quantum signatures: what to monitor"
date: 2025-05-25T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumResistantSignaturesMonitoringAndEnforcement-PAM6XH6FOP.jpg
categories: ["Post-Quantum Security", "TLS and Encryption"]
featured: false
draft: false
questions:
  - "Where are signatures used?"
  - "What should I check?"
  - "Why is the chain hard?"
  - "How do I plan the change?"
  - "What are the limits?"
answers:
  - "Certificates, code signing, firmware, document signatures and authentication tokens. In TLS, the certificate signature is separate from the session key exchange. A PQ key exchange does not make the certificate signature post-quantum. They are separate migrations with different owners and timelines."
  - "Use `quantumcert` for the tested certificate property, and OpenSSL for the chain and algorithm detail. Record the issuer and the trust store. A server-side pass does not prove that every client will accept the signature. The chain is part of the claim."
  - "The chain depends on the issuer, the intermediate certificates and the client trust store. A new signature algorithm can break an old client even when the server is configured correctly. The rollout is a trust-store problem as much as a server problem."
  - "Inventory the certificates and the clients, choose the issuer, test in a lab, roll out to a canary, and keep a classical fallback. Plan the removal of the old chain after the new one is trusted. Then widen it carefully."
  - "A check covers the tested certificate and connection. It does not cover code signing, firmware or document signatures. A server pass is never a guarantee for every client, and it is not proof that the chain is trusted. Say so."
---
Post-quantum signatures are a different migration from post-quantum key exchange. The session can use a PQ KEM while the certificate still uses a classical signature. Monitoring has to test the property you actually changed.

**In Ready for Quantum**, `quantumcert` inspects the certificate and OpenSSL supplies the chain detail. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Where signatures appear

| Use | Example |
|---|---|
| TLS certificate | The server's identity |
| Code signing | Releases and scripts |
| Firmware | Device updates |
| Documents | Long-lived records |
| Tokens | Authentication assertions |

## What to check

- The certificate's tested PQ property.
- The chain and the issuer.
- The client trust store.
- The protocol and cipher.
- A canary client before a full rollout.

## Why the chain is hard

A server can present a new signature, but an old client may not trust the issuer or the algorithm. The change is only complete when the clients accept it. That is why a canary and a rollback path matter.

## Standards

ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) are the current signature standards. HQC is a backup KEM, not a signature. Use the standardised names.

## Limits

- One certificate per check.
- No code-signing or firmware coverage.
- A server pass is not client trust.
- A classical result is not proof of incapability.
- Standards and trust stores change.

## Next step

For the encryption side, read [post-quantum encryption: what to monitor](https://blog.readyforquantum.com/posts/quantumresistantencryptionwhatyouneedtomonitor/). To inspect a certificate, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=quantumresistantsignaturesmonitoringandenforcement).
