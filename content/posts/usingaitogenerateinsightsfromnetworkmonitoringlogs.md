---
title: "Network monitoring insights: charts and reports"
date: 2024-12-27T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/NetworkBehaviorAnalysisIdentifyingThreatsThroughPatterns-4KZY01IUYS.jpg
categories: ["Reports and Data Analysis", "Network Monitoring"]
featured: false
draft: false
questions:
  - "What insights can I get from monitoring data?"
  - "Does it analyze application logs?"
  - "What is in the weekly report?"
  - "Can the assistant find the root cause?"
  - "How do I review a period?"
answers:
  - "You can see availability, response time or a metric over time, failures and gaps, current limit breaches, and the difference between locations. The value is in the trend and the comparison, not in a single reading. Use the chart and the report together."
  - "No. It stores the results of configured checks, not application logs, packet payloads or SIEM events. It does not ingest a log stream or run full-text search over logs. Use a log platform for that and this platform for the check and the history."
  - "A weekly HTML report summarises the host, the graphs and the configured limits, with optional AI analysis using the actual measurements. Host/report JSON contains actual values and units. The full account archive is an encoded stored-record backup, not a like-for-like export."
  - "No. The assistant can read the data, compare periods and explain a chart, but it does not prove the root cause. The engineer decides whether the pattern is a path, DNS, TLS or application problem. Keep the raw result as the evidence."
  - "Pick the range, read the failures and gaps, compare with the previous baseline and another location, then check the weekly report and the incident record. Decide one action and schedule the next review. Do not tune a threshold from a single point."
---
Network monitoring insights come from three places: the chart, the report and the assistant's explanation. The platform stores checks, not application logs; it does not ingest SIEM data. This guide shows what to read and where the boundary is.

**In Ready for Quantum**, `get_host_data` returns the latest or historical result, the chart draws the range, and the weekly report summarises the period. The assistant can help explain the data. Start with the [chart guide](https://readyforquantum.com/docs/charts/) and the [reports guide](https://readyforquantum.com/docs/reports/).

## What the chart shows

| Element | What it means |
|---|---|
| Successful readings | The check completed and stored a value |
| Failure arrows | The check failed at that point |
| Gaps | The agent was offline, the host was disabled or no reading was stored |
| Limit markers | The reading is outside the **current** low/high limit |
| Range | Last hour, 24 hours, 7 days, 30 days or a custom window up to 90 days |

Long ranges are reduced to 160 buckets with up to six retained samples per bucket, for a maximum of 960 points. Summaries use all available successful readings; failures are counted separately.

## What the report shows

A weekly HTML report can summarise availability, response time and certificate state, with optional AI analysis using the actual measurements and configured limits. Host/report JSON contains actual values and units.

The full account archive is a stored-record backup and currently preserves encoded readings. It is not the same contract as the host/report JSON.

## What the assistant can explain

- Summarise the status, endpoint, agent and error.
- Compare a period with a baseline.
- Point to the chart, the report or a diagnostic.
- Suggest the next check.

It cannot prove the root cause or replace a log/SIEM investigation.

## What it does not do

- It does not ingest application or system logs.
- It does not inspect packet payloads.
- It does not build a user-behaviour baseline.
- It does not replace a SIEM, APM or log search.
- It does not guarantee that a quiet period was healthy.

## A practical review

1. Choose the range that matches the question.
2. Read the failures and gaps first, then the successful trend.
3. Compare with the previous period and another location.
4. Check the current limit markers.
5. Open the weekly report for the summary.
6. Record one action and the next review date.

Do not tune a threshold from a single point. A pattern across a range and a location is stronger.

## Limits

- The chart is not a historic alert-event log.
- The report is a summary, not a raw export of every point.
- The archive is encoded, not a physical-value export.
- The assistant explains; it does not prove causation.
- Plan and retention limits apply.

## Next step

For the monitoring model, read [real-time network monitoring: detect anomalies early](https://blog.readyforquantum.com/posts/realtimenetworkmonitoringdetectinganomaliesbeforetheybecomethreats/). When you have a period to review, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=monitoring-insights&utm_content=usingaitogenerateinsightsfromnetworkmonitoringlogs).
