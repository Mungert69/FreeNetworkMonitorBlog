---
title: "Nmap NSE scripts through the assistant: scope and limits"
date: 2025-04-23T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/5CybersecurityTrendsToWatchIn2025-0K5GLYVE0O.jpg
categories: ["Nmap and Network Scanning", "AI and Automation"]
featured: false
draft: false
questions:
  - "Can the assistant write an Nmap script?"
  - "How do I run a script?"
  - "Which agent do I need?"
  - "How do I read script output?"
  - "Can I run scripts on a schedule?"
answers:
  - "It can help draft a Lua script, but it does not install or deploy one automatically. The agent must already have the script in its Nmap script directory. The assistant can run an installed script with `run_nmap`; writing, testing and deploying a new NSE script is a separate code change."
  - "Ask the assistant to delegate to the Security expert with a target, port list and `--script` option. The expert uses `run_nmap` with `scan_options` and `target`. Confirm the script name or category exists on the agent before the run, and keep the target inside the authorized scope."
  - "Use a capable .NET agent with Nmap and the NSE scripts installed. ESP32 Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. The script category must exist on the selected agent, not just in a public Nmap release."
  - "Script output is a lead, not proof. Read the script name, the target, the port and the evidence it printed. Validate against the service version, configuration and the script's own caveats. NSE scripts can produce false positives, and a clean run does not prove the absence of vulnerabilities."
  - "Add a host with the `nmapvuln` endpoint for the recurring `--script vuln` path, or `nmap` with a script argument if the agent supports it. Use `get_host_data` for the latest result. Do not run a broad scripted scan continuously; keep it for approved windows and review the output."
---
Natural language can select and run Nmap NSE scripts; it does not install a new script library or turn the ESP32 into a scripting engine. The assistant delegates to the Security expert, which runs `run_nmap` with `--script` options on an agent that has the scripts. This guide shows what works and what still needs a .NET agent.

**In Ready for Quantum**, the assistant calls `call_security_expert`; the Security expert uses `run_nmap` with `scan_options`, `target` and `agent_location`. For recurring script-based checks, add a host with the `nmapvuln` endpoint. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What custom scripting means here

There are two different jobs:

| Job | What it involves | Who does it |
|---|---|---|
| Select and run an installed script | `--script` with a name or category | The Security expert, via `run_nmap` |
| Write a new NSE script | Lua code, testing, deployment to the agent's script directory | A code change, reviewed and deployed |
| Run a recurring script check | `nmapvuln` or `nmap` with script args | A host with the matching endpoint |

The assistant is good at the first and can help draft the second. It does not silently install a new script or run Lua on an agent that lacks it.

## Which agent do you need?

Use a capable .NET agent with Nmap and the NSE scripts installed. ESP32 Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. A script category that exists in a public Nmap release may not be installed on the selected agent.

Ask the assistant to check the agent's Nmap help or script list before a scripted run. If the script is missing, the run should fail clearly, not fall back to a different scan.

## Run an installed script

A useful request names the target, the ports, the script and the authorization:

> Using the selected .NET agent, run an authorized Nmap scan on `example.com` with `-sV -p 80,443 --script http-vuln* --reason`. Return the script names and their output.

The assistant delegates to the Security expert, which uses `run_nmap` with `scan_options` and `target`. The expert returns the output; it does not prove that every script category ran.

For a TLS check, a targeted request is better than a broad category:

> Run `ssl-enum-ciphers` against `example.com` on port 443 and return the supported ciphers and any weak configurations.

## Read the output

- **Script name and target:** confirm the script ran against the intended host and port.
- **Evidence:** read the version, configuration or response the script printed.
- **CVE or reference:** treat it as a lead; check the version and patch level.
- **No output:** the script may not have run, may not apply, or may have been filtered.

A script result is not a vulnerability report. Validate it against the service and the vendor advisory. A clean script run does not prove the absence of vulnerabilities.

## If you need a new Lua script

Writing a new NSE script is a code change:

1. Write the Lua script and its documentation header.
2. Test it against a lab target.
3. Review the script's network behaviour and output.
4. Deploy it to the agent's Nmap script directory.
5. Confirm the agent can see it before using it in a scan.

The assistant can help draft or explain the Lua, but the deployment and review are yours. Do not treat a generated script as trusted until it has been tested.

## Make it recurring

For a recurring script-based check, add a host:

- **Address:** the target hostname or IP.
- **Endpoint:** `nmapvuln` for the built-in `--script vuln` path, or `nmap` with a script argument the agent supports.
- **Monitor location:** the .NET agent with the scripts installed.
- **Timeout:** long enough for the script, not so long that a stuck run blocks the schedule.

Use `get_host_data` for the latest result and the chart for changes. A recurring `nmapvuln` scan is still a scan; keep it to approved targets and review the output.

## Limits

- ESP32 has no NSE.
- The script must be installed on the selected agent.
- Script output can be noisy or wrong; validate it.
- A script is not an exploit and does not prove exploitability.
- A broad scripted scan can be slow and disruptive; bound the ports and timeout.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the broader Nmap workflow, read [how to run an Nmap scan through the AI assistant](https://blog.readyforquantum.com/posts/runningnmapscansthroughthequantumnetworkmonitorassistant/). When you have an authorized target and a .NET agent with the scripts, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap-scanning&utm_content=customnmapscriptingthroughnaturallanguage) and confirm the script before the run.
