---
title: Set up network alerts in five minutes
date: 2025-04-29T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/AIAndTheFutureOfIntrusionDetectionSystems-M67WCVW9PH.jpg
categories: ["Alerts and Incident Response", "Network Monitoring"]
featured: false
draft: false
questions:
  - "What are the five steps?"
  - "Why verify the email?"
  - "Which endpoint?"
  - "What triggers an alert?"
  - "How do I test it?"
answers:
  - "Pick the target and agent, add the host with an endpoint and email, verify the address, confirm the first result, then review the alert state. That is the whole loop. Most of the time goes into choosing what to watch, not into the setup."
  - "Email delivery requires a verified address and notifications enabled. An unverified address can leave you with a silent monitor and a false sense of coverage. Always check the verification message and the notification preference before you start relying on overnight alerts."
  - "Use `https` for a public service, `http` for a plain page, `icmp` for reachability, and `nmap` for a scoped port check. Match the endpoint to the question. A TLS service needs `https`, not `http` on 443. The wrong endpoint produces a failure that looks like an outage."
  - "Availability alerts follow the deployment's failure threshold; the default configuration requires five failed events, but it is configurable. Measurement limits are separate, and predictive alerts flag latency change and spikes. Do not assume a fixed failure count across deployments; that is a deployment setting."
  - "Stop the service briefly or point a test host at a closed port, confirm the failure appears, then restore it and reset the alert after verification. Do not test on a production service without a maintenance window, and record what you changed and when."
---
Five minutes is enough to start collecting results. It is not enough to design coverage. Add one host, verify the email, confirm the result, and then decide what else deserves a check.

**In Ready for Quantum**, `add_host` creates the monitor and `get_host_data` confirms it. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [getting-started guide](https://readyforquantum.com/docs/getting-started/).

## The five steps

1. Choose the target and the agent.
2. Add the host with the endpoint and email.
3. Verify the email address.
4. Read the first result.
5. Review the alert state.

## Choose the endpoint

| Target | Endpoint |
|---|---|
| Public website | `https` |
| Plain HTTP page | `http` |
| Host reachability | `icmp` |
| Specific port | `rawconnect` |
| Exposed services | `nmap` |

## What triggers an alert

- Availability: the deployment's failure threshold, not a universal count.
- Measurement: a successful reading outside the low/high range.
- Predictive: an unusual latency change or spike.

Alerts are email-based. A notification is sent once until reset, and monitor and predictive alerts reset separately.

## Test it safely

Use a test host or a maintenance window. A closed port or a stopped test service is enough to see the failure path. Reset the alert only after the condition is verified.

## Common mistakes

- Adding an `https` check to a host without TLS.
- Forgetting to verify the email.
- Treating a gap as a failure.
- Resetting an alert while the service is still down.
- Assuming the default failure count is universal.

## Limits

- The failure threshold is deployment configuration.
- Built-in alerts are email-based.
- A check covers one target from one agent.
- Predictive flags are not guarantees.
- A quiet period is not proof of health.

## Next step

For the alert lifecycle, read [low-configuration alerting: what is automatic](https://blog.readyforquantum.com/posts/noconfigurationalertinghowailearnsyournetwork/). To add the first host, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=the5minuteguidetosettingupaialertsnetworkalerts).
