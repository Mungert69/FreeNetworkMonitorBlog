---
title: How to test post-quantum TLS on your website
date: 2025-07-13T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/PreparingForQuantumComputingThreats-N8F68BP34B.jpg
categories: ["Post-Quantum Security"]
featured: false
draft: false
questions:
  - "Does a successful quantum check mean my site is quantum-safe?"
  - "Why did the key exchange pass but the certificate check fail?"
  - "Which agent should run the check?"
  - "Can I monitor quantum readiness continuously?"
  - "Does the ESP32 support the same algorithms as my desktop agent?"
answers:
  - "No. A successful check establishes the tested property for that service, port, agent and algorithm set. It does not certify every port, application or cryptographic dependency in your organisation. Treat the result as evidence about one tested connection, not as a blanket assurance for the whole estate."
  - "They are different properties. `quantum` tests whether the connection can negotiate a post-quantum key exchange; `quantumcert` inspects the certificate for post-quantum or hybrid signature/key properties. A server can support one without the other, so a pass on one check is not evidence for the other. Run both when you need a complete picture."
  - "Use an agent that can reach the service and has the required post-quantum libraries. A public website can use an available service location; a private service needs a local agent. The available algorithm set belongs to the agent, not just the website."
  - "Yes. Add a host with the `quantum` endpoint for recurring key-exchange checks and another with `quantumcert` for certificate inspection. Use the chart and alerts to watch for changes. A one-off assistant test is a snapshot; recurring hosts give you history and a notification path when the tested property changes."
  - "No. ESP32 uses a limited compiled set of key-exchange groups and bounded port scanning. Do not interpret its result as a complete desktop scan or a test of every cryptographic dependency. Use a desktop agent when you need the fuller algorithm set, and state which agent produced any result you share."
---
A post-quantum TLS check answers a narrow question: can this service, from this agent, negotiate the tested post-quantum key exchange? It does not answer “is my organisation quantum-safe?”. This guide shows how to run the check, how to read the result, and how to keep watching.

**In Ready for Quantum**, the `quantum` endpoint performs the recurring key-exchange check and `quantumcert` inspects certificate properties. The Quantum expert provides the on-demand equivalents. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/) for the two properties and how to interpret them.

## What a post-quantum check actually tests

Most of the current web security model depends on RSA and elliptic-curve cryptography. A sufficiently capable quantum computer running Shor’s algorithm could break those public-key schemes. Symmetric cryptography and hashes are less directly affected, but the migration still touches certificates, key exchange, libraries, hardware and procurement.

“Harvest now, decrypt later” makes the risk present rather than theoretical for data that must stay confidential for years. An attacker can record encrypted traffic today and decrypt it later if the public-key exchange is broken.

A TLS connection uses two different cryptographic jobs:

- **Key exchange** establishes a shared secret for the connection.
- **Certificate signatures** authenticate the server’s public key and identity.

Post-quantum migration has to address both. A service can support a post-quantum key exchange while still presenting a classical certificate, or the reverse. That is why a single “quantum-safe” label is misleading.

## Key exchange vs certificate: two separate results

| Check | What it tests | What a pass means | What it does not mean |
|---|---|---|---|
| `quantum` | Post-quantum key exchange for the tested connection | The service and agent negotiated the tested PQ/hybrid group | The certificate is PQ; every port or protocol supports it |
| `quantumcert` | Certificate signature/key properties | The certificate uses the tested PQ/hybrid property | The connection negotiates a PQ key exchange; the service is fully migrated |

Run both when you need a complete picture. Read the returned status and diagnostic text; a failed negotiation can reflect configuration, reachability or an unsupported algorithm rather than a single “insecure” verdict.

## Prerequisites

- A Ready for Quantum account and a host you are authorised to test.
- An agent that can reach the service and has the required post-quantum libraries/providers.
- The service hostname and TLS port (usually 443).
- For a private service, a local agent on that network.

The available algorithm set depends on the selected agent, its bundled libraries and configuration. Catalogue information explains an algorithm; it does not mean the agent or server can negotiate every listed algorithm.

## Run the check

### 1. Choose the agent

Use an agent that can reach the target. A public website can use an available service location; a private service needs a local agent. The same address can produce a different result from a different location.

If you are unsure which endpoints an agent supports, ask the assistant to discover them or check [the endpoint reference](https://readyforquantum.com/docs/endpoints/).

### 2. Add a recurring key-exchange check

Create a host with:

- **Address:** your service hostname
- **Endpoint:** `quantum`
- **Port:** 443 (or your TLS port)
- **Monitor location:** the agent you chose

Enable and save the host. The check will run on the agent’s schedule.

### 3. Run an on-demand check

For an immediate investigation, ask the assistant to delegate to the Quantum expert with `call_quantum_expert` to test the service from the selected agent. A useful prompt is:

> Using my selected agent, test the post-quantum TLS key exchange on `example.com` port 443, then inspect the certificate. Explain the difference between the two results.

The assistant should return the function result, target and agent. A suggested command is not evidence that the check ran.

### 4. Read the result

- **Key exchange passes:** the tested connection negotiated the tested PQ/hybrid group.
- **Key exchange fails:** the server, agent, library or network may not support the tested group. Read the diagnostic text before changing anything.
- **Certificate passes:** the certificate uses the tested PQ/hybrid signature or key property.
- **Certificate fails:** the certificate is still classical for the tested property, or the inspection could not complete.

A failure is not automatically a vulnerability. It is a fact about the tested property.

## Make it recurring

A one-off check is a snapshot. Add both endpoints if you need ongoing coverage:

- `quantum` for key-exchange checks.
- `quantumcert` for certificate inspection.

Use the host chart to watch status over time and configure alerts for failed checks. A certificate that is close to expiry is a separate condition from a PQ property; the `https` endpoint treats a certificate within seven days of expiry as a failed check, while `quantumcert` inspects the PQ property.

## Limitations

- The result applies to the tested service, port, agent and algorithm set. It is not an organisation-wide certification.
- The agent’s available algorithms depend on its libraries and configuration. A desktop agent and an ESP32 do not have the same coverage.
- ESP32 uses a bounded compiled set of key-exchange groups and port scanning. Do not treat its result as a full desktop scan.
- A PQ key exchange does not make the certificate PQ, and a PQ certificate does not prove the connection negotiates a PQ group.
- Other cryptographic dependencies — application code, stored data, VPNs, email, code signing — are outside this check.

## Next step

Read the [quantum readiness guide](https://readyforquantum.com/docs/quantum/) for the two properties and the interpretation rules, then compare [the available agents](https://readyforquantum.com/docs/platforms/) before choosing where the check runs.

For the wider programme, see the [post-quantum cryptography implementation roadmap](https://blog.readyforquantum.com/posts/postquantumcryptographyimplementationroadmap/) to sequence inventory, testing and migration.

Compare current plans and host allowances on the [subscription page](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=how-to-test-pq-tls).
