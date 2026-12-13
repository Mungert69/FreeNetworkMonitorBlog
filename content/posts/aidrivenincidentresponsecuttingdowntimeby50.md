---
title: "AI-assisted incident response: a practical workflow"
date: 2025-05-07T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/AIDrivenIncidentResponseCuttingDowntimeBy50-T09S796H2V.jpg
categories: ["Alerts and Incident Response", "AI and Automation"]
featured: false
draft: false
questions:
  - "What is AI-assisted incident response?"
  - "Does it cut downtime by 50%?"
  - "What can the assistant do?"
  - "What should humans decide?"
  - "How do I measure it?"
answers:
  - "It is a workflow: detect, confirm, scope, diagnose, fix, verify and review. The assistant helps retrieve data, run diagnostics and summarise evidence. It does not decide severity, remediation or communication. The value comes from the loop and the evidence, not from an AI label."
  - "No fixed percentage is credible across organisations. A 50% claim needs a measured baseline, a defined incident type and a controlled comparison. Measure your own mean time to detect, acknowledge and resolve, then improve one step at a time. A smaller, measured improvement is more useful."
  - "The assistant can read `get_host_data`, run supported BusyBox commands, delegate Nmap/OpenSSL to the Security expert and add or edit hosts. It executes on request; it does not watch or remediate autonomously. Check the returned target and agent. It does not choose the next step for you."
  - "Humans decide severity, business impact, scope, remediation, customer communication and legal or regulatory notification. The assistant can prepare evidence, but it cannot make those judgement calls or authorize an exploit. Document the decision and the evidence behind it. Keep a named owner for each."
  - "Track mean time to detect (MTTD), mean time to acknowledge (MTTA), mean time to resolve (MTTR) and the recurrence rate. Record the incident type, the service, the agent and the action taken. Compare like with like, and do not attribute every change to the AI."
---
AI-assisted incident response is a workflow, not a percentage. The assistant helps retrieve data, run diagnostics and summarise evidence; humans decide severity, remediation and communication. This guide shows the loop and how to measure it.

**In Ready for Quantum**, alerts come from recurring checks; `get_host_data` shows the latest state; `run_busybox_command` covers supported local diagnostics; `call_security_expert` handles Nmap and OpenSSL; `add_host` turns a lesson into a recurring check; `reset_alerts` clears a latched alert after verification. Start with the [alert guide](https://readyforquantum.com/docs/alerts/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## Where AI helps

| Step | Assistant contribution | What it does not do |
|---|---|---|
| Retrieve | Read the latest host data, flags and configuration | Prove the root cause |
| Triage | Summarise the status, endpoint, agent and error | Decide business severity |
| Diagnose | Run a supported command or delegate Nmap/OpenSSL | Replace an engineer |
| Document | Organise the evidence and next steps | Authorize remediation |
| Learn | Turn a repeated diagnosis into a recurring host | Prevent the next incident |

The assistant is useful because it reduces the context switching between the alert, the data and the diagnostic. It is not useful as a substitute for judgement.

## Where humans decide

- Severity and business impact.
- Whether to isolate, fail over or roll back.
- Customer, legal and regulatory communication.
- Whether an exploit or penetration test is authorized.
- Whether the fix is acceptable for the risk.

Keep those decisions with a named owner. An AI summary can inform them; it cannot own them.

## The workflow

1. **Detect:** an alert or a user report.
2. **Confirm:** `get_host_data` with dataset 0; check the endpoint, agent and error.
3. **Scope:** is it one service, one location or the whole path? Compare agents.
4. **Diagnose:** run a supported command or delegate the right expert.
5. **Fix:** apply the change, with a rollback.
6. **Verify:** re-read the data and confirm the condition.
7. **Review:** reset the alert, record the evidence and add a recurring check.

Do not skip confirmation and jump to a fix. A single failed check is not an outage.

## Measure it

| Metric | Definition | Why it matters |
|---|---|---|
| MTTD | Time from incident start to detection | Shows whether the checks catch it early |
| MTTA | Time from detection to acknowledgement | Shows whether the alert reaches a responder |
| MTTR | Time from acknowledgement to resolution | Shows whether the diagnosis and fix are efficient |
| Recurrence | Same incident type repeats | Shows whether the review changed anything |

Record the incident type, service, agent and action. Compare the same type before and after a change. A raw average across unrelated incidents is not evidence.

Do not claim a fixed percentage unless you have the baseline and the comparison. "We reduced MTTA for certificate incidents from 20 minutes to 5" is stronger than "we cut downtime by 50%."

## A runbook table

| Situation | First check | Then |
|---|---|---|
| Certificate warning | `https` expiry and chain | Renew, redeploy, re-check |
| Host unreachable | `get_host_data`, `icmp`, `rawconnect` | Compare agents; check the path |
| TLS handshake failure | OpenSSL via the Security expert | Check protocol, chain and SNI |
| Suspected scanning | `nmap` or logs | Scope, contain and investigate |
| Repeated latency spike | Chart and agent | Check the change window and the path |

The runbook should name the owner, the first action and the escalation path. A runbook without an owner is a document, not a process.

## What not to claim

- "AI cuts downtime by 50%" without a measured baseline.
- Invented bank, retailer or telecom examples.
- "AI remediates automatically" when the assistant only runs requested tools.
- "The assistant watches continuously" when it executes on request.
- "A clean check proves the incident is over" when it only tests one service.

## Limits

- The assistant executes requested tools; it does not act autonomously.
- A check covers the tested service, port and agent.
- Predictive alerts are latency signals, not forecasts.
- The assistant does not replace an IDS, SIEM, SOC or legal process.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the host-down workflow, read [host down: diagnose an outage with the AI assistant](https://blog.readyforquantum.com/posts/hostdowndiagnosingoutagesinrealtimewiththeassistant/). When you have an incident runbook and a named owner, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=incident-response&utm_content=aidrivenincidentresponsecuttingdowntimeby50) and start with the alert data, not the tool.
