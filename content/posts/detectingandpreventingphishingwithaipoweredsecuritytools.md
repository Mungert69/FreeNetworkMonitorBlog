---
title: "Phishing defence: where monitoring helps"
date: 2024-12-15T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/DetectingAndPreventingPhishingWithAIPoweredSecurityTools-W35HQ5WIG8.jpg
categories: ["Cybersecurity", "Network Monitoring"]
featured: false
draft: false
questions:
  - "Can monitoring stop phishing?"
  - "What can it detect?"
  - "What about a fake login page?"
  - "Where does email filtering fit?"
  - "What are the limits?"
answers:
  - "No. Phishing is an email and identity problem. Monitoring does not filter mail, inspect attachments or block a credential prompt. It can detect a changed page, a certificate issue or a DNS hijack after the fact. That is the limit, not a failure."
  - "A content change on a legitimate page, a certificate that is no longer trusted, a DNS answer that moved, or a service that stopped responding. These are edge signals. They are useful, and they are not email security. It is a supporting edge signal."
  - "A `sitehash` check can flag a change to rendered content. A new certificate or a sudden redirect can be a clue. None of it proves a phishing campaign, and a lookalike domain is outside the check unless you add it. Keep the claim narrow."
  - "Email filtering, DMARC/DKIM/SPF, link isolation and MFA are the primary controls. Monitoring supports the web and DNS side. Keep the layers separate and do not claim the check stops phishing. Do not blur the layers or overclaim the check. Say which layer each control covers."
  - "A check covers one target from one agent. Lookalike domains, attachments and credential prompts need other tools. Users are the target, not the monitored service. Always keep that distinction in the report. A clean check is not proof of user safety."
---
Phishing defence is mostly email and identity. Monitoring is a supporting signal at the web and DNS edge. Saying otherwise creates false confidence and misses the controls that actually stop the attack.

**In Ready for Quantum**, `sitehash`, `https`, `dns` and `httpfull` cover the web edge. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [alerts guide](https://readyforquantum.com/docs/alerts/).

## Where monitoring helps

| Signal | What it may show |
|---|---|
| `sitehash` change | The page content moved |
| `https` failure | Trust or expiry changed |
| `dns` change | The name resolves elsewhere |
| Redirect change | A new destination |
| Availability drop | The page is down or blocked |

These are clues, not proof of a phishing campaign.

## Where the real controls are

- Email filtering and attachment sandboxing.
- SPF, DKIM and DMARC.
- MFA and conditional access.
- Link isolation and browser protection.
- User reporting and a fast response path.

## A supporting workflow

1. Keep `sitehash` on the login page.
2. Watch the certificate and DNS.
3. Investigate a change with the page owner.
4. Confirm whether it was a release or something else.
5. Record the finding and the action.

## What it cannot do

- Filter email.
- Detect a lookalike domain you did not add.
- Stop a credential prompt.
- Prove who clicked.

## Limits

- One target, one agent.
- A content change can be legitimate.
- A clean check is not user safety.
- Authorization always applies.

## Next step

For the edge check, read [HTTPS port checks: certificate, protocol and chain](https://blog.readyforquantum.com/posts/ssltlsinsightstestinghttpsportsecuritywithquantumnetworkmonitor/). To watch a login page, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=detectingandpreventingphishingwithaipoweredsecuritytools).
