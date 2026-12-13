---
title: "Server troubleshooting: Nmap, OpenSSL and file integrity"
date: 2025-01-16T23:52:00
author: Mahadeva
image: /blogpics/apipicgen/TroubleshootingAServerRealTimeDiagnosticsWithNmapAndOpenssl-HU6FIGVAM1.jpg
categories: ["Troubleshooting", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What should I check first on a server?"
  - "What does Nmap tell me?"
  - "What does OpenSSL tell me?"
  - "How do I detect file changes?"
  - "Can I monitor continuously?"
answers:
  - "Start with the symptom and the host data: which service, which agent and which result failed. Confirm the endpoint, port and timestamp before running a scan. A failed check is a result; a missing reading may be an offline agent or a disabled host."
  - "Nmap shows which ports are open and which services responded. It is useful for finding an unexpected service, a closed port or a changed banner. It does not prove that a service is healthy or that no vulnerability exists. Use it with the service context."
  - "OpenSSL shows the negotiated protocol, cipher, certificate chain and hostname match for the tested connection. It is a point-in-time TLS diagnostic, not a full configuration audit and not a vulnerability scan. Read the chain and diagnostic text before changing anything."
  - "On a Debian host, the `configintegrity` endpoint (display name Configuration Integrity (local Debian)) reads a sanitized result from the `config-integrity` tool, which baselines tracked conffiles and explicit extra files. It reports CHANGED, NEW, REMOVED or RESTORED. It must run on the local agent."
  - "Yes. Add an `nmap` host for service drift, an `https` host for certificate and availability, and a `configintegrity` host for the Debian file baseline. Use `get_host_data` for the latest result and the chart for history. Alerts latch; reset after verification."
---
Server troubleshooting is a sequence, not a single scan. Start with the symptom, check the host and agent, then use Nmap for ports, OpenSSL for TLS and `configintegrity` for changes to tracked Debian files. The results are evidence; they do not prove the server is healthy.

**In Ready for Quantum**, `get_host_data` shows the latest result, `call_security_expert` delegates Nmap/OpenSSL, and the `configintegrity` endpoint on the local Debian agent reads a local result. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Order of checks

| Symptom | First check | Then |
|---|---|---|
| Site unreachable | `get_host_data`, chart, `icmp`/`rawconnect` | Nmap from another agent |
| Port or service changed | `nmap` host | Compare the previous scan |
| TLS warning or expiry | `https` expiry/trust | OpenSSL for protocol and chain |
| Suspected configuration change | `configintegrity` | Review the changed path and package |
| Slow response | Chart and agent | A targeted diagnostic, not a broad scan |

Do not start with a full port scan when the question is a certificate. Match the check to the symptom.

## Nmap: ports and services

Use `run_nmap` through the Security expert for a one-off scan, or an `nmap` host for a recurring service check. Read open, closed and filtered states, then the service name. A banner is a lead, not a version audit.

On ESP32, Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Use a .NET agent for a full scan.

## OpenSSL: TLS detail

Use `run_openssl` through the Security expert for protocol, cipher, chain and hostname detail. Use the `https` endpoint for recurring trust and expiry; a certificate within seven days of expiry is treated as failed.

OpenSSL covers the tested connection. It does not prove that every port or application is configured correctly.

## File integrity on Debian

`configintegrity` (display name **Configuration Integrity (local Debian)**) is a useful next check after a suspected configuration change. It reads a sanitized JSON result published by the `config-integrity` tool at `/run/config-integrity/result.json`. The tool uses `debsums -e` plus an explicit extra-files list to record a local SHA-256 baseline of Debian conffiles and user-managed files.

It must run on the **local Debian agent** that can read the result. A remote service location cannot read the file.

Setup is server-side:

1. Debian 13, `debsums`, Python 3.
2. Install `config-integrity` and run `sudo config-integrity init`; review the trusted files.
3. Add explicit non-dpkg paths to `/etc/config-integrity/extra-files` if needed.
4. Install the systemd service and timer; the timer runs daily.
5. Publish `/run/config-integrity/result.json` and give the processor read-only access.
6. Add a host with the `configintegrity` endpoint on that local agent.

The result states are `UNCHANGED`, `CHANGED`, `NEW`, `REMOVED` and `RESTORED`. Exit codes are 0 clean, 1 differences and 2 operational error. The endpoint reports the result; it does not run `debsums`.

When a change appears, review the path and package first. If it is expected, run `sudo config-integrity update`, confirm, then `sudo systemctl start config-integrity.service` to refresh the result. Confirm the endpoint reports clean before resetting the alert. The baseline is never updated automatically.

This is a local baseline, not remote attestation. A privileged attacker can alter the tool or the baseline. It baselines file contents, not ownership, mode, ACLs or xattrs, and it inherits `debsums` coverage.

## Read the result

| Result | What it means | What it does not mean |
|---|---|---|
| Nmap open port | A TCP connection completed | The application is healthy |
| OpenSSL protocol/cipher | The tested connection negotiated it | Every client or port supports it |
| `https` pass | Trust and expiry are acceptable | The application is secure |
| `configintegrity` CHANGED | A tracked file differs from the baseline | The change is malicious |
| `configintegrity` clean | No tracked difference was found | The host is uncompromised |

## Make it recurring

Add the checks that answer the question: `nmap` for service drift, `https` for certificate and availability, and `configintegrity` for the Debian file baseline. Use `get_host_data` for the latest result and the chart for history.

## Limits

- A scan or TLS check covers the tested target and agent.
- `configintegrity` is Debian-specific and needs the server-side setup.
- It is not a general FIM, malware detector or remote attestation.
- A clean result is not proof that the server is uncompromised.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the investigation workflow, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). When you have a symptom and an agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=troubleshooting&utm_content=troubleshootingaserverrealtimediagnosticswithnmapandopenssl) and start with the data.
