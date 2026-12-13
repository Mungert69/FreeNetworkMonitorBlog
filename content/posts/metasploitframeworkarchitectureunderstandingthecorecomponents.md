---
title: "Metasploit architecture: modules, sessions and scope"
date: 2024-11-25T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/MetasploitFrameworkArchitectureUnderstandingTheCoreComponents-LGL14ZY3N0.jpg
categories: ["Penetration Testing", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What are the main parts?"
  - "What is a module?"
  - "What is a session?"
  - "Where does it run?"
  - "What are the limits?"
answers:
  - "Modules, payloads, sessions and a database. Modules do the work: exploits, auxiliary scanners, post-exploitation and payload handlers. A session is an established connection to a target after a successful module run. The database stores hosts, services and results for a workspace."
  - "A module is a packaged piece of logic with options and a target list. You search for one, read its options and run it against an authorised target. A module match is a hypothesis about a version or configuration, not proof that exploitation will work."
  - "A session is an active channel created by a successful exploit or handler. It is powerful and sensitive. Treat every session as production-impacting: record it, limit it, and close it at the end of the authorised window. Close it and record it."
  - "On a capable Linux or Windows agent with the framework and entitlement. Windows needs a separate Metasploit installation. Android and ESP32 cannot run it. The agent's network position decides what it can reach. Match the agent to the framework, not the reverse."
  - "A module can fail, crash a service or produce a false positive. Exploitation is not routine monitoring. A scope document, an authorisation record and a rollback plan are mandatory. Never skip them; the scope is what makes the test legitimate."
---
Metasploit is a framework, not a single exploit. It has modules for scanning, exploitation, payloads and post-exploitation, plus sessions and a database. Understanding the parts is what keeps a test scoped.

**In Ready for Quantum**, the Penetration expert exposes `search_metasploit_modules`, `get_metasploit_module_info` and `run_metasploit`; the Live Penetration expert uses `interact_msfconsole`. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [platform guide](https://readyforquantum.com/docs/platforms/).

## The map

| Part | Job |
|---|---|
| Exploit module | Attempts a specific weakness |
| Auxiliary module | Scans, fuzzes or gathers |
| Payload | What runs after a successful exploit |
| Encoder | Changes payload representation |
| Session | An active channel to the target |
| Workspace | Stores hosts, services and results |

## A scoped run

1. Confirm written authorisation and the target list.
2. Search for a module that matches the confirmed version.
3. Read the options and the target impact.
4. Run it against one target.
5. Record the result and any session.
6. Close sessions and clean up.

## Where it runs

A Linux or Windows agent with the framework and entitlement. Windows needs a separate installation. Android and ESP32 cannot run it. A browser-only setup cannot host it.

## What it is not

- Not a monitoring check.
- Not an autonomous attack.
- Not proof that a vulnerability is exploitable.
- Not a substitute for a scope document.

## Limits

- A failed module is not proof of safety.
- A successful module can disrupt a service.
- Sessions are sensitive and must be closed.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the scoped workflow, read [Metasploit with the AI assistant: a scoped workflow](https://blog.readyforquantum.com/posts/penetrationtestingwithmetasploitandtheassistant/). To inspect a module, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=pentest&utm_content=metasploitframeworkarchitectureunderstandingthecorecomponents).
