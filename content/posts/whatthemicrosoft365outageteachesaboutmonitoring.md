---
title: What the Microsoft 365 outage teaches about monitoring
date: 2026-12-04T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/EnsuringServerAvailabilityCombiningMonitoringAndDiagnostics-USRF08QQEQ.jpg
categories: ["Network Monitoring", "Alerts and Incident Response"]
featured: false
draft: false
questions:
  - "What actually happened?"
  - "Why did the status page lag?"
  - "What should I monitor?"
  - "How do I avoid alert storms?"
  - "What can monitoring not see?"
answers:
  - "Microsoft's preliminary report describes a latent cloud-gateway bug from July, exposed by a traffic shift during network maintenance, while the gateway fleet was already about 14% below optimal capacity. More than 80% of affected gateway servers froze, and restarts did not clear the queues."
  - "A provider status page is an aggregate and often updates after the first impact. It cannot tell you whether your tenant, region, DNS path or identity flow is affected. Your own checks from your own vantage point are the evidence for your users."
  - "Your dependencies: Microsoft 365 endpoints, DNS, TLS, identity and mail flow, plus the paths your staff use. Check from inside the network and from an external agent. Record the first failure and the recovery, not just the provider's summary. Include the agent."
  - "Group checks by the service they represent, give each group one owner and one runbook, and avoid duplicating the same ping under several names. A dependency-level alert is easier to triage than a hundred host alerts during a provider incident."
  - "An external check cannot see inside the provider's gateway, tenant configuration or identity logs. It can show that the path you use is failing. Pair it with the provider's incident updates and your own application logs. Keep the provider update beside it."
---

The Microsoft 365 outage on 12–13 November 2026 was not one broken server. It was three small failures that combined: a latent gateway bug from July, a traffic shift during routine maintenance, and a gateway fleet already about 14% below optimal capacity. More than 80% of the affected gateway servers froze, and restarting them did not clear the queues.

The monitoring lesson is simple and uncomfortable: the provider's status page is not your monitoring. It is an aggregate, it lags, and it cannot tell you whether your tenant, region, DNS path or identity flow is working for your users.

**In Ready for Quantum**, `https`, `dns`, `smtp` and `http` checks from a chosen agent show what your users actually reach. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The timeline that matters

| Time (UTC) | Event |
|---|---|
| 12 Nov, 16:20 | First impact begins |
| 12 Nov, evening | Traffic shift and capacity loss expose the bug |
| 13 Nov, 16:10 | Service restored, monitoring continues |
| 14 Nov | Additional monitoring through the weekend |

The exact minutes matter less than the shape: a latent defect, a change in traffic, and no headroom. That combination is not unique to Microsoft.

## Why the status page is not enough

A status page answers "is the service generally healthy?" It does not answer "can my staff sign in, resolve the tenant name and send mail right now?" Those are different questions, and only the second one belongs to you.

During a provider incident, your own checks give you:

- The first failure time from your vantage point.
- Whether the problem is regional, path-specific or tenant-specific.
- A recovery signal you can trust.
- Evidence for the incident record.

## What to monitor

| Dependency | Check | What it proves |
|---|---|---|
| Tenant DNS | `dns` | The name resolves from your path |
| Sign-in endpoint | `https` | TLS and HTTP response |
| Mail flow | `smtp` | The mail service answers |
| Public web apps | `https`/`http` | The app responds |
| Your own API | `https` | Your dependency chain works |

Add an external agent as well as an internal one. A provider outage can look different from inside a corporate network than from the public internet.

## Alert design for a provider incident

1. One alert per dependency, not per host.
2. A named owner and a one-page runbook.
3. A severity that reflects user impact, not the number of failed checks.
4. A suppression window for known provider maintenance.
5. A recovery check that confirms the user path, not just a ping.

## What monitoring cannot see

It cannot see inside the provider's gateway, your tenant configuration or your identity logs. It cannot prove that a failing service is the provider's fault. It can show that the path you depend on is broken, which is the fact you need to act.

## Limits

- A check covers one target from one agent.
- Provider status and your check can disagree; that is useful, not a bug.
- A clean external check does not prove the tenant is healthy.
- Alerts are email-based and latch until reset.
- Authorization always applies.

## Next step

For the dependency workflow, read [server availability: monitoring plus diagnostics](https://blog.readyforquantum.com/posts/ensuringserveravailabilitycombiningmonitoringanddiagnostics/). To add a dependency check, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=outage&utm_content=whatthemicrosoft365outageteachesaboutmonitoring).
