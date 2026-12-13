---
title: "Host configuration reference: ports, timeouts, endpoints"
date: 2025-11-17T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/advancedhostconfigurationtuningportstimeoutsandendpointsviatheassistant-Q4GTG4L8JG.jpg
categories: ["Network Configuration", "Network Monitoring"]
featured: false
draft: false
questions:
  - "When do I need auth_key?"
  - "Can I edit by address?"
  - "httphtml, httpfull or sitehash?"
  - "How do I verify a change?"
  - "Disable or hide?"
answers:
  - "Include the `auth_key` when you are not logged in, because `edit_host` needs it to authorise the change. `add_host` returns the key. If you are logged in, your account authorises the edit and the key is not required. Never put it in a shared document."
  - "Yes. `edit_host` accepts either `id` or `address`, so you can target the host without remembering the numeric id. Use the address for a quick edit; use the id when several hosts share an address with different arguments, because the address alone is ambiguous."
  - "`httphtml` fetches and checks the HTML without running the page scripts, which is fast and light. `httpfull` loads the rendered page, including JavaScript, so it suits a front-end-heavy site. `sitehash` hashes rendered content against a baseline to detect change, not just availability."
  - "Call `get_host_list` to confirm the saved endpoint, port, timeout, enabled state, limits and agent. Then call `get_host_data` for the latest status and response time. The list shows intent; the data shows the outcome. Check both before trusting a change. Record the change so you can explain it later."
  - "Disabling with `enabled: false` pauses checks and alerts while keeping the monitor and its configuration. Hiding with `hidden: true` is the delete path: the host leaves active lists but its stored history remains. Use disable for maintenance, hide for retirement."
---
A monitor has a small set of properties, and each one changes a different thing. This is a reference for the common ones: endpoint, port, timeout, skip cycles, limits, agent, enabled and hidden. Change one at a time and verify both the configuration and the result.

**In Ready for Quantum**, `edit_host` changes the properties and `get_host_list` reads them back. Start with the [getting-started guide](https://readyforquantum.com/docs/getting-started/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Identity and authorisation

| Field | Use |
|---|---|
| `id` | The stable identifier for the host |
| `address` | The target; accepted by `edit_host` |
| `auth_key` | Authorises edits when you are not logged in |

Use `id` when several monitors share an address with different arguments. Use `address` for a quick edit when it is unique. Keep the auth key private.

## Endpoint

| Endpoint | Answers |
|---|---|
| `icmp` | Is the host reachable? |
| `rawconnect` | Is the TCP port open? |
| `http` | Is the page responding? |
| `https` | Is it responding with trusted, current TLS? |
| `httphtml` | Fast HTML-only check |
| `httpfull` | Rendered page, including JavaScript |
| `sitehash` | Did the rendered content change? |
| `dns` | Does the name resolve? |
| `smtp` | Is the mail service answering? |
| `nmap` | Which ports and services are exposed? |
| `quantum` | Does it negotiate PQ key exchange? |
| `quantumcert` | Does the certificate have the PQ property? |
| `configintegrity` | Did a tracked Debian file change? |

Changing the endpoint changes the question. Do not compare a certificate check with a port scan.

## Port and timeout

The port defaults to the endpoint's standard. Set it only when the service uses a non-standard port.

Timeout is the **execution budget** for the check, not the polling interval and not an alert limit. A check that needs longer than the budget fails; it does not mean the service is down.

## Skip cycles and limits

- **Skip cycles** adjust the cadence. Actual cadence depends on the agent and endpoint scheduling.
- **Low/high limits** are entered in the displayed unit. They apply to successful readings, not to failures.
- Equality is not a breach. Blank disables a limit.
- A failed reading does not become a physical-limit breach.

## Enabled or hidden

- `enabled: false` pauses checks and alerts. The monitor and its configuration remain, so you can resume it.
- `hidden: true` is the delete path. The host leaves active lists; its history remains for reference.

Use disable for maintenance. Use hide when you are retiring the monitor.

## Verify a change

1. `get_host_list` — confirm the endpoint, port, timeout, enabled state, limits and agent.
2. `get_host_data` — read the latest status and response time.

If the result did not change, confirm the agent can reach the target and that the endpoint matches the service.

## Limits

- An edit affects future checks, not stored history.
- The auth key is required only when you are not logged in.
- A timeout is a budget, not a health verdict.
- Limits apply to values, not to failed checks.
- A single result is weak evidence; compare over a range.

## Next step

For the add/edit workflow, read [add and edit a host: the assistant workflow](https://blog.readyforquantum.com/posts/howtoaddandedithostswiththeassistant/). To tune a monitor, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=hosts&utm_content=advancedhostconfigurationtuningportstimeoutsandendpointsviatheassistant).
