---
title: "Add and edit a host: the assistant workflow"
date: 2025-10-28T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/howtoaddandedithostswiththeassistant-G9GDJNPRRQ.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "Why call get_agents first?"
  - "What is auth_key for?"
  - "HTTPS or Nmap?"
  - "How do I verify an agent move?"
  - "How do I check the config?"
answers:
  - "`get_agents` lists the available locations so the assistant can pick a vantage point instead of guessing. The agent is part of the result: a check from Europe and one from the US can differ. Choose the location that matches the users or the network you need to test."
  - "The `auth_key` authorises later edits when you are not logged in. `add_host` returns it; pass it to `edit_host` with the host id or address. Keep it private, because anyone with it can change that host. When you are logged in, use your account instead."
  - "Use `https` for a lightweight availability, latency and certificate check. Use `nmap` when you need the exposed ports and services. `https` answers whether the site responds and its TLS is trusted; Nmap answers what is listening. They are different questions."
  - "After `edit_host` changes the agent, call `get_host_data` again and compare response time, failures and the recorded agent. A single pair of readings is weak evidence; compare over a range. If nothing changed, confirm the new agent can reach the target."
  - "Use `get_host_list` with the address or id to read the saved endpoint, port, timeout, enabled state and agent. Then `get_host_data` for the latest result. The list is the configuration; the data is the outcome. Check both before assuming a change took effect."
---
Adding a host is one instruction; editing it safely is a small workflow. Choose the agent, add the monitor, keep the key, make one change, then verify the configuration and the next result.

**In Ready for Quantum**, `get_agents`, `add_host`, `edit_host`, `get_host_list` and `get_host_data` cover the loop. Start with the [getting-started guide](https://readyforquantum.com/docs/getting-started/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## 1. Choose the agent

> Which agents are available near my users?

The assistant calls `get_agents`. Pick a location that can reach the target and reflects the experience you care about. The agent is recorded with every result, so the choice is visible later.

## 2. Add the host

> Add `example.com` on `https` from the EU agent, with alerts to my verified address.

`add_host` takes the address, endpoint, port, timeout and agent. Use the endpoint that answers the question:

| Question | Endpoint |
|---|---|
| Is it reachable? | `icmp` or `rawconnect` |
| Is the page up and trusted? | `https` |
| Which ports are open? | `nmap` |
| Did the content change? | `sitehash` |
| Is the certificate PQ-ready? | `quantumcert` |

## 3. Keep the auth key

When you are not logged in, `add_host` returns an `auth_key`. Pass it to `edit_host` for later changes. Treat it like a password: it authorises edits to that host.

If you are logged in, your account authorises the change and you do not need the key.

## 4. Make one change

> Move the host to the US agent and keep the same endpoint.

`edit_host` accepts either the id or the address. Change one property at a time so you can attribute the effect. Moving an agent changes the vantage point, not the target.

## 5. Verify

Two checks, in order:

1. `get_host_list` — confirm the saved endpoint, port, timeout, enabled state and agent.
2. `get_host_data` — read the latest status, response time and any alert.

If the new agent cannot reach the target, the result will show a failure. That is a routing or access problem, not a reason to revert blindly.

## Endpoint changes

Changing `https` to `nmap` changes the question, not just the depth. Start a new baseline and expect the first result to differ. Do not compare a certificate check with a port scan.

## Limits

- One host is checked by one selected agent.
- An edit changes future checks, not stored history.
- The auth key is required only when you are not logged in.
- A disabled host stops checks; a hidden host is the delete path.
- A single result is weak evidence; compare over a range.

## Next step

For the property reference, read [host configuration reference: ports, timeouts, endpoints](https://blog.readyforquantum.com/posts/advancedhostconfigurationtuningportstimeoutsandendpointsviatheassistant/). To add your first host, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=hosts&utm_content=howtoaddandedithostswiththeassistant).
