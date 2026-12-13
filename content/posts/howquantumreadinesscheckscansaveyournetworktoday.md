---
title: "Quantum readiness checks: a practical starting point"
date: 2025-04-01T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NetworkBehaviorAnalysisIdentifyingThreatsThroughPatterns-4KZY01IUYS.jpg
categories: ["Post-Quantum Security", "TLS and Encryption"]
featured: false
draft: false
questions:
  - "Where do I start?"
  - "What does the check test?"
  - "Key exchange or certificate?"
  - "How do I record it?"
  - "What are the limits?"
answers:
  - "Inventory the services that carry sensitive or long-lived data, then test the public TLS endpoint from an agent. Start with the highest-exposure service, not the whole estate. A readiness check is a scoped question, not a certification. Keep the first pass small."
  - "`quantum` tests whether the connection negotiates a post-quantum key exchange with the agent's available algorithms. `quantumcert` inspects the certificate for the tested PQ property. They answer different questions and can disagree. Read each result on its own terms and record the agent."
  - "Test both. A service can negotiate a PQ key exchange while presenting a classical certificate, or the reverse. A key exchange result says nothing about the signature on the certificate, and a certificate result says nothing about the session. That is why two checks exist."
  - "Keep the target, endpoint, agent, date and result. Record the algorithm set if you know it. A change in the client library can change the outcome, so the agent is part of the evidence. Keep it with the service record."
  - "A result depends on the selected agent and its library set. A classical result is not proof that the server cannot support PQ. The checks do not cover data at rest, QKD or every service. Keep the claim narrow and evidence-based."
---
Quantum readiness starts with a short list, not a big programme. Pick the services that matter, test the two TLS properties separately, and record what you saw. The result is evidence for a migration, not a badge.

**In Ready for Quantum**, `quantum` tests key exchange and `quantumcert` inspects the certificate. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The two checks

| Check | Question | Does not answer |
|---|---|---|
| `quantum` | Did the session negotiate PQ key exchange? | Certificate signature |
| `quantumcert` | Does the certificate have the tested PQ property? | Session key exchange |

A server can pass one and fail the other. Test both when both matter.

## A first pass

1. List the public services with long-lived data.
2. Add the top one on `quantum` from a nearby agent.
3. Add the same host on `quantumcert`.
4. Record the result, agent and date.
5. Repeat for the next service.

## Current standards

ML-KEM (FIPS 203) for key encapsulation, ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) for signatures. HQC is a selected backup KEM. Old candidate names are not current guidance.

## What the result means

- PQ key exchange negotiated: the tested session used it.
- Classical exchange: not with this agent.
- Certificate property present: the tested certificate has it.
- Check failed: the connection or inspection failed.

## Limits

- Depends on the agent's algorithm set.
- One target and port per check.
- Key exchange and certificate are separate.
- No QKD, data at rest or full-estate coverage.
- A classical result is not proof of incapability.

## Next step

For the threat context, read [quantum computing threats: is your encryption ready?](https://blog.readyforquantum.com/posts/quantumcomputingthreatsisyourencryptionready/). To test a service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=howquantumreadinesscheckscansaveyournetworktoday).
