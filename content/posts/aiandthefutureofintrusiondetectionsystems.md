---
title: "Intrusion detection and monitoring: roles and limits"
date: 2024-10-29T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/AIAndTheFutureOfIntrusionDetectionSystems-M67WCVW9PH.jpg
categories: ["Cybersecurity", "Network Monitoring"]
featured: false
draft: false
questions:
  - "What does an IDS do?"
  - "Is monitoring an IDS?"
  - "Host or network IDS?"
  - "What should I monitor?"
  - "What are the limits?"
answers:
  - "An intrusion detection system inspects traffic or host activity for signatures, protocol anomalies or behaviour that suggests an attack. It produces its own alerts and needs tuning. It is a different data source from a scheduled service check. It is not the same as a scheduled check."
  - "No. The platform checks whether a target answers, what it returns and whether its certificate or content changed. It does not inspect packets, processes or user behaviour. Calling it an IDS overstates what the result proves. Keep the terms separate."
  - "A network IDS sees traffic at a tap or span port and is good at protocol and signature detection. A host IDS sees process, file and log activity. Most estates need both, plus a SIEM to correlate. Monitoring complements them at the service edge."
  - "Watch the services that matter: public HTTPS endpoints, internal APIs, DNS, mail and exposed ports. Add certificate expiry and content change where they answer a real question. Keep the set owned and reviewed. A focused set is easier to trust and to act on."
  - "A check covers one target from one agent. It cannot see east-west traffic, encrypted payloads or process behaviour. A clean check does not prove that no intrusion occurred. Pair it with traffic and host detection when the question is intrusion, and keep the evidence."
---
An IDS watches activity. Monitoring watches a target. Both produce alerts, but they answer different questions. Confusing them leads to either false confidence or unnecessary tooling.

**In Ready for Quantum**, `https`, `icmp`, `dns` and `nmap` cover the service edge. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [alerts guide](https://readyforquantum.com/docs/alerts/).

## The division of labour

| Layer | Typical tool | Question |
|---|---|---|
| Network traffic | NIDS | Is there hostile traffic? |
| Host activity | HIDS/EDR | Is there hostile behaviour? |
| Logs and identity | SIEM | Do events correlate? |
| Service edge | Monitoring | Is the service up, trusted and unchanged? |

The service edge is where users meet you. It is worth watching, and it is not the whole picture.

## What to monitor

- Public HTTPS endpoints and their certificates.
- Internal APIs that users depend on.
- DNS names that must resolve correctly.
- Mail services that must answer.
- Exposed ports that should not be open.
- Content that must not change silently.

## What an IDS adds

Packet inspection, protocol anomalies, signature matches and host behaviour. It can see an attack that never changes a status code. It also needs tuning and a response process.

## Limits

- No packet or process inspection.
- No east-west visibility.
- A clean check is not proof of safety.
- Alerts are email-based.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the response path, read [threat detection and response: where monitoring fits](https://blog.readyforquantum.com/posts/deployingaifornetworkthreatdetectionandresponse/). To watch an edge service, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=aiandthefutureofintrusiondetectionsystems).
