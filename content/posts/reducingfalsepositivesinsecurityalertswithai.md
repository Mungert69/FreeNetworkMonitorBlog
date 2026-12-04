---
title: Reduce False Positives in Security Alerts with AI
date: 2025-05-21T17:30:00
image: /blogpics/Cybersecurity/robot-2301646_1280.jpg
categories: ["Alerts and Incident Response", "AI and Automation"]
featured: false
draft: false
questions:
  - "What causes false positives in security alerts?"
  - "How does Ready for Quantum reduce alert noise?"
  - "Why did I only receive one alert?"
  - "Does a timeout trigger a measurement alert?"
  - "Can predictive alerts warn me before an outage?"
answers:
  - "Most come from ambiguous configuration: a probe that cannot reach the target, a threshold that treats one missed poll as an outage, a limit entered in the wrong unit, or a latency pattern that is normal for the service. Fixing the signal is more reliable than adding another model."
  - "It separates availability, measurement-limit and predictive alerts, lets you choose the endpoint and monitor location, and makes thresholds explicit. You tune the condition that actually answers your question instead of layering AI on top of a vague alert. Then you verify the result on the chart."
  - "The alert latched after the first notification. It stays in that state until you reset it, and resetting only allows another notification; it does not fix the target. Monitor and predictive alerts reset separately, so check both states. If nothing arrives, check the account email first."
  - "No. Timeout is the execution budget for a check, not a measurement limit. Low/high limits apply to successful numeric readings in their displayed unit. A failed or missing reading is shown as unavailable and does not become a physical-limit breach."
  - "They can flag unusual latency behaviour for investigation, but they do not guarantee a future outage and are not calibrated for BLE physical units. Treat them as a signal to inspect the chart, agent and service, not as a forecast."
---
False positives in security alerts are usually a design problem, not a detection failure. When availability failures, measurement breaches and latency anomalies all arrive as one generic alert, you cannot tell what happened or what to do. This guide shows how Ready for Quantum separates the three alert types and how to tune each one without hiding real outages.

