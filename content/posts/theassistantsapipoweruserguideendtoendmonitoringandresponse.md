---
title: "Assistant API: a power-user workflow"
date: 2025-12-03T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/theassistantsapipoweruserguideendtoendmonitoringandresponse-70I8Y337QJ.jpg
categories: ["AI and Automation", "Custom Development"]
featured: false
draft: false
questions:
  - "What is the assistant API?"
  - "How do I add a host?"
  - "What is auth_key?"
  - "How do I automate?"
  - "What are the limits?"
answers:
  - "The assistant exposes a set of functions for hosts, results, alerts and diagnostics. It is the interface the assistant calls, not a separate public REST product. You use it through the assistant or a delegated workflow, not by inventing endpoints."
  - "Provide the address, endpoint, port, agent and email. `add_host` creates the monitor and returns the host id and, when logged out, an `auth_key`. Confirm with `get_host_data` before adding the next host. The first host is a test, not a bulk import."
  - "The `auth_key` authorises later edits when you are not logged in. Pass it to `edit_host` with the host id or address. Keep it private; it is effectively a password for that host. Keep it out of logs and tickets. A logged-in account does not need it."
  - "Use a periodic Connect for a recurring check, a one-off Command Processor for a task, or an AgentFlow for a multi-step graph. The assistant delegates the build to the matching expert. Review the code, keep the scope bounded, and run it against one target first."
  - "Functions cover configured checks and selected agents. There is no universal endpoint for every internal API. Rate, plan and platform limits apply. Always keep the scope and the agent with the result, and do not treat a single run as a trend. Authorization and the Acceptable Use Policy always apply."
---
The assistant's function interface is a workflow surface. It is powerful because it is specific: add a host, read a result, run a diagnostic, clear an alert. It is not a general-purpose public API, and treating it as one leads to invented endpoints.

**In Ready for Quantum**, the primary functions are `get_user_info`, `get_agents`, `add_host`, `edit_host`, `get_host_data`, `get_host_list`, `get_available_endpoints`, `reset_alerts` and `run_busybox_command`. Start with the [assistant guide](https://readyforquantum.com/docs/assistant/) and the [automation guide](https://readyforquantum.com/docs/automation/).

## The core loop

1. `get_user_info` to check login and email state.
2. `get_agents` to choose a location.
3. `add_host` to create the monitor.
4. `get_host_data` to confirm the result.
5. `edit_host` to change one property.

## The auth key

`add_host` returns an `auth_key` when you are not logged in. Use it for later edits on that host. Treat it like a password. Do not put it in a shared document or a public repository.

## Automation choices

| Need | Tool |
|---|---|
| Recurring check | Connect |
| One-off task | Command Processor |
| Multi-step workflow | AgentFlow |
| Ad-hoc diagnostic | Assistant + expert |

## What it is not

- Not a public REST product with arbitrary endpoints.
- Not a way to bypass authorization.
- Not a replacement for the dashboard.
- Not a guarantee of unlimited scale.

## Limits

- Configured checks and selected agents.
- Rate, plan and platform limits.
- Auth key handling is your responsibility.
- Authorization always applies.

## Next step

For the processor choice, read [purpose-built processors: command, Connect or AgentFlow?](https://blog.readyforquantum.com/posts/frompingtoprecisioncraftingpurposebuiltprocessorsfornetworkinsights/). To run the loop, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=diagnostics&utm_content=theaiassistantsapipoweruserguideendtoendmonitoringandresponse).
