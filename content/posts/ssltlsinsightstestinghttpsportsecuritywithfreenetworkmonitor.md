---
title: "HTTPS port checks: certificate, protocol and chain"
date: 2025-01-17T23:54:00
author: Mahadeva
image: /blogpics/apipicgen/SSLTLSInsightsTestingHTTPSPortSecurityWithFreeNetworkMonitor-0XP8F6591M.jpg
categories: ["TLS and Encryption", "Network Monitoring"]
featured: false
draft: false
questions:
  - "Why https, not http?"
  - "What does the check return?"
  - "How do I test a non-standard port?"
  - "What about the chain?"
  - "What are the limits?"
answers:
  - "`https` performs a TLS handshake and then an HTTP request over it. `http` speaks plaintext; on a TLS port it fails or returns a protocol error. If the service is HTTPS, use `https`, even when the port is not 443."
  - "The status, response time, certificate trust and expiry, and the agent and timestamp. It tells you whether the tested connection was trusted and current. It does not list the cipher suite or the full chain. Use OpenSSL for the rest."
  - "Set the port on the host and keep the endpoint `https`. A service on 8443 is still HTTPS. Use OpenSSL for protocol and chain detail on that port. Keep the endpoint and port consistent. Changing one without the other causes a false failure."
  - "Use OpenSSL through the Security expert for the chain, protocol and cipher. They answer different questions at different depths. Use the recurring check for alerts, and the diagnostic for detail. Do not compare their outputs directly; keep each purpose clear."
  - "One target, one port, one connection. A trusted certificate does not prove the application is healthy. A check is one vantage point, not the whole estate. Always keep the agent with the result. A single check cannot prove every client sees the same chain."
---
The most common HTTPS monitoring mistake is using `http` on port 443. It produces a failure that looks like an outage. The endpoint describes the protocol; the port describes where it listens. Keep them consistent.

**In Ready for Quantum**, `https` is the recurring TLS check and OpenSSL is the deeper diagnostic. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## Endpoint and port

| Service | Endpoint | Port |
|---|---|---|
| HTTPS on 443 | `https` | 443 |
| HTTPS on 8443 | `https` | 8443 |
| Plain HTTP on 80 | `http` | 80 |
| TLS with a client cert | `https` or OpenSSL | As configured |

The endpoint is the protocol. The port is the listener. Do not mix them.

## What the result means

- Trusted and current: the tested connection passed.
- Expired or untrusted: the connection failed the check.
- Connection error: the port, protocol or network is wrong.
- Slow: response time, not necessarily TLS.

## Go deeper

Use OpenSSL for protocol, cipher and chain. Use `quantumcert` when the question is a post-quantum certificate property. Keep the raw output with the result.

## Common mistakes

- `http` on 443.
- Checking a redirect target instead of the service.
- Ignoring the seven-day expiry warning.
- Assuming one agent sees every client's chain.

## Limits

- One target, one port, one connection.
- A trusted certificate is not a healthy app.
- A check from one agent is one vantage point.
- Authorization always applies.

## Next step

For the audit method, read [TLS audits: what to check and how to schedule](https://blog.readyforquantum.com/posts/automatingssltlsauditswithaiensuringsecureconnections/). To check a TLS port, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=ssltlsinsightstestinghttpsportsecuritywithquantumnetworkmonitor).
