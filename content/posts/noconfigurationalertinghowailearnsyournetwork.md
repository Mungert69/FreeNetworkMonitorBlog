---
title: "Low-configuration alerting: what is automatic"
date: 2025-04-08T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/NmapVs.ZenmapChoosingTheRightNetworkMappingTool-D9HYMN11UR.jpg
categories: ["AI and Automation", "Best Practices"]
featured: false
draft: false
questions:
  - "How little configuration is needed?"
  - "What does the AI actually do?"
  - "How do I check what is alerting?"
  - "What do I need to provide?"
  - "Will it alert outside business hours?"
answers:
  - "You add a host with an address, an endpoint and an alert email, then confirm the address. The deployment already defines a failure threshold and the predictive pipeline, so you do not have to invent a threshold per host. Optional measurement limits are set only when a value has a known safe range."
  - "The predictive pipeline analyses latency windows for unusual change and spike patterns, using ML.NET and optionally TimesFM. It flags behaviour that differs from the recent baseline. It does not learn a bespoke threshold for every host and does not guarantee that an outage will happen."
  - "Use `get_host_data` for the latest result and `get_host_list` for the host configuration, endpoint and agent. Active alerts are shown with the host. `reset_alerts` clears a latched alert after you verify the condition, and monitor and predictive alerts reset separately. Check the alert type before resetting."
  - "The address, the endpoint that answers your question, the port if it is not the default, the agent location and a verified alert email. For a measurement limit, the unit and the low/high bounds. Nothing else is required to start collecting history."
  - "Yes. Checks run on their scheduled cadence and alerts are email-based, so a failure or a predictive flag can notify you at any hour. Delivery still depends on your notification preferences and a verified email address, so confirm both before relying on overnight alerts."
---
Alerting is low-configuration, not zero-configuration. You add a host with an address, an endpoint and an email; the deployment supplies the failure threshold and the predictive pipeline. You set a measurement limit only when a value has a known safe range. This guide separates what is automatic from what you still choose.

**In Ready for Quantum**, `add_host` creates the check, `get_host_data` shows the result and `reset_alerts` clears a latched alert. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What you provide

| Input | Why |
|---|---|
| Address | The target the agent checks |
| Endpoint | The question: availability, HTTP, TLS, DNS, port |
| Port | Only when it is not the endpoint default |
| Agent | Where the check runs from |
| Email | Where alerts are delivered; verify it |

That is enough to start collecting history. A measurement limit is optional and separate.

## What the deployment supplies

- A failure threshold for availability alerts. The default configuration requires five failed events, but the deployment can change it; it is not universal.
- The predictive pipeline, which analyses latency windows with ML.NET and an optional TimesFM verifier.
- Alert lifecycle rules: a notification is sent once until reset, and monitor and predictive alerts reset separately.

You do not invent a per-host threshold to begin. You also cannot assume a fixed number of failures, because the threshold is deployment configuration.

## What the predictive pipeline does

It looks for unusual latency change and spike patterns against recent behaviour and raises a predictive alert when the pattern matches. It is latency-oriented and is not calibrated for BLE physical units.

It does not guarantee a future outage. Treat a predictive alert as a reason to look, not as a diagnosis. There is no predictive tool call; `reset_alerts` with `alert_type: predict` only clears a latched alert.

## What is not automatic

- It does not learn a bespoke threshold for every host.
- It does not decide which hosts matter; you add them.
- It does not send webhooks; built-in alerts are email-based.
- It does not reset an alert for you after the condition clears.
- It does not predict BLE measurements reliably.

## Check the state

Ask for the latest result and the host list:

> Show me `get_host_data` for this host, then `get_host_list` for its endpoint, agent and limits.

Read the status, timestamp, agent and any active alert. To clear a latched alert, verify the condition first, then use `reset_alerts` with the matching alert type.

## Outside business hours

Checks run on their schedule and alerts are email-based, so a late-night failure or spike can notify you. That depends on a verified email address and your notification preferences, not on someone watching a dashboard.

## Limits

- The failure threshold is deployment configuration.
- Predictive alerts flag patterns; they do not guarantee an outage.
- Built-in alerts are email-based.
- Low/high limits apply to measurements, not to failures.
- A quiet period is not proof that everything is healthy.

## Next step

For the alert lifecycle, read [real-time network monitoring: detect anomalies early](https://blog.readyforquantum.com/posts/realtimenetworkmonitoringdetectinganomaliesbeforetheybecomethreats/). To add a host with the minimum input, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=alerts&utm_content=noconfigurationalertinghowailearnsyournetwork).
