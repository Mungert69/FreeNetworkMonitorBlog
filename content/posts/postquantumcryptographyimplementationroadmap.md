---
title: Post-quantum cryptography implementation roadmap
date: 2025-05-19T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/PostQuantumCryptographyImplementationRoadmap-ZP2GOJQUDR.jpg
categories: ["Post-Quantum Security", "Best Practices"]
featured: false
draft: false
questions:
  - "Why is post-quantum cryptography necessary?"
  - "What is the first step in a PQC roadmap?"
  - "What is the difference between PQ key exchange and a PQ certificate?"
  - "Does a successful quantum check mean we are quantum-safe?"
  - "How do we keep PQC readiness current?"
answers:
  - "RSA and elliptic-curve cryptography depend on problems that Shor's algorithm could solve on a sufficiently capable quantum computer. Data with a long confidentiality life can be recorded now and decrypted later. Symmetric cryptography and hashes are less directly affected, but certificates, key exchange, libraries, hardware and procurement still need a planned migration."
  - "Build a cryptographic inventory. Record public and private services, ports, protocols, certificate types, TLS libraries, owners and data lifetimes. Then test what each service actually negotiates. An inventory without a test is a list of assumptions; a test without an inventory leaves gaps you never checked."
  - "They are separate properties. The `quantum` endpoint tests whether the connection can negotiate the tested post-quantum key exchange. `quantumcert` inspects the certificate for the tested post-quantum or hybrid signature/key property. A service can support one without the other, so a pass on one is not evidence for the other."
  - "No. A successful check establishes the tested property for that service, port, agent and algorithm set. It does not certify every port, application or cryptographic dependency in the organisation. Treat it as evidence about one tested connection, not as a blanket assurance."
  - "Add recurring `quantum` and `quantumcert` hosts for the services that matter, then use charts and alerts to watch for changes. Re-test after certificate renewals, library upgrades, load-balancer changes and new deployments. Review the inventory quarterly and when a vendor changes its PQC support."
---
A post-quantum cryptography roadmap is an inventory and testing programme, not a single upgrade. You need to find where RSA and ECC are used, test what each service actually negotiates, prioritise the data that must stay confidential, and keep checking as libraries and certificates change. This guide gives a practical sequence you can start with one service.

**In Ready for Quantum**, the `quantum` endpoint tests recurring PQ key exchange and `quantumcert` inspects certificate properties; the Quantum expert provides the on-demand equivalents plus port scanning and algorithm information. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/) for the two properties and how to read them.

## Why the migration is urgent before a quantum computer exists

Most of the public-key cryptography in use today depends on RSA or elliptic-curve mathematics. A sufficiently capable quantum computer running Shor's algorithm could break those schemes. Symmetric cryptography and hashes are less directly affected, but the migration still touches certificates, key exchange, libraries, hardware, procurement and third parties.

Harvest now, decrypt later makes the risk present rather than theoretical. An attacker can record encrypted traffic today and decrypt it later if the public-key exchange is broken. If a dataset must stay confidential for ten years, the migration window is not ten years away.

NIST has published the first post-quantum standards, including ML-KEM for key encapsulation and ML-DSA and SLH-DSA for signatures. Standards reduce uncertainty, but they do not migrate a service. You still need to know which libraries, certificates and protocols are in use, and what each endpoint can negotiate.

## Key exchange and certificate are different jobs

A TLS connection uses two cryptographic jobs. Key exchange establishes a shared secret for the connection. Certificate signatures authenticate the server's public key and identity. Post-quantum migration has to address both, and a service can support one without the other.

| Check | What it establishes | What it does not establish |
|---|---|---|
| `quantum` | The service and agent negotiated the tested PQ/hybrid key exchange group | The certificate is post-quantum; every port or protocol supports it |
| `quantumcert` | The certificate uses the tested PQ/hybrid signature or key property | The connection negotiates a PQ key exchange; the service is fully migrated |

Run both when you need a complete picture. Read the returned status and diagnostic text; a failed negotiation can reflect configuration, reachability or an unsupported algorithm rather than a single insecure verdict. A failure is a fact about the tested property, not automatically a vulnerability.

## Step 1: build a cryptographic inventory

The inventory is the backbone of the roadmap. Start with the services you can name, then add the ones you discover. For each asset, record enough to decide what to test and who owns the fix.

| Asset | What to record | Why it matters |
|---|---|---|
| Public endpoints | Hostname, port, TLS terminator, certificate issuer and expiry | External exposure and certificate ownership |
| Internal services | Service, protocol, owner, agent reachability | Private services need a local agent |
| TLS libraries | Stack, OpenSSL/provider version, PQ support | Determines what the agent and service can negotiate |
| Certificates | Key type, signature algorithm, chain, renewal owner | Separate from key exchange |
| Long-lived data | Retention, sensitivity, legal hold | Harvest-now risk |
| Third parties | Vendor PQC statements, contract dates | Dependency you do not control |

Ask the assistant to delegate to the Quantum expert with `call_quantum_expert`; the expert uses `scan_quantum_ports` and `get_quantum_algorithm_info` to discover services and explain algorithm metadata. Metadata tells you what an algorithm is; it does not prove that the service or agent can negotiate it at runtime. That is what the `quantum` and `quantumcert` checks are for.

## Step 2: classify data and exposure

Not every service deserves the same priority. Classify by how long the data must stay confidential, how exposed the service is, and how hard the migration is. A public login service with long-lived session data is a different case from an internal dashboard with a one-hour cache.

