---
title: Switching a monitor between agents and regions
date: 2025-11-13T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/switchingagentsrunningtestsfromlondonberlinoryourlocalnetwork-RAL4ZSCVK1.jpg
categories: ["Agents and Edge Monitoring", "Network Monitoring"]
featured: false
draft: false
questions:
  - "How do I list agents?"
  - "How do I move a monitor?"
  - "Switch or duplicate?"
  - "Why use a local agent?"
  - "How do I read the result?"
answers:
  - "Call `get_agents`. It lists the available service locations and any local agents on your account. If no local agent appears, install one first. Pick a location that can reach the target and matches the users whose experience you want to test."
  - "Use `edit_host` with the monitor's id and set `agent_location` to the new location. Future checks run from there. The history stays with the monitor, but the vantage point changes, so label the host clearly if you compare periods. Confirm the saved configuration before the next run."
  - "Switching moves the existing monitor, so it no longer runs from the old location. Adding a second monitor with `add_host` keeps both active for a side-by-side comparison. Switch when you want to relocate; duplicate when you need both views at once."
  - "A local agent can reach private addresses and internal services that a public service location cannot. It is the right choice for a LAN server, an internal DNS name or a firewall-restricted service. Confirm the agent's network position before relying on it."
  - "Use `get_host_data` with `dataset_id` 0 and include the address and agent. Read the status, response time, TLS details and any alert. The agent is part of the result, so the same address can show a different picture by location. Keep both hosts labelled by location."
---
A monitor has one agent at a time. You can move it to another region, or add a second monitor and keep both. The choice depends on whether you want to relocate the check or compare two vantage points.

**In Ready for Quantum**, `get_agents` lists locations, `edit_host` moves a monitor, and `add_host` creates a second one. Start with the [platform guide](https://readyforquantum.com/docs/platforms/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## Switch or duplicate

| Goal | Action |
|---|---|
| Relocate the check | `edit_host` with a new `agent_location` |
| Compare two regions | `add_host` once per region |
| Test a private target | Use a local agent |
| Keep a clean history | Duplicate and name each host by location |

Switching changes the vantage point of the existing monitor. Duplicating gives you two independent series.

## List the agents

> Which agents can run this check?

`get_agents` returns the service locations and any local agents. If the region you need is missing, install an agent there first.

## Move a monitor

> Move the London monitor for `example.com` to Berlin.

`edit_host` with the id and the new `agent_location`. The next check runs from Berlin. The stored history remains, so note the change if you compare before and after.

## Duplicate for comparison

> Add `example.com` on `https` from Berlin as a second monitor and keep London.

Use the same endpoint, port and timeout so the comparison is fair. Name the hosts by location, such as `example-eu` and `example-us`, so the chart is readable.

## Use a local agent

A public service location cannot reach a private address. For a LAN server or an internal DNS name, use an agent inside that network. An ESP32 fits a fixed role; a Linux, Windows or Docker agent supports more diagnostics.

## Read the result

`get_host_data` with `dataset_id` 0 returns the latest reading. Include the address and the agent. Read the status, response time, TLS details and any alert.

A difference between two locations can be a CDN edge, a DNS answer or a route. A single pair of readings is weak evidence; compare over a range.

## Limits

- One monitor runs from one agent at a time.
- Moving a monitor keeps its history but changes the vantage point.
- A local agent cannot bypass a firewall or a routing problem.
- A duplicate monitor has its own history and alert state.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the comparison model, read [distributed monitoring: agents, regions and comparison](https://blog.readyforquantum.com/posts/aifordistributednetworkmonitoring/). To move a monitor, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=agents&utm_content=switchingagentsrunningtestsfromlondonberlinoryourlocalnetwork).
