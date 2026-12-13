---
title: From manual checks to assistant-led monitoring
date: 2025-05-05T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/TheEvolutionOfNetworkMonitoringFromManualToAI-U8U7ZM19OZ.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "What changed from manual monitoring?"
  - "How do I check which hosts have issues?"
  - "Can I get history and trends?"
  - "How are security scans handled?"
  - "What are the limits?"
answers:
  - "The repetitive part moved. Instead of pinging servers or opening several dashboards, you add a host once and the agent runs the check on a schedule. You still choose the endpoint, the agent and the alert email, and you still decide what to do when a result changes. The assistant removes routine clicking, not judgement."
  - "Ask for `get_host_data` with the alert flag, or `get_host_list` for the configured hosts. You get the latest status, endpoint, agent and any active alert. A failed check is a result; a missing reading may be an offline agent. Read both before calling it an outage."
  - "Yes. `get_host_data` returns stored results for a date range, and the chart shows the range with failures and gaps. The weekly report summarises the period. History is the record of configured checks, not a full packet or log archive, so it answers trend questions rather than forensic ones."
  - "The assistant delegates Nmap and OpenSSL to the Security expert with `call_security_expert`. It coordinates the tool and returns the output; it does not make the scan authorised. State the target and the authorisation, keep the scan bounded, and read the result as evidence rather than a verdict."
  - "Checks cover the configured target from the selected agent. They do not watch every packet or prove that a service is healthy for every user. A clean result is not a guarantee, a single sample is weak evidence, and someone still has to verify an alert before resetting it."
---
Manual monitoring was a loop of pings, dashboard tabs and spreadsheets. Assistant-led monitoring keeps the same checks but shortens the loop: you describe the target, the assistant calls the tool, and the result is stored with its history. The judgement stays with you.

**In Ready for Quantum**, `add_host` creates a check, `get_host_data` returns the latest or historical result, and `call_security_expert` delegates Nmap and OpenSSL. Start with the [monitoring guide](https://readyforquantum.com/docs/monitoring/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## What actually changed

| Task | Manual | Assistant-led |
|---|---|---|
| Add a check | Edit a config, reload a service | One instruction with address, endpoint and agent |
| See the status | Open each dashboard | Ask for the host data or the alert list |
| Get history | Export and combine spreadsheets | Request a date range or open the chart |
| Run a scan | Remember the flags and the scope | Delegate to the Security expert |
| Keep the record | Copy results into a document | The result is stored with its timestamp |

The gain is repetition and recall, not autonomy. The assistant does not decide what to watch or act on a finding by itself.

## Add the check once

> Add `company.example.com` on `https` from the EU agent and send alerts to the verified address.

The assistant calls `add_host` with the address, endpoint, agent and email. Confirm the endpoint matches the question: `https` for certificate and availability, `http` for a plain page, `icmp` for reachability.

## See what is failing

> Show `get_host_data` with the alert flag, then `get_host_list` for the configured hosts.

Read the status, agent and timestamp. A failure is a stored result; a gap can mean the agent was offline or the host was disabled. Treat those differently.

## Keep the history

A date range returns the stored readings, and the chart draws failures and gaps separately. The weekly report summarises availability, response time and certificate state.

This is check history, not a packet capture or a log archive. It supports trend questions; it is not a forensic record.

## Delegate the specialist work

Nmap and OpenSSL run through `call_security_expert`. The assistant coordinates the call and returns the output, but it does not authorise the scan. State the target, the scope and your authority, and keep it bounded.

## Where a human still decides

- Which hosts and services matter.
- Whether a change is expected or suspicious.
- Whether an alert is a real incident.
- What to change and when to reset the alert.

The assistant is an operator interface. It is not an autonomous remediator.

## Limits

- A check covers the configured target from the selected agent.
- A clean result is not a guarantee of health.
- History is check data, not a full observability archive.
- A scan needs authorisation and a bounded scope.
- Advice is not evidence that an action ran; check the returned result.

## Next step

For the investigation workflow, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To try the shorter loop, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=theevolutionofnetworkmonitoringfrommanualtoai).
