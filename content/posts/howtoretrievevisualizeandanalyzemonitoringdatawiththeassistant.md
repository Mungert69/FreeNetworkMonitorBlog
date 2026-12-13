---
title: "Read monitoring data: latest, range and chart"
date: 2025-11-11T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/howtoretrievevisualizeandanalyzemonitoringdatawiththeassistant-8CDHQNQ7N6.jpg
categories: ["Reports and Data Analysis", "Network Monitoring"]
featured: false
draft: false
questions:
  - "How do I get the latest?"
  - "How do I get history?"
  - "What does the chart add?"
  - "How do I export it?"
  - "What are the limits?"
answers:
  - "Use `get_host_data` with `dataset_id` 0 for the latest stored reading. Read the status, response time, certificate state and agent. A failed check and a missing reading are different; check whether the agent is online. The agent is part of the result."
  - "Use a date range with `date_start` and `date_end`, or leave the dataset null for the range. The result is the stored readings, not a live stream. Always keep the range explicit, and keep the window and the agent with the numbers."
  - "The chart shows failures, gaps, limit markers and the shape over time. It answers 'when did it change?' better than a table. A long range is downsampled, so open a shorter window for exact timing. Treat failures and gaps separately in the chart."
  - "The weekly report summarises the period. Host/report JSON contains actual values and units. The full account archive is an encoded stored-record backup, not a like-for-like export. Check the export contract and test a small file first, and keep the units."
  - "History covers configured checks, not logs or packets. A single point is weak evidence. Plan and retention limits apply. Always keep the window and the agent with the result, and do not turn a quiet period into a clean bill of health."
---
Reading monitoring data is a sequence: latest, range, chart, report. Each answers a different question. Mixing them produces confident conclusions from the wrong evidence.

**In Ready for Quantum**, `get_host_data` returns the reading and the chart draws it. Start with the [chart guide](https://readyforquantum.com/docs/charts/) and the [reports guide](https://readyforquantum.com/docs/reports/).

## Latest versus range

| Need | Call |
|---|---|
| Is it up now? | `dataset_id` 0 |
| What happened last week? | `date_start` and `date_end` |
| When did it change? | Chart over a range |
| Summary for a period | Weekly report |

## Read the chart

- Failures and gaps are different.
- Limit markers use the current range.
- A long range is downsampled.
- A single point is not a trend.

## Export

Host/report JSON has actual values and units. The account archive is an encoded backup. If you need a physical-value export for another tool, check the contract before you rely on it.

## Limits

- Check data, not logs or packets.
- Downsampled long ranges.
- Plan and retention limits.
- A clean period is not proof of health.
- Authorization always applies.

## Next step

For the interpretation, read [network monitoring insights: charts and reports](https://blog.readyforquantum.com/posts/usingaitogenerateinsightsfromnetworkmonitoringlogs/). To read a range, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=howtoretrievevisualizeandanalyzemonitoringdatawiththeassistant).
