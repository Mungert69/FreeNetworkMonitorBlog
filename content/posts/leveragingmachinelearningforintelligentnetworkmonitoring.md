---
title: "Machine learning in network monitoring: what it does"
date: 2025-01-30T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/LeveragingMachineLearningForIntelligentNetworkMonitoring-TZ30SNERC4.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "What does ML do in network monitoring here?"
  - "Does it automate remediation?"
  - "What data does it need?"
  - "How is it different from threshold alerts?"
  - "What are the limits?"
answers:
  - "It analyses latency windows for change and spike patterns. ML.NET is the primary detector, with confidence, pre-train and adaptive windows; an optional TimesFM verifier can be configured. It writes a predictive status. It does not choose checks, replace a threshold or predict an outage."
  - "No. It flags a pattern for a human to investigate. The platform does not isolate a host, restart a service or block traffic from a predictive alert. Any automated response would be a separate integration or command processor that you build and authorize."
  - "It needs a history of latency readings from a recurring check, a stable enough baseline and an agent that can reach the target. Gaps, a changed endpoint or a host that moves between locations make the pattern harder to interpret. Data quality matters more than model choice."
  - "Threshold alerts answer an exact question: did the value cross this line? The ML pipeline looks for a change or spike relative to the recent baseline. They are complementary. A threshold is predictable and auditable; a predictive alert is a signal to look at the chart."
  - "It does not guarantee an outage, identify the root cause or analyse BLE physical units. It depends on history, configuration and the agent. A quiet period is not proof of health, and a predictive alert is not a substitute for an availability or measurement alert."
---
Machine learning in Ready for Quantum is narrower than the phrase suggests. It is a latency anomaly pipeline that looks for change and spike patterns in monitoring history; it does not choose checks, automate remediation or predict an outage. This guide explains what it does, what it needs and where the engineer stays in control.

**In Ready for Quantum**, the pipeline runs inside the alert system and writes a predictive status. ML.NET is the primary detector; an optional TimesFM verifier can be configured. The assistant can read the latest data with `get_host_data` and explain the chart, but it does not run a prediction tool. Start with the [alert guide](https://readyforquantum.com/docs/alerts/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## What ML does here

| Job | What happens |
|---|---|
| Change detection | Looks for a sustained shift from the recent latency baseline |
| Spike detection | Looks for a short, unusual rise against the surrounding points |
| Confidence and windows | Uses configured confidence, pre-train and adaptive windows |
| Optional verifier | A secondary TimesFM model can act as a second opinion |
| Output | A predictive status with change/spike results and alert flags |

It is a latency-oriented pipeline. It does not inspect packet payloads, classify malware or build a behavioural profile of every user. Those are different tools.

## What it does not do

- It does not automate remediation.
- It does not identify the root cause.
- It does not predict an outage with certainty.
- It does not analyse BLE physical units such as volts, amps or temperature.
- It does not train a separate model for every host from a user prompt.
- It does not replace availability, measurement or threshold alerts.
- It does not run as an assistant tool call.

A predictive alert is a prompt to investigate. It is not a diagnosis.

## Where the data comes from

The pipeline uses the latency readings from recurring checks. A stable host with a regular schedule gives it a usable baseline. A host that changes endpoint, port or agent, or that has large gaps, gives it a weaker signal.

The agent location is part of the reading. A latency shift from one agent can be a network-path change rather than a service change. Compare the same endpoint from another location before concluding that the service degraded.

## How to use it

1. Add the recurring check that produces the latency you care about.
2. Let it run long enough to establish a baseline.
3. Keep the endpoint, port and agent stable while you evaluate the pattern.
4. Combine the predictive alert with availability and measurement alerts.
5. Open the chart at the alert's time range, not only the last hour.
6. Check for a deployment, certificate change, traffic change or path change.
7. Reset the predictive alert only after you have verified the condition.

The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks, and the [platform guide](https://readyforquantum.com/docs/platforms/) explains agent coverage.

## A practical example

An illustrative case: a host's median latency rises gradually over two days, then returns to normal after a load balancer change. The pipeline flags a change; the chart shows the shift; the engineer finds the change window and records it. The alert was useful, but the cause came from the change record, not the model.

Another case: a single spike appears during a backup window. The pattern is real, but it is expected. The right response may be to adjust the check window or document the exception, not to change the service.

## ML and rules together

Use a threshold when the boundary is known and must be auditable: certificate expiry, a voltage limit, a maximum response time. Use the ML pipeline when the question is "is this latency behaving differently from its recent baseline?" Use both when a change in latency would matter even if no fixed threshold was crossed.

A threshold is easy to explain to an auditor. A predictive alert is a prompt for an engineer. Do not present the second as the first.

## Limits

- Latency-oriented; not calibrated for BLE physical units.
- A pattern is not a guarantee; a quiet period is not proof of health.
- The result depends on history, configuration and the agent.
- A predictive alert is not a root-cause analysis.
- Feature and retention depend on the plan and the selected agent.
- Automated response is a separate integration, not a built-in ML action.

## Next step

For the predictive alert lifecycle and the reset behaviour, read [predictive network alerts: signals, not forecasts](https://blog.readyforquantum.com/posts/predictiveanalyticshowaianticipatesnetworkissues/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=predictive-alerts&utm_content=leveragingmachinelearningforintelligentnetworkmonitoring) if you need more hosts, locations or retention.
