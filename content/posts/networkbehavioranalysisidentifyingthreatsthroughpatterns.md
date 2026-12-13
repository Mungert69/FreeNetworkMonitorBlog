---
title: "Network behaviour analysis: patterns and false positives"
date: 2024-09-11T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NetworkBehaviorAnalysisIdentifyingThreatsThroughPatterns-4KZY01IUYS.jpg
categories: ["Cybersecurity", "Reports and Data Analysis"]
featured: false
draft: false
questions:
  - "What is behaviour analysis?"
  - "What baseline do I need?"
  - "Why so many false positives?"
  - "Does AI remove them?"
  - "What are the limits?"
answers:
  - "It compares current activity with a learned or declared baseline and flags the difference. In monitoring, that means response time, failures, content or exposure changing against the recent norm. It is not a full behavioural model of users or processes."
  - "A stable period that represents normal: same service, same agent, same time of day and same release. Without that, a deploy, a backup or a regional route change looks like an anomaly. Record known events so you can explain them."
  - "A baseline is incomplete, a check is noisy, or a legitimate change looks unusual. Deploys, autoscaling, CDN shifts and maintenance windows all move the numbers. A flag is a question, not a conclusion. A flag is a question, and a question needs context."
  - "No. The predictive pipeline can reduce noise with change and spike gates, but it cannot know your release calendar. Human context is still required. Treat the flag as a reason to look, not a diagnosis. The pipeline flags patterns; it does not know your calendar."
  - "A pattern is evidence about one target from one agent. It does not prove intent or compromise. It cannot see internal traffic, and it is not calibrated for every metric or BLE unit. Always keep the limitation with the result."
---
Behaviour analysis is useful when it is honest about its baseline. A pattern is a difference from normal. Whether that difference is a threat depends on context the check does not have: a deploy, a backup, a route change or an attack.

**In Ready for Quantum**, the chart shows the pattern and the predictive pipeline flags unusual latency change and spikes. Start with the [chart guide](https://readyforquantum.com/docs/charts/) and the [alerts guide](https://readyforquantum.com/docs/alerts/).

## A usable baseline

| Element | Why it matters |
|---|---|
| Same service | A different endpoint has a different shape |
| Same agent | Location changes latency |
| Same period | Time of day affects load |
| Known events | Deploys and backups explain spikes |
| Enough history | One day is not a baseline |

## Reading a flag

1. Check the time and the agent.
2. Compare with the previous period.
3. Check for a deploy, backup or maintenance event.
4. Compare the same target from another location.
5. Decide whether the change is explained.

## Why false positives happen

- The baseline includes a one-off event.
- A release changes the response profile.
- A CDN or route shifts traffic.
- The check is too sensitive for the service.
- A gap is mistaken for a failure.

## What AI does and does not do

It can spot a change and spike pattern faster than a person watching a chart. It cannot know that Tuesday is patch night. Keep the release calendar and the incident record beside the graph.

## Limits

- One target, one agent, one baseline.
- No packet or process inspection.
- Predictive flags are not guarantees.
- A quiet period can still hide a problem.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For anomaly investigation, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To review a baseline, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=analytics&utm_content=networkbehavioranalysisidentifyingthreatsthroughpatterns).
