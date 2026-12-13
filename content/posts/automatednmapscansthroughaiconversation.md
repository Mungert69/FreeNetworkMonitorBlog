---
title: From a chat request to a recurring Nmap scan
date: 2025-04-05T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumResistantCryptographyPreparingForThePostQuantumWorld-BPUQHWR1IA.jpg
categories: ["Nmap and Network Scanning", "AI and Automation"]
featured: false
draft: false
questions:
  - "Can I run Nmap by chatting?"
  - "How does the assistant choose scan options?"
  - "Can I scan a private range?"
  - "Can I automate it?"
  - "Do I need Nmap knowledge?"
answers:
  - "Yes. You describe the target and the scan type; the assistant calls `call_security_expert`, which uses `run_nmap` with `scan_options` and `target`. You still confirm authorization, choose an agent that can reach the target and decide whether the scan should recur. A chat request is a convenience, not a licence to scan."
  - "The assistant interprets the request and proposes options, but you should confirm them. A useful request names the target, the port range and the scan type. `run_nmap` takes `scan_options` and `target`; the Security expert returns the output. Review the options before a broad or scripted scan."
  - "Use a local agent on that network. Private addresses such as `192.168.x.x` or `10.x.x.x` cannot be reached from a service location. Confirm the authorization covers the range, keep the scan bounded and start with a small port list. Keep the range small on the first run."
  - "Add a host with the `nmap` endpoint for service discovery or `nmapvuln` for script-based checks. The recurring host creates history and alerts; the one-off `run_nmap` does not. Use `get_host_data` to read the latest result and the chart to see changes."
  - "You do not need to memorize flags, but you do need to understand scope, ports, timing and how to read an open/closed/filtered result. ESP32 Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Use a .NET agent for a full NSE scan."
---
A natural-language Nmap request is a convenience, not a licence to scan. The assistant turns the request into a target, scan options and an agent, delegates to the Security expert, and returns the result. You still confirm authorization and decide whether the check should recur. This guide shows the full loop.

**In Ready for Quantum**, the assistant calls `call_security_expert`; the Security expert uses `run_nmap` with `scan_options`, `target` and `agent_location`. To make the scan recurring, add a host with the `nmap` or `nmapvuln` endpoint. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What the assistant needs from you

- **Authorization:** you own the target or have written permission to scan it.
- **Target:** an IP, hostname or CIDR range inside that authorization.
- **Agent:** a location that can reach the target; a private range needs a local agent.
- **Scan type:** host discovery, a port list, service detection or a scripted check.
- **Output limit:** start small so the result is readable.

Without those, a vague “scan my network” is not a safe request. The assistant should ask for the missing scope, not guess it.

## From request to scan

1. Ask which agents are available with `get_agents`.
2. Choose the agent that can reach the target.
3. Ask the assistant to delegate the scan to the Security expert.
4. Read the returned target, agent and output.
5. Decide whether to narrow the scan, stop, or turn it into a recurring host.

A useful request:

> Using the selected agent, run an authorized Nmap service scan on `192.168.1.0/24` with `-sV -p 22,80,443 --reason --open`. Return the open ports and services.

The Security expert uses `run_nmap` with `scan_options` and `target`. A suggested command is not evidence that the scan ran; check the result.

## Choose the scan

| Goal | Starting options | Notes |
|---|---|---|
| Host discovery | `-sn` | Bounded IPv4 CIDR on ESP32 |
| Service baseline | `-sV -p 22,80,443 --reason --open` | Small port list first |
| Broader port check | `-p 1-1024` | Slower; set a realistic timeout |
| Vulnerability scripts | `--script vuln` | .NET agent with scripts; longer and noisier |
| Recurring service scan | endpoint `nmap` | Runs with `-sV` |
| Recurring vulnerability scan | endpoint `nmapvuln` | Runs with `--script vuln` |

`-sV` is active version detection on a .NET agent. On ESP32 it reports IANA TCP service-name hints, not active version detection. ESP32 Nmap also has no NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Use a .NET agent for a full NSE scan.

## Read the result

Open ports accepted a TCP connection; closed ports responded without a listener; filtered ports did not give a clear response. A service name or version is a lead, not proof of a vulnerability. A clean scan is not proof that no vulnerability exists.

Look for changes rather than a single snapshot: a new port, a service that moved, an admin interface that appeared. Compare the same target from another agent if the service uses a CDN or a regional path.

## Make it recurring

When the scan answers a question you want to keep asking, add a host:

- **Address:** the target hostname or IP.
- **Endpoint:** `nmap` or `nmapvuln`.
- **Args:** the port list and options the agent supports.
- **Monitor location:** the agent that can reach the target.
- **Timeout:** long enough for the scan, not so long that a stuck run blocks the schedule.

Use `get_host_data` to read the latest result and the chart to see changes. If an alert fires after a new port appears, investigate and reset it after verification. Resetting does not fix the target.

## What not to automate

- A broad all-port scan on a schedule without a reason.
- A scripted vulnerability scan against a target you do not own.
- An exploit module; `nmapvuln` is a scan, not an authorised exploitation step.
- A scan that runs continuously because it is easy to add.
- A result presented as proof that no vulnerability exists.

## Limits

- ESP32 Nmap is bounded; .NET Nmap needs the tool and scripts installed.
- A scan from one agent does not describe every network path.
- Version detection can be wrong or incomplete.
- A one-off `run_nmap` does not create history or alerts.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the detailed Nmap workflow, read [how to run an Nmap scan through the AI assistant](https://blog.readyforquantum.com/posts/runningnmapscansthroughthequantumnetworkmonitorassistant/). When you have an authorized target and a chosen agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap-scanning&utm_content=automatednmapscansthroughaiconversation) and start with `get_agents`.