**In Ready for Quantum**, availability, measurement-limit and predictive alerts are separate. You choose the endpoint, the monitor location and the threshold; the platform records the reading, chart and notification state. Start with the [alert guide](https://readyforquantum.com/docs/alerts/) for the exact semantics before changing a production threshold.

## Why alert noise is usually a configuration problem

The common assumption is that AI can look at an alert and decide whether it is real. Most noise, however, comes from ambiguous configuration: a timeout treated as a measurement, a single failed check treated as an outage, or a limit entered in the wrong unit. A model layered on top of ambiguous signals cannot reliably recover the missing meaning.

Ready for Quantum takes a different route. It makes the signal explicit first, then uses the predictive pipeline only for the narrow job it is designed for: flagging unusual latency behaviour. The assistant can help you inspect and change the configuration, but a suggested command is not evidence that it ran. Check the returned function result, target and monitor location.

## The three alert types

| Alert type | What triggers it | Common false-positive cause | First thing to check |
|---|---|---|---|
| Availability | The configured number of failed checks is exceeded | A transient failure, a blocked probe or the wrong endpoint | Endpoint, monitor location and failure threshold |
| Measurement limit | A successful reading falls outside the configured low/high range | Wrong unit, equality at the boundary, or a valid negative reading | The displayed unit and the low/high values |
| Predictive | The latency pipeline detects an unusual change or spike | Normal traffic variation, or a metric the pipeline was not calibrated for | The chart, the gates and the agent location |

The types are not interchangeable. A failed check is not a measurement breach, and a measurement breach is not an outage.

## Availability alerts: one failed check is not an outage

An availability alert fires when the deployment's configured failure count is exceeded. The default processor configuration requires five failed events (`DownCount > 4`), but that value is configurable and should not be described as universal. If a single missed poll emails you, the threshold is too tight for that check.

Two configuration choices remove more noise than any model:

- **Match the endpoint to the question.** `icmp` can fail while the website is fine because ICMP is blocked. `http` can complete on a 4xx or 5xx response, so read the status and body rather than treating every response as a success. `rawconnect` proves TCP reachability, not application health. For a certificate question, use `https` or a focused OpenSSL diagnostic.
- **Choose the monitor location deliberately.** A public target can use a service location; a private target needs a local agent. The same address can behave differently from another network, and location is part of the result.

See the [endpoint reference](https://readyforquantum.com/docs/endpoints/) for the check that matches each question. One address can also have several hosts with different endpoints, ports or arguments, which is often cleaner than forcing one check to answer everything.

## Measurement limits: a breach is not a failure

Measurement-limit alerts are optional low/high values entered in the displayed unit. Leave a field blank to disable it, and keep low below high. A successful reading outside the range is a breach; equality is not a breach. A failed or missing reading is shown as unavailable, not as a physical value, so it does not become a limit breach by accident.

A 12 V battery example makes the boundary concrete. With a low limit of `11.8` V and a high limit of `14.6` V, a reading of `11.8` V is inside the range, while `11.7` V is a breach. A negative current or temperature can be a valid reading and should not be described as a failure. Timeout is the execution budget for the check, not a measurement limit, so a timeout should never be used to express a voltage or temperature boundary.

Use limits only where the endpoint returns a numeric value whose unit you know. The alert guide covers the exact low/high behaviour.

## Predictive alerts: a signal to investigate, not a forecast

The predictive pipeline analyses latency windows with change and spike detectors, persistence and magnitude gates, and an optional hybrid verifier. ML.NET is the primary model; TimesFM can act as an optional verifier. The result is a flag that latency behaviour looks unusual.

It is not a guarantee that an outage will happen. It is also not calibrated for BLE physical units such as volts, amps or temperature, so do not read a predictive alert on a sensor host as a prediction about the battery or the room. Treat the alert as a prompt to inspect the chart, the agent and the service, then decide whether the pattern is expected. The alert guide documents the pipeline's limits.

## Why you only get one alert

Alerts latch after notification. After the first email, the alert remains in its notified state until you reset it. Resetting allows another notification; it does not repair the target or clear the underlying condition. Monitor alerts and predictive alerts reset separately, so clearing one does not clear the other.

If email is missing, check the account address is verified, notifications are enabled, the host is enabled and assigned to a working monitor location, and the message is not in spam. An alert shown in the table and an email actually delivered are separate states. An unsubscribe link disables email. The [account guide](https://readyforquantum.com/docs/account/) covers verification and preferences.

## Read the chart markers correctly

Chart markers show failed checks and violations of the **current** limits. They are not a historic log of which point sent an alert. If you edit a limit, old points can change colour because the current limit is applied to the whole range. Read the markers together with the failure arrows and the gap structure, not as a notification history. The [chart guide](https://readyforquantum.com/docs/charts/#failure-and-limit-markers) explains the markers.

## What the result means and does not mean

| What you see | What it means | What it does not mean |
|---|---|---|
| An availability alert | The configured failure threshold was exceeded | The service is down for every user or from every location |
| A measurement breach | A successful reading fell outside the current limits | The device failed or the reading is invalid |
| A predictive alert | The latency pipeline found an unusual pattern | An outage is certain or already happening |
| No alert | No configured condition was triggered | Everything is healthy |

## A practical tuning sequence

1. Write down the question each host should answer, then choose the endpoint that answers it.
2. Confirm the monitor location can reach the target; use a local agent for private addresses.
3. Set the availability threshold from observed behaviour, not from a guess.
4. Add low/high limits only for numeric readings whose units you know.
5. Verify the account email and notification preferences.
6. Review the chart markers and decide whether the alert should be reset.
7. Re-check after a week and adjust one setting at a time.

## Limitations

- Failure thresholds and alert behaviour depend on the deployment configuration, plan, selected agent and installed dependencies.
- Measurement limits apply to successful numeric readings in their displayed unit; they do not turn a failed check into a value.
- Predictive alerts are latency-oriented and are not calibrated for BLE physical units; they do not guarantee a future outage.
- Chart markers use the current limits, not the limits that were configured when an alert was sent.
- Built-in alerts are email-based. There is no first-class webhook sender; custom integrations use the API or a command processor.

## FAQ

**What causes false positives in security alerts?**
Most come from ambiguous configuration: a probe that cannot reach the target, a threshold that treats one missed poll as an outage, a limit entered in the wrong unit, or a latency pattern that is normal for the service. Fixing the signal is more reliable than adding another model.

**How does Ready for Quantum reduce alert noise?**
It separates availability, measurement-limit and predictive alerts, lets you choose the endpoint and monitor location, and makes thresholds explicit. You tune the condition that actually answers your question instead of layering AI on top of a vague alert. Then you verify the result on the chart.

**Why did I only receive one alert?**
The alert latched after the first notification. It stays in that state until you reset it, and resetting only allows another notification; it does not fix the target. Monitor and predictive alerts reset separately, so check both states. If nothing arrives, check the account email first.

**Does a timeout trigger a measurement alert?**
No. Timeout is the execution budget for a check, not a measurement limit. Low/high limits apply to successful numeric readings in their displayed unit. A failed or missing reading is shown as unavailable and does not become a physical-limit breach.

**Can predictive alerts warn me before an outage?**
They can flag unusual latency behaviour for investigation, but they do not guarantee a future outage and are not calibrated for BLE physical units. Treat them as a signal to inspect the chart, agent and service, not as a forecast.

## Next step

Read [how to set up and reset notifications](https://blog.readyforquantum.com/posts/automatedalertssettingupandresettingnotificationswiththeassistant/) for the assistant workflow, then compare current plans and host allowances on the [subscription page](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=alerts&utm_content=reducingfalsepositivesinsecurityalertswithai).
