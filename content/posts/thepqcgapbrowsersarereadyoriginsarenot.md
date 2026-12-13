---
title: "NSA's PQC warning: browsers are ready, origins are not"
date: 2026-12-04T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumResistantCryptographyPreparingForThePostQuantumWorld-BPUQHWR1IA.jpg
categories: ["Post-Quantum Security", "TLS and Encryption"]
featured: true
draft: false
questions:
  - "What changed this week?"
  - "Is my browser already post-quantum?"
  - "How do I test my origin?"
  - "What should I migrate first?"
  - "Does this mean ML-KEM is broken?"
answers:
  - "The NSA, CISA and ONCD urged faster post-quantum migration for national security systems, and eight large technology companies backed the call. The agencies also said the new research is not an immediate, widespread threat. The urgent part is long-lived data that can be collected now and decrypted later."
  - "Probably, at least to the edge. Cloudflare reports that roughly 70% of browser traffic to its network uses hybrid post-quantum key exchange. That protects the browser-to-edge hop. It does not prove that the connection from the edge to your origin uses the same protection."
  - "Add your hostname on the `quantum` endpoint from an agent whose library set supports PQ algorithms. Use `quantumcert` for the certificate property and `https` for trust and expiry. Test the origin directly where possible, not only the CDN hostname. Record the result."
  - "Start with internet-facing services that carry long-lived or high-value data, then the certificate chain and trust store. Prefer hybrid key exchange where both ends support it, keep a classical fallback, and record the agent, date and result for each service."
  - "No. The published research is far from practical against deployed ML-KEM and ML-DSA, and the review group called the current impact small. Cloudflare's cryptography team reached the same conclusion. The reason to move faster is data lifetime and crypto agility, not a broken standard."
---

The post-quantum warning in early December 2026 was about urgency, not a break. The NSA, CISA and the Office of the National Cyber Director told national security system operators to accelerate migration, and eight large technology companies backed the call. The same agencies said the new research is not an immediate, widespread threat.

The uncomfortable detail is the gap: your browser may already be post-quantum while the hop to your origin is not. Cloudflare reports that roughly **70% of browser traffic** to its edge uses hybrid post-quantum key exchange, but only about **15% of origin servers** do. The padlock in the browser is not proof that the whole path is protected.

**In Ready for Quantum**, `quantum` tests whether the tested TLS connection negotiates a PQ key exchange, and `quantumcert` inspects the certificate property. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What the warning actually says

The advice is to inventory where public-key encryption, signatures and firmware validation are used, make quantum-resistant algorithms the default for new purchases, and plan for equipment that cannot be upgraded. It is a migration order, not a Q-Day announcement.

The technical context matters. Researchers published work on module-lattice problems, the mathematics behind ML-KEM and ML-DSA. The Cryptography Incident Review Group assessed the practical impact on the deployed standards as small, and Cloudflare's team said the research does not affect deployed cryptosystems. The reason to move is the data you cannot re-protect later.

## The deadlines behind the warning

| Scope | Deadline |
|---|---|
| US national security systems | New commercial systems support quantum-resistant algorithms from 2027; legacy phase-out by 2030 |
| US federal high-value systems | Key establishment by 31 December 2030; signatures by 31 December 2031 |
| NIST standards | Quantum-vulnerable algorithms deprecated and removed by 2035 |
| UK | Discovery and planning by 2028; highest-priority migration by 2031; full migration by 2035 |

For national security systems, the immediate ask is CNSA 2.0: make it the priority now, require it in new purchases, inventory where public-key cryptography and firmware validation are used, and track what remains vulnerable. The advisory also points to TLS 1.3 with post-quantum settings where available, certificate authorities that can issue the new algorithms, and isolation for systems that cannot move yet.

## The hop that is still classical

| Hop or property | What it protects | Common state |
|---|---|---|
| Browser to CDN edge | The visitor's session | Often hybrid PQ |
| Edge to origin | Your application connection | Often classical |
| Certificate signature | Identity and trust | Often classical |
| Data at rest | Stored records and backups | Separate project |

A CDN can terminate TLS with PQ key exchange and then open a classical connection to your origin. The visitor sees a strong session; the origin hop does not get the same property. That is why testing only the public hostname can mislead you.

## Test the hop you control

1. Pick a service that carries long-lived data.
2. Run `quantum` against the origin or the public hostname, from an agent with PQ support.
3. Run `quantumcert` for the certificate property.
4. Record the result, the agent and the date.
5. Repeat for the certificate chain and the client trust store.

A classical result is not proof that the server cannot support PQ. It means the tested connection did not negotiate it with that agent. Change the agent or the library set before drawing a conclusion.

## A migration order that holds

- Inventory the services and the data lifetime.
- Prioritise long-lived, high-value traffic.
- Turn on hybrid key exchange at the edge and the origin.
- Plan the certificate and trust-store change separately.
- Keep a classical fallback and a rollback path.
- Re-test after every library, certificate or CDN change.

## What not to claim

Do not call a service "quantum-safe" because one check passed. Say what was tested: "the connection negotiated a PQ key exchange from this agent on this date." Do not say ML-KEM is broken, and do not imply that a TLS check covers data at rest or QKD.

## Limits

- A check covers one target, one port and one agent.
- The result depends on the agent's algorithm set.
- Key exchange and certificate signatures are separate.
- No data-at-rest, code-signing or QKD coverage.
- A classical result is not proof of incapability.

## Next step

For the migration method, read [preparing for post-quantum cryptography: a practical guide](https://blog.readyforquantum.com/posts/preparingforpostquantumcryptographyapracticalguide/). To test your origin, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=pqc&utm_content=thepqcgapbrowsersarereadyoriginsarenot).
