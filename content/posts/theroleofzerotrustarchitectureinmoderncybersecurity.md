---
title: "Zero trust and monitoring: where continuous checks fit"
date: 2025-01-12T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/TheRoleOfZeroTrustArchitectureInModernCybersecurity-RIOSL1ZLY3.jpg
categories: ["Cybersecurity"]
featured: false
draft: false
questions:
  - "What is zero trust?"
  - "What does zero trust require?"
  - "Where does monitoring fit?"
  - "Does monitoring make us zero trust?"
  - "How do I start?"
answers:
  - "Zero trust is a design principle: no user, device or service is trusted by default, and every access request is authenticated, authorized and encrypted. It is not a single product. It changes identity, device, network, data and monitoring controls together."
  - "It needs strong identity and access management, device posture, least-privilege access, segmentation, data protection and continuous monitoring. A policy engine and enforcement points decide access; logging and detection show what happened. Buying one tool does not deliver the model. Those controls are not interchangeable."
  - "Monitoring covers service availability, TLS and certificate state, DNS resolution, service drift and latency patterns. It provides evidence that a service was reachable and configured as expected from a chosen agent. It does not decide whether a user should access a resource."
  - "No. It supports the monitoring and evidence part of zero trust. It does not replace identity, device posture, micro-segmentation, a policy engine or a SIEM. A clean TLS check does not prove that access control is working. Keep the evidence separate from the access decision."
  - "Start with the services and certificates that carry sensitive access, add recurring `https` and `dns` checks, and keep the identity and segmentation work separate. Use the monitoring evidence in the zero-trust review; do not confuse it with the access decision."
---
Zero trust is a design principle, not a product: no user, device or service is trusted by default, and every access request is authenticated, authorized and encrypted. Monitoring supports that model by providing evidence about the services and certificates users reach. It does not replace identity, device posture or segmentation.

**In Ready for Quantum**, recurring `https` checks cover certificate trust and expiry, `dns` covers resolution and `rawconnect` or `icmp` covers reachability. The `quantum` and `quantumcert` endpoints cover PQ TLS properties. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [alert guide](https://readyforquantum.com/docs/alerts/).

## What zero trust actually requires

| Control | What it answers | Typical owner |
|---|---|---|
| Identity and access | Who is this, and what may they reach? | IAM / IdP |
| Device posture | Is the device healthy and managed? | Endpoint / MDM |
| Network segmentation | Can this workload talk to that one? | Network / cloud |
| Data protection | Is the data encrypted and classified? | Data / application |
| Policy and enforcement | Where is the decision enforced? | ZTNA / gateway |
| Monitoring and evidence | Did the service behave as expected? | Operations / security |

A zero-trust programme touches all six. A monitoring platform is one row, not the whole table.

## Where monitoring fits

- **Service availability:** is the access path reachable from the location that matters?
- **TLS:** is the certificate trusted, correctly named and not near expiry?
- **DNS:** does the name resolve from the selected agent?
- **Service drift:** did a port or service change on an exposed host?
- **PQ readiness:** does the tested service support the tested post-quantum property?

These are continuous-verification signals about the service, not about the user. They are useful evidence in a zero-trust review because they show that the endpoint a policy protects is actually the endpoint users reach.

## What monitoring does not do

- It does not authenticate a user or device.
- It does not enforce least-privilege access.
- It does not segment the network.
- It does not replace a policy engine, ZTNA gateway or SIEM.
- It does not prove that an access decision was correct.
- It does not guarantee that no threat exists.

Do not present a monitoring check as a zero-trust certification. The model is broader than the check.

## A practical split

| Question | Use |
|---|---|
| Should this user reach this app? | Identity, policy engine, ZTNA |
| Is the device compliant? | Endpoint / MDM |
| Can this workload reach that one? | Segmentation and firewall policy |
| Is the public endpoint reachable and correctly certified? | `https`, `dns`, `rawconnect` |
| Did the service or certificate change? | Recurring checks, chart, alerts |
| Is the TLS post-quantum ready? | `quantum`, `quantumcert` |

Keep the access decision and the service evidence separate. They answer different questions and have different owners.

## Continuous verification is more than ping

A ping tells you that a host answered. It does not tell you that the certificate is valid, the name resolves correctly or the service is the one users reach. Build the check set from the question:

- `https` for certificate trust and expiry.
- `dns` for resolution from the selected agent.
- `rawconnect` for TCP reachability when ICMP is blocked.
- `http` or `https` for the application response.
- `quantum` and `quantumcert` for PQ properties.
- `nmap` for service drift on an approved schedule.

Use a private agent for internal services. The location is part of the evidence.

## Limits

- Monitoring is not a ZTNA, IAM or segmentation product.
- A check covers the tested service, port and agent.
- A clean result does not prove that access control is correct.
- PQ checks are separate from identity and access.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the broader defense loop, read [proactive cyber defense: a monitoring-first approach](https://blog.readyforquantum.com/posts/proactivecyberdefensewithaidrivensecurityprotocols/). When you have a short list of access-critical services, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=security-operations&utm_content=theroleofzerotrustarchitectureinmoderncybersecurity).
