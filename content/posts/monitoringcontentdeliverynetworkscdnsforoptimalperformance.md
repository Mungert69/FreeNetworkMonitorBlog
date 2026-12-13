---
title: "CDN monitoring: what you can see from outside"
date: 2025-01-03T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/MonitoringContentDeliveryNetworksCdnsForOptimalPerformance-0C3LQ7Q0U7.jpg
categories: ["Network Monitoring", "Websites and Web Data"]
featured: false
draft: false
questions:
  - "Why monitor a CDN?"
  - "What can I measure from outside?"
  - "Can I see cache hit ratio?"
  - "How do I compare locations?"
  - "What should alert?"
answers:
  - "A CDN is a distributed edge you do not own. Monitoring tells you whether the edge answers, how fast it answers from the locations you care about, whether the certificate is valid and whether the content changed. It gives you an early warning before users report a problem."
  - "You can measure edge availability, response time, DNS resolution, TLS trust and expiry, and content change. You can compare the same hostname from several agents. You cannot see the provider's internal cache, origin load or every point of presence from a generic monitor."
  - "No. Cache hit ratio, origin bandwidth, POP health and provider capacity need the CDN's own analytics or API. A generic HTTP check sees the response, not the cache decision. Use the provider's dashboard for those metrics and this platform for the external path."
  - "Add the same hostname with the same endpoint on different agents. Compare the response time and failure pattern. A difference can be a regional path, a CDN rule or a local network issue. The location is part of the result."
  - "Alert on edge failures, certificate expiry, a response-time threshold you have baselined and an unexpected content change on a critical page. Route the alert to the owner of the CDN configuration, not a shared inbox. Keep the threshold and the owner in the check record."
---
A CDN is a distributed edge you do not own. From outside, you can check whether the edge answers, how fast, whether the certificate is valid and whether the content changed. You cannot see cache hit ratio, origin bandwidth or provider capacity from a generic monitor. This guide separates the two.

**In Ready for Quantum**, `https` checks the edge and certificate, `http` checks the response, `httpfull` loads a rendered page on a browser-capable agent, `sitehash` detects content change and `dns` checks resolution. Use several agents to compare locations. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## What you can see

| Question | Check | What it proves |
|---|---|---|
| Is the edge answering? | `https` or `http` | The edge returned a response |
| Is it fast from here? | Response time | The observed latency from that agent |
| Is the certificate valid? | `https` | Trust, hostname and expiry |
| Is the name resolving? | `dns` | Resolution from the selected agent |
| Did the content change? | `sitehash` | Change against the saved baseline |
| Does the page render? | `httpfull` | A browser-capable agent loaded it |

These are external observations. They are useful, but they are not the provider's internal metrics.

## What needs the provider

- Cache hit ratio and cache status.
- Origin bandwidth and origin load.
- POP health and capacity.
- WAF, DDoS and bot-management events.
- Billing and traffic volume.

Use the CDN's analytics or API for those. Do not claim that an external check measures them.

## Compare locations

Add the same hostname and endpoint on more than one agent. Compare the response time and failure pattern. A difference can be a regional path, a CDN rule, a DNS answer or a local network issue.

The location is part of the result. Do not compare an `icmp` check from one agent with an `https` check from another and call it a CDN comparison.

## Test the URLs that matter

- The home page.
- A product or pricing page.
- A static asset that should be cached.
- A checkout or login path that should not be cached.
- A status or documentation page.

A `httpfull` check is useful when the rendered page matters, but it needs a browser-capable agent. It is slower than an `https` check. Do not run it on every URL.

## Alerts and ownership

Alert on edge failures, certificate expiry, a response-time threshold you have baselined and an unexpected content change on a critical page. Route the alert to the owner of the CDN configuration.

A CDN change can be intentional. Confirm it with the owner before treating it as an incident.

## Limits

- No cache hit ratio, origin bandwidth or POP health.
- One URL or host per check; it does not crawl every asset.
- A response-time threshold depends on the agent and the path.
- A content change is not automatically an error.
- Plan, agent and provider limits apply.

## Next step

For the peak-sales path, read [e-commerce uptime: monitoring the peak-sales path](https://blog.readyforquantum.com/posts/networkmonitoringforecommerceensuringuptimeduringpeaksales/). When you have the hostnames and locations, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=cdn-monitoring&utm_content=monitoringcontentdeliverynetworkscdnsforoptimalperformance).
