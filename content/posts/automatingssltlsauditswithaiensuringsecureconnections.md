---
title: "TLS audits: what to check and how to schedule"
date: 2024-11-27T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/AutomatingSSLTLSAuditsWithAIEnsuringSecureConnections-2WIBRJUD6F.jpg
categories: ["TLS and Encryption", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What should a TLS audit cover?"
  - "How often should it run?"
  - "What does OpenSSL add?"
  - "How do I record it?"
  - "What are the limits?"
answers:
  - "Certificate trust and expiry, the negotiated protocol and cipher, the chain and hostname match, and any post-quantum property you care about. A TLS audit is about the connection and the certificate, not the application behind it. It is not a code audit."
  - "Run a recurring `https` check continuously or daily for trust and expiry, and a deeper OpenSSL review after a change or on a schedule. A certificate within seven days of expiry is treated as failed, so the daily check gives you a warning window."
  - "It shows the protocol, cipher, chain and handshake detail for the tested connection. It is a point-in-time diagnostic. It does not scan other ports or prove that every client is configured correctly. Always keep the raw output with the result."
  - "Keep the endpoint, target, agent, date and result. For a deeper review, keep the OpenSSL output and the certificate details. Store the record with the service or the control it supports. That record is the audit trail for the review."
  - "A check covers one connection. A trusted certificate is not a secure application. A protocol result covers the tested client and server. Scope, authorisation and a stop condition are mandatory. A web test without them is not a test. Authorization and the Acceptable Use Policy always apply."
---
A TLS audit answers four questions: is the certificate trusted, is it current, what protocol and cipher are used, and does the chain and hostname match? Everything else is context. The recurring check covers the first two well; OpenSSL covers the rest.

**In Ready for Quantum**, `https` records trust and expiry, `quantumcert` inspects certificate properties, and OpenSSL is delegated to the Security expert. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## The checklist

| Item | Check |
|---|---|
| Trust | `https` and the chain |
| Expiry | `https`; seven-day warning |
| Protocol | OpenSSL |
| Cipher | OpenSSL |
| Hostname | OpenSSL and the certificate |
| PQ property | `quantumcert` |

## Schedule it

- `https`: continuous or daily.
- OpenSSL: after a certificate or configuration change, and on a periodic review.
- `quantumcert`: when you are tracking PQ migration.

## Record it

Keep the target, endpoint, agent, timestamp and result. For OpenSSL, keep the raw output. A summary without the certificate detail is hard to defend later.

## What it does not do

- Test every port or virtual host.
- Prove the application is secure.
- Replace a configuration review.
- Certify compliance.

## Limits

- One connection per check.
- A client-specific result.
- A trusted certificate is not a healthy app.
- Authorization always applies.

## Next step

For the port-level check, read [HTTPS port checks: certificate, protocol and chain](https://blog.readyforquantum.com/posts/ssltlsinsightstestinghttpsportsecuritywithquantumnetworkmonitor/). To schedule an audit, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=automatingssltlsauditswithaiensuringsecureconnections).
