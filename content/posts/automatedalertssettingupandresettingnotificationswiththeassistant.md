---
title: "Automated alerts: set up, pause and reset notifications"
date: 2025-11-01T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/automatedalertssettingupandresettingnotificationswiththeassistant-I02EGHJZVM.jpg
categories: ["Alerts and Incident Response", "AI and Automation"]
featured: false
draft: false
questions:
  - "How do I check whether my API is healthy?"
  - "What is the difference between monitor and predictive resets?"
  - "Why do I need to save the auth_key?"
  - "How do I avoid alerts during maintenance?"
  - "How do I change the agent location?"
answers:
  - "Ask for `get_host_data` with dataset 0 and the host address. Read the status, response time or metric, timestamp and agent, and check `alert_flag` or `alert_sent`. A healthy reading in the table does not prove that the alert email was delivered; verify the account email and notification preferences separately."
  - "Use `reset_alerts` with `alert_type` set to `monitor` for availability or measurement alerts, or `predict` for the latency pipeline. They are separate states, so clearing one does not clear the other. Resetting allows another notification; it does not repair the target or change the threshold."
  - "If you add a host without signing in, the returned auth_key is the credential for later edits and resets. Store it securely and send it with `edit_host` or `reset_alerts`. When you are signed in, the account authorizes the change and you do not need to pass the key."
  - "Use `edit_host` with `enabled: false` to pause the checks for that host, then set `enabled: true` when the window ends. Pausing stops new results and alerts; it does not reset an existing alert. Do not delete the host unless you also want to lose the history."
  - "Ask the assistant to list locations with `get_agents`, then use `edit_host` with the host ID and the new `agent_location`. The next checks run from the new agent. The location is part of the result, so compare a baseline before and after the move."
---
Automated alerts are a lifecycle, not a single switch. You add a host with an email destination, choose the failure threshold or measurement limit, verify the email, and reset the alert after you have handled the condition. Ready for Quantum's assistant can do each step, but the returned host ID, alert state and email delivery are the evidence.

**In Ready for Quantum**, `add_host` creates the monitor and alert destination, `edit_host` pauses or changes it, `get_host_data` shows the current state, and `reset_alerts` clears a latched alert. Start with the [alert guide](https://readyforquantum.com/docs/alerts/) for the three alert types and the reset rules.

## The three alert types

| Type | What triggers it | What it does not mean |
|---|---|---|
| Availability | The configured number of failed checks is exceeded | The service is down for every user or every location |
| Measurement limit | A successful reading is outside the low/high range | The device failed or the reading is invalid |
| Predictive | The latency pipeline sees an unusual change or spike | An outage is certain or already happening |

An availability alert uses the deployment's configured failure count. The default configuration requires five failed events (`DownCount > 4`), but it is configurable. A measurement limit is entered in the displayed unit; equality is within bounds, and a failed reading is not a value. Predictive alerts are produced by the alert pipeline: they analyse latency windows and are not calibrated for BLE physical units. There is no separate assistant tool that runs a prediction; `reset_alerts` with `alert_type: predict` only clears a latched predictive alert.

## Set up an alert

Ask the assistant to add the host with the endpoint, agent and email:

> Add a host for `api.example.com` using `https` on port 443, run it from the selected agent, and send alerts to the verified account email.

`add_host` accepts `address`, `endpoint`, `port`, `args`, `timeout`, `low_threshold`, `high_threshold`, `email` and `agent_location`. If you are signed in, the account email is used; if you are not, provide an email that can receive alerts. The result should include the host ID; if you are unauthenticated, it also returns an auth_key that you must store securely.

Email delivery needs a verified address and notifications enabled. An alert shown in the host table and an email actually delivered are separate states. Check the account settings and spam folder before changing the monitor.

## Verify the host and the alert state

Do not wait for an outage to find out that the alert path is broken. Ask for the latest data:

> Show me `get_host_data` for that host with dataset 0 and detail enabled.

Read the status, response time, timestamp and agent. Then ask for hosts with active alerts:

> Show me the hosts where `alert_flag` is true.

A host can be responding while a measurement limit is breached, and a host can be unavailable while the last stored reading looks normal. Read the status and the alert flags together.

## Pause during maintenance

For a planned window, disable the host instead of resetting its alerts:

> Set `enabled` to false for that host until 03:00, then turn it back on.

`edit_host` accepts `enabled`, so the checks stop and no new alert is generated. Re-enable it after the window. A disabled host produces no readings, so the chart will show a gap; that is expected, not an outage.

Do not use `hidden: true` for a maintenance pause. That deletes the host. Use `enabled: false` when you want to keep the configuration and history.

## Reset after remediation

When the condition is fixed, reset the alert so the next occurrence can notify you:

> Reset the monitor alert for `api.example.com` on the `https` endpoint from the selected agent.

`reset_alerts` accepts `id`, `address`, `endpoint`, `port`, `agent_location`, `alert_type`, and `reset_all_hosts`. Use `alert_type: monitor` for availability or measurement alerts and `alert_type: predict` for the latency pipeline. They reset separately.

Resetting does not repair the target. It clears the latched state and allows another notification. If the next check still fails, the alert will fire again according to the threshold.

## Change the agent location

If the alert is caused by a network path rather than the service, move the check:

> List the available agents with `get_agents`, then move this host to the EU location.

`edit_host` accepts `agent_location`. The next checks run from the new agent, and the location is part of the result. Compare a baseline before and after the move; do not assume the old threshold still fits.

## Bulk reset, carefully

If you are signed in and have handled a major incident, `reset_alerts` with `reset_all_hosts: true` clears every monitor alert on the account. Use it deliberately: it hides the alert state for hosts you may not have checked. Prefer a filter by address, endpoint or agent when you only fixed one service.

The same tool resets predictive alerts. If you want to clear only the latency warnings, set `alert_type: "predict"` so the availability state is untouched.

## Read the chart markers correctly

Chart markers show failed checks and violations of the **current** limits. They are not a historic log of which point sent an alert. If you edit a limit, old points can change colour because the current limit is applied to the whole range. The [chart guide](https://readyforquantum.com/docs/charts/#failure-and-limit-markers) explains the markers.

## What the assistant does and does not do

The assistant executes supported tools on request. It does not watch the hosts continuously or reset an alert on its own. A useful check is always the same: did the tool return a function result with a target and an agent, and can you see the state in `get_host_data`?

Built-in alerts are email-based. There is no first-class webhook sender; custom integrations use the API or a command processor. Do not describe the assistant as an autonomous incident-response system.

## A practical runbook

| Situation | Tool | What to verify |
|---|---|---|
| New monitor | `add_host` | Host ID, endpoint, agent and email |
| Health check | `get_host_data` | Status, timestamp, agent and `alert_flag` |
| Maintenance | `edit_host` with `enabled: false` | Checks stop; re-enable after the window |
| One alert fixed | `reset_alerts` with a host filter | Monitor or predictive state cleared |
| Many alerts fixed | `reset_alerts` with `reset_all_hosts` | You have checked every affected host |
| Wrong network path | `get_agents` + `edit_host` | New agent location and a fresh baseline |

## Verify and next step

Confirm the host is enabled, the account email is verified and the alert state matches the condition. Then trigger a controlled failure if your process allows it, or wait for the next scheduled check and confirm the notification path. For the false-positive side of alert design, read [reduce false positives in security alerts with AI](https://blog.readyforquantum.com/posts/reducingfalsepositivesinsecurityalertswithai/).

When you are ready to configure your own alert, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=alerts&utm_content=automatedalertssettingupandresettingnotificationswiththeassistant) and ask it to show the host ID and alert state before you change anything else.
