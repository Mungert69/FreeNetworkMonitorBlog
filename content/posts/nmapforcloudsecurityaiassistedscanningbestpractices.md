---
title: "Nmap for cloud security: scoped scanning"
date: 2025-05-09T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NmapForCloudSecurityAIAssistedScanningBestPractices-GU1HZTNURO.jpg
categories: ["Nmap and Network Scanning", "IoT and Cloud Security"]
featured: false
draft: false
questions:
  - "Can I scan cloud services?"
  - "Which ports first?"
  - "Does region matter?"
  - "What about provider rules?"
  - "What are the limits?"
answers:
  - "Yes, when you own the service or have written authorisation. Scan the public endpoint, not the provider's shared infrastructure. Keep the target list short and the ports explicit. A cloud scan is still a scan and still needs scope. Do not scan a shared edge."
  - "Start with the ports the service should expose: 443 for HTTPS, 80 only if it redirects, and any documented admin or API port. A full 1-65535 scan is rarely the first question and is noisy on a shared edge. A short list answers the first question faster."
  - "Yes. A scan from the region where users connect sees a different path and edge than one from another continent. Add the same target from two agents to separate a regional edge issue from a service issue. Compare over a range, not one pair."
  - "Providers may restrict scanning, rate-limit it or require notification. Check the acceptable-use policy and the service owner's rules before you scan, and keep the evidence of authorisation. Never assume permission; confirm it in writing. Record the targets and the agent with the result. Authorization and the Acceptable Use Policy always apply."
  - "An external scan sees the edge, not the account. It does not read security groups, IAM or bucket policy. A filtered port can be a provider control or a host firewall. Treat the edge result as exposure evidence, not an account audit."
---
A cloud endpoint is still a network target. Scanning it from outside tells you what the edge exposes. It does not audit the account, and it does not excuse you from the provider's rules.

**In Ready for Quantum**, `nmap` records a recurring exposure check and `run_nmap` handles a one-off from a chosen agent. Start with the [Nmap guide](https://readyforquantum.com/docs/nmap/) and the [platform guide](https://readyforquantum.com/docs/platforms/).

## Scope the target

| Target | Scan it? | Note |
|---|---|---|
| Your public hostname | Yes, with authorisation | Edge exposure |
| Your API gateway | Yes, documented ports | Not every backend |
| Provider shared IP | No | Not yours to scan |
| Another tenant | Never | Out of scope |

## Ports first

- 443 for HTTPS.
- 80 only if it should redirect.
- The documented admin or API port, if public.
- A short explicit list before a full range.

A full-range scan on a shared edge is noisy and rarely the first useful question.

## Region matters

A CDN or regional load balancer can answer differently by location. Add the target from two agents and compare. A difference can be an edge, a DNS answer or a route.

## What the scan cannot see

- Security groups, NACLs and IAM.
- Bucket or object permissions.
- WAF rules and cache behaviour.
- The provider's control plane.

Those need the provider console or a CSPM tool.

## Limits

- Selected targets and ports only.
- A filtered port has several possible causes.
- A service banner is not a version audit.
- A clean scan is not a cloud audit.
- Provider rules and authorization always apply.

## Next step

For the exposure method, read [Nmap and vulnerability assessment: beyond port scanning](https://blog.readyforquantum.com/posts/nmapandvulnerabilityassessmentbeyondportscanning/). To scan an authorised edge, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap&utm_content=nmapforcloudsecurityaiassistedscanningbestpractices).
