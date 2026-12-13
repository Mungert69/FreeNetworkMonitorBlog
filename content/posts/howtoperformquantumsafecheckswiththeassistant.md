---
title: Run a post-quantum TLS check with the assistant
date: 2025-11-25T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/howtoperformquantumsafecheckswiththeassistant-TFW5466KTX.jpg
categories: ["Post-Quantum Security", "AI and Automation"]
featured: false
draft: false
questions:
  - "What do I need first?"
  - "Which endpoint?"
  - "How do I read it?"
  - "Why do two checks disagree?"
  - "What are the limits?"
answers:
  - "An authorised public target, an agent whose library set can offer PQ algorithms, and the question you want answered. Decide whether you are testing the session key exchange, the certificate, or both. The agent is part of the result. Write it down before you run."
  - "`quantum` for the session key exchange and `quantumcert` for the certificate. Add the host with the endpoint, or ask the Quantum expert for a one-off. Use `https` separately for trust and expiry. Keep the two endpoints and their claims separate."
  - "Read the negotiation outcome and the agent. A PQ key exchange means the tested session used it. A classical result means it did not with that agent. A certificate result is about the certificate, not the session. Keep each result on its own terms."
  - "They test different properties. A server can negotiate a PQ key exchange while presenting a classical certificate, or the reverse. That is expected, not a contradiction. Report them separately with the agent, and do not merge them into one status."
  - "One target, one port, one agent. A classical result is not proof that the server cannot support PQ. The checks do not cover QKD, data at rest or every client. Always keep the scope, the agent and the date in the record."
---
A post-quantum TLS check is two questions, not one. The assistant can run both, but the result is only useful if you keep them separate and record the agent.

**In Ready for Quantum**, the primary assistant adds a host or delegates a one-off to the Quantum expert. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## Before you run

- Confirm the target is yours or authorised.
- Choose an agent that can offer PQ algorithms.
- Decide: key exchange, certificate, or both.
- Note the port and the hostname.

## Add the check

> Add `example.com` on `quantum` from the EU agent, with alerts to the verified address.

For the certificate:

> Add the same host on `quantumcert`.

Use `https` as a separate check for trust and expiry.

## Read the result

| Result | Meaning |
|---|---|
| PQ key exchange negotiated | The tested session used it |
| Classical exchange | Not with this agent |
| Certificate property present | The tested certificate has it |
| Check failed | The connection or inspection failed |

## Why two checks disagree

They measure different things. Key exchange protects the session; the certificate signature proves identity. A service can be strong in one and classical in the other.

## Limits

- One target and port per check.
- Agent-dependent algorithms.
- No QKD or data-at-rest coverage.
- A classical result is not proof of incapability.
- Authorization always applies.

## Next step

For the transition, read [monitoring the quantum transition: TLS checks that help](https://blog.readyforquantum.com/posts/monitoringthequantumtransition/). To run a check, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=howtoperformquantumsafecheckswiththeassistant).
