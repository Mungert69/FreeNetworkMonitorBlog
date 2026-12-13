---
title: "SSL/TLS monitoring: what to check and when"
date: 2025-02-08T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/TheImportanceOfSSLTLSMonitoringForWebsiteSecurity-MVBMBL6JE0.jpg
categories: ["Websites and Web Data", "TLS and Encryption"]
featured: false
draft: false
questions:
  - "What is the difference between SSL and TLS?"
  - "Why monitor TLS continuously?"
  - "How does Ready for Quantum check TLS?"
  - "Does it make us PCI or GDPR compliant?"
  - "How do I avoid certificate outages?"
answers:
  - "SSL is the older protocol; TLS is its successor and the current standard. People still say SSL, but the connection you monitor today is TLS. The important questions are the protocol version, the cipher, the certificate chain and the certificate's validity dates."
  - "Certificates expire, chains break, hostnames change and a load balancer can terminate TLS somewhere you did not expect. A recurring check catches those changes before users see a warning. It also gives you history for the next renewal and a clear alert destination."
  - "Use the `https` endpoint for trust, hostname and expiry; a certificate within seven days of expiry is treated as a failed check. Use `quantum` and `quantumcert` for PQ key exchange and certificate properties, which are separate. Use a one-off `call_security_expert` / `run_openssl` check when you need protocol or chain detail."
  - "No. It provides evidence: certificate state, expiry, test results and history. PCI DSS, GDPR and other frameworks need policy, process and legal review. Do not claim certification from a monitoring check. Map the evidence to the control and keep the human process."
  - "Give every certificate an owner and a renewal date, monitor it with `https`, alert before expiry, and re-check after every renewal or load-balancer change. A certificate that expires silently is usually an ownership gap, not a monitoring-tool gap. Review the result and close the renewal task only after the new certificate is live."
---
SSL/TLS monitoring is not just checking that a padlock appears. It is watching the certificate, the chain, the hostname and the connection over time, from the network your users actually use. A recurring check catches expiry and configuration drift before a browser warning does.

**In Ready for Quantum**, the `https` endpoint checks certificate trust and expiry; a certificate within seven days of expiry is treated as a failed check. `quantum` and `quantumcert` test post-quantum TLS properties, which are separate. For protocol or chain detail, ask the assistant to delegate an OpenSSL diagnostic to the Security expert. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What to monitor

| What | Check | What it catches |
|---|---|---|
| Certificate trust | `https` | Unknown issuer, incomplete chain, trust failure |
| Hostname match | `https` | Certificate issued for the wrong name |
| Expiry | `https` | Renewal missed; within seven days is a failed check |
| Availability | `https` or `http` | The service is unreachable |
| Certificate property | `quantumcert` | PQ/hybrid signature or key property |
| Key exchange | `quantum` | PQ/hybrid key exchange for the tested connection |
| Protocol and chain detail | `run_openssl` via the Security expert | Negotiated protocol, cipher, presented chain |

A single `https` check answers a different question from an OpenSSL audit. Use both when the certificate or the protocol configuration is under investigation.

## Certificate expiry

The `https` endpoint treats a certificate within seven days of expiry as a failed check. That is a deliberate margin, not a prediction. It gives you time to renew and redeploy before the certificate actually expires.

A short expiry window is not automatically a problem; some teams use short-lived certificates intentionally. The issue is an unowned renewal. Give every certificate an owner and a renewal path.

## Deeper diagnostics

When you need the negotiated protocol, cipher, presented chain or a hostname mismatch detail, ask for a one-off OpenSSL check:

> Using the selected agent, run an OpenSSL `s_client` check on `example.com` port 443 with SNI and `-showcerts`, then report the protocol, cipher and chain.

The assistant calls `call_security_expert`; the Security expert uses `run_openssl` with `command_options` and `target`. A one-off diagnostic does not create history or alerts. If the result matters over time, add a recurring `https` host.

## PQ properties are separate

`quantum` tests whether the connection can negotiate the tested post-quantum key exchange. `quantumcert` inspects the certificate for the tested PQ/hybrid property. A service can support one without the other.

A classical `https` check can pass while the service is not post-quantum ready. Do not use the padlock as a PQ signal.

## Alerts and lifecycle

The `https` check can alert on a failed check. The alert latches after notification; reset it after you have verified the fix. Resetting does not repair the certificate or the service.

For a certificate renewal, re-check after the change and confirm the new chain, hostname and expiry. Do not assume the renewal pipeline deployed the certificate you intended.

## Compliance is evidence, not a badge

SSL/TLS monitoring supports PCI DSS, GDPR and internal controls by providing evidence that a service was checked, when, from where and with what result. It does not make an organisation compliant by itself.

Keep the target, port, agent, date and result. Map the evidence to the control and keep the policy, owner and review process. Do not claim "PCI compliant" or "GDPR compliant" from a monitoring check.

## Best practices

- Give every certificate an owner and a renewal date.
- Monitor from a location that can reach the real service.
- Alert before expiry, not on the day.
- Re-check after every renewal and load-balancer change.
- Use a one-off OpenSSL diagnostic for protocol and chain detail.
- Keep the PQ checks separate from the classical certificate check.
- Review the alert after a change; do not leave it latched.

## Limits

- `https` is not a full SSL Labs-style configuration audit.
- It does not monitor Certificate Transparency logs or HSTS preloads.
- An OpenSSL diagnostic covers the tested connection, not every port.
- PQ checks are separate from trust and expiry.
- A monitoring check is not a compliance certification.
- The result depends on the agent and the service path.

## Next step

For the OpenSSL workflow, read [how to run OpenSSL TLS checks with the AI assistant](https://blog.readyforquantum.com/posts/usingopensslviatheassistantforssltlssecuritychecks/). Then [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=tls-monitoring&utm_content=theimportanceofssltlsmonitoringforwebsitesecurity) if you need more hosts, locations or retention.
