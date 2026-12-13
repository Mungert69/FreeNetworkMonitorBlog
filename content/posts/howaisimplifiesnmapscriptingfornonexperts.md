---
title: "Nmap scripting with the assistant: a safer path"
date: 2025-04-27T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/HowAISimplifiesNmapScriptingForNonExperts-00N73D670B.jpg
categories: ["Nmap and Network Scanning", "AI and Automation"]
featured: false
draft: false
questions:
  - "How does the assistant help?"
  - "Does it choose scripts?"
  - "How is scope enforced?"
  - "What does it return?"
  - "What are the limits?"
answers:
  - "It translates a plain-language question into a scoped Nmap command, chooses an agent and runs it through the Security expert. It also explains the output. It does not remove the need to authorise and bound the scan. Check the returned result, not the prose."
  - "It can suggest a script category or a specific script based on the question, but you should confirm what the script does. A suggestion is not a guarantee that the script is safe for a production service, and it is not an authorisation."
  - "It is not enforced by the model. You state the target, ports and authorisation, and the command is bounded. A vague request like 'scan everything' should be refused or narrowed. Keep the scope explicit in every request; vague scope is the main risk."
  - "The raw Nmap output and the command context. Read the open, closed and filtered states, the script IDs and any error. A prose summary is a convenience, not the evidence. The raw output is the evidence, not the summary. Keep the command with it."
  - "Scripts can be wrong or intrusive. ESP32 has no NSE. A scan covers only the selected targets and ports. Never assume permission; confirm it in writing. Record the targets and the agent with the result. Authorization and the Acceptable Use Policy always apply."
---
The assistant is useful for the gap between a question and a correct Nmap command. It is not a substitute for scope. The output is only as good as the target list and the authorisation behind it.

**In Ready for Quantum**, the primary assistant delegates to `call_security_expert`, which runs `run_nmap`. Start with the [Nmap guide](https://readyforquantum.com/docs/nmap/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## A good request

> I am authorised to scan `api.example.com`. Run Nmap on ports 80, 443 and 8443 from the EU agent with `--script ssl-cert,http-title` and return the raw output.

It names the target, the ports, the agent, the script and the authority. That is what makes the result reviewable.

## A bad request

> Scan my network and find all the vulnerabilities.

It has no scope, no authorisation and no port list. A responsible assistant should narrow it before running anything.

## Read the output

| Field | Meaning |
|---|---|
| `open` | A connection completed |
| `closed` | The host refused |
| `filtered` | No answer, often a firewall |
| Script output | A lead, not a verdict |
| Error | The scan or script did not complete |

## What the assistant will not do

- Decide that a target is authorised.
- Scan an unbounded range safely.
- Turn a script hit into an exploit.
- Prove that a host is patched.

## Limits

- Scope is stated by you, not enforced by magic.
- ESP32 has no NSE.
- A scan covers selected targets and ports.
- A summary is not the raw output.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the script basics, read [Nmap scripting: NSE basics and safe use](https://blog.readyforquantum.com/posts/advancednmasscriptingcustomizingyournetworkscans/). To run a scoped scan, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap&utm_content=howaisimplifiesnmapscriptingfornonexperts).
