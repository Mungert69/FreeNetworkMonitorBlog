---
title: "APTs: what monitoring can and cannot detect"
date: 2025-01-27T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/AdvancedPersistentThreatsAptsDetectionAndMitigationStrategies-P96CS1LY6N.jpg
categories: ["Cybersecurity"]
featured: false
draft: false
questions:
  - "What is an APT?"
  - "Why is it hard to detect?"
  - "What can monitoring see?"
  - "What else do I need?"
  - "What are the limits?"
answers:
  - "A prolonged, targeted intrusion that uses multiple techniques and tries to stay hidden. It is not a single exploit. The goal is usually access, data or disruption over time, with careful movement and cleanup. It is a campaign, not a single event."
  - "It avoids noisy scans, uses valid accounts and lives off the land. A single service check rarely sees it. Detection needs host behaviour, identity events, network flows and log correlation over weeks. That is why a single signal is weak."
  - "A changed page, a new certificate, a DNS move, an unexpected port or a service that stopped answering. Those are edge changes. They can be a clue, but they do not prove an intrusion. They are clues, not conclusions about intent."
  - "EDR for host behaviour, identity logging for sign-ins, network detection for flows, a SIEM for correlation and threat intelligence for context. Use each for its own data and keep the timeline shared. Monitoring is one input, not the detection system."
  - "A check covers one target from one agent. It cannot see process behaviour, lateral movement or encrypted payloads. A clean edge is not a clean host or a closed incident. A clean result is not proof that no intrusion occurred."
---
An advanced persistent threat is defined by patience and stealth, not by a single signature. That makes it a poor fit for any one tool. Monitoring can show an edge change; it cannot tell you what ran inside the host.

**In Ready for Quantum**, `https`, `nmap`, `dns` and `sitehash` provide edge signals. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## Why APTs evade simple checks

- They use valid accounts, not malware alone.
- They move slowly and avoid noisy scans.
- They live off the land with built-in tools.
- They encrypt or blend their traffic.
- They target the identity and the supply chain.

## Edge signals

| Signal | Possible meaning |
|---|---|
| Content change | Defacement, web shell, release |
| New port | A service or a backdoor |
| DNS change | Hijack or migration |
| Certificate change | Renewal or interception |
| Availability drop | Outage or takedown |

None of these is proof. Each is a reason to investigate.

## What detection needs

- Host behaviour and process trees.
- Identity sign-ins and privilege changes.
- Network flows and DNS queries.
- Log correlation over time.
- Threat intelligence for context.

## Limits

- No packet or process inspection.
- No lateral-movement visibility.
- A clean check is not proof of safety.
- Attribution needs more than an edge signal.
- Authorization always applies.

## Next step

For the detection boundary, read [intrusion detection and monitoring: roles and limits](https://blog.readyforquantum.com/posts/aiandthefutureofintrusiondetectionsystems/). To check an edge service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=advancedpersistentthreatsaptsdetectionandmitigationstrategies).
