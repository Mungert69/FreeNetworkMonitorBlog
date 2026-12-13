---
title: "Distributed monitoring: agents, regions and comparison"
date: 2025-07-22T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AIForDistributedNetworkMonitoring-5N3BVYGS65.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "What is distributed monitoring?"
  - "How do I monitor multiple regions?"
  - "Can I see latency by region?"
  - "How do I add a new region?"
  - "Do I need an email?"
answers:
  - "It runs the same check from more than one agent location, so you can see whether a problem is global or local. You choose an agent per host, and the result records which one ran the check. It is not distributed tracing or a global traffic map."
  - "Call `get_agents` to see the available locations, then `add_host` with the address, endpoint and the agent for that region. For a private target, use a local agent that can reach it. A public target can use a service location. Use the same endpoint on each so the comparison is fair."
  - "Yes. `get_host_data` returns the latest result with the agent, timestamp and response time. Add the same target from two agents to compare latency and failures by location. The chart shows each host's history separately, so keep the host names clear."
  - "Install an agent on a host in the new region, register it, then add the hosts it should check. Capacity depends on the agent platform and the account. An ESP32 fits a fixed, low-power role; a Linux or Windows agent supports more tools."
  - "A verified email is needed for alerts, and you must be able to identify the account. When you are not logged in, use the `auth_key` returned by `add_host` for later edits. Do not share it; it authorises changes to that host."
---
Distributed monitoring answers one question well: is this problem everywhere, or only from here? You run the same check from two or more agents and compare. It is not distributed tracing and it does not draw a global traffic map.

**In Ready for Quantum**, `get_agents` lists locations, `add_host` binds a check to an agent, and `get_host_data` returns the result with its agent. Start with the [platform guide](https://readyforquantum.com/docs/platforms/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Why location is part of the result

The same address can answer quickly from one network and time out from another. DNS may resolve differently, a path may be filtered, or a regional service may be degraded. The agent is not a label; it is the vantage point.

Keep the host name explicit, such as `site-eu` and `site-us`, so the chart and the host list stay readable.

## Set up two locations

1. Ask for `get_agents` and note the locations.
2. Add the public target once per agent.
3. Use the same endpoint and port so the comparison is fair.
4. Verify the alert email.
5. Compare the first results before drawing a conclusion.

Example instruction:

> Add `example.com` on `https` from the EU agent and from the US agent, with alerts to the verified address.

## Read a comparison

| Pattern | Likely meaning |
|---|---|
| Both locations slow | The service or its upstream is slow |
| One location slow | A path, resolver or regional issue |
| One location fails, one passes | Filtering, DNS or a local outage |
| Both fail | The service may be down, or both agents are blocked |

A single pair of readings is weak evidence. Compare over a range and check the chart for gaps.

## Add a region

Install an agent where you need the vantage point, register it, then add the hosts it should check. A private target needs an agent inside that network; a public target can use a service location.

Agent capability matters. ESP32 has a fixed endpoint and command set; Linux, Windows and Docker agents support more diagnostics. Match the agent to the check, not the other way round.

## Compare, do not assume

- DNS can resolve differently by region.
- A firewall can allow one agent and block another.
- A CDN can serve different edges.
- An agent that is offline produces a gap, not a failure.

## Limits

- Each host is checked by one selected agent.
- Multiple locations mean multiple hosts, not one distributed trace.
- Public targets can use service locations; private targets need a local agent.
- Capacity depends on the plan and the agent platform.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the diagnosis sequence, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To compare two regions, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=distributed&utm_content=aifordistributednetworkmonitoring).
