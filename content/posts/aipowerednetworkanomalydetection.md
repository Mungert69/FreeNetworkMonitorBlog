---
title: "Network anomaly detection: signals and false positives"
date: 2025-07-10T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AIPoweredNetworkAnomalyDetection-A1MPIN1NGL.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "What counts as an anomaly?"
  - "How is it flagged?"
  - "What causes false positives?"
  - "How do I tune it?"
  - "What are the limits?"
answers:
  - "A change from the recent baseline for the same target, agent and period. It can be a latency jump, a failure cluster, a content change or an unusual certificate state. The definition depends on what the check measures. Define it before you look at the chart."
  - "The predictive pipeline analyses latency windows for change and spike patterns, with ML.NET and an optional TimesFM verifier. It raises a flag; it does not prove a cause. Measurement limits flag values outside a range separately. It is a prompt for investigation, not a diagnosis."
  - "A deploy, a backup, a CDN shift, a route change or a noisy check. A baseline that includes an unusual event also produces false flags. A short history makes normal look abnormal. Each one needs a different response. That context decides the response."
  - "Keep a known-events log, compare another location, and adjust the check rather than the narrative. Use `edit_host` for timeout or limits, and confirm with `get_host_list`. Do not tune from one point. Tune from a pattern, not a single reading. Change one property and re-check."
  - "A flag is evidence about one target from one agent. It cannot see internal traffic or intent. It is not calibrated for every metric, and a quiet period is not proof of health. Use it with host and traffic evidence."
---
An anomaly is a difference, not a verdict. The useful question is not "did the number move?" but "did it move for a reason we can explain?" Monitoring gives you the movement and the history; context gives it meaning.

**In Ready for Quantum**, the chart shows the series, the predictive pipeline flags change and spikes, and `get_host_data` returns the result. Start with the [chart guide](https://readyforquantum.com/docs/charts/) and the [alerts guide](https://readyforquantum.com/docs/alerts/).

## Signals

| Signal | Typical cause |
|---|---|
| Latency jump | Load, route, upstream, deploy |
| Failure cluster | Service down, DNS, TLS, firewall |
| Content change | Release, CMS edit, defacement |
| Certificate change | Renewal, misconfiguration |
| Gap | Agent offline, host disabled |

## A triage sequence

1. Confirm the host, agent and time.
2. Read the chart, not the single point.
3. Check the known-events log.
4. Compare from another agent.
5. Run one scoped diagnostic.
6. Decide and record.

## Reduce noise

- Exclude known maintenance windows from the baseline.
- Use a limit only where a safe range exists.
- Compare like with like: same endpoint, same agent.
- Retire checks that no longer answer a question.
- Review false flags and fix the check, not the graph.

## Limits

- Predictive flags are not guarantees.
- A check covers one target from one agent.
- No packet or process inspection.
- A quiet period can hide a problem.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the baseline method, read [network behaviour analysis: patterns and false positives](https://blog.readyforquantum.com/posts/networkbehavioranalysisidentifyingthreatsthroughpatterns/). To review an anomaly, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=aipowerednetworkanomalydetection).
