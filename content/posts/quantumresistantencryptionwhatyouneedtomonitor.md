---
title: "Post-quantum encryption: what to monitor"
date: 2025-05-08T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumResistantEncryptionWhatYouNeedToMonitor-F1ASV08OYL.jpg
categories: ["Post-Quantum Security", "TLS and Encryption"]
featured: false
draft: false
questions:
  - "What should I monitor?"
  - "How often?"
  - "What about signatures?"
  - "How do I report it?"
  - "What are the limits?"
answers:
  - "The TLS key exchange and the certificate signature on the services that matter. Use `quantum` for the session and `quantumcert` for the certificate. Add OpenSSL when you need the protocol and chain detail. Track the agent's algorithm set with the result."
  - "Run `quantum` and `quantumcert` on a schedule that matches the change rate: daily or weekly for a public service, and after every library or certificate change. A one-off check is a baseline, not monitoring. Keep the cadence tied to change."
  - "Signatures are checked on the certificate, not the session. `quantumcert` looks for the tested property. The issuer, the chain and the client trust store decide whether the signature is accepted, so a server-side pass is not the whole story. Test the client too."
  - "Report the target, the check, the agent, the date and the result. Say 'PQ key exchange negotiated' or 'certificate property present', not 'quantum-safe'. A dashboard label should survive an audit. Do not turn evidence into a marketing slogan, and keep the agent visible."
  - "A check covers one connection and one agent's algorithm set. It does not cover data at rest, code signing or QKD. A classical result is not proof that PQ is unavailable. Always keep the boundary visible in the report you publish."
---
Monitoring the post-quantum transition means watching two properties and the client that tests them. It does not mean declaring an estate safe. The narrower claim is the one you can defend.

**In Ready for Quantum**, `quantum`, `quantumcert` and the chart cover the recurring view. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## The monitoring view

| Signal | Endpoint | Claim |
|---|---|---|
| PQ key exchange | `quantum` | The tested session negotiated it |
| PQ certificate property | `quantumcert` | The tested certificate has it |
| Protocol and chain | OpenSSL | The connection detail |
| History | Chart | The pattern over time |

## Schedule it

- Public service: daily or weekly.
- After a library upgrade: immediately.
- After a certificate change: immediately.
- During a migration: both old and new endpoints.

## Report it honestly

Use the check name and the result. "The tested connection negotiated a PQ key exchange from the EU agent" is evidence. "The service is quantum-safe" is not.

## What it does not cover

- Data at rest.
- Code signing and firmware.
- QKD optics.
- Every client or port.
- A migration plan.

## Limits

- One connection per check.
- Agent-dependent algorithms.
- A classical result is not proof of incapability.
- Standards change; re-test.
- Authorization always applies.

## Next step

For the migration guide, read [preparing for post-quantum cryptography: a practical guide](https://blog.readyforquantum.com/posts/preparingforpostquantumcryptographyapracticalguide/). To monitor a service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=quantumresistantencryptionwhatyouneedtomonitor).
