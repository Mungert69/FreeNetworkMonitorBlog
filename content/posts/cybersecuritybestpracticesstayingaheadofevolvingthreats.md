---
title: "Cybersecurity best practices: a practical baseline"
date: 2024-10-05T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/CybersecurityBestPracticesStayingAheadOfEvolvingThreats-9KL02X3JEM.jpg
categories: ["Best Practices", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What is a security baseline?"
  - "Why patch and MFA first?"
  - "Where does monitoring fit?"
  - "How do I test backups?"
  - "What should an incident plan contain?"
answers:
  - "It is the small set of controls you can operate, verify and repeat: patching, strong authentication, tested backups, network hygiene, monitoring and an incident plan. A baseline is not a product list. It is the evidence that each control is working."
  - "Patching and multi-factor authentication remove a large amount of common risk for comparatively little effort. They are not sufficient on their own, but they are a better first spend than another dashboard that nobody reads. Add backups and an incident contact next."
  - "Monitoring covers service availability, TLS and certificate state, DNS resolution and service drift. It gives you history and an alert path for the services users depend on. It does not replace endpoint protection, an IDS, a SIEM or a human response process."
  - "Restore a backup to a clean environment and confirm the data and the application work. A backup that has never been restored is a hope, not a control. Schedule the test, record the result and fix the restore path when it fails."
  - "Roles and contacts, the first actions for common incident types, how to preserve evidence, who communicates with customers and legal, and when to escalate. Review it after every incident and keep it short enough to use under pressure. Keep a copy offline as well as in the incident channel."
---
Cybersecurity best practices are not a list of products. They are the controls you can operate, verify and repeat: patch, authenticate, back up, segment, monitor and respond. This guide gives a minimum baseline and the evidence to show it is working.

**In Ready for Quantum**, monitoring covers the service side: `https` for certificate trust and expiry, `dns` for resolution, `rawconnect` for TCP reachability and `nmap` for service drift. It is one row in the baseline, not a complete security programme. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The baseline

| Control | Minimum action | Evidence to keep |
|---|---|---|
| Patching | A named owner and a monthly cadence | Patch dates and exceptions |
| Authentication | MFA on email, admin and remote access | Coverage report |
| Passwords | A password manager; no reuse | Policy and exception list |
| Backups | Encrypted, off-host, tested restore | Restore test date and result |
| Network | Default-deny rules and a current asset list | Rule review and asset inventory |
| Monitoring | Availability, TLS, DNS and drift checks | Host, agent, result and date |
| Incident response | A short plan with roles and contacts | Last review date and test |
| Training | Phishing and reporting basics | Completion and report rate |

A control without evidence is a claim. A control without an owner is a gap.

## What to verify

- **Patching:** can you list the last patch date for the exposed services?
- **MFA:** which admin accounts still use a password alone?
- **Backups:** when did you last restore, and how long did it take?
- **Network:** which inbound ports are open, and who approved them?
- **Monitoring:** which services have a check, from which agent?
- **Incident:** who is called first, and who talks to customers?
- **Training:** do people report suspicious mail, or delete it?

These questions are more useful than a maturity badge.

## Where monitoring fits

Monitoring is strong at detecting change in the services you run:

- Is the public site reachable and correctly certified?
- Does the name resolve from the location that matters?
- Did a port or service change on an exposed host?
- Is a certificate close to expiry?
- Is a measurement outside its configured range?

It is weaker at explaining intent. Pair it with logs, identity, endpoint and network controls.

## A 30-day starting plan

| Week | Focus | Output |
|---|---|---|
| 1 | MFA and admin accounts | Coverage list and gaps |
| 2 | Patching and exposed services | Owner and patch dates |
| 3 | Backup restore test | Restore result |
| 4 | Monitoring and incident contacts | Checks, alert destination, call tree |

Do not try to do all eight controls at once. Pick the two with the largest gap and finish them.

## What not to do

- Do not buy a tool before you know the question.
- Do not claim compliance from a monitoring check.
- Do not run a penetration test without written authorization.
- Do not treat a backup as tested until you restore it.
- Do not keep a check nobody reads.
- Do not use "zero trust" as a label for a firewall.

## Limits

- This baseline is not a certification or a complete security programme.
- Monitoring covers the tested service, port and agent.
- A clean check is not proof that no threat exists.
- Patching, MFA and backups depend on the platform and the team.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the broader defense loop, read [proactive cyber defense: a monitoring-first approach](https://blog.readyforquantum.com/posts/proactivecyberdefensewithaidrivensecurityprotocols/). When you have a short asset list and an owner, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=security-baseline&utm_content=cybersecuritybestpracticesstayingaheadofevolvingthreats).
