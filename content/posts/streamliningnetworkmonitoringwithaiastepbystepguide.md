---
title: "Set up monitoring: a step-by-step walkthrough"
date: 2024-12-01T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/StreamliningNetworkMonitoringWithAIAStepByStepGuide-GBO2QBP0FW.jpg
categories: ["Network Monitoring", "Getting Started"]
featured: false
draft: false
questions:
  - "What is the first host?"
  - "How do I choose an agent?"
  - "Which endpoint first?"
  - "How do I verify it?"
  - "How do I expand?"
answers:
  - "Start with the service whose failure you would notice first: a public site, an API or a critical internal host. Add one check, confirm it returns a result, then add the next. A small verified set beats a broad unverified list."
  - "Use `get_agents` to see the available service locations and local agents. Pick one that can reach the target and matches the users you care about. A private target needs a local agent; a public site can use a service location."
  - "For a public site use `https`; for a plain page use `http`; for a host use `icmp`; for a specific port use `rawconnect`. Start with the question you need answered, not with the most detailed scan. A smaller check is easier to interpret and to trust."
  - "Use `get_host_data` with `dataset_id` 0 for the latest reading. Check the status, response time and agent. Then request the alert flag to see whether anything is active. A failed check and a missing reading are different, so treat them differently in the report."
  - "Add the next host only after the first is verified. Group by service and location, and avoid adding the same ping under several names. Review the alert list weekly and retire hosts nobody owns. Coverage should follow ownership, not enthusiasm."
---
The fastest way to a useful monitor is a short loop: one host, one endpoint, one verified result. Then repeat. A broad setup with unverified checks produces alerts you cannot trust.

**In Ready for Quantum**, `get_agents`, `add_host` and `get_host_data` cover the loop. Start with the [getting-started guide](https://readyforquantum.com/docs/getting-started/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Step 1: list the agents

> Which agents can reach my service?

`get_agents` returns service locations and local agents. Choose a vantage point, not just a label.

## Step 2: add one host

> Add `example.com` on `https` from the EU agent, with alerts to my verified address.

The assistant calls `add_host` with the address, endpoint, port and agent. Keep the first check simple.

## Step 3: verify the result

`get_host_data` with `dataset_id` 0 returns the latest status and response time. If it fails, check the endpoint, the port and whether the agent can reach the target.

## Step 4: review alerts

`get_host_data` with the alert flag shows active alerts. A gap is not a failure; confirm the agent is online before treating it as one.

## Step 5: expand

Add the next service, then the next location. Use a table to track what each host answers:

| Host | Endpoint | Agent | Question |
|---|---|---|---|
| `example.com` | `https` | EU | Is the site trusted and up? |
| `api.example.com` | `https` | EU | Is the API responding? |
| `192.168.1.10` | `icmp` | LAN | Is the server reachable? |

## What to avoid

- Adding every host before verifying one.
- Using `https` on a host without TLS.
- Treating a single failure as an outage.
- Forgetting the email verification.
- Keeping checks nobody owns.

## Limits

- One host, one agent, one check.
- Coverage depends on the plan and the agent.
- A result is a point in time.
- Alerts latch until reset.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the alert setup, read [set up network alerts in five minutes](https://blog.readyforquantum.com/posts/the5minuteguidetosettingupaialertsnetworkalerts/). To add the first host, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=monitoring&utm_content=streamliningnetworkmonitoringwithaistepbystepguide).
