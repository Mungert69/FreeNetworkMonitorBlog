---
title: "Compliance monitoring: turning checks into evidence"
date: 2025-05-11T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AutomatingComplianceChecksWithAI-4TSZXI5PQF.jpg
categories: ["Compliance and Governance", "AI and Automation"]
featured: false
draft: false
questions:
  - "What checks can support compliance?"
  - "How do I assess TLS for a control?"
  - "Will I be alerted to a gap?"
  - "Can I adapt checks to a standard?"
  - "How do I start?"
answers:
  - "TLS trust and expiry, HTTP/HTTPS availability, DNS resolution, open ports and, on Debian, configuration-integrity results. These produce records you can cite for a control. They do not certify compliance, and they do not cover every control in PCI DSS or HIPAA."
  - "It runs the same checks and keeps the result. Use OpenSSL through the Security expert for protocol and cipher detail, and Nmap for exposed services. The output is technical evidence for a reviewer; it is not an audit opinion or a gap assessment."
  - "Yes. Availability and measurement alerts are email-based, and the `configintegrity` result raises an alert when tracked files change. Alerts tell you a check failed; they do not close the finding. You still triage, fix and record the response against the control."
  - "You can add or edit hosts, choose endpoints, adjust timeouts and set measurement limits. That adapts coverage to a standard or a jurisdiction. It does not add a new control type or a policy workflow, so pair it with your compliance process and evidence retention."
  - "Add the hosts and endpoints that answer the control question, verify the alert email, then record the check, the agent and the date. Use `get_host_data` for the result and the chart for history. Keep the evidence with the control, not only in the dashboard."
---
Compliance checks are evidence, not certification. The platform can record that a certificate was trusted, a service answered or a tracked Debian file changed. A reviewer still decides whether that evidence satisfies a control. This guide maps checks to evidence and marks the boundary.

**In Ready for Quantum**, `https` covers trust and expiry, `nmap` covers exposed services, and `configintegrity` reads a local Debian result. Start with the [compliance guide](https://readyforquantum.com/docs/compliance/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Map a control to a check

| Control question | Check | Evidence it produces |
|---|---|---|
| Is the service available? | `http`/`https` or `icmp` | Status, response time, timestamp |
| Is TLS trusted and current? | `https` | Certificate trust and expiry |
| Which services are exposed? | `nmap` | Open ports and service names |
| Did a tracked file change? | `configintegrity` | CHANGED/NEW/REMOVED/RESTORED |
| Does the name resolve? | `dns` | Resolution result from the agent |

Pick the check that answers the control question. A failed or missing check is also evidence, and should be recorded as such.

## TLS evidence

Use the `https` endpoint for recurring trust and expiry. A certificate within seven days of expiry is treated as failed, which gives a reviewer a clear signal.

Use OpenSSL through `call_security_expert` for protocol, cipher and chain detail when the control asks for configuration evidence. OpenSSL covers the tested connection, not every port or client.

## File-integrity evidence

On a Debian host, `configintegrity` (display name **Configuration Integrity (local Debian)**) reads a sanitized result from the `config-integrity` tool. The tool baselines tracked conffiles and explicit extra files, then reports `UNCHANGED`, `CHANGED`, `NEW`, `REMOVED` or `RESTORED`.

Setup is server-side: `debsums`, a reviewed baseline, the systemd timer and a read-only handoff to the local agent. The endpoint reports the result; it does not run `debsums` or update the baseline.

The result is useful evidence that a file-integrity check ran and found no tracked difference. It is not proof that the host is uncompromised, and a privileged attacker can alter the tool or the baseline.

## Record the result

1. Add the host with the endpoint that answers the control question.
2. Confirm the agent and the alert email.
3. Record the check, the target, the agent and the date.
4. Keep the result with the control, not only in the dashboard.
5. Note any failed or missing reading as part of the evidence.

## What it does not do

- It does not certify PCI DSS, HIPAA or any standard.
- It does not produce an audit opinion or a gap assessment.
- It does not implement MFA, access review or policy controls.
- It does not replace an assessor or your evidence retention process.
- A clean result is not proof that every control is met.

## Limits

- Monitoring covers the configured checks, not the whole control set.
- `configintegrity` is Debian-specific and needs server-side setup.
- A result is evidence at a point in time.
- Alerts tell you a check failed; they do not close the finding.
- Keep the technical record and the compliance decision separate.

## Next step

For the file-integrity setup, read [server troubleshooting: Nmap, OpenSSL and file integrity](https://blog.readyforquantum.com/posts/troubleshootingaserverrealtimediagnosticswithnmapandopenssl/). To record the checks for a control, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=compliance&utm_content=automatingcompliancecheckswithai).
