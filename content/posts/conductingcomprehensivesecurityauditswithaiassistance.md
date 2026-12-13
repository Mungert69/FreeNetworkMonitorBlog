---
title: "Security audits with the assistant: scope and evidence"
date: 2024-12-07T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/ConductingComprehensiveSecurityAuditsWithAIAssistance-7KA6XK45SU.jpg
categories: ["Compliance and Governance", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What is in a scoped audit?"
  - "How do I start?"
  - "How do I keep evidence?"
  - "Does it certify anything?"
  - "What are the limits?"
answers:
  - "An inventory of the targets, the checks that answer each control question, the results with agent and date, and a note of what was not tested. It is a technical record, not an audit opinion. Scope and exclusions matter as much as the findings."
  - "List the hosts and services, choose the checks, confirm the agents and the authorisation, then run them. Use `https` for TLS, `nmap` for exposure, `configintegrity` for Debian file changes and a report for the summary. Then check that each one ran."
  - "Keep the target, endpoint, agent, timestamp and result. Store the report with the control it supports, not only in a dashboard. Record a failed or missing check as part of the evidence, not as a gap to hide. That is the evidence chain."
  - "No. It does not certify PCI DSS, HIPAA, ISO 27001 or any standard. It does not produce an audit opinion or a legal conclusion. A qualified assessor decides whether the evidence satisfies a control. Keep that boundary in the report."
  - "Coverage is limited to the configured checks and the selected agents. A clean result is not proof that every control is met. Retention and access are your responsibility. A clean result is never a certificate or an opinion. Always say so in the report."
---
An audit is a scope plus evidence plus a conclusion. The platform can supply the middle part: scoped technical evidence. It cannot supply the conclusion. Keeping that boundary explicit is what makes the record useful.

**In Ready for Quantum**, `https`, `nmap`, `configintegrity` and reports supply the evidence. Start with the [compliance guide](https://readyforquantum.com/docs/compliance/) and the [reports guide](https://readyforquantum.com/docs/reports/).

## Build the scope

| Element | Question |
|---|---|
| Targets | Which hosts and services? |
| Controls | Which question does each check answer? |
| Agents | Where does each check run? |
| Period | Which window? |
| Exclusions | What is not covered? |

## Run the checks

- `https` for certificate trust and expiry.
- `nmap` for exposed ports and services.
- `configintegrity` for tracked Debian files.
- `dns` for resolution.
- A report for the summary.

## Keep the evidence

Record the target, endpoint, agent, timestamp and result. Store the report with the control. Note failures and exclusions. A clean summary without the raw results is weak evidence.

## What it does not do

- Certify a standard.
- Replace an assessor.
- Cover an untested control.
- Prove that a host is uncompromised.

## Limits

- Configured checks only.
- Selected agents only.
- A point-in-time result.
- Retention and access are yours.
- A clean result is not certification.

## Next step

For the control mapping, read [compliance monitoring: turning checks into evidence](https://blog.readyforquantum.com/posts/automatingcompliancecheckswithai/). To scope an audit, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=conductingcomprehensivesecurityauditswithaiassistance).
