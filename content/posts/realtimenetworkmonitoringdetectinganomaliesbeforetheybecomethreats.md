---
title: "Real-time network monitoring: detect anomalies early"
date: 2024-10-29T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/RealTimeNetworkMonitoringDetectingAnomaliesBeforeTheyBecomeThreats-V06XVZTWDG.jpg
categories: ["Network Monitoring"]
featured: false
draft: false
questions:
  - "What is real-time network monitoring?"
  - "Which endpoint should I use to detect an anomaly?"
  - "How do I stop one failed check from triggering an alert?"
  - "Does Ready for Quantum predict outages?"
  - "What does a gap in the chart mean?"
answers:
  - "It is a set of recurring checks whose results become history, charts and alerts. Ready for Quantum runs each check from a selected agent and records the result. It is not continuous packet capture, an IDS or a SIEM. The cadence depends on the agent, endpoint and schedule, so treat real-time as near-real-time recurring observation."
  - "Match the endpoint to the question. Use `icmp` for reachability, `http` or `https` for a web response, `httpfull` when rendering matters, `rawconnect` for a TCP port and `dns` for resolution. A check that answers the wrong question produces noise, not signal."
  - "Availability alerts use the deployment's configured failure count, not a single missed poll. The default configuration requires five failed events (`DownCount > 4`), but it is configurable. Check the endpoint and monitor location first; a blocked probe or the wrong agent can look like an outage."
  - "The predictive pipeline analyses latency windows with change and spike detectors and optional verification. It flags unusual latency behaviour; it does not guarantee a future outage and is not calibrated for BLE physical units. Treat it as a signal to investigate, not a forecast."
  - "A gap can mean the agent was offline, the host was disabled, a check was skipped, or no usable reading was stored. Failures are shown separately from successful readings. A gap is not automatically an outage, and a flat line is not proof that the service was healthy for every user."
---
Real-time network monitoring is not one continuous packet feed. It is a set of recurring checks whose results become history, charts and alerts. Ready for Quantum runs those checks from a chosen agent, records each result, and lets you tune the threshold so a transient failure does not become a false alarm. This guide shows which checks to use and how to read them.

