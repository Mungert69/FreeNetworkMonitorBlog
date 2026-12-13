---
title: "AI plus traditional tools: a hybrid diagnostic stack"
date: 2024-11-07T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/CombiningAIWithTraditionalNetworkingToolsForEnhancedEfficiency-42IORO9G4W.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "Which tools should I keep?"
  - "When does the assistant help?"
  - "When should I use the CLI?"
  - "What does the agent run?"
  - "What are the limits?"
answers:
  - "Keep the tools that answer a specific question: ping for reachability, DNS lookups for resolution, Nmap for ports and services, OpenSSL for TLS detail, and BusyBox for local interface and route checks. The assistant coordinates them; it does not replace them."
  - "It helps with selection, ordering and explanation: choose an agent, run one bounded command, read the result and suggest the next check. It also keeps the host, endpoint and agent together. It does not decide the root cause for you."
  - "Use the CLI when you need packet-level detail, a tool the agent does not provide, or a long interactive session. The assistant is for a scoped check from a known agent, not for replacing a full shell on a production host."
  - "BusyBox utilities where the build includes them, Nmap and OpenSSL on supported agents, and the delegated Security expert for on-demand scans. ESP32 has a smaller bounded set. Confirm the tool exists before relying on it, and keep the command output bounded."
  - "A command covers one target from one agent at one time. Output can be truncated. A missing tool is not a finding. A diagnostic does not create history or alerts; a recurring check does. Treat a single run as a snapshot, not a trend."
---
A useful stack is hybrid: traditional tools for measurement, the assistant for coordination and explanation. Neither half is enough on its own. The assistant can choose and run a tool, but the raw output remains the evidence.

**In Ready for Quantum**, `run_busybox_command` runs local utilities, `call_security_expert` delegates Nmap/OpenSSL, and `get_host_data` reads the stored result. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Which tool for which question

| Question | Tool | Why |
|---|---|---|
| Does the name resolve? | `dns` or `nslookup` | Resolution from that agent |
| Does the host answer? | `ping` | ICMP reachability |
| Is the interface up? | `ip addr` | Local link state |
| Which ports answer? | Nmap | Open, closed, filtered |
| Is TLS correct? | OpenSSL or `https` | Protocol, cipher, chain, expiry |
| Did content change? | `sitehash` | Rendered baseline |

## Where the assistant helps

- Picks an agent that can reach the target.
- Runs one bounded command with a line limit.
- Reads the output with you and suggests the next layer.
- Keeps the target, agent and time together.

It does not autonomously watch or remediate. Check the returned function result, not the prose.

## Where the CLI wins

Packet capture, a long interactive session, a tool the agent lacks, or a deep application trace. Use the right instrument rather than stretching a ping.

## A hybrid sequence

1. `get_host_data` for the stored status.
2. `ping` or `dns` for reachability and resolution.
3. Nmap for ports, scoped to the question.
4. OpenSSL for TLS detail.
5. A packet capture only if the lower layers are clean.

## Limits

- Tool coverage depends on the agent build.
- An on-demand command has no history.
- Output can be truncated; keep it bounded.
- A scan needs authorisation.
- A summary is not a substitute for the raw result.

## Next step

For the diagnostic sequence, read [network diagnostics for admins: a practical toolkit](https://blog.readyforquantum.com/posts/simplifyingnetworkdiagnosticswithaitoolsforeveryadmin/). To run a scoped check, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=combiningaiwithtraditionalnetworkingtoolsforenhancedefficiency).
