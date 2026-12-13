---
title: "Self-hosted agents: monitoring from your own network"
date: 2025-01-17T00:00:00
author: Mahadeva
image: /blogpics/NetworkMonitoring/NetworkMonitoring_PESWN78Z.jpeg
categories: ["Custom Development", "Network Monitoring"]
featured: false
draft: false
questions:
  - "What is a self-hosted agent?"
  - "How do I start?"
  - "What local tools can it use?"
  - "Can I extend it?"
  - "What are the limits?"
answers:
  - "A self-hosted agent runs on your own Windows, Linux, Docker or ESP32 host and checks targets from inside that network. It is the right choice for private addresses, internal DNS and local tools. A public site can use a service location instead."
  - "Install the agent for the platform, register it, then add a host with the address, endpoint and that agent location. The agent's network position decides what it can reach. Verify the first result with `get_host_data` before relying on alerts. Record the agent so you can compare later."
  - "Local tools include BusyBox utilities such as ping and interface checks, Nmap and OpenSSL on supported agents, and camera capture where available. ESP32 has a smaller bounded set. Not every command exists on every build, so confirm before relying on it."
  - "Yes, within the extension model: a periodic Connect in C#, a one-off Command Processor, or a multi-step AgentFlow. The assistant delegates the build with `call_connect_expert`, `call_cmd_processor_expert` or `call_agent_flow_expert`. Custom code runs on the agent, so review and bound it. Keep it reviewable and reversible."
  - "The agent must be reachable, up to date and able to see the target. A container or VM needs the right mounts and network access. ESP32 cannot run dynamic C#, a browser or Metasploit. Plan capacity and updates before depending on it."
---
A self-hosted agent is how you monitor what the public internet cannot see. It runs inside your network, checks private addresses and local services, and can use tools installed on that host. The trade-off is that you own its availability and updates.

**In Ready for Quantum**, install the agent, register it, then bind hosts to it with `add_host`. Start with the [platform guide](https://readyforquantum.com/docs/platforms/) and the [getting-started guide](https://readyforquantum.com/docs/getting-started/).

## When a local agent is the right choice

| Target | Better check location |
|---|---|
| Public website | A service location near your users |
| Private server or database | A local agent inside the network |
| Internal DNS name | A local agent that uses that resolver |
| Device on a branch LAN | An agent on that LAN or a routed segment |
| BLE sensor | A nearby agent with Bluetooth access |

A service location cannot reach a private address. A local agent can, if the network allows it.

## Install and register

1. Choose the platform: Windows, Linux/.NET, Docker or ESP32.
2. Install the agent and register it with the account.
3. Confirm it appears in `get_agents`.
4. Add a host with the address, endpoint and agent location.
5. Read the first result with `get_host_data`.

For a container, mount only what the check needs and give it network access to the target. For a VM, keep it patched like any other host.

## Use local tools

The agent runs the commands it supports: BusyBox utilities, Nmap, OpenSSL, camera capture and the BLE commands where the platform allows. A command that exists on a Linux agent may not exist on ESP32.

Confirm the tool before relying on it. An on-demand command does not create history; a recurring check does.

## Extend the agent

Three extension types cover most needs:

- **Connect** — a recurring C# check with history, limits and alerts.
- **Command Processor** — a one-off task whose output you inspect.
- **AgentFlow** — a saved multi-step workflow with inputs and branches.

The assistant delegates the build to the matching expert. Review custom code before scheduling it, and keep its scope bounded.

## Limits

- The agent must be running and able to reach the target.
- A local agent does not bypass a firewall or a routing problem.
- Platform capability varies; ESP32 is the most constrained.
- Custom code runs with the agent's access; treat it as privileged.
- A quiet check is not proof that the service is healthy.

## Next step

For the extension choice, read [purpose-built processors: command, Connect or AgentFlow?](https://blog.readyforquantum.com/posts/frompingtoprecisioncraftingpurposebuiltprocessorsfornetworkinsights/). To place an agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=agents&utm_content=enhancingnetworkmonitoringwithcustomagents).
