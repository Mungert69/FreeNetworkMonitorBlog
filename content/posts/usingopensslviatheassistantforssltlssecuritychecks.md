---
title: How to run OpenSSL TLS checks with the AI assistant
date: 2025-11-05T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/usingopensslviatheassistantforssltlssecuritychecks-QWB6SAGDNX.jpg
categories: ["TLS and Encryption", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What can an OpenSSL check through the assistant tell me?"
  - "How do I test TLS 1.2 and TLS 1.3 support?"
  - "Why does the ESP32 give a different OpenSSL result?"
  - "Does OpenSSL tell me if the certificate is post-quantum ready?"
  - "How do I monitor certificate expiry continuously?"
answers:
  - "It reports what one connection negotiated and what certificate the server presented: protocol, cipher, chain, SANs, hostname match, expiry and ALPN where available. It is a TLS diagnostic, not a vulnerability scan. A clean result applies to the tested service, port, agent and client configuration."
  - "Ask the assistant to run `run_openssl` with `s_client` and the protocol flag: `-tls1_2` or `-tls1_3`. A successful handshake shows the protocol and cipher; a failure can mean the server, the client build or the network refused it. Test one version at a time and record the agent."
  - "ESP32 runs a typed OpenSSL subset over wolfSSL: TLS 1.3 and explicit TLS 1.2 AES-GCM diagnostics, group and cipher selection, SNI/ALPN and PEM chain export. Unsupported options fail explicitly. It is not the full desktop OpenSSL command line, so do not compare it as if it were."
  - "No. OpenSSL checks the connection and certificate as presented; it does not test post-quantum key exchange or certificate properties. Use `quantum` and `quantumcert` for the PQ properties. A classical TLS check can pass while the service is not post-quantum ready."
  - "Add a host with the `https` endpoint on the TLS port, choose the agent and enable it. The `https` check treats a certificate within seven days of expiry as failed. Use the chart and alerts to watch for changes, and re-check after every renewal or load-balancer change."
---
An OpenSSL check through the Ready for Quantum assistant inspects one TLS connection from a chosen agent. It reports what that connection negotiated and what certificate was presented; it does not scan every port or prove the service is secure. This guide shows how to run the check, read the result and add recurring monitoring.

**In Ready for Quantum**, ask the assistant for a one-off TLS diagnostic; it delegates to the Security expert with `call_security_expert`, which uses `run_openssl`, then add a host with the `https` endpoint for recurring certificate and availability checks. The [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) covers tool scope, and the [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks.

## What OpenSSL can and cannot tell you

OpenSSL's `s_client` connects to a TLS endpoint and shows the handshake. Depending on the arguments and the agent's build, you can read the negotiated protocol, the cipher, the presented certificate chain, the subject alternative names, the expiry date, the hostname match and the ALPN result.

It cannot tell you that the application is secure, that every port is configured correctly, or that no vulnerabilities exist. It is also not a post-quantum test. A connection can negotiate TLS 1.3 with a strong classical cipher and still be years away from PQ readiness.

The result belongs to the tested service, port, agent and client configuration. A public website can use a service location; a private service needs a local agent. If the service is behind a CDN, test the hostname your users actually reach.

## Choose the agent

A capable .NET agent can run the full OpenSSL command line that is installed on that host. An ESP32 runs a typed OpenSSL subset over wolfSSL: TLS 1.3 and explicit TLS 1.2 AES-GCM diagnostics, group and cipher selection, SNI/ALPN, verification identities and presented PEM-chain export. Unsupported options fail explicitly rather than silently changing the test.

Use the [platform guide](https://readyforquantum.com/docs/platforms/) to check what the selected agent supports. If you need a specific OpenSSL option, use a .NET agent that has a build supporting it. If you are checking a private address, use an agent on that network; the browser is the control surface, not the probe.

## Run the check

A useful request names the target, port and arguments:

> Using the selected agent, run an authorized OpenSSL `s_client` check on `example.com` port 443 with SNI `example.com` and `-showcerts`. Show the negotiated protocol, cipher and certificate chain.

The assistant should call `call_security_expert` with the target, the `command_options` and the agent; the Security expert then calls `run_openssl` and returns the function result, target and agent. A suggested command is not evidence that the check ran. If the output is long, ask for the certificate chain separately or narrow the check to one protocol version.

For a non-standard port, change the port and keep the SNI aligned with the certificate:

> Run the same check on `api.example.com` port 8443 with `-servername api.example.com`.

## Read the result

| Field | What to look for | What it does not prove |
|---|---|---|
| Protocol | TLS 1.3, or TLS 1.2 where required | That legacy protocols are disabled everywhere |
| Cipher | A modern AEAD suite appropriate to the protocol | That every client will negotiate it |
| Certificate chain | Leaf, intermediates and a trusted root | That the service is free of vulnerabilities |
| SANs and hostname | The name you tested is covered | That every alias or customer domain is covered |
| Expiry | Enough time before renewal | That renewal will happen on schedule |
| ALPN | The expected application protocol, such as `h2` | That the application behind it is healthy |

A certificate within seven days of expiry is treated as a failed `https` check. That is a separate condition from a broken chain, a hostname mismatch or a PQ property. Read the OpenSSL output before changing the certificate or the TLS configuration.

## Protocol and cipher checks

To test a specific protocol, run one handshake with the matching flag:

- `-tls1_2` for TLS 1.2.
- `-tls1_3` for TLS 1.3.

A successful handshake shows the protocol and cipher. A failure can mean the server refused it, the client build does not support it, or the network blocked it. Do not present a failed legacy-protocol handshake as proof that the server is secure; some OpenSSL builds no longer enable the legacy flag, so the test itself may be unavailable.

For a specific cipher, use the client's cipher selection and test one suite at a time. A refusal can mean the cipher is disabled or that the client build does not offer it. This is a targeted check, not a comprehensive cipher audit.

## Certificate expiry and recurring monitoring

A one-off OpenSSL check is a snapshot. Add a host with the `https` endpoint when you want history and alerts:

- **Address:** the hostname users reach.
- **Port:** 443, or the TLS port you tested.
- **Endpoint:** `https`.
- **Monitor location:** the agent that can reach the service.

The `https` check covers certificate trust and expiry; it is not the same as `quantumcert`, which inspects the post-quantum certificate property. If you need both, add both hosts. Use `get_host_data` for the latest result and the chart for changes over time. If an alert fires, investigate, then reset it only after verifying the condition; resetting does not repair the target.

## Limits and common mistakes

- OpenSSL is a TLS diagnostic, not a vulnerability scanner.
- ESP32 supports a typed subset, not the full command line.
- A failed protocol or cipher test may reflect the client build, not the server.
- A clean handshake does not prove that every port or service is configured correctly.
- OpenSSL does not test post-quantum readiness; use `quantum` and `quantumcert`.
- A one-off check does not create history or alerts; add a recurring host.
- Run tests only on systems you own or have written permission to test.

## Verify and next step

Confirm the target, port, SNI and agent in the returned result, then compare the negotiated protocol and certificate with the previous run. If the next question is post-quantum readiness, read [how to test post-quantum TLS on your website](https://blog.readyforquantum.com/posts/preparingforquantumcomputingthreats/) and use the `quantum` and `quantumcert` endpoints. If you need to check open ports first, read [how to run an Nmap scan through the AI assistant](https://blog.readyforquantum.com/posts/runningnmapscansthroughthequantumnetworkmonitorassistant/).

When you are ready to check your own endpoint, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=tls-diagnostics&utm_content=usingopensslviatheassistantforssltlssecuritychecks) and ask it to show the target and agent in the result.
