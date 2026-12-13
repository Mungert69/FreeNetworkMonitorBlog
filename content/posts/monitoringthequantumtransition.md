---
title: "Monitoring the quantum transition: TLS checks that help"
date: 2025-08-03T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/monitoringthequantumtransition-P0F0821OOV.jpg
categories: ["Post-Quantum Security", "TLS and Encryption"]
featured: false
draft: false
questions:
  - "What can a quantum check show?"
  - "How do I add a PQ check?"
  - "How do I read the result?"
  - "How do I update a host?"
  - "Can I report the estate?"
answers:
  - "You can check whether a service negotiates a post-quantum key exchange and whether its certificate presents the tested PQ property. That is evidence for a TLS migration, not a measure of the whole organisation. Inventory, prioritisation and rollback still decide the transition."
  - "Add a host with the `quantum` endpoint for recurring key-exchange checks, or `quantumcert` for the certificate. Choose an agent whose library set can offer PQ algorithms. The check records what that agent negotiated with that service at that time. Use the same target and port on the comparison."
  - "Read the negotiation outcome for the tested connection. A classical result means no PQ key exchange was negotiated with that agent. It does not prove the server lacks PQ support, and it says nothing about data at rest or other ports."
  - "Edit the host to the endpoint that matches the new question, change the agent if the client library set changed, or add a second host so you keep the old history. Confirm with `get_host_data`. A change in the client can change the result."
  - "Use `get_host_list` to see which hosts use `quantum` or `quantumcert`, and `get_host_data` with the alert flag for failures. That is an inventory of checks, not a full cryptographic inventory of every service, certificate or key. It does not prove unrelated services are ready."
---
The quantum transition is a migration, not a switch. You inventory services, decide which need PQ protection first, test what each one negotiates, and keep a rollback path. Monitoring supports that with two TLS checks and a clear boundary.

**In Ready for Quantum**, `quantum` tests PQ key exchange and `quantumcert` inspects certificate properties. Add a host with the endpoint, or use the Quantum expert for a one-off. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Current standards

| Standard | Role |
|---|---|
| ML-KEM (FIPS 203) | Key encapsulation |
| ML-DSA (FIPS 204) | Digital signature |
| SLH-DSA (FIPS 205) | Stateless hash-based signature |
| HQC | Selected backup KEM |

Old candidate names such as Kyber, Dilithium, Rainbow and SIKE are not current guidance. Use the standardised names.

## Key exchange and certificate are different

- **PQ key exchange** protects how the connection agrees a shared secret.
- **PQ certificate** uses a PQ or hybrid signature or key property.
- A server can support one without the other.

That is why there are two endpoints. Test the property you actually care about.

## Add the check

> Add `example.com` on the `quantum` endpoint from the EU agent, with alerts to the verified address.

Use `quantumcert` for the certificate question. Choose an agent whose library set can offer PQ algorithms; the result is what that client negotiated, not a theoretical capability.

## Read the result

| Result | Meaning | What it does not mean |
|---|---|---|
| PQ key exchange negotiated | The tested connection used a PQ or hybrid exchange | Every port or client will |
| Classical exchange | No PQ exchange with this agent | The server cannot support PQ |
| Certificate property present | The tested certificate has the property | All certificates in the estate do |
| Check failed | The connection or inspection failed | The service is insecure |

Keep the agent and the date with the result. A client library update can change the outcome.

## Migrate in order

1. Inventory the services that carry sensitive or long-lived data.
2. Prioritise by exposure and data lifetime.
3. Test key exchange and certificate separately.
4. Prefer hybrid where the stack supports it, and keep a classical fallback.
5. Record the result, the agent and the date.
6. Re-test after a library or configuration change.

Crypto agility matters as much as the algorithm: you need to inventory, prioritise and roll back.

## What it does not cover

- QKD optics, QBER, photon detection or optical loss.
- Data at rest or key storage.
- Every service, port or certificate in the estate.
- A guarantee that the organisation is "quantum-safe".
- A migration plan or a compliance opinion.

The checks test TLS. They do not monitor QKD.

## Limits

- A result depends on the selected agent and its algorithm set.
- Key exchange and certificate are separate properties.
- A single check covers one target and port.
- A classical result is not proof that PQ is unavailable.
- Standards and library support change; re-test.

## Next step

For the endpoint choice, read [add and edit a host: the assistant workflow](https://blog.readyforquantum.com/posts/howtoaddandedithostswiththeassistant/). To test a service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=monitoringthequantumtransition).
