---
title: "Secure cloud migration: a monitoring checklist"
date: 2025-01-18T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/BestPracticesForSecureCloudMigration-ALNVIJLBHQ.jpg
categories: ["Cybersecurity", "IoT and Cloud Security"]
featured: false
draft: false
questions:
  - "What should I check first?"
  - "How do I compare before and after?"
  - "What about DNS and TLS?"
  - "How do I plan rollback?"
  - "What are the limits?"
answers:
  - "The public contract first: DNS, the HTTPS endpoint, certificate trust and expiry, and the ports the service should expose. Then the path from the users' region. A migration that works from the office can still fail from another country. That is the public contract."
  - "Add the old and new targets before the cutover and keep both until the change is stable. Compare status, response time and certificate state over the same window. A single post-cutover reading is not a comparison. Keep the window identical."
  - "Lower the DNS TTL before the move and confirm resolution from more than one agent. Check that the new certificate chain is trusted and current. A TLS failure after cutover is often a chain or hostname mismatch, not a network outage."
  - "Name the rollback trigger, the owner and the DNS change. Keep the old endpoint available until the new one passes the checks. A rollback plan that depends on an undocumented step is not a plan. Write it down before the window."
  - "An external check sees the edge, not the cloud account. It does not read security groups, IAM or bucket policy. A clean check is not proof that the migration is secure. Cloud configuration stays in the provider console and your CSPM."
---
A migration is a change window with a long tail. The useful checks are the public contract and the path users take. Everything else is provider configuration that an external check cannot see.

**In Ready for Quantum**, `https`, `dns`, `nmap` and two agents cover the edge and the path. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [platform guide](https://readyforquantum.com/docs/platforms/).

## Before the cutover

- Lower the DNS TTL.
- Add the new host on `https` and `nmap`.
- Confirm the certificate chain and expiry.
- Test from the users' region and one other.
- Record the baseline.

## During the cutover

| Check | Expected |
|---|---|
| DNS | Resolves to the new target |
| HTTPS | Trusted, current, correct status |
| Ports | Only the intended services |
| Latency | Within the agreed range |

## After the cutover

Keep both targets for a window. Compare the same period. Retire the old one only when the new one is stable and the rollback window has passed.

## Rollback

Name the trigger, the owner and the exact DNS or routing change. Test the rollback path before you need it.

## What it cannot see

- Security groups, IAM and bucket policy.
- WAF rules and cache behaviour.
- The provider's control plane.
- Internal service health behind the edge.

## Limits

- External checks only.
- A point-in-time result.
- A regional path can differ.
- Authorization always applies.

## Next step

For the cloud edge, read [cloud network security: what monitoring can cover](https://blog.readyforquantum.com/posts/usingaitooptooptimizecloudnetworksecurity/). To baseline a migration, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=bestpracticesforsecurecloudmigration).
