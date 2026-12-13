---
title: "Network mapping with Nmap: discovery, ports and limits"
date: 2025-05-14T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AIPoweredNetworkMappingForComplexEnvironments-Z276O9I8VT.jpg
categories: ["Nmap and Network Scanning", "AI and Automation"]
featured: false
draft: false
questions:
  - "How do I start a network map?"
  - "What does a scan tell me?"
  - "Can it draw a topology diagram?"
  - "How do I track changes?"
  - "What are the limits?"
answers:
  - "Start with the agent and the scope. Nmap runs from a supported agent, so choose one that can reach the subnet, then confirm you are authorised to scan it. Write down the target range and the question: which hosts are up, which ports are open, or which services answer."
  - "Host discovery reports which addresses respond; a port scan reports open, closed or filtered ports and often a service name. It does not draw a topology, infer device roles or map interconnections. Treat the output as scan evidence, not a diagram."
  - "No. There is no automatic topology diagram, PNG/PDF export or documentation generator. You can use the scan output to update your own documentation. Recurring `nmap` hosts record change over time, but they do not produce a visual map or device inventory for you."
  - "Use a scheduled `nmap` host for a known target and compare results, or run `run_nmap` through the Security expert for a one-off. A changed port or service is a lead. It is not proof of compromise, and a closed port is not proof of safety."
  - "On ESP32, Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Use a .NET agent for a fuller scan. Scanning outside your authority is prohibited, and a scan covers only the targets and ports you selected."
---
Network mapping starts with host discovery and a port scan, not with a diagram. Nmap tells you which addresses respond and which ports are open. It does not infer the topology, draw a map or document device roles. This guide shows what a scan supports and where the boundary is.

**In Ready for Quantum**, `run_nmap` through the Security expert runs a one-off scan, and an `nmap` host records a recurring check. Start with the [Nmap guide](https://readyforquantum.com/docs/nmap/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Scope before you scan

1. Choose an agent that can reach the target subnet.
2. Confirm you are authorised to scan it.
3. Write the target range and the question.
4. Keep the port list and timing bounded.

A broad scan on a production network is not a neutral act. State the scope and keep it small.

## What discovery shows

| Output | Meaning |
|---|---|
| Host up | The address responded to discovery |
| Port open | A TCP connection completed |
| Port closed | The host answered and refused the connection |
| Port filtered | No answer, often a firewall |
| Service name | A banner or probe matched a known service |

A service name is a lead. It is not a version audit and not proof that the service is healthy.

## What it does not produce

- No automatic topology diagram.
- No PNG or PDF export of a network map.
- No inferred device roles or interconnections.
- No continuous documentation that updates itself.
- No vulnerability verdict from an open port.

You can use the scan output to update your own documentation. The platform does not generate the diagram for you.

## Track change over time

Add an `nmap` host for a known target to record a recurring scan, then compare results. A port that opens or a service that changes is worth investigating. A single scan is a snapshot; the comparison is the signal.

Use `run_nmap` for a one-off question and `get_host_data` to read a stored result.

## Read it carefully

- An open port means a connection completed, not that the service is safe.
- A filtered port may be a firewall, a routing issue or a host that is down.
- A closed port is not proof that the host is hardened.
- A missing host may be offline, filtered or out of scope.
- A scan covers only the targets and ports you selected.

## Agent differences

On ESP32, Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Use a .NET agent for a fuller scan. The agent's network position decides what it can see.

## Limits

- Nmap discovers hosts, ports and services; it does not map a topology.
- A scan needs authorisation and a bounded scope.
- A service banner is not a version audit.
- A single scan is a point-in-time result.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the scan-to-diagnosis workflow, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To scan an authorised target, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap&utm_content=aipowerednetworkmappingforcomplexenvironments).
