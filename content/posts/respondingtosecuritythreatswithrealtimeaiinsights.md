---
title: "Security incidents: from alert to first action"
date: 2024-12-11T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/RespondingToSecurityThreatsWithRealTimeAIInsights-4YJ5LWW78O.jpg
categories: ["Alerts and Incident Response", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What is the first step?"
  - "How do I build a timeline?"
  - "What is the first action?"
  - "Who communicates?"
  - "What are the limits?"
answers:
  - "Verify the alert: confirm the host, endpoint, agent and time, and check whether the condition is real. A failed check can be an agent or a route. Do not contain a production service on the strength of one reading. Verify first."
  - "Use `get_host_data` for the latest result and a date range for the history. Add the alert time, the first failure and any change event. Keep the timeline in one place with timestamps and the agent that produced each result. Keep it simple."
  - "Contain if the impact is active and the scope is known; otherwise investigate first. The first action should be reversible. Record who approved it and what it changed. Do not reset the alert until the condition is verified. One action at a time."
  - "Name one communication owner. Customers, regulators and internal teams need different messages. Keep the facts separate from the speculation. Legal and privacy need their own owner. Name the owner, the channel and the cadence, and record every update in one place."
  - "Monitoring gives the first signal and the service timeline. It does not contain, eradicate or prove the cause. A timeline is not a root cause, and an alert is not an incident. A containment action can cause its own outage."
---
An incident starts with a signal and becomes a set of decisions. The first hour is about verification and scope, not about running every tool. A short, recorded timeline beats a dramatic response.

**In Ready for Quantum**, alerts and `get_host_data` build the service timeline; the response plan owns the decisions. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## The first hour

1. Verify the alert and the agent.
2. Record the first failure time.
3. Check the chart for the pattern.
4. Run one scoped diagnostic.
5. Scope the affected services.
6. Choose a reversible first action.
7. Record who approved it.

## Build the timeline

| Item | Source |
|---|---|
| First failure | Alert and chart |
| Latest status | `get_host_data` |
| Change event | Release or config log |
| Diagnostic | Nmap or OpenSSL output |
| Action | Decision log |

## Contain or investigate?

Contain when the impact is active and the scope is known. Investigate first when containment could destroy evidence or cause a wider outage. Either way, record the decision and the owner.

## Communicate

One owner, one channel, facts separated from speculation. Customers, regulators and internal teams need different messages. Do not promise a cause before you have one.

## Limits

- Monitoring is one signal.
- No automatic containment.
- A containment action can cause an outage.
- Legal and privacy need their own owners.
- Authorization always applies.

## Next step

For the plan, read [incident response: a practical plan for small teams](https://blog.readyforquantum.com/posts/implementingarobustincidentresponseplan/). To build a timeline, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=respondingtosecuritythreatswithrealtimeaiinsights).
