---
title: Scheduled compliance reports with Connects
date: 2025-11-15T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/automatingnetworkcompliancecreatingscheduledreportswiththeassistant-CZAWC5R5Y3.jpg
categories: ["Compliance and Governance", "Reports and Data Analysis"]
featured: false
draft: false
questions:
  - "How is the agent chosen?"
  - "Which checks are included?"
  - "How are current and history combined?"
  - "How is the email scheduled?"
  - "Can I preview the report?"
answers:
  - "The assistant calls `get_agents` and picks a location that matches the purpose. An internet-facing check can use a service location; an internal asset needs a local agent. The report records which agent produced each result, so the choice is visible to a reviewer."
  - "Representative checks are `https` for certificate and availability, `http` or `icmp` for uptime, and `nmap`/`nmapvuln` for exposed services where the agent supports it. They provide the raw results. The report formats them; it does not add a control the checks did not test."
  - "Current status comes from `get_host_data` with `dataset_id` 0. History uses a null dataset with `date_start` and `date_end`, so the report can calculate uptime, latency and failure counts over the window. Keep the window and the agent in the report so the numbers are reproducible."
  - "The assistant delegates to `call_connect_expert` to build a periodic Connect in C# that queries the API, renders HTML and text and sends email. A Connect is a recurring check, so review its schedule and scope. A one-off report is a Command Processor instead."
  - "Yes. Build a one-off Command Processor with `call_cmd_processor_expert` that generates the HTML and text files without sending email. Inspect the output, then schedule the Connect. Preview first so a formatting error does not reach the whole distribution list. Keep the files as the preview record."
---
A scheduled compliance report is a pipeline, not a button. Monitoring produces results, a query selects a window, a template renders the page, and a schedule sends it. The assistant can build that pipeline, but the evidence still comes from the checks you configured.

**In Ready for Quantum**, `get_host_data` supplies current and historical results, and `call_connect_expert` or `call_cmd_processor_expert` builds the report. Start with the [reports guide](https://readyforquantum.com/docs/reports/) and the [compliance guide](https://readyforquantum.com/docs/compliance/).

## The pipeline

| Stage | What happens |
|---|---|
| Checks | `https`, `http`, `icmp`, `nmap` record results |
| Current status | `get_host_data` with `dataset_id` 0 |
| History | A date range with `date_start` and `date_end` |
| Render | HTML and plain text from the results |
| Delivery | A Connect sends email on its schedule |

A report is only as good as the checks behind it. It does not invent a control the checks did not test.

## Choose the checks

Pick the checks that answer the control question:

- `https` for certificate trust, expiry, availability and response time.
- `http` or `icmp` for basic uptime.
- `nmap` or `nmapvuln` for exposed services, where the agent and tooling support it.
- `configintegrity` for tracked Debian file changes.

Keep the endpoint and agent in the report. A reviewer needs to know what was tested and from where.

## Build the report

The assistant delegates the work:

- **Connect** — a recurring C# check that queries the API, renders the report and sends email. It has a schedule, so treat it as production code.
- **Command Processor** — a one-off task. Use it to generate the files and inspect them before scheduling.

Ask for a preview first. A formatting error in a weekly email reaches everyone on the list.

## Schedule it

A typical request is a weekly summary on Monday morning, plus a daily status on weekdays. State the time zone and the recipients. Confirm the schedule and the scope before enabling it.

## What the report can and cannot say

It can say that a check ran, when, from which agent, and what it returned. It can summarise uptime, latency and failures over the window.

It cannot certify compliance, replace an assessor or cover a control that was never checked. Keep the technical record separate from the compliance decision.

## Limits

- A report covers the configured checks, not the whole control set.
- Historical summaries depend on stored readings and the selected window.
- Connects are recurring code; review and version them.
- Email requires a verified address and notifications enabled.
- A clean report is evidence, not proof that every control is met.

## Next step

For the evidence mapping, read [compliance monitoring: turning checks into evidence](https://blog.readyforquantum.com/posts/automatingcompliancecheckswithai/). To build the first report, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=reports&utm_content=automatingnetworkcompliancecreatingscheduledreportswiththeassistant).
