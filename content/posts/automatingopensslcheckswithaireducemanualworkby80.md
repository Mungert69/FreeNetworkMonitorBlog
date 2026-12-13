---
title: "OpenSSL automation: what to automate and what not"
date: 2025-04-19T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/AIPoweredWebDataExtractionRevolutionizingInformationGathering-TDREMRL97O.jpg
categories: ["TLS and Encryption", "AI and Automation"]
featured: false
draft: false
questions:
  - "What OpenSSL checks can be automated?"
  - "What still needs a human?"
  - "How do I automate a recurring check?"
  - "Can AI find vulnerabilities in OpenSSL output?"
  - "How much time does it save?"
answers:
  - "Certificate trust, hostname, expiry, the negotiated protocol and cipher, chain changes and the tested PQ properties are all repeatable checks. Automate the ones that answer a stable question and produce a result you can compare over time. Keep the output bounded and the target explicit."
  - "Vulnerability judgment, remediation, compliance sign-off and scope decisions still need a person. Automation can show that a certificate is close to expiry or that a protocol changed; it cannot decide whether a finding is acceptable for the business or whether a target is authorized."
  - "Add a recurring `https` host for trust and expiry, and `quantum` or `quantumcert` for PQ properties. Use a one-off `run_openssl` through the Security expert when you need protocol or chain detail. Alerts and history come from the recurring host, not the one-off command."
  - "The assistant can help interpret the output and suggest next steps, but it does not guarantee a vulnerability finding. A scripted result or a model summary is a lead. Validate it against the service version, configuration and the vendor advisory before you act."
  - "It removes repetitive toil, but the saving depends on how many services you check and how often. Do not promise a fixed percentage. Measure the checks you no longer run by hand, the alerts you catch earlier and the renewals you no longer miss."
---
OpenSSL automation is most useful for repeated checks: is the certificate valid, when does it expire, what protocol and cipher are negotiated, did the chain change? It is less useful as a replacement for judgment. This guide shows which checks to automate and where a human still decides.

**In Ready for Quantum**, the `https` endpoint handles the recurring trust and expiry check; a certificate within seven days of expiry is treated as failed. For protocol or chain detail, ask the assistant to delegate a one-off OpenSSL check to the Security expert, which uses `run_openssl`. `quantum` and `quantumcert` cover the separate PQ properties. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## What to automate

| Check | How | Why it repeats |
|---|---|---|
| Certificate trust | `https` | A chain can break after a renewal or load-balancer change |
| Hostname match | `https` | A certificate can be issued for the wrong name |
| Expiry | `https` | Renewals are missed without an owner and a check |
| Protocol and cipher | `run_openssl` on demand | A configuration change can remove a required version |
| Chain change | `run_openssl` with `-showcerts` | An intermediate can be omitted or replaced |
| PQ key exchange | `quantum` | A library or terminator can change the tested group |
| PQ certificate property | `quantumcert` | A renewal can revert to a classical signature |

Automate the checks that answer a stable question and produce a result you can compare. Keep the target, port and agent explicit.

## What still needs a human

- Deciding whether a finding is a vulnerability or an accepted configuration.
- Choosing the remediation and the change window.
- Confirming that the target is authorized.
- Signing off compliance or a customer assurance response.
- Judging whether a certificate or protocol change is safe for every client.

Automation can show that something changed. It cannot decide whether the change is acceptable for the business.

## A practical loop

1. **Inventory** the TLS services and their owners.
2. **Add** an `https` host for each service that should stay healthy.
3. **Add** `quantum` and `quantumcert` where PQ readiness matters.
4. **Alert** on failed checks and certificate expiry.
5. **Diagnose** a failure with a one-off `run_openssl` check.
6. **Fix** the certificate, chain, protocol or configuration.
7. **Re-check** and reset the alert after verification.

This loop removes the repetitive check without removing the engineer from the decision.

## Time savings without a fake number

The source of the saving is repetition: the same certificate check on every service, every day, from a known agent. The exact percentage depends on the size of the estate, the number of locations and how the team works today.

Measure what changed: checks no longer run by hand, renewals caught before expiry, incidents found by a recurring check rather than a user, and time spent reading a chart instead of copying command output.

Do not promise "80% less work" unless you have measured it in that organisation. A credible baseline is more useful than a headline.

## Read the result

| Result | What it means | What it does not mean |
|---|---|---|
| `https` passes | The certificate was trusted and not near expiry | The protocol configuration is strong |
| `https` fails near expiry | The certificate is within seven days of expiry | The service is already down |
| `run_openssl` shows a protocol | The tested connection negotiated it | Every client or port supports it |
| `run_openssl` shows a chain | The server presented that chain | Every intermediate is correct for every client |
| `quantum` passes | The tested PQ key exchange was negotiated | The certificate is PQ |

A pass is a fact about the tested connection. Read the diagnostic text before changing a certificate or a protocol.

## Limits

- OpenSSL checks the tested connection, not the whole configuration.
- `https` is not a full configuration audit.
- A one-off `run_openssl` does not create history or alerts.
- The agent's OpenSSL build determines which options are available.
- PQ checks are separate from trust and expiry.
- Automation does not replace authorization or change control.

## Next step

For the OpenSSL command workflow, read [how to run OpenSSL TLS checks with the AI assistant](https://blog.readyforquantum.com/posts/usingopensslviatheassistantforssltlssecuritychecks/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=tls-monitoring&utm_content=automatingopensslcheckswithaireducemanualworkby80) if you need more hosts, locations or retention.
