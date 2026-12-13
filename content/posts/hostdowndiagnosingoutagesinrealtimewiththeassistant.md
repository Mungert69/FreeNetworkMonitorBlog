---
title: "Host down: diagnose an outage with the AI assistant"
date: 2025-11-23T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/hostdowndiagnosingoutagesinrealtimewiththeassistant-YDI8KHYXMT.jpg
categories: ["Alerts and Incident Response", "Troubleshooting"]
featured: false
draft: false
questions:
  - "How do I find out why a host is down?"
  - "Why run diagnostics from more than one agent?"
  - "What checks can the assistant run?"
  - "How do I prevent the same outage?"
  - "What happens after the fix?"
answers:
  - "Start with `get_host_data` for the host and dataset 0. Read the status, endpoint, agent location and error text, then check whether the configured failure threshold was actually exceeded. A single failed check is not an outage; it may be a path, DNS, TLS or application problem."
  - "A second location separates a service failure from a network-path failure. `get_agents` lists the available locations, including your local agents. If one region fails and another succeeds, suspect routing, a CDN or an upstream provider; if both fail the same way, look at the service or host."
  - "The assistant can call `run_busybox_command` for supported ping, traceroute and DNS utilities, `call_security_expert` for Nmap or OpenSSL checks, and `add_host` to turn a useful diagnostic into a recurring monitor. It runs these on request; it does not investigate autonomously. Check the returned target and agent."
  - "Turn the repeated diagnostic into a recurring host. Add `https` for certificate and availability checks, `nmap` or `nmapvuln` for port and service drift, or `dns` for resolution. Set the failure threshold and measurement limits from a baseline, then review the chart and weekly report."
  - "Re-read `get_host_data` to confirm the service is healthy, then use `reset_alerts` with `alert_type: monitor` or `predict`. Resetting allows another notification; it does not repair the target. If the condition persists, check the threshold and agent before resetting again, and verify the next reading."
---
A host-down alert is a starting point, not a diagnosis. Confirm which check failed, from which agent, then work down the layers: DNS, reachability, TCP, TLS, application. Ready for Quantum's assistant can run those checks on request; it does not investigate autonomously. This guide shows a practical order.

