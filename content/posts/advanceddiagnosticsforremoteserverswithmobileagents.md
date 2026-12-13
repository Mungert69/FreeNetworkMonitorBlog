---
title: Remote server diagnostics with a mobile agent
date: 2025-01-20T00:01:00
author: Mahadeva
image: /blogpics/NetworkMonitoring/NetworkMonitoring_62H20WT1.jpeg
categories: ["Agents and Edge Monitoring", "Troubleshooting"]
featured: false
draft: false
questions:
  - "When is a mobile agent useful?"
  - "What can it check?"
  - "What is unavailable?"
  - "How do I keep it reliable?"
  - "What are the limits?"
answers:
  - "When you need a check from a location where you cannot place a server, or a quick confirmation from a phone on the same network. It is a convenience and a second vantage point, not a replacement for a always-on server agent."
  - "Core reachability and web checks, DNS, and BLE where permissions allow. You can add hosts and read results through the account. A mobile agent can confirm whether a service is reachable from that network. It is not a full server agent."
  - "Browser automation endpoints and commands are disabled, Metasploit is unavailable, and background battery limits can delay polling. A mobile agent is not a full diagnostic host. Plan around those limits before you rely on it, and use a server agent for the rest."
  - "Keep the app in the foreground for a critical check, allow the required permissions, and do not rely on it for continuous coverage. Use a server agent for that. Record the agent and the network it used in the result."
  - "The device must be online and reachable. Battery and OS limits affect cadence. A mobile check covers one target at a time. Always keep the scope and the agent with the result, and do not treat a single run as a trend. Authorization and the Acceptable Use Policy always apply."
---
A mobile agent is a vantage point you can carry. It is useful for a quick check from a branch, a client site or a phone on the same Wi-Fi. It is not an always-on monitoring server, and it cannot run every tool.

**In Ready for Quantum**, a mobile agent is selected like any other location. Start with the [platform guide](https://readyforquantum.com/docs/platforms/) and the [getting-started guide](https://readyforquantum.com/docs/getting-started/).

## What it is good for

- Confirming reachability from a specific network.
- Checking a web service from a phone.
- Reading BLE advertisements where permissions allow.
- A quick second opinion during an incident.

## What it cannot do

| Capability | Mobile agent |
|---|---|
| Browser automation | Disabled |
| Metasploit | Unavailable |
| Continuous background polling | Limited |
| Full Nmap/NSE | Not the same as a server agent |

## Keep it reliable

- Keep the app in the foreground for a critical check.
- Grant the permissions the check needs.
- Use a server agent for continuous coverage.
- Confirm the agent in the result.

## Read the result

The agent is part of the evidence. A mobile check from a café network is not the same as a check from your data centre. Record the vantage point.

## Limits

- Device must be online.
- Battery and OS limits affect cadence.
- Coverage depends on the platform.
- Authorization always applies.

## Next step

For agent selection, read [self-hosted agents: monitoring from your own network](https://blog.readyforquantum.com/posts/enhancingnetworkmonitoringwithcustomagents/). To add a mobile check, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=diagnostics&utm_content=advanceddiagnosticsforremoteserverswithmobileagents).
