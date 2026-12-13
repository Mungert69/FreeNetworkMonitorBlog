---
title: "Predictive network alerts: signals, not forecasts"
date: 2025-04-26T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/TheRoleOfAIInManagingAndSecuringIotDevices-FSRU7KPGOF.jpg
categories: ["AI and Automation", "Alerts and Incident Response"]
featured: false
draft: false
questions:
  - "Does Ready for Quantum predict outages?"
  - "What data does the predictive pipeline use?"
  - "Is a predictive alert a tool call?"
  - "How do I investigate a predictive alert?"
  - "How do I reduce false predictive alerts?"
answers:
  - "No. It flags unusual latency behaviour for investigation; it does not guarantee that an outage will happen. The pipeline looks for change and spike patterns in the monitoring history. Treat a predictive alert as a prompt to inspect the chart, the agent and the service, not as a forecast."
  - "It uses latency windows from the host's monitoring history. ML.NET change and spike detectors use confidence, pre-train and adaptive windows; an optional secondary TimesFM verifier can be configured. It is not calibrated for BLE physical units such as volts, amps or temperature."
  - "No. The pipeline runs inside the alert system and writes a predictive status. The assistant can read the latest data with `get_host_data` and explain the chart, but it does not run a prediction tool. `reset_alerts` with `alert_type: predict` only clears a latched predictive alert."
  - "Start with the host and agent, then open the chart at the alert's time range. Compare the latency with the previous baseline, check for failed checks or gaps, and look for a recent deployment, certificate change or traffic change. A predictive alert does not identify the root cause."
  - "Keep a stable baseline, avoid noisy hosts and overly tight checks, and do not tune the pipeline to zero alerts. Combine predictive alerts with availability and measurement alerts; a latency signal without a failed check or limit breach is weaker evidence. Review after each change."
---
Predictive network alerts look for unusual latency behaviour in the monitoring history. They are a signal to investigate, not a forecast of an outage. Ready for Quantum runs the pipeline inside the alert system; the assistant can read the data and help you interpret it, but it does not run a prediction tool. This guide explains the mechanics and the limits.

**In Ready for Quantum**, the predictive pipeline analyses latency windows and writes a predictive status; the `get_host_data` result and the chart show what happened. Use `reset_alerts` with `alert_type: predict` to clear a latched predictive alert. Start with the [alert guide](https://readyforquantum.com/docs/alerts/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## What the pipeline does

The pipeline looks for two kinds of latency behaviour:

- **Change:** a sustained shift from the recent baseline.
- **Spike:** a short, unusual rise that stands out from the surrounding points.

ML.NET is the primary detector. It uses confidence settings, pre-train periods and adaptive windows, and a change score with gates that reduce single-point noise. An optional secondary TimesFM verifier can be configured as a second opinion. The exact settings are deployment and host configuration, not a universal formula.

The result is stored as a predictive status with the change result, spike result, alert flag, down count and sent flag. That status is part of the alert system, not a separate assistant action.

## What it does not do

- It does not guarantee that an outage will happen.
- It does not identify the root cause.
- It does not analyse BLE physical units such as volts, amps or temperature.
- It does not replace an availability check or a measurement limit.
- It does not run as an assistant tool call.
- It does not act autonomously or repair the service.

A predictive alert on a sensor host is not a prediction about the battery or the room. The pipeline is latency-oriented; use the sensor's own measurement limits for physical values.

## How to read a predictive alert

| What you see | What it suggests | First check |
|---|---|---|
| A change alert | The latency baseline moved | Chart range, recent deployment, traffic change |
| A spike alert | A short unusual rise | The exact points, the agent and the service |
| A predictive alert with failed checks | The service may already be degraded | Availability failure and error text |
| A predictive alert with no failure | A latency pattern only | Whether the pattern is normal for this host |

The alert is a prompt, not a conclusion. Read it with the failure arrows, the gaps and the current limit markers.

## How to investigate

1. Confirm the host, endpoint and agent that produced the reading.
2. Open the chart at the alert's time range, not only the last hour.
3. Compare the latency with the previous baseline and with another location.
4. Check for failed checks, gaps or a certificate change.
5. Look for a recent deployment, configuration change or traffic event.
6. Decide whether the pattern is expected; if it is, record why.
7. Reset the predictive alert only after you have verified the condition.

A predictive alert does not tell you which of those steps will explain the pattern. It tells you where to look.

## How to use it well

- Give the pipeline a stable baseline; a host that changes every few minutes will produce noise.
- Do not tune the confidence or windows to zero alerts; you will also hide real changes.
- Keep availability and measurement alerts separate; they answer different questions.
- Compare locations when the service uses a CDN or a regional path.
- Review the alert after a change window; a new baseline can make an old pattern normal.
- Do not describe the result as a forecast in a customer report.

## Reset and lifecycle

Predictive alerts latch after notification. `reset_alerts` with `alert_type: predict` clears the latched predictive state; it does not clear the monitor alert state and it does not repair the service. If the pattern persists, the next evaluation can alert again.

Use `get_host_data` to read the latest status and `get_host_data` with a date range to inspect history. The assistant can help you interpret the result, but the pipeline is the source of the alert.

## Limits

- Latency-oriented: not calibrated for BLE physical units.
- A pattern is not a guarantee; a quiet period is not proof of health.
- The pipeline depends on the host's history, the agent and the configuration.
- A predictive alert is not a root-cause analysis.
- Feature and retention depend on the plan and the selected agent.

## Next step

For the alert lifecycle and the three alert types, read [reduce false positives in security alerts with AI](https://blog.readyforquantum.com/posts/reducingfalsepositivesinsecurityalertswithai/). For the monitoring model behind the chart, read the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [platform guide](https://readyforquantum.com/docs/platforms/), then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=predictive-alerts&utm_content=predictiveanalyticshowaianticipatesnetworkissues).
