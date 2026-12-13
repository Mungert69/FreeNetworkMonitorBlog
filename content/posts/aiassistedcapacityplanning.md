---
title: "Capacity planning from monitoring data: signals and limits"
date: 2025-06-25T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AIAssistedCapacityPlanning-A8T24Q7PXR.jpg
categories: ["Performance and Capacity", "AI and Automation"]
featured: false
draft: false
questions:
  - "How do I start monitoring capacity?"
  - "How do I spot a capacity problem?"
  - "Can it predict an upgrade?"
  - "Can I change the setup?"
  - "What are the benefits?"
answers:
  - "Add the server on `icmp` for reachability and latency, and the site on `https` for availability, response time and certificate state. Choose an agent near the users. That gives you a time series for the question you actually have. It does not measure link bandwidth or switch port utilisation."
  - "Read the chart over 7, 30 or 90 days. Look for a rising response-time trend, a growing failure rate, more gaps or repeated limit breaches. Compare the same period last month and another location. A trend is a signal; a single peak is not capacity evidence."
  - "No. There is no capacity forecast or upgrade recommendation. The predictive pipeline flags unusual latency change and spikes, and measurement limits flag values outside a range. Those are reasons to investigate, not a projection of when you will need more bandwidth or CPU."
  - "Yes. Add endpoints, change the port or timeout, move the agent and set low/high limits with `edit_host`. Use `get_host_list` to confirm the saved configuration. Tuning changes what you observe; it does not add a metric the agent cannot collect. Change one property at a time so you can see what moved."
  - "It gives a defensible record of response time, availability and limit breaches over time, which supports an upgrade case. It does not measure every resource, so pair it with host and network metrics from the systems that own them. Decide from trends, not one alert."
---
Capacity planning needs evidence over time, not a forecast from one bad afternoon. Monitoring gives you response time, availability, failures and limit breaches. It does not measure every resource, so use it for the signals it owns and pair it with the systems that own the rest.

**In Ready for Quantum**, `get_host_data` returns stored readings, the chart shows the range, and `edit_host` adjusts the check. Start with the [chart guide](https://readyforquantum.com/docs/charts/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Signals a check can provide

| Signal | Where it comes from | What it suggests |
|---|---|---|
| Rising response time | `http`/`https`/`icmp` history | The service or path is getting slower |
| Growing failure rate | Failed readings over a period | Reliability is degrading |
| More gaps | Missing readings | The agent or host is unstable |
| Limit breaches | Low/high measurement limits | A value left its safe range |
| Location difference | Same target from two agents | A path or regional issue |

Response time and availability are the core signals. They are strong evidence when they trend over weeks.

## Read the trend

1. Pick a range that matches the decision: 7 days for a recent change, 30 to 90 days for a trend.
2. Read failures and gaps first, then the successful trend.
3. Compare with the previous period.
4. Compare the same target from another location.
5. Check whether any limit was breached repeatedly.

The chart draws failures and gaps separately. A gap is not a slow response; it means no reading was stored.

## What it cannot see

- Link bandwidth utilisation and switch port counters.
- CPU, memory and disk inside the server.
- Queue depth or thread contention.
- Database query time.
- CDN cache hit ratio.

Those need host or network instrumentation. A monitoring check can tell you that the service is slower; it cannot tell you which internal resource is saturated.

## Make the case

Use the record, not a single alert: a response-time trend, a failure count, and the dates. State what changed and what you expect an upgrade to fix. Keep the claim proportional to the data.

If the question is TLS or exposed services, add `https` or `nmap`. If it is a Debian configuration change, use `configintegrity`.

## Limits

- A check measures the target from one agent.
- Predictive alerts flag latency patterns; they do not forecast capacity.
- Measurement limits apply to the value you configure.
- Check history is not a full resource-metrics store.
- A quiet period is not proof of headroom.

## Next step

For the monitoring model, read [real-time network monitoring: detect anomalies early](https://blog.readyforquantum.com/posts/realtimenetworkmonitoringdetectinganomaliesbeforetheybecomethreats/). To start a trend, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=capacity&utm_content=aiassistedcapacityplanning).
