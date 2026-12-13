---
title: "Predictive alerts: what the pipeline can flag"
date: 2025-05-13T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/HowAIPredictsNetworkAnomaliesBeforeTheyImpactUsers-3VO0BUC8YJ.jpg
categories: ["Alerts and Incident Response", "AI and Automation"]
featured: false
draft: false
questions:
  - "How does it work?"
  - "Does it predict an outage?"
  - "What causes a false flag?"
  - "How do I use a flag?"
  - "What are the limits?"
answers:
  - "The pipeline analyses latency windows for change and spike patterns, using ML.NET with an optional TimesFM verifier. It compares recent behaviour with the preceding baseline and raises an alert when the pattern matches. It does not forecast a specific failure time. It is a pattern, not a forecast."
  - "No. A flag says the recent pattern is unusual. It is a reason to look, not a guarantee that an outage will happen. The check history and the service context decide whether the flag matters. It is a prompt, not a prediction."
  - "A deploy, a backup, a CDN shift, a route change or a noisy check. A short baseline makes normal look abnormal. A flag during a known event is expected and should be explained, not suppressed blindly. Explain it; do not hide it."
  - "Confirm the host and agent, read the chart, check the change log, and run one scoped diagnostic. If the pattern is explained, record it. If not, investigate. Keep the agent and date visible, and reset a latched predictive alert only after verification."
  - "It is latency-oriented and not calibrated for BLE physical units. It does not see internal traffic or intent. A quiet period is not proof of health. Always keep the claim narrow and the evidence visible. Plan and retention limits apply."
---
A predictive alert is a pattern flag, not a prophecy. The pipeline looks for unusual latency change and spikes; the engineer decides whether the pattern is a problem. That division is what keeps the alert useful.

**In Ready for Quantum**, the pipeline runs inside the alert system; `reset_alerts` with `alert_type: predict` only clears a latched flag. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## What the pipeline sees

| Input | Use |
|---|---|
| Latency windows | Change and spike detection |
| Preceding baseline | What is normal for this series |
| Gates | Persistence and magnitude |
| Optional verifier | TimesFM cross-check |

## What a flag means

The recent behaviour differs from the baseline. It does not mean an outage is coming at a specific time. It means the series is worth a look.

## Triage a flag

1. Confirm the host, endpoint and agent.
2. Read the chart over a range.
3. Check the deploy and change log.
4. Compare another location.
5. Run one scoped diagnostic.
6. Record the explanation.

## Reduce false flags

- Keep a known-events log.
- Use a stable baseline.
- Compare like with like.
- Retire noisy checks.
- Do not tune from one point.

## Limits

- Latency-oriented, not BLE-calibrated.
- No packet or process inspection.
- A flag is not a guarantee.
- A quiet period is not proof of health.
- Plan and retention limits apply.

## Next step

For the anomaly method, read [network anomaly detection: signals and false positives](https://blog.readyforquantum.com/posts/aipowerednetworkanomalydetection/). To review a flag, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=howaipredictsnetworkanomaliesbeforetheyimpactusers).
