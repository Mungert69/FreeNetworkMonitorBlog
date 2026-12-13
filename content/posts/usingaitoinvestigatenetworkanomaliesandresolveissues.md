---
title: "Investigating network anomalies: a practical workflow"
date: 2024-12-03T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/UsingAIToInvestigateNetworkAnomaliesAndResolveIssues-7O5AMJYVPW.jpg
categories: ["Troubleshooting", "Network Monitoring"]
featured: false
draft: false
questions:
  - "How do I investigate an anomaly?"
  - "Which BusyBox commands?"
  - "How do I run ping?"
  - "What should I look for?"
  - "Does AI find the cause?"
answers:
  - "Confirm the host, endpoint and agent, then open the chart at the anomaly's time range. Compare with another agent and run the smallest diagnostic that separates DNS, reachability, TCP, TLS and the application. The assistant runs the tools; it does not decide the cause for you."
  - "Common commands are `ping`, `traceroute`, `ip addr`, `netstat -r` and DNS lookups such as `nslookup` or `dig`, where the agent's BusyBox build provides them. Not every build includes every command, so confirm before relying on it. Use the help or a supported check to confirm."
  - "Ask the assistant to call `run_busybox_command` with the command, the agent location and a line limit. For example: run `ping -c 4 8.8.8.8` from the selected agent and return 20 lines. Read the packet loss and latency, not only the final line."
  - "Look for packet loss, a latency jump, an unexpected route, a DNS answer that differs by location, or a TCP reset. A single sample is weak evidence; compare it with the chart and with another agent before acting. Compare the same target from another agent."
  - "No. The assistant can run a command and help interpret the output, but it does not prove the root cause. The engineer decides whether the pattern is a path, DNS, TLS or application problem, and what to change. Keep the raw output as the evidence."
---
An anomaly is a change from the baseline. Investigate in order: confirm the host and agent, read the chart, run the smallest diagnostic that separates the layers, then decide. The assistant executes the tools; it does not resolve the issue for you.

**In Ready for Quantum**, `get_host_data` shows the latest result, `run_busybox_command` runs supported local diagnostics, and `call_security_expert` delegates Nmap/OpenSSL. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## Start with the data

Ask for the latest result and the host configuration:

> Show me `get_host_data` for the host with dataset 0, then `get_host_list` for its endpoint, port, timeout and agent.

Read the status, endpoint, agent, timestamp and error. A failed check is not the same as a missing reading. The chart shows failures and gaps separately.

## Separate the layers

| Layer | Question | Check |
|---|---|---|
| DNS | Does the name resolve? | `dns` endpoint or a supported DNS command |
| Reachability | Does the host answer? | `icmp` or a BusyBox ping |
| TCP | Is the port open? | `rawconnect` or `nmap` |
| TLS | Is the certificate valid? | `https` or OpenSSL via the Security expert |
| HTTP | Is the service responding? | `http` or `https` |
| Application | Is the page usable? | `httpfull` or a manual check |

Do not jump from a failed ping to "the server is down". ICMP is often blocked. Do not jump from a 500 response to "the network is down".

## Run the smallest diagnostic

Ask for one command at a time:

> Using the selected agent, run `ping -c 4 8.8.8.8` and return 20 lines.

The assistant calls `run_busybox_command` with `command`, `agent_location` and `number_lines`. Read the packet loss, latency and error. If the command is unavailable, use a check or a different agent rather than inventing a result.

Useful commands include `ping`, `traceroute`, `ip addr`, `netstat -r` and `nslookup`/`dig` where the build supports them. Keep the output bounded.

## When to delegate

Use `call_security_expert` for Nmap or OpenSSL when you need port, service or TLS detail. Use the Penetration expert only for an authorized test, not for routine troubleshooting.

An on-demand diagnostic does not create history or alerts. If the check should recur, add a host with the matching endpoint.

## Read the result

Look for packet loss, a latency jump, an unexpected route, a DNS answer that differs by location, or a TCP reset. Compare the sample with the chart and another agent.

A single sample is weak evidence. A pattern across two locations is stronger. A change in one location may be a path issue, not a service failure.

## What not to do

- Do not reset an alert before verifying the condition.
- Do not treat one failed check as an outage.
- Do not run a broad scan to answer a DNS question.
- Do not assume a BusyBox command exists on every agent.
- Do not let the assistant's summary replace the raw output.

## Limits

- BusyBox command coverage depends on the agent build.
- A diagnostic covers the tested target and agent.
- A ping does not prove HTTP health.
- A chart marker is not a historic alert log.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the host-down workflow, read [host down: diagnose an outage with the AI assistant](https://blog.readyforquantum.com/posts/hostdowndiagnosingoutagesinrealtimewiththeassistant/). When you have an anomaly and an agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=troubleshooting&utm_content=usingaitoinvestigatenetworkanomaliesandresolveissues) and start with the data.
