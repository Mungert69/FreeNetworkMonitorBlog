---
title: "Network diagnostics for admins: a practical toolkit"
date: 2024-12-25T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/MetasploitForMobileSecurityAddressingVulnerabilitiesInMobileApplications-J461MZKFQ7.jpg
categories: ["Troubleshooting"]
featured: false
draft: false
questions:
  - "What can I diagnose with the assistant?"
  - "How do I check connectivity?"
  - "How do I read ping output?"
  - "How do I check interfaces?"
  - "When do I use Nmap or OpenSSL?"
answers:
  - "You can run supported BusyBox utilities on a chosen agent, read host data and a chart, and delegate Nmap or OpenSSL to the Security expert. The assistant is an operator interface, not a replacement for a full observability stack. Use it for a targeted check, then move to the right tool."
  - "Ask the assistant to call `run_busybox_command` with `ping` and the agent location. Keep the count small and the output bounded. A successful ping proves the host answered ICMP from that agent; it does not prove HTTP or the application is healthy."
  - "Read packets sent and received, packet loss and the round-trip times. Consistent low latency and no loss suggest a stable path. Loss or a latency jump suggests a path or load problem. ICMP may be blocked, so a failure is not proof that the service is down."
  - "Use `ip addr` or `ifconfig` where the agent's BusyBox build supports it. Look for an interface that is down, an unexpected address or a missing route. Do not treat an interface listing as a security audit. Use it to find a broken interface, not to audit the host."
  - "Use Nmap for ports and services, and OpenSSL for TLS protocol, cipher and chain detail. Delegate both to `call_security_expert`. Use a penetration test only with authorization; routine diagnostics should stay non-destructive. Keep the scan small, authorized and bounded. State the target and agent in the result."
---
Network diagnostics is a small toolkit used in a sensible order. Start with the symptom, check the host and agent, then run the smallest command that separates DNS, reachability, the interface and the application. The assistant executes the tools; it does not guess the cause.

**In Ready for Quantum**, `run_busybox_command` runs supported local utilities, `get_host_data` shows the latest reading, and `call_security_expert` delegates Nmap/OpenSSL. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The first three checks

| Question | Check | What it proves |
|---|---|---|
| Does the name resolve? | `dns` endpoint or `nslookup`/`dig` | Resolution from the selected agent |
| Does the host answer? | `ping` via `run_busybox_command` | ICMP reachability, not HTTP health |
| Is the interface up? | `ip addr` or `ifconfig` | Local interface state on that agent |

Do not start with a port scan when the question is DNS. Do not start with a TLS check when the host does not answer.

## Run a ping

Ask for a bounded command:

> Using the selected agent, run `ping -c 4 8.8.8.8` and return 20 lines.

The assistant calls `run_busybox_command` with `command`, `agent_location` and `number_lines`. Read the loss and the round-trip times. A single failed ping is weak evidence; compare with another agent and the chart.

## Check interfaces

Ask for `ip addr` or `ifconfig` where the build supports it. Look for an interface that is down, an unexpected address or a missing route. A listing does not prove the firewall, DNS or application is correct.

## Check DNS

Use the `dns` endpoint for a recurring resolution check, or a supported `nslookup`/`dig` for a one-off. Compare the answer from two agents; a split-horizon or resolver problem can look like an application failure.

## When to switch tools

- **Ports and services:** Nmap via `call_security_expert`; use `-sV` on a small port list.
- **TLS:** OpenSSL via `call_security_expert`; use the `https` endpoint for recurring trust and expiry.
- **File integrity:** on a Debian host, the `configintegrity` endpoint after the server-side setup.
- **Packet-level detail:** a packet capture, not a ping or a port scan.

Keep the diagnostic non-destructive. An exploit or a broad scan needs explicit authorization.

## Read the output

A result is a fact about one target from one agent. A pattern across two agents is stronger. A clean check does not prove the service is healthy for every user.

## Limits

- BusyBox command coverage depends on the agent build.
- ICMP can be blocked while HTTP works.
- A ping does not prove application health.
- Nmap/OpenSSL cover the tested target and connection.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the investigation sequence, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). When you have a symptom and an agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=diagnostics&utm_content=simplifyingnetworkdiagnosticswithaitoolsforeveryadmin) and run one check at a time.