**In Ready for Quantum**, use `get_host_data` to read the alert, `get_agents` to compare locations, `run_busybox_command` for supported network utilities, and `call_security_expert` for Nmap or OpenSSL. Then use `add_host` to make the useful check recurring and `reset_alerts` after verification. Start with the [alert guide](https://readyforquantum.com/docs/alerts/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## Start with the alert, not the tool

Ask for the latest data for the affected host:

> Show me `get_host_data` for `api.example.com` with dataset 0 and detail enabled.

Read four things: the status, the endpoint, the agent location and the error text. Then check the host configuration with `get_host_list` to confirm the endpoint, port, timeout and failure threshold. A 30-second timeout and a five-failure threshold produce a different signal from a single ping.

An alert can be an availability failure, a measurement breach or a predictive flag. An availability alert means the configured number of checks failed; it does not prove that every user is affected. A measurement breach means a successful reading left the low/high range; it is not a failure. A predictive alert is a latency pattern, not a forecast.

## Work down the layers

| Layer | Question | Check | What a result means |
|---|---|---|---|
| DNS | Does the name resolve? | `dns` endpoint or a supported `dig`/`nslookup` | Resolution from the selected agent, not global DNS |
| Reachability | Does the host answer? | `icmp` or `run_busybox_command` ping | ICMP can be blocked while HTTP works |
| TCP | Is the port open? | `rawconnect` or `nmap` | TCP reachability, not application health |
| TLS | Is the certificate valid? | `https` or OpenSSL via the Security expert | Trust and expiry; separate from the application |
| HTTP | Is the service responding? | `http` or `https` | A 4xx/5xx can still complete; read the status |
| Application | Is the page usable? | `httpfull` or a manual check | Rendered page, not every user journey |

Do not jump from a failed ping to "the server is down". ICMP is often blocked. Do not jump from a 500 response to "the network is down". The order matters because each layer rules out a different cause.

## Compare agents

Ask the assistant to list the available locations:

> List the available agents with `get_agents`.

Run the same check from a second location. A service failure usually appears from both; a path or regional issue appears from one. A local agent is the right choice for a private address; a service location is usually enough for a public website.

The location is part of the result. If one agent sees a timeout and another sees a fast response, the difference is the finding. Compare the same endpoint and port, not an `icmp` check from one agent with an `https` check from another.

## Run diagnostics

`run_busybox_command` runs supported BusyBox utilities on a capable agent. Useful commands include `ping`, `traceroute`, `ip addr`, `netstat -r` and DNS lookups such as `nslookup` or `dig`, where the agent's BusyBox build provides them. Pass the command, the agent location and an output line limit.

For port and service questions, ask the assistant to delegate to the Security expert:

> Using the selected agent, run an authorized Nmap service scan on `api.example.com` with `-sV -p 443 --reason --open`.

The Security expert uses `run_nmap` with `scan_options` and `target`; the result should include the target and agent. For TLS, use `call_security_expert` with an OpenSSL request. Run these only on systems you own or have written permission to test.

On-demand diagnostics do not create history or alerts. If the check should recur, add a host with the matching endpoint.

## Fix and verify

After remediation, re-read `get_host_data` and confirm the status, response time and certificate state. Then reset the alert:

> Reset the monitor alert for `api.example.com` on the `https` endpoint from the selected agent.

`reset_alerts` accepts a host filter (`id`, `address`, `endpoint`, `port`, `agent_location`) and `alert_type` of `monitor` or `predict`. Monitor and predictive alerts reset separately. If you are not signed in, include the auth_key returned when the host was added.

Resetting does not repair the target. It clears the latched state and allows another notification. If the next check still fails, the alert will fire again according to the threshold.

## Prevent the next one

Turn the diagnosis into a recurring check:

- Add `https` for certificate and availability coverage.
- Add `nmap` or `nmapvuln` for port and service drift.
- Add `dns` if resolution was the failing layer.
- Set the availability threshold and measurement limits from a baseline.
- Review the chart markers and the weekly report.

The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks. The [platform guide](https://readyforquantum.com/docs/platforms/) shows which agents can run them.

## What not to do

- Do not reset an alert before verifying the condition.
- Do not treat one failed check as an outage.
- Do not treat a ping failure as proof that HTTP is down.
- Do not run Nmap, OpenSSL or Metasploit without authorization.
- Do not assume a BusyBox command exists on every agent.
- Do not describe the assistant as an autonomous incident-response system.

## A practical runbook

| Step | Ask for | What to verify |
|---|---|---|
| 1 | `get_host_data` dataset 0 | Status, endpoint, agent and error |
| 2 | `get_host_list` | Endpoint, port, timeout and threshold |
| 3 | `get_agents` | A second location that can reach the target |
| 4 | `run_busybox_command` | Ping, route or DNS result from each agent |
| 5 | `call_security_expert` | Nmap/OpenSSL result with target and agent |
| 6 | `add_host` | A recurring check for the layer that failed |
| 7 | `reset_alerts` | The condition is fixed and the alert is cleared |

## Limits

- The assistant runs tools on request; it does not watch or act autonomously.
- BusyBox commands depend on the agent's build and installed utilities.
- Metasploit is not available on Android or ESP32; Nmap on ESP32 is a bounded TCP scan.
- A diagnostic is not a packet capture and does not prove the absence of a fault.
- A clean recheck confirms the tested endpoint from the tested agent, not every user path.

## Verify and next step

Confirm the host is enabled, the alert state is cleared and the next reading is healthy. If the outage was certificate-related, read [automated alerts: set up, pause and reset notifications](https://blog.readyforquantum.com/posts/automatedalertssettingupandresettingnotificationswiththeassistant/) for the alert lifecycle.

When the next alert arrives, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=troubleshooting&utm_content=hostdowndiagnosingoutagesinrealtimewiththeassistant) and start with `get_host_data` before changing anything.