Ask four questions for each service:

1. What data crosses this connection, and how long must it stay secret?
2. Is the service reachable from the internet, a partner network or only an internal segment?
3. Who owns the TLS terminator, the certificate and the library upgrade?
4. What breaks if the service is unavailable during a migration window?

The answers give you a defensible order. They also expose the services you cannot test yet because no agent can reach them.

## Step 3: test the tested property

For a recurring check, add a host with the service address, the `quantum` endpoint and the TLS port, then choose the monitor location. Add a second host with `quantumcert` for the certificate property. The available algorithm set belongs to the agent, not just the website; a desktop agent and an ESP32 do not have the same coverage.

For an immediate investigation, ask the Quantum expert to test the service from a chosen agent. A useful prompt is:

> Using my selected agent, test the post-quantum TLS key exchange on `example.com` port 443, then inspect the certificate. Explain the difference between the two results.

The assistant should return the function result, target and agent. A suggested command is not evidence that the check ran. If the result is a failure, read the diagnostic text before changing a certificate or a library.

## Step 4: prioritise and sequence

Use the inventory, the data classification and the test results to build a sequence. A simple priority matrix is enough to start.

| Priority | Criteria | First action |
|---|---|---|
| 1 | Long-lived confidential data and external exposure | Test key exchange and certificate; plan hybrid deployment |
| 2 | Critical service with a short data lifetime | Test; schedule with the next certificate renewal |
| 3 | Internal or legacy service | Inventory, isolate and plan replacement |
| 4 | No PQ dependency | Document the reason and review later |

Do not start with the easiest service just because it is easy. Start with the service where a failure would matter most and where you can actually change the terminator or library. A successful pilot on a representative service is more useful than a broad scan with no owner.

## Step 5: deploy hybrid and keep a rollback

Hybrid schemes combine classical and post-quantum algorithms during the transition. They let you gain PQ protection without requiring every peer to support the new algorithm immediately. The trade-offs are larger keys, more handshake data, performance changes and interoperability work.

Plan the rollout in phases: a pilot service, a representative group, then the wider estate. Keep a rollback path and a rollback owner. Test the certificate chain after the change, not just the key exchange. A service can negotiate a PQ group while still presenting a classical certificate, or the reverse.

Crypto agility matters as much as the algorithm. Record how the library is upgraded, how certificates are renewed, how the load balancer is configured and who can roll back. An organisation that cannot change its TLS stack quickly will struggle again at the next algorithm change.

## Step 6: make it recurring

A one-off scan is a snapshot. Add `quantum` and `quantumcert` hosts for the services that matter, then use the chart and alerts to watch for changes. A certificate close to expiry is a separate condition from a PQ property; the `https` endpoint treats a certificate within seven days of expiry as a failed check, while `quantumcert` inspects the PQ property.

Recurring checks catch the changes that a project plan misses: a certificate renewal that reverts to a classical signature, a library upgrade that removes a group, a load balancer that terminates TLS somewhere else. Review the results after every change window, not only on a quarterly calendar.

## Step 7: evidence and governance

The platform produces evidence: test results, charts, reports and timestamps. It does not certify compliance. Map each control to the evidence you actually have, and do not claim GDPR compliance, PCI certification or a completed migration based on a single check.

Keep the inventory, the test results and the migration decisions together. An auditor or a customer will ask which service was tested, from which agent, on which date, and what the result meant. A screenshot without the target and agent is weak evidence; a recurring host with history is stronger.

## Common failure modes

- Treating a single successful check as an organisation-wide certification.
- Conflating PQ key exchange with a PQ certificate.
- Testing only public websites and ignoring private services.
- Assuming every agent supports the same algorithms.
- Forgetting certificate renewals, load balancers and third parties.
- Running a one-off scan and never checking again.
- Claiming a migration is complete before the old algorithms are removed.

## A 90-day starting plan

| Weeks | Focus | Output |
|---|---|---|
| 1–2 | Name the critical services and owners | First inventory |
| 3–4 | Test key exchange and certificate for the top services | Pass/fail with agent and date |
| 5–6 | Classify data lifetime and exposure | Priority order |
| 7–8 | Pilot hybrid on one representative service | Working pilot and rollback |
| 9–10 | Add recurring checks and alerts | History and notification path |
| 11–12 | Review results and update the plan | Next quarter's sequence |

The plan is deliberately small. A roadmap that starts with every service and every algorithm usually stalls; a roadmap that starts with ten services and a recurring check gets maintained.

## Limitations

- The result applies to the tested service, port, agent and algorithm set.
- The agent's available algorithms depend on its libraries and configuration.
- ESP32 uses a limited compiled set of key-exchange groups and bounded port scanning.
- A PQ key exchange does not make the certificate PQ, and a PQ certificate does not prove a PQ key exchange.
- Application code, stored data, VPNs, email, code signing and third parties are outside this check.
- The platform does not certify compliance or guarantee that no other cryptographic dependency exists.

## Verify and next step

Pick one service, add the `quantum` and `quantumcert` hosts, and record the first result with the agent and date. Then read [how to test post-quantum TLS on your website](https://blog.readyforquantum.com/posts/preparingforquantumcomputingthreats/) for the check-level interpretation before you expand the inventory.

If you need to compare agent coverage or plan limits, read the [platform guide](https://readyforquantum.com/docs/platforms/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/), then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=postquantumcryptographyimplementationroadmap).
