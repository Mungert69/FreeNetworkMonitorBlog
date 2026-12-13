---
title: "Network configuration management: monitoring's role"
date: 2025-07-31T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/aifornetworkconfigurationmanagement-RBKQ46EZM9.jpg
categories: ["Network Configuration", "Network Monitoring"]
featured: false
draft: false
questions:
  - "Can it manage config?"
  - "What drift can I detect?"
  - "How do I check files?"
  - "Where does change control fit?"
  - "What are the limits?"
answers:
  - "No. It does not push, template or roll back device configuration. It detects the effect of a change: a new port, a different certificate, a failed service or a changed tracked file. Management stays with your configuration tool. Keep the roles separate."
  - "A new open port, a certificate that no longer matches, a service that stopped answering, or a DNS answer that moved. These are observable effects. They tell you something changed, not who changed it or why. They are effects, not intent."
  - "On a Debian host, `configintegrity` reads a result from the `config-integrity` tool, which baselines tracked conffiles and explicit extra files. It reports CHANGED, NEW, REMOVED or RESTORED. Setup is server-side, so it is evidence, not a fix or a rollback, ever."
  - "Change control decides what may change and who approves it. Monitoring verifies the result. Keep the ticket, the approval and the check together. A drift alert without a change record is a question, not a conclusion. That is the control."
  - "A check covers one target from one agent. It cannot see every configuration item. A clean check is not proof that the configuration is correct. Always keep the claim narrow, the scope explicit and the date. `configintegrity` is Debian-specific and local."
---
Configuration management is about intent: what the device should run, who may change it and how it rolls back. Monitoring is about evidence: did the observable state move? The two are complementary, and neither replaces the other.

**In Ready for Quantum**, `nmap`, `https` and `configintegrity` detect drift effects. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## What drift looks like

| Check | Drift signal |
|---|---|
| `nmap` | A new or closed port |
| `https` | A changed certificate or trust failure |
| `dns` | A different answer |
| `configintegrity` | A changed tracked file |
| `icmp` | A host that stopped answering |

## A drift workflow

1. Detect the change.
2. Find the change record.
3. Confirm the intended state.
4. Fix or accept.
5. Update the baseline only after approval.

## File integrity

`configintegrity` is a local Debian check. It baselines tracked conffiles and explicit extra files, and reports the state. The endpoint reads the result; it does not run `debsums` or update the baseline automatically.

## Limits

- No configuration push or rollback.
- No full CMDB coverage.
- A clean check is not proof of correctness.
- `configintegrity` is Debian-specific.
- Authorization always applies.

## Next step

For the file-integrity workflow, read [server troubleshooting: Nmap, OpenSSL and file integrity](https://blog.readyforquantum.com/posts/troubleshootingaserverrealtimediagnosticswithnmapandopenssl/). To detect drift, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=aifornetworkconfigurationmanagement).
