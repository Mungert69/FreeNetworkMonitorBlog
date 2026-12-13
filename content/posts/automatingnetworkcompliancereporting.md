---
title: "Compliance reporting: evidence, not a certificate"
date: 2025-07-19T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AutomatingNetworkComplianceReporting-VKFF6G2CG9.jpg
categories: ["Compliance and Governance", "AI and Automation"]
featured: false
draft: false
questions:
  - "Can the assistant produce an audit report?"
  - "What should the evidence pack contain?"
  - "Can it give historical alerts?"
  - "Does it prove compliance?"
  - "How do I export it?"
answers:
  - "It can retrieve the host list, the latest data, alert flags and history, and it can help assemble the evidence. It does not generate a signed audit report or a certificate. The report is only as good as the scope, the checks and the owner behind it."
  - "Scope and period, the asset list, the checks configured, the results, incidents and exceptions, the owners and the review date. Keep the target, agent and date for each check. A summary without the target and agent is weak evidence. Keep it short enough to review."
  - "`get_host_data` can return a date range and the alert flags; the chart shows failures and current limit markers. The chart is not a historic alert-event log. For an incident narrative, keep the incident record alongside the data. Record the incident separately."
  - "No. It provides evidence that a service was checked, when, from where and with what result. A framework also needs policy, process, access control, training and legal review. Map the evidence to the control; do not claim the certification. The evidence supports the control; it does not replace it."
  - "Use the weekly reports and the account export where the plan provides them. Host/report JSON contains actual values and units; the full archive is a stored-record backup and currently encoded. Choose the export that matches the auditor's question. Keep the export with the scope and period."
---
A compliance report is evidence, not a certificate. It should show what was checked, where, when and with what result. Ready for Quantum can produce host data and reports; it cannot certify that you meet a framework. This guide shows how to build a defensible evidence pack.

**In Ready for Quantum**, `get_host_list` enumerates hosts, `get_host_data` returns the latest or historical result, and the weekly report summarises the period. The [reports guide](https://readyforquantum.com/docs/reports/) and [account guide](https://readyforquantum.com/docs/account/) explain the exports. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What the evidence pack should contain

| Element | Detail |
|---|---|
| Scope | Services, hosts, locations and the period |
| Asset list | Address, endpoint, agent, owner and enabled state |
| Checks | Endpoint, threshold or limit, and why it was chosen |
| Results | Status, response, timestamp and agent |
| Incidents | What happened, when and what changed |
| Exceptions | Accepted risks and who approved them |
| Review | Who reviewed the pack and when |

A pack without scope and ownership is a data dump. A pack without exceptions is unrealistic.

## How to build it

1. **Define the scope:** the service, the period and the control.
2. **List the assets:** `get_host_list` with detail.
3. **Pull the results:** `get_host_data` for the latest and the historical range.
4. **Include the alerts:** failures, limit breaches and incidents.
5. **Attach the report:** the weekly summary and the chart.
6. **Record the exceptions:** accepted risks and approvals.
7. **Review and store:** owner, date and location.

The assistant can retrieve the data and help write the summary. It cannot invent an approval or a control that was not operated.

## What it proves and does not prove

| The pack can show | The pack cannot show |
|---|---|
| A service was checked from a given agent | The service is free of vulnerabilities |
| A certificate was trusted and not near expiry | The application is compliant with every control |
| A result was recorded at a timestamp | The policy was followed by every team |
| An alert was raised and reset | The incident was handled correctly |
| A report was produced for the period | A certification body has approved the organisation |

The pack is one input to an audit. It is not the audit.

## Map evidence to controls

For each control, write one sentence:

- **Control:** what the framework requires.
- **Evidence:** the host, endpoint, agent, date and result.
- **Owner:** who operates the control.
- **Gap:** what the evidence does not cover.

This is more useful than a folder of screenshots. An auditor can follow the mapping; a screenshot without a target is hard to defend.

## Exports and retention

- **Weekly report:** a human-readable summary with graphs.
- **Host/report JSON:** actual values and units for machine checks.
- **Full archive:** a stored-record backup, currently encoded; not a like-for-like physical-value export.
- **Retention:** depends on the plan; use the live plan page and account docs.

Choose the export that answers the auditor's question. Do not hand over a full archive when a host report is what they asked for.

## Limits

- The platform does not certify compliance.
- A check covers the tested service, port and agent.
- A chart marker is not a historic alert-event log.
- The full archive is encoded, not a physical-value export.
- Policy, process and legal review remain outside the platform.
- Plan and retention limits apply.

## Next step

For the cost of manual evidence gathering, read [the hidden cost of manual monitoring](https://blog.readyforquantum.com/posts/thehiddencostsofmanualnetworkmonitoring/). When you have the scope and the owner, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=compliance&utm_content=automatingnetworkcompliancereporting).
