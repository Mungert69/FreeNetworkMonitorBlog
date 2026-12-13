---
title: "47-day TLS certificates: automate the check now"
date: 2026-12-04T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/EnhancingSSLCertificateManagementWithAI-1SMKJ67ZM2.jpg
categories: ["TLS and Encryption", "Network Monitoring"]
featured: false
draft: false
questions:
  - "What is the schedule?"
  - "Why shorten lifetimes?"
  - "What should I monitor?"
  - "How do I automate it?"
  - "What are the limits?"
answers:
  - "Under the CA/Browser Forum ballot, publicly trusted TLS certificates can last at most 200 days from 15 March 2026, 100 days from 15 March 2027, and 47 days from 15 March 2029. The direction is fixed; the exact dates are the planning anchors."
  - "Shorter lifetimes limit how long a compromised or misissued certificate can be abused. They also force teams to automate issuance and deployment, which is the part many manual processes cannot absorb without mistakes. Automation is the only process that scales."
  - "Expiry, trust and chain, hostname match and the protocol actually served, for every public hostname and every internal CA you run. A certificate can be valid but untrusted, or trusted but served on the wrong name. Check from outside the server too."
  - "Use ACME or your CA's automation for issuance, keep an inventory of hostnames and owners, and alert at 30, 14 and 7 days. Test the renewal in staging and confirm the served chain from an external agent, not only from the server."
  - "A check covers one connection and one hostname. It does not renew the certificate, and it does not prove the application is healthy. Internal CAs and private trust stores need their own process. Keep the public and private paths separate."
---

The 200-day cap for publicly trusted TLS certificates is already in force. It drops to 100 days on 15 March 2027 and 47 days on 15 March 2029. A process that depends on someone remembering a renewal date will not survive that schedule.

The operational risk is not only expiry. It is the chain, the hostname, the CDN-to-origin hop and the staging environment that was never tested. Shorter lifetimes multiply every one of those chances to get it wrong.

**In Ready for Quantum**, `https` records trust and expiry, OpenSSL gives the protocol and chain detail, and alerts warn before the date. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## The schedule

| From | Maximum lifetime |
|---|---|
| 15 March 2026 | 200 days |
| 15 March 2027 | 100 days |
| 15 March 2029 | 47 days |

The dates are fixed by the CA/Browser Forum ballot. The practical deadline is earlier: your automation has to be ready before the next reduction, not after it.

## What breaks first

- A renewal that depends on a calendar reminder.
- A chain that is trusted on one path but not another.
- A hostname that does not match the certificate.
- A CDN certificate that is current while the origin is not.
- A staging environment with a different CA and no test.

## What to check

| Check | Question |
|---|---|
| `https` | Is the certificate trusted and current? |
| OpenSSL | What protocol, cipher and chain are served? |
| `quantumcert` | Does the certificate have the tested PQ property? |
| `dns` | Does the name resolve to the host you expect? |

Run the check from an external agent and, where possible, against the origin. The public hostname and the origin can serve different certificates.

## Automate the boring parts

1. Inventory every public hostname and its owner.
2. Move issuance to ACME or your CA's API.
3. Alert at 30, 14 and 7 days, not only on expiry.
4. Test renewal in staging with the same chain.
5. Confirm the served certificate after deployment.
6. Keep a rollback certificate and a contact.

## A canary for the chain

Deploy the new certificate to one hostname or one region first. Check the chain from two agents, then widen. A certificate that works in one location can fail in another because of an old trust store or a different edge.

## What monitoring cannot do

It cannot renew the certificate for you. It cannot prove the application is healthy. It cannot see a private trust store it does not test. It can tell you that the served certificate is wrong before a user does.

## Limits

- One connection and one hostname per check.
- A check from one agent is one vantage point.
- Internal CAs and private trust stores need their own process.
- A trusted certificate is not a secure application.
- Authorization always applies.

## Next step

For the audit method, read [TLS audits: what to check and how to schedule](https://blog.readyforquantum.com/posts/automatingssltlsauditswithaiensuringsecureconnections/). To monitor a certificate, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=certs&utm_content=47daytlscertificatesautomatethechecknow).
