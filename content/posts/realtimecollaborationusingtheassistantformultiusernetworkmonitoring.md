---
title: "Multi-user monitoring: accounts, roles and handoffs"
date: 2025-11-27T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/realtimecollaborationusingtheassistantformultiusernetworkmonitoring-YYGZZNCKA4.jpg
categories: ["Agents and Edge Monitoring", "Best Practices"]
featured: false
draft: false
questions:
  - "Can several people use it?"
  - "How do we avoid collisions?"
  - "Who owns a host?"
  - "How do we hand off?"
  - "What are the limits?"
answers:
  - "Yes, through the account and its agents, but it is not a real-time co-editing document. Two people can add or edit hosts; the risk is conflicting changes and unclear ownership. Agree a naming and ownership convention before you scale. Coordination is the control."
  - "Assign an owner per host or service, use a change note, and avoid editing the same host at the same time. Read `get_host_list` before a change and confirm with `get_host_data` after. A short change log prevents most collisions. Keep the log short."
  - "The team that depends on the service, not the person who added the check. Record the owner in the host name or the team notes. Clear ownership prevents orphaned checks over time. Review the list quarterly and retire checks nobody owns."
  - "State the current status, the open questions, the next action and the owner. Use the alert and chart as the shared evidence. A handoff without the agent and timestamp is incomplete. It is the shared record, not a chat message."
  - "The account model is not a full role-based access control system. It does not provide real-time co-editing or per-host permissions for every case. Always keep the scope and the agent with the result, and do not treat a single run as a trend. Authorization and the Acceptable Use Policy always apply."
---
Monitoring is a shared operational record. Multiple people can use it, but coordination is a process, not a feature. The goal is clear ownership and a handoff that does not lose the evidence.

**In Ready for Quantum**, hosts, agents and alerts are shared through the account. Start with the [account guide](https://readyforquantum.com/docs/account/) and the [alerts guide](https://readyforquantum.com/docs/alerts/).

## A simple convention

| Item | Convention |
|---|---|
| Host name | Service + location |
| Owner | Team, not a person |
| Change note | What and why |
| Handoff | Status, question, next action |
| Review | Quarterly |

## Avoid collisions

- Read the host list before editing.
- Change one property at a time.
- Confirm the result after the change.
- Record who changed it and why.

## Handoff template

1. Current status and last check.
2. What changed and when.
3. Open question.
4. Next action and owner.
5. Where the evidence lives.

## What it is not

- Not real-time co-editing.
- Not full role-based access control.
- Not a per-host permission model for every case.
- Not a replacement for a change log.

## Limits

- Shared account, shared responsibility.
- No real-time collaboration guarantee.
- Access control depends on the account model.
- Authorization always applies.

## Next step

For host configuration, read [add and edit a host: the assistant workflow](https://blog.readyforquantum.com/posts/howtoaddandedithostswiththeassistant/). To review the shared list, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=diagnostics&utm_content=realtimecollaborationusingtheassistantformultiusernetworkmonitoring).
