---
title: "Threat detection and response: where monitoring fits"
date: 2024-10-20T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/DeployingAIForNetworkThreatDetectionAndResponse-DMC552CV4S.jpg
categories: ["Cybersecurity", "Network Monitoring"]
featured: false
draft: false
questions:
  - "What does monitoring detect?"
  - "Does it replace an IDS?"
  - "How do I investigate an alert?"
  - "Can it respond automatically?"
  - "What are the limits?"
answers:
  - "It detects changes in the services you configured: a failed check, a certificate near expiry, a new open port, a changed page or a broken DNS answer. That is availability and exposure evidence, not behavioural intrusion detection. It is a narrow but useful signal."
  - "No. An IDS inspects traffic or host activity for signatures and anomalies. The platform checks targets from an agent. It does not tap a span port, inspect packets or build a host process baseline, so it cannot replace an IDS or EDR."
  - "Confirm the host, endpoint and agent, then read the latest result and the chart. Use a scoped Nmap or OpenSSL check to test the exposed service. If the question is inside the host, use its own logs and EDR; the monitoring result only tells you the service changed."
  - "No. Alerts are notifications. The assistant runs tools on request and does not autonomously block, isolate or remediate. A response playbook is a process you run, optionally with a saved Connect or AgentFlow, not an automatic defender. Do not describe alerts as automatic defence."
  - "A check covers one target from one agent. It cannot see east-west traffic, process behaviour or encrypted payloads. A clean result is not proof that no intrusion occurred. Treat the result as evidence about the edge, not about the host."
---
Detection and response are different jobs. Monitoring tells you that a service changed or failed. It does not tell you who did it or what ran on the host. Treat the result as a trigger for investigation, not as a verdict.

**In Ready for Quantum**, `get_host_data` shows the latest result, `call_security_expert` delegates Nmap/OpenSSL, and alerts notify you. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## What a check can detect

| Signal | Meaning |
|---|---|
| Failed availability | The service did not answer as expected |
| Certificate change | Trust or expiry moved |
| New open port | The exposed surface changed |
| Content change | The page differs from the baseline |
| DNS change | The name resolves differently |

These are changes at the edge. They are useful, and they are not intrusion evidence.

## What needs another tool

- Packet-level signatures and protocol anomalies: an IDS.
- Process, file and registry behaviour: an EDR.
- Log correlation across systems: a SIEM.
- Identity and access anomalies: the identity provider.

Monitoring can tell you that a service is exposed or down. It cannot see the lateral movement inside the network.

## A response path

1. Verify the alert and the agent.
2. Read the chart to see when it started.
3. Run one scoped diagnostic.
4. Check the host and application logs.
5. Decide, act and record.
6. Reset the alert only after verification.

## Limits

- No packet capture or host telemetry.
- No automatic blocking or isolation.
- Alerts are email-based.
- A clean check is not proof of safety.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the investigation workflow, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To check an exposed service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=deployingaifornetworkthreatdetectionandresponse).
