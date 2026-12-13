---
title: "Metasploit automation with the assistant: scope first"
date: 2025-04-11T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/MetasploitForWebApplicationTestingBeyondNetworkExploits-OAYG3SE6QT.jpg
categories: ["Penetration Testing", "AI and Automation"]
featured: false
draft: false
questions:
  - "How does it work?"
  - "Which tools run?"
  - "Is it autonomous?"
  - "How is scope kept?"
  - "What are the limits?"
answers:
  - "You describe the target and the question; the assistant delegates to the Penetration expert, which searches modules, returns module info and runs the selected module. The result comes back with the command context. You still confirm the target. The operator keeps the decision."
  - "`search_metasploit_modules`, `get_metasploit_module_info` and `run_metasploit` on the Penetration expert. The Live Penetration expert uses `interact_msfconsole` for a persistent console. These are expert-side tools, not primary calls. The primary assistant delegates and the result comes back with the command context. Keep the split in the write-up."
  - "No. It runs a tool on request and returns the output. It does not choose an unauthorised target, chain exploits or persist without a person enabling the step. A saved workflow still needs an operator to enable it and read the result."
  - "You state the target, the scope and the authorisation, and keep the command bounded. A vague request should be narrowed. The assistant cannot verify that you own the target; that is your responsibility, not the model's. State it in the request."
  - "A module can fail or disrupt a service. A success can be a false positive. Match the agent to the framework before the test, not after. A test without scope is not authorised. Authorization and the Acceptable Use Policy always apply."
---
Natural language is a convenient front end to a dangerous tool. It helps with recall, module search and option reading. It does not make exploitation safe, and it does not authorise a target. The operator keeps both responsibilities.

**In Ready for Quantum**, the primary assistant delegates with `call_penetration_expert` or `call_live_penetration_expert`. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## The flow

1. State the authorised target and the question.
2. Search for a matching module.
3. Read the module info and options.
4. Run one target, bounded.
5. Read the raw result.
6. Clean up and record.

## What the assistant is good at

- Finding a module by product or CVE.
- Summarising the required options.
- Keeping the target and agent together.
- Explaining the output.

## What it must not do

- Pick a target you have not authorised.
- Chain exploitation automatically.
- Persist a session without review.
- Replace the scope document.

## A good request

> I am authorised to test `lab.example.com`. Search for a module matching the confirmed version, show the options, and run it against that one host with a 60-second timeout.

## Limits

- Scope is stated by you.
- A module match is a hypothesis.
- A run can disrupt a service.
- Metasploit needs a capable agent.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the scoped workflow, read [Metasploit with the AI assistant: a scoped workflow](https://blog.readyforquantum.com/posts/penetrationtestingwithmetasploitandtheassistant/). To inspect a module, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=pentest&utm_content=metasploitautomationvianaturallanguagecommands).