**In Ready for Quantum**, you add a host with an address, an endpoint and a monitor location. The agent runs the check on its schedule; the dashboard keeps the readings, draws the chart and applies the alert rules. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [chart guide](https://readyforquantum.com/docs/charts/) before you tune a production alert.

## What real-time means here

A monitoring platform is not an IDS, a SIEM or a packet-capture appliance. Ready for Quantum does not inspect every packet, build a behavioural baseline of every user, or replace a security operations centre. It periodically asks a specific question from a specific place: is this service reachable, does it return the expected response, is the certificate valid, did the page content change, is the sensor reading in range?

That distinction matters. A recurring check can tell you that a service failed five times in a row from one agent. It cannot tell you why without a diagnostic follow-up. It can show a latency pattern that looks unusual. It cannot prove that an outage will happen. Treat the platform as a visibility and alerting layer, not as a complete security analytics stack.

The cadence depends on the selected agent, the endpoint and the schedule. Timeout is the execution budget for a check, not the polling interval or a measurement limit. Skip cycles adjust how often a host runs; they do not change the meaning of a result.

## Choose the check that answers the question

| Question | Endpoint | What a result means | What it does not mean |
|---|---|---|---|
| Is the host reachable? | `icmp` | An echo reply was received | HTTP works; ICMP can be blocked |
| Is the web service responding? | `http` / `https` | An HTTP response or TLS connection completed | The application is healthy for users |
| Is the page rendering? | `httpfull` | A browser-capable agent loaded the page | Every user journey works |
| Is the TCP port open? | `rawconnect` | A TCP connection was established | The application behind it is healthy |
| Is DNS resolving? | `dns` | The selected agent resolved the name | Global DNS is healthy |
| Is the certificate valid? | `https` | Trust and expiry were checked | The service is post-quantum ready |
| Is a sensor reading in range? | `blebroadcast` | A supported advertisement was decoded | The device is online or healthy |

`http` can complete on a 4xx or 5xx response, so read the status and body rather than treating every response as success. `https` treats a certificate within seven days of expiry as a failed check. `httpfull` needs a browser-capable agent; Android restricts browser automation and ESP32 has no browser. Private addresses need a local agent, and one address can have several hosts with different endpoints, ports or arguments.

## An anomaly is a change in one of three signals

| Signal | What changed | First thing to inspect |
|---|---|---|
| Availability | The configured number of checks failed | Endpoint, monitor location and failure threshold |
| Measurement | A successful reading left the low/high range | The displayed unit and the limit values |
| Latency pattern | The predictive pipeline saw an unusual change or spike | The chart, the agent and the service |

These are different conditions. A failed check is not a measurement breach; a measurement breach is not an outage; a predictive flag is not a forecast.

## Set a baseline that produces useful alerts

An availability alert fires when the deployment's configured failure count is exceeded. The default processor configuration requires five failed events (`DownCount > 4`), but deployments can change it. If one missed poll emails you, the threshold is too tight for that check. Confirm the endpoint and the monitor location before raising the threshold; a blocked probe on the wrong network looks exactly like a failing service.

Measurement limits are optional low/high values in the displayed unit. Leave a field blank to disable it, keep low below high, and remember that equality is not a breach. A failed or missing reading is shown as unavailable, not as a physical value, so it does not become a limit breach by accident. A negative current or temperature can be a valid reading.

The predictive pipeline analyses latency windows with change and spike detectors, persistence and magnitude gates, and an optional verifier. It is not calibrated for BLE physical units and does not guarantee a future outage. Use it to decide where to look, not as a statement about what will happen. The [alert guide](https://readyforquantum.com/docs/alerts/) explains the three alert types and the reset behaviour.

## Read the chart without misreading it

Charts support the last hour, 24 hours, 7 days, 30 days and custom ranges up to 90 days. Long ranges are reduced to 160 buckets with up to six retained samples per bucket, for a maximum of 960 points. Summaries use all available successful readings; failures are counted separately.

Failures appear as red downward arrows below the axis. Limit violations are coloured or outlined points and reference lines based on the **current** limits. They are not a historic log of which point sent an alert. If you edit a limit, old points can change colour because the current limit is applied to the whole range. Read the markers with the failure arrows and the gaps, not as a notification history.

## What this does not replace

- It is not packet capture, an IDS, a SIEM or user-behaviour analytics.
- It does not build an autonomous model of every user and device, or act on its own.
- It does not prove that no threat exists because a check passed.
- Predictive alerts do not guarantee an outage and are not calibrated for BLE units.
- Feature and cadence depend on the plan, selected agent and installed dependencies.

## A practical setup

1. Write down the question the host should answer, then choose the endpoint that answers it.
2. Choose the monitor location; use a local agent for private addresses.
3. Add the host, set the port or arguments, and enable it.
4. Watch a baseline window before setting a threshold or limit.
5. Set the availability threshold from observed behaviour, not a guess.
6. Add low/high limits only for numeric readings whose units you know.
7. Verify the account email and notification preferences.
8. Review the chart and alert state after a week, then adjust one setting at a time.

## Verify and next step

After a failure, check the chart for the failure arrows, confirm which endpoint and agent produced the result, and read the returned status before changing anything. If the alert is latched, reset it only after you have verified the condition; resetting does not repair the target.

If the symptom is a host-down alert, read [how to diagnose host-down outages in real time](https://blog.readyforquantum.com/posts/hostdowndiagnosingoutagesinrealtimewiththeassistant/) for the diagnostic follow-up. For the wider monitoring model, compare the [available agents](https://readyforquantum.com/docs/platforms/) and then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=network-monitoring&utm_content=realtimenetworkmonitoringdetectinganomaliesbeforetheybecomethreats).
