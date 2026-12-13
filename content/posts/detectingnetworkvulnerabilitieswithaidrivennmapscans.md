---
title: "Nmap vulnerability scans: a practical guide"
date: 2024-11-25T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/DetectingNetworkVulnerabilitiesWithAIDrivenNmapScans-XO5399XEH9.jpg
categories: ["Nmap and Network Scanning", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What does an Nmap vulnerability scan do?"
  - "How do I run one?"
  - "Can I check progress?"
  - "What does the result mean?"
  - "Can it run on ESP32?"
answers:
  - "It runs Nmap's NSE scripts against the services the scanner can reach. The scripts look for known patterns, versions and misconfigurations. A hit is a lead for validation, not a confirmed vulnerability. The scan only covers the target, ports and scripts it was given."
  - "Ask the assistant to delegate to the Security expert with the target, ports and script option. The expert uses `run_nmap` with `scan_options` and `target`. Confirm authorization and choose a .NET agent with the scripts installed; ESP32 has no NSE. Check the returned target and agent."
  - "The run may return a `message_id` for a longer job. Use `function_status_with_message_id` once, then wait for the delivered result. Do not poll repeatedly. If the window is closing, use `cancel_functions` with the same ID. If the result is partial, record it as partial."
  - "Read the script name, the target, the port and the evidence. A CVE reference or version hit is a lead; check the patch level and configuration before calling it a vulnerability. A clean script run does not prove the absence of vulnerabilities."
  - "No. ESP32 Nmap is a bounded TCP scan without NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR. Use a capable .NET agent for a scripted vulnerability scan. The ESP32 can still do a focused port check within its limits."
---
An Nmap vulnerability scan runs NSE scripts against the services it can reach. It produces leads, not a vulnerability certificate. Use it to find candidates, validate them and decide what to fix. The assistant delegates to the Security expert, which uses `run_nmap`.

**In Ready for Quantum**, ask the assistant to delegate the scan with `call_security_expert`; the Security expert uses `run_nmap` with `scan_options` and `target`. For a recurring scripted scan, add a host with the `nmapvuln` endpoint. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What the scan does and does not do

| It does | It does not |
|---|---|
| Runs the NSE scripts installed on the agent | Prove that every vulnerability is found |
| Reports script output, versions and references | Confirm exploitability without validation |
| Covers the target and ports you specify | Cover every port, protocol or application path |
| Gives you a lead to investigate | Replace a manual review or a patch audit |

A script hit is evidence that a script matched a pattern. It is not a finding until you validate it.

## Run it

1. **Authorize** the target and window.
2. **Choose a .NET agent** with Nmap and the NSE scripts installed.
3. **Pick a small port list** before a broad scan.
4. **Ask for the script**, for example `--script vuln` or a specific script.
5. **Read the output** and validate the top hits.
6. **Decide** whether the check should recur.

A useful request:

> Using the selected .NET agent, run an authorized Nmap vulnerability scan on `192.0.2.10` with `-sV -p 22,80,443 --script vuln --reason`. Return the script names and output.

The expert uses `run_nmap`; a suggested command is not evidence that the scan ran.

## Read the output

| Output | What it means | What to check |
|---|---|---|
| Script name and target | The script ran against that service | The port and service are in scope |
| Version or banner | The service identified itself | The actual patch level |
| CVE or reference | A script matched a known pattern | The vendor advisory and configuration |
| No output | The script did not apply or did not run | The agent, script and port |
| Timeout | The scan exceeded its budget | A smaller port list or a longer timeout |

Validate a hit against the version, the configuration and the script's own caveats. A script can be wrong, outdated or too broad.

## Make it recurring

Add a host with the `nmapvuln` endpoint for a recurring `--script vuln` check on a capable .NET agent. Use `get_host_data` for the latest result and the chart for changes.

A recurring scan is still a scan. Keep it to approved targets, bound the ports and timeout, and review the output. Do not run a broad scripted scan continuously.

## Limits

- ESP32 has no NSE; its Nmap is a bounded TCP scan.
- The script must be installed on the selected agent.
- A clean run is not proof that no vulnerability exists.
- A script hit is not proof of exploitability.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the broader Nmap workflow, read [how to run an Nmap scan through the AI assistant](https://blog.readyforquantum.com/posts/runningnmapscansthroughthequantumnetworkmonitorassistant/). When you have an authorized target and a .NET agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=nmap-scanning&utm_content=detectingnetworkvulnerabilitieswithaidrivennmapscans) and confirm the script before the run.
