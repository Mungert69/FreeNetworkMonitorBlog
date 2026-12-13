---
title: "AI-assisted attacks: detection speed is the control"
date: 2026-12-04T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AINetworkMonitoringTheFutureOfInfrastructureManagement-FH299Q65FG.jpg
categories: ["Cybersecurity", "Alerts and Incident Response"]
featured: false
draft: false
questions:
  - "What happened?"
  - "Does AI break in by itself?"
  - "What can monitoring detect?"
  - "How do I shorten detection?"
  - "What are the limits?"
answers:
  - "DoorDash reported that attackers used AI tools to reach customer contact data in four countries. Microsoft described an AI-assisted ISP intrusion that planted PHP web shells on three peer servers within 13 minutes. The common thread is speed and adaptation, not a magic exploit."
  - "No. AI accelerates reconnaissance, tool selection, credential use and adaptation after a failure. A person still chooses the target and the objective. The defensive problem is that the loop from access to spread is much shorter than a human review cycle."
  - "Changes at the edge: a new open port, a changed page, a certificate issue, a DNS move or a service that stops answering. These are clues, not intrusion evidence. They shorten the first question, while host and identity logs answer the rest."
  - "Check the user path from your own vantage point, keep a baseline, alert on dependency-level changes, and rehearse a ten-minute triage. Pre-authorise the first containment step and keep the evidence path ready before the incident. Rehearse it before you need it."
  - "Monitoring does not inspect host processes or east-west traffic, and it does not contain an attacker. It covers configured checks from selected agents. A clean result is not proof that no intrusion occurred. Use it with host and identity evidence."
---

Two December 2026 incidents make the same point: the attacker's loop is getting shorter. DoorDash reported that AI tools were used to reach customer contact data in four countries. Microsoft described an AI-assisted ISP intrusion that moved from a Linux web server to three peer servers and planted PHP web shells within 13 minutes.

Neither story says AI broke cryptography or walked through a wall. They show automation compressing reconnaissance, tool selection, credential use and adaptation. Defence cannot rely on a weekly review to catch a 13-minute spread.

**In Ready for Quantum**, `https`, `nmap`, `sitehash` and the alert pipeline show changes at the edge. Start with the [alerts guide](https://readyforquantum.com/docs/alerts/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## What the incidents show

| Incident | Reported behaviour | Defensive lesson |
|---|---|---|
| DoorDash | AI tools used to reach contact data | Access paths and identity matter |
| ISP intrusion | Three peer servers in 13 minutes | Speed beats a manual review loop |
| Credential campaigns | Automated validation at scale | Detection must be continuous |

The details will change. The pattern is stable: automation finds a path, adapts when one step fails, and moves before a person notices.

## What monitoring can see

- A new port or service on an exposed host.
- A page that changed without a release.
- A certificate that is no longer trusted.
- A DNS answer that moved.
- A service that stopped answering.

These are edge signals. They tell you where to look. They do not tell you what ran on the host. Pair them with EDR, identity logs and a SIEM for the internal view.

## A ten-minute triage

1. **Minute 0–2:** verify the alert, the host, the agent and the time.
2. **Minute 2–4:** read the chart and check the change log.
3. **Minute 4–6:** run one scoped diagnostic, not a broad scan.
4. **Minute 6–8:** decide whether to contain; use a pre-authorised step.
5. **Minute 8–10:** record the timeline, the evidence and the owner.

The point is not to automate containment. It is to remove the hesitation and the missing access that turn ten minutes into an hour.

## Reduce the noise before the incident

- Baseline the services that matter.
- Group alerts by dependency, not by host.
- Keep a known-events log for deploys and maintenance.
- Retire checks nobody owns.
- Rehearse the runbook on a test service.

## What not to claim

Do not say monitoring "stops AI attacks". It does not. Do not say the assistant autonomously contains an incident; it runs tools on request and returns evidence. The claim that holds is narrower: continuous checks shorten the time to the first verified signal.

## Limits

- No host process or east-west visibility.
- No automatic containment.
- A clean check is not proof of safety.
- Alerts are email-based and latch until reset.
- Authorization always applies.

## Next step

For the response timeline, read [security incidents: from alert to first action](https://blog.readyforquantum.com/posts/respondingtosecuritythreatswithrealtimeaiinsights/). To shorten your first signal, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=ai-attacks&utm_content=aiassistedattacksdetectionspeedisthecontrol).
