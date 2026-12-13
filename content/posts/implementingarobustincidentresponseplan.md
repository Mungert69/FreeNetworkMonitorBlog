---
title: "Incident response: a practical plan for small teams"
date: 2025-02-05T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/ImplementingARobustIncidentResponsePlan-KAS3UYTPF4.jpg
categories: ["Best Practices", "Compliance and Governance"]
featured: false
draft: false
questions:
  - "What are the phases?"
  - "What does monitoring do?"
  - "Who is on call?"
  - "What evidence do I keep?"
  - "What are the limits?"
answers:
  - "Prepare, detect, contain, eradicate, recover and learn. A small team can run this with a one-page plan, a contact list and a decision log. The value is in the decisions made before the incident, not in a long document nobody reads."
  - "It detects the service change that starts the investigation and stores the timeline. It does not contain or eradicate. Use alerts to trigger the plan, then use host, application and identity logs for the cause. It starts the response; it does not run it."
  - "Name a primary and a backup, and a decision owner for containment. For a small team, the same person may wear several hats, but the names and the escalation path must be explicit. Test the contact list. The names matter more than the titles."
  - "The alert, the timeline, the affected hosts, the actions taken, the evidence collected and the decisions. Keep it in one place. Do not copy personal data you do not need. Retain it for the agreed period. One place is better than five."
  - "A plan does not replace tooling or judgement. Monitoring covers configured checks only. A containment action can cause its own outage. Legal, privacy and customer communication need their own owners. A plan is a decision aid, not a guarantee of safety."
---
A response plan is a set of decisions made before the pressure arrives. It does not need to be long. It needs named people, a contact path, a containment authority and a place to record what happened.

**In Ready for Quantum**, alerts and host history start the timeline; the plan owns the response. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [compliance guide](https://readyforquantum.com/docs/compliance/).

## The six phases

| Phase | Question | Output |
|---|---|---|
| Prepare | Who decides, who calls? | Contact list and authority |
| Detect | What changed? | Alert and first timeline |
| Contain | How do we limit it? | Decision and action log |
| Eradicate | What is the cause? | Fix and verification |
| Recover | Is it stable? | Service restored and watched |
| Learn | What do we change? | Actions with owners |

## A one-page plan

1. Name the incident owner and backup.
2. List the escalation contacts.
3. Define who can isolate or stop a service.
4. Name the evidence location.
5. Set the communication owner.
6. Schedule a review after every incident.

## Where monitoring fits

It gives you the first signal and the service timeline. It does not tell you the cause inside the host. Use application, identity and network logs for that.

## Evidence

Keep the alert, the timeline, the affected hosts, the actions and the decisions. Minimise personal data. Store it securely and retain it for the agreed period.

## Limits

- A plan is not automation.
- Monitoring covers configured checks.
- Containment can cause an outage.
- Legal and privacy need their own owners.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the detection boundary, read [threat detection and response: where monitoring fits](https://blog.readyforquantum.com/posts/deployingaifornetworkthreatdetectionandresponse/). To set up the first alert, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=implementingarobustincidentresponseplan).
