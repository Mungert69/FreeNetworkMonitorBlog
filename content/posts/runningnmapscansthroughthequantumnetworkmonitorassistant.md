---
title: How to run an Nmap scan through the AI assistant
date: 2025-11-03T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/runningnmapscansthroughthequantumnetworkmonitorassistant-Y3IF9WOKNP.jpg
categories: ["Nmap and Network Scanning"]
featured: false
draft: false
questions:
  - "Why scan the same target from more than one agent?"
  - "What is a good first Nmap scan?"
  - "When should I use nmapvuln instead of nmap?"
  - "What do open, closed and filtered mean?"
  - "Does a one-off scan create alerts?"
answers:
  - "Different locations can see different results because of CDNs, geo-routing, firewall rules or region-specific access controls. Scanning from two agents helps you spot exposure that is visible from one network but not another. The monitor location is part of the result, not a label."
  - "Start with a small service scan: `-sV` on a short port list such as 22, 80 and 443, from an agent that can reach the target. Use it to establish a baseline of open ports and services before you automate anything. A broad all-port scan is slower and noisier than most first investigations need."
  - "Use `nmapvuln` after you have a service baseline and want script-based vulnerability checks. It runs Nmap's vulnerability scripts, takes longer and can produce false positives. Validate findings against patch levels, versions and the asset inventory; a script hit is a lead, not a confirmed vulnerability."
  - "Open means the port accepted a TCP connection. Closed means the host responded but no service was listening. Filtered means the probe did not get a clear response, often because a firewall dropped it. None of these labels alone proves that a service is safe or that a vulnerability exists."
  - "No. An on-demand `run_nmap` scan is an investigation; it does not create a recurring host, history or alert. To monitor for drift, add a host with the `nmap` or `nmapvuln` endpoint, choose the agent and arguments, and let the platform record each run."
---
An Nmap scan through the Ready for Quantum assistant is an authorized, on-demand diagnostic from a chosen agent. Ask for the target, ports and scan type; the assistant delegates to the Security expert, which runs the Nmap command processor and returns the output. This guide shows how to choose the agent, read the result and turn a useful scan into recurring monitoring.

**In Ready for Quantum**, ask the assistant for a one-off scan; it delegates to the Security expert with `call_security_expert`, which uses `run_nmap`, then `add_host` with the `nmap` or `nmapvuln` endpoint when the check should recur. The [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) covers tool scope and authorization; the [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks.

## Before you scan

Nmap sends probes to a target. Run it only on systems you own or have written permission to test, and follow the Acceptable Use Policy. Write down the target, the port range, the scan type and the change window before you start. If the target is a third party or a shared service, confirm that the permission covers active scanning, not just normal traffic.

A scan is not a penetration test and not a compliance certificate. It reports what the selected agent and Nmap version could observe. It does not prove that no vulnerabilities exist or that every service is known.

## Choose the agent

The agent determines what the scan can do. A capable .NET agent can run the full Nmap tool with the installed scripts. An ESP32 runs a bounded TCP scan with a fixed argument set: no NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Its `-sV` reports IANA TCP service-name hints, not active version detection.

Choose a location that can reach the target. A public target can use a service location; a private address needs a local agent on that network. If the service is behind a CDN or a regional firewall, scan from more than one location and compare. The [platform guide](https://readyforquantum.com/docs/platforms/) explains agent coverage.

## Choose the scan

| Goal | Starting arguments | Notes |
|---|---|---|
| Host discovery | `-sn` | Bounded IPv4 CIDR on ESP32 (`/24`–`/32`, max 254 targets) |
| Service baseline | `-sV -p 22,80,443 --reason --open` | Small port list first; `-sV` is active on .NET, IANA hints on ESP32 |
| Broader port check | `-p 1-1024` | Slower; use a timeout that fits the scan |
| Vulnerability scripts | `--script vuln` | .NET agent with scripts installed; longer and noisier |
| Recurring service scan | endpoint `nmap` | Runs with `-sV`; add arguments for ports/scripts |
| Recurring vulnerability scan | endpoint `nmapvuln` | Runs with `--script vuln`; validate findings |

The `nmap` and `nmapvuln` endpoints are different from the one-off `run_nmap` command. The endpoint creates history and alerts; the command is a point-in-time investigation. Do not expect an on-demand scan to appear in the chart unless you also add a host.

## Run the scan

A useful request names the target, the agent and the arguments:

> Using the selected agent, run an authorized Nmap service scan on `api.example.com` with `-sV -p 22,80,443 --reason --open`. Return the open ports, service names and any command errors.

The assistant should call `call_security_expert` with the target, the scan options and the agent; the Security expert then calls `run_nmap` and returns the function result, the target and the agent. A suggested command is not evidence that the scan ran. If the output is truncated or the job is still running, ask for the status or narrow the scan.

Keep the first scan small. A short port list on one host produces a result you can read and compare; a full-range scan with scripts produces a large output and a longer timeout before you have a baseline.

## Read the result

Start with the port state. Open ports are listening; closed ports responded without a listener; filtered ports did not give a clear response. Then read the service and version fields, but treat them according to the agent: a .NET `-sV` can perform active version detection, while an ESP32 `-sV` is a service-name hint from its built-in table.

Look for changes rather than a single snapshot: a new open port, a service that moved, an admin interface that appeared, a certificate that changed. Compare the result with the previous run and with another location. A difference between locations is a finding about reachability, not automatically a vulnerability.

If you ran vulnerability scripts, treat each hit as a lead. Check the service version, the patch level and the script's own caveats. Nmap scripts can produce false positives, and a clean script run does not prove the absence of vulnerabilities.

## Turn it into recurring monitoring

When the scan answers a question you want to keep asking, add a host:

- **Address:** the target hostname or IP.
- **Endpoint:** `nmap` for service discovery or `nmapvuln` for script-based checks.
- **Arguments:** the port list and options the agent supports.
- **Monitor location:** the agent that can reach the target.
- **Timeout:** long enough for the scan, but not so long that a stuck run blocks the schedule.

Use `get_host_data` to read the latest result and the chart to see changes over time. If an alert fires after a new port appears, investigate it, then reset the alert only after you have verified the condition. Resetting does not fix the target; it allows another notification.

## Limits and common mistakes

- ESP32 Nmap cannot run NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR scans.
- ESP32 `-sV` is not active version detection; do not present its service names as confirmed versions.
- Script-based scans need a .NET agent with the Nmap scripts installed.
- A scan from one location does not describe every network path.
- A clean scan is not proof that no vulnerabilities exist.
- Metasploit is not available on Android or ESP32; Nmap availability depends on the agent.
- An on-demand scan does not create history or alerts by itself.

## Verify and next step

Confirm the target, agent and arguments in the returned result, then compare the open ports with the previous run. If the next question is TLS or certificate related, read [using OpenSSL via the assistant for SSL/TLS checks](https://blog.readyforquantum.com/posts/usingopensslviatheassistantforssltlssecuritychecks/) before you add a recurring certificate check. If you need to automate the same Nmap conversation, read [automated Nmap scans through AI conversation](https://blog.readyforquantum.com/posts/automatednmapscansthroughaiconversation/).

When you are ready to run an authorized scan on your own target, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap-scanning&utm_content=runningnmapscansthroughthequantumnetworkmonitorassistant) and ask it to show the target and agent in the result.
