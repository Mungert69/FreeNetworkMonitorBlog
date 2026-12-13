---
title: "Network penetration testing: a practical methodology"
date: 2024-10-17T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NetworkPenetrationTestingAComprehensiveGuide-0UCASXHL2G.jpg
categories: ["Penetration Testing"]
featured: false
draft: false
questions:
  - "What is network penetration testing?"
  - "What is the difference between black, gray and white box?"
  - "What are the main phases?"
  - "Which tools fit which phase?"
  - "What should the report contain?"
answers:
  - "It is an authorized, time-bounded attempt to find and prove exploitable weaknesses in a network. The value is in the scope, evidence and remediation, not in running the largest tool. A test without written authorization and a defined target is not a penetration test."
  - "Black box gives the tester little or no prior knowledge and simulates an external attacker. Gray box gives partial knowledge, such as a normal user account. White box gives architecture, configuration and sometimes source code. The choice changes the realism and the time required."
  - "Scope and authorization, discovery, validation, controlled exploitation, post-exploitation, reporting, remediation and retest. Each phase has an exit condition. Do not move to exploitation before the scope and the evidence plan are agreed. The report and retest are part of the test, not an afterthought."
  - "Use Nmap for discovery, OpenSSL for TLS and certificate checks, and Metasploit for module-based validation where the agent supports it. A web proxy such as Burp or ZAP and a packet capture tool complement them. Ready for Quantum is not a full penetration-testing platform."
  - "An executive summary, the scope and window, the method, findings with reproduction steps, evidence, impact, affected assets, remediation and a retest plan. Keep the raw output and the target/agent/date. A finding without reproducible evidence is hard to remediate. Keep the executive summary short and the technical section reproducible."
---
A network penetration test is an authorized, time-bounded attempt to find and prove exploitable weaknesses. The value is in the scope, evidence and remediation, not in running the largest tool. This guide gives a practical methodology and shows where Nmap, OpenSSL and Metasploit fit.

**In Ready for Quantum**, the assistant delegates discovery and TLS checks to the Security expert and module-based validation to the Penetration expert. It can run Nmap, OpenSSL and Metasploit on a capable agent, but it is not a full penetration-testing platform. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## Before the test

- **Authorization:** written permission from the system owner, covering active testing, the exact targets and the window.
- **Scope:** IPs, hostnames, ports, applications and excluded systems.
- **Rules of engagement:** what is allowed, what is forbidden, who can stop the test and how.
- **Window:** start and end time, time zone and change freeze.
- **Data handling:** what evidence is collected, where it is stored and how it is destroyed.
- **Contacts:** the technical owner, the escalation path and the emergency stop.

A test without those is a liability, not an assessment.

## Black, gray and white box

| Type | Tester knowledge | Simulates | Trade-off |
|---|---|---|---|
| Black box | Little or none | External attacker | Realistic; slower; may miss internal paths |
| Gray box | Partial, such as a user account | Insider or limited attacker | Good balance for many engagements |
| White box | Architecture, config, sometimes source | Deep review | Thorough; less realistic; more time |

The choice changes the realism and the time required. It is not a maturity score.

## The phases

| Phase | Output | Exit condition |
|---|---|---|
| Scope | Signed authorization and target list | Owner and tester agree |
| Discovery | Open ports, services, versions | Enough to choose validation targets |
| Validation | Confirmed weaknesses or false positives | Each candidate has evidence |
| Exploitation | Controlled proof, if authorized | Impact is demonstrated without exceeding scope |
| Post-exploitation | Access, privilege and data-flow evidence | The agreed objective is met |
| Reporting | Findings, evidence, impact, remediation | The owner can act on it |
| Remediation | Fixes and owners | Each finding has a decision |
| Retest | Before/after evidence | The fix is verified or accepted |

Do not skip validation and jump to exploitation. A scanner hit is a lead; a controlled proof is a finding.

## Which tools fit

- **Nmap** for discovery and service detection. The `nmap` endpoint runs a recurring service scan; `run_nmap` is the on-demand equivalent.
- **OpenSSL** for TLS and certificate checks. `https` covers trust and expiry; `run_openssl` gives protocol and chain detail.
- **Metasploit** for module-based validation where the agent supports it. The one-shot path is `call_penetration_expert`; the persistent console is `call_live_penetration_expert`.
- **A web proxy** such as Burp Suite or OWASP ZAP for application requests and manual testing. Metasploit is not a full web scanner.
- **A packet capture tool** for protocol-level evidence when the engagement allows it.

The platform limits matter. Metasploit needs a capable Linux or Windows agent; Android and ESP32 cannot run it. ESP32 Nmap is a bounded TCP scan without NSE. State which agent produced each result.

## Evidence

For each finding, keep:

- the target, port and service;
- the agent location and date;
- the command or module and the options;
- the raw output or a redacted excerpt;
- the reproduction steps;
- the impact and the affected data or access;
- the remediation and the retest result.

A screenshot without the target and agent is weak evidence. A reproducible command with before/after output is stronger.

## Reporting

A useful report has two layers:

1. **Executive summary:** what was tested, the material risks, the decisions needed.
2. **Technical findings:** reproduction, evidence, impact, remediation and retest.

Rank findings by impact and exploitability, not by tool output order. Separate confirmed findings from hypotheses. State what was not tested; a clean area is not the same as a tested area.

## After the test

- Assign an owner and a date to each finding.
- Fix the highest-impact issues first.
- Retest the fix, not just the scanner output.
- Add a recurring check for the service that failed: `https` for TLS, `nmap` for service drift, `dns` for resolution.
- Keep the report and the retest evidence together.

The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks.

## Limits

- A penetration test is a point-in-time sample, not a guarantee.
- Authorization and the Acceptable Use Policy always apply.
- Metasploit is not available on Android or ESP32; Nmap is bounded there.
- A clean result does not prove the absence of vulnerabilities.
- A test is not a compliance certification.
- Ready for Quantum is not a full penetration-testing platform.

## Next step

For the Metasploit workflow, read [Metasploit with the AI assistant: a scoped workflow](https://blog.readyforquantum.com/posts/penetrationtestingwithmetasploitandtheassistant/). When you have written authorization and a defined scope, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=penetration-testing&utm_content=networkpenetrationtestingacomprehensiveguide) and start with the scope, not the scanner.
