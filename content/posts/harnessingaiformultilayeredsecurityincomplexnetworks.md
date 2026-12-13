---
title: "Layered security checks: a practical order"
date: 2024-12-31T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/HarnessingAIForMultiLayeredSecurityInComplexNetworks-31U6OP85C7.jpg
categories: ["Cybersecurity"]
featured: false
draft: false
questions:
  - "Where do I start with layered checks?"
  - "Can I scan all hosts at once?"
  - "How do I check TLS?"
  - "Is live data available per host?"
  - "How do I know a scan finished?"
answers:
  - "Start with an inventory of hosts and services, then match a check to each question: reachability, exposed ports, TLS, certificate PQ properties and, on Debian, file integrity. Run the checks you can scope and authorise. A layered plan is an order of questions, not a single scan."
  - "No. Scans are per target and per agent, and each needs authorisation. You can add recurring `nmap` hosts for known targets or run one-off scans through the Security expert, but the assistant does not fan out an unauthorised scan across every host. Scope it deliberately."
  - "Use `https` for recurring trust and expiry, and OpenSSL through the Security expert for protocol, cipher and chain detail. Use `quantum` or `quantumcert` when the question is PQ key exchange or certificate properties. TLS checks cover the tested connection, not every port."
  - "Yes. `get_host_data` returns the latest result for a host, including status, response time and the agent. With `dataset_id` 0 you get the current reading; a date range gives history. Live data is the stored result of the last check, not a packet stream."
  - "A one-off scan is a delegated tool call; read its returned output or check the function result. Recurring checks store a result you can read with `get_host_data`. There is no single consolidated 'all scans complete' alert, so track each target and check."
---
Layered security is an order of questions. Start with what exists, then what is exposed, then how it is protected, then whether it changed. Each answer comes from a check on a scoped target. There is no single scan that covers the layers.

**In Ready for Quantum**, `run_nmap` and `run_openssl` are delegated to the Security expert, `https` covers trust and expiry, and `configintegrity` covers tracked Debian files. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The order

| Layer | Question | Check |
|---|---|---|
| 1. Inventory | What hosts and services exist? | `get_host_list`, `nmap` |
| 2. Exposure | Which ports answer? | `nmap`, `rawconnect` |
| 3. Transport | Is TLS trusted and current? | `https`, OpenSSL |
| 4. Post-quantum | Is PQ key exchange or a PQ certificate present? | `quantum`, `quantumcert` |
| 5. Integrity | Did a tracked file change? | `configintegrity` |
| 6. Continuity | Is it still healthy? | Recurring hosts |

Do not skip to a scan before you know what you are scanning. Do not treat an open port as a vulnerability.

## Scope each scan

A scan is per target and per agent. State the target, the ports and your authorisation. Keep it bounded.

> I am authorised to scan `api.example.com`. Run Nmap on ports 80, 443 and 8443 from the EU agent and return the open, closed and filtered states.

The assistant delegates to the Security expert. It does not scan every host in the account because you asked for "all hosts".

## TLS and certificates

Use `https` for a recurring check of trust and expiry. Use OpenSSL for protocol, cipher and chain detail. Use `quantum` or `quantumcert` only when the question is post-quantum key exchange or certificate properties.

A TLS result covers the tested connection. It does not prove that every port or client is configured correctly.

## File integrity

On a Debian host, `configintegrity` reads a sanitized result from the `config-integrity` tool. It baselines tracked conffiles and explicit extra files, and reports `UNCHANGED`, `CHANGED`, `NEW`, `REMOVED` or `RESTORED`.

Setup is server-side: `debsums`, a reviewed baseline, the timer and a read-only handoff. The endpoint reports the result; it does not run `debsums`. A privileged attacker can alter the tool or the baseline.

## Read the outcome

- A one-off scan returns output from the delegated tool. Read it, and check that it ran.
- A recurring check stores a result you can read with `get_host_data`.
- Alerts latch; reset one only after you verify the condition.
- A clean result is evidence, not proof that the host is secure.

## Limits

- Scans are per target, per agent and need authorisation.
- A service banner is not a version audit.
- TLS checks cover the tested connection.
- `configintegrity` is Debian-specific and local.
- No single alert consolidates every scan.

## Next step

For the symptom-first sequence, read [server troubleshooting: Nmap, OpenSSL and file integrity](https://blog.readyforquantum.com/posts/troubleshootingaserverrealtimediagnosticswithnmapandopenssl/). To scope a check, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=harnessingaiformultilayeredsecurityincomplexnetworks).
