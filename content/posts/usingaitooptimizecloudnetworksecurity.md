---
title: "Cloud network security: what monitoring can cover"
date: 2024-10-23T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/UsingAIToOptimizeCloudNetworkSecurity-I86JD1C3MI.jpg
categories: ["Network Monitoring", "IoT and Cloud Security"]
featured: false
draft: false
questions:
  - "What can I monitor in the cloud?"
  - "Does it read security groups?"
  - "How do I test a cloud endpoint?"
  - "Can I compare regions?"
  - "What are the limits?"
answers:
  - "You can check what a user or attacker would see from outside: DNS, TCP reachability, HTTP status, TLS trust and expiry, exposed ports with Nmap, and response time from an agent. That covers the service edge, not the cloud control plane."
  - "No. The platform does not call the provider API, so it cannot read security groups, IAM policy, bucket permissions or flow logs. Those remain in the provider console and your CSPM tool. Monitoring proves what is reachable, not how the account is configured."
  - "Add a host with `https` for the public endpoint and `nmap` for a scoped port check. Choose an agent in the region you care about. Confirm the target is yours or authorised, then read the result and the chart rather than a single sample."
  - "Yes. Add the same target from two agents and compare latency, failures and certificate state. A regional difference can be a CDN edge, DNS answer or route. Keep the host names explicit so the comparison stays readable, and compare over a range rather than one sample."
  - "A check covers one target from one agent. It does not prove the account is secure, the application is healthy, or every port is closed. A clean external result is evidence about exposure, not a cloud security audit, and it does not replace the provider console."
---
Cloud security has two halves: the provider's control plane and the service edge you expose. Monitoring can only test the second half from outside. That is still valuable, because it is what a user or an attacker actually reaches.

**In Ready for Quantum**, `https` checks trust and availability, `nmap` checks exposed ports, and `dns` checks resolution. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [cloud guide](https://readyforquantum.com/docs/platforms/).

## What an external check sees

| Layer | Check | What it proves |
|---|---|---|
| Name | `dns` | The name resolves from that agent |
| Reachability | `icmp` or `rawconnect` | The host or port answers |
| Transport | `https` | TLS is trusted and current |
| Application | `http`/`https` | The service returns a status |
| Exposure | `nmap` | Which ports answer |
| Location | Two agents | Whether the problem is regional |

This is the view from the network, not from inside the account.

## What it cannot see

- Security groups, NACLs and IAM policy.
- Bucket or object permissions.
- Flow logs, WAF events and cache hit ratio.
- Secret rotation and key management.
- The provider's own health and control-plane state.

Those need the provider console, its API or a CSPM tool. Do not describe an external check as a cloud security audit.

## Build a baseline

1. Add the public hostname on `https` from an agent near the users.
2. Add a second agent in another region if the service is global.
3. Add a scoped `nmap` host for the ports you expect to be public.
4. Verify the alert email.
5. Read the first results and record what normal looks like.

## Read the result

A trusted certificate with a 200 response means the edge is serving. It does not mean the application is correct. A filtered port may be a security group, a firewall or a host that is down. Compare with a second location before blaming the provider.

## Limits

- No provider API or control-plane access.
- Scans cover only the targets and ports you select.
- A certificate result covers the tested connection.
- A single sample is weak evidence; use the chart.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the region comparison, read [distributed monitoring: agents, regions and comparison](https://blog.readyforquantum.com/posts/aifordistributednetworkmonitoring/). To test an edge, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=usingaitooptooptimizecloudnetworksecurity).
