---
title: "Website performance monitoring: what to measure and why"
date: 2024-11-04T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/OptimizingWebsitePerformanceThroughEffectiveMonitoring-LASIHD3F9O.jpg
categories: ["Websites and Web Data", "Performance and Capacity"]
featured: false
draft: false
questions:
  - "What should I monitor on a website?"
  - "Should I use http, https, httphtml or httpfull?"
  - "Why does the same site look different from another location?"
  - "Can Ready for Quantum measure Core Web Vitals?"
  - "How do I alert on slow responses?"
answers:
  - "Start with four questions: is the site reachable, how long does the response take, is the certificate valid, and did the content change? Ready for Quantum records those checks as history, charts and alerts. It does not measure field Core Web Vitals such as LCP, INP or CLS; use a lab or real-user tool for those."
  - "`http` checks an HTTP response and can complete on a 4xx or 5xx, so read the status. `https` adds certificate trust and expiry. `httphtml` checks the HTML without running the page. `httpfull` loads the rendered page with a browser-capable agent, which is slower and not available on ESP32; Android restricts browser automation."
  - "CDNs, geo-routing, firewalls and regional access controls can change what a probe sees. A service location close to your users is a different measurement from a local agent behind the firewall. The location is part of the result, so compare locations before concluding that the site itself changed."
  - "No. It measures recurring availability, response time, certificate state and content change, not lab or field Core Web Vitals. Use Lighthouse, PageSpeed Insights or a real-user monitoring tool for LCP, INP, CLS and resource waterfalls, and use Ready for Quantum for the recurring checks around them."
  - "Set a measurement limit on the response-time reading in milliseconds, after you have a baseline. A successful reading outside the limit is a breach; equality is within bounds. Keep availability alerts separate: a slow response is a measurement alert, while repeated failed checks are an availability alert."
---
Website performance monitoring starts with a small set of recurring questions: is the site reachable, how long does the response take, is the certificate valid, and did the content change? Ready for Quantum records those checks from a chosen agent and turns them into history, charts and alerts. It complements lab tools such as Lighthouse; it does not replace real-user monitoring.

**In Ready for Quantum**, `http`, `https`, `httphtml`, `httpfull` and `sitehash` answer different website questions. The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the full set, and the [chart guide](https://readyforquantum.com/docs/charts/) explains how the results are drawn.

## What this monitoring can and cannot measure

A recurring check can tell you that the site answered, how long the response took, whether the certificate was trusted and how many days it had left, and whether the content changed. It can compare the same address from two agents and show that one location sees a different result.

It cannot tell you why a real user waited. It does not collect field data for Largest Contentful Paint, Interaction to Next Paint or Cumulative Layout Shift. It does not render a full resource waterfall or run a Lighthouse audit on every cycle. Those are different tools with different jobs.

Use the platform for the recurring questions and a lab or real-user tool for the page-experience metrics. A fast server response and a good LCP are related but not the same measurement.

## Choose the endpoint

| Endpoint | Question it answers | What to watch |
|---|---|---|
| `http` | Did the server return an HTTP response? | Status code and body; a 4xx/5xx can still complete |
| `https` | Is the TLS connection and certificate valid? | Trust, hostname, expiry; within seven days of expiry is a failed check |
| `httphtml` | Is the HTML available without running the page? | Content and status, not the rendered experience |
| `httpfull` | Does the rendered page load in a browser? | Slower; needs a browser-capable agent; not on ESP32 |
| `sitehash` | Did the rendered content change? | Change from the saved baseline, not automatically a compromise |

Start with `https` for a public website. It covers availability and certificate state in one check. Add `http` if you need the HTTP status separately, `httpfull` if the rendered page matters, and `sitehash` if content drift is the question.

`http` can complete on a 4xx or 5xx response, so a green check does not always mean the page is healthy. Read the status and body. `httpfull` needs a browser-capable agent; Android restricts browser automation and ESP32 has no browser.

## Choose the location

The agent is where the measurement runs. A public website can use a service location; a private or staging site needs a local agent on that network. If your users are in several regions, compare the same hostname from more than one location.

A CDN can make one location fast and another slow, and a regional firewall can make a port visible from one network but filtered from another. The location is part of the result. Do not compare a service-location reading with a local-agent reading as if they were the same measurement.

The platform documentation explains which agents can run which endpoints.

## Read the chart correctly

Charts support the last hour, 24 hours, 7 days, 30 days, custom ranges up to 90 days. Long ranges are reduced to 160 buckets with up to six retained samples per bucket, for a maximum of 960 points. Summaries use all available successful readings; failures are counted separately.

Failures appear as red downward arrows below the axis. Limit violations are coloured or outlined points and reference lines based on the **current** limits. They are not a historic log of which point sent an alert. If you edit a limit, old points can change colour because the current limit is applied to the whole range.

A gap can mean the agent was offline, the host was disabled, a check was skipped or no usable reading was stored. A gap is not automatically an outage, and a flat line is not proof that every user had a good experience.

## Set alerts that match the question

An availability alert fires when the deployment's configured failure count is exceeded. The default configuration requires five failed events (`DownCount > 4`), but it is configurable. If one missed poll emails you, the threshold is too tight for that check.

A response-time limit is a measurement alert. Set it in milliseconds after you have watched a baseline; a successful reading above the limit is a breach, and equality is within bounds. A certificate within seven days of expiry is a failed `https` check, which is separate from a response-time breach. The predictive pipeline can also flag unusual latency behaviour, but it is not a forecast and is not calibrated for BLE physical units; treat it as a signal to investigate.

Alerts latch after notification. Reset an alert only after you have verified the condition; resetting allows another notification and does not repair the target. The [alert guide](https://readyforquantum.com/docs/alerts/) explains the three alert types.

## Use reports for a weekly view

A weekly HTML report can summarize host availability, response-time graphs and certificate state, with optional AI analysis using the actual measurements and configured limits. The [reports guide](https://readyforquantum.com/docs/reports/) explains what is included; host/report JSON contains actual values and units.

An illustrative report for `example.com` might show 99.9% availability, a median response around 240 ms, one TLS check with 21 days to expiry, and a content change on Tuesday. Those numbers are illustrative, not a benchmark; the point is to review the trend, the failures and the expiry window together.

The full account archive is a stored-record backup and currently preserves encoded readings. It is not the same contract as the actual-value host/report JSON.

## What it does not replace

- Lighthouse, PageSpeed Insights or WebPageTest for lab audits and resource waterfalls.
- Real-user monitoring for field Core Web Vitals and segmented user experience.
- APM or server tracing for application internals.
- An SEO guarantee: faster responses help, but ranking depends on many other factors.
- A conversion attribution model: monitoring shows availability and latency, not why a visitor bought.

## A practical setup

1. Write down the question: availability, response time, certificate or content change.
2. Choose the endpoint that answers it and the agent that can reach the site.
3. Add the host and enable it.
4. Watch a baseline window before setting a threshold or limit.
5. Add a response-time limit only after the baseline is stable.
6. Verify the account email and notification preferences.
7. Review the weekly report and adjust one setting at a time.

## Verify and next step

Open the chart and confirm that failures, gaps and current limit markers are being recorded. Check the certificate expiry and the response-time trend, then compare the same host from a second location if the site uses a CDN.

For the monitoring model behind these checks, read [real-time network monitoring: detect anomalies early](https://blog.readyforquantum.com/posts/realtimenetworkmonitoringdetectinganomaliesbeforetheybecomethreats/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=website-performance&utm_content=optimizingwebsiteperformancethrougheffectivemonitoring) if you need more hosts, locations or retention.
