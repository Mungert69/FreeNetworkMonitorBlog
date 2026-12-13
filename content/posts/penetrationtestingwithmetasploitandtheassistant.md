---
title: "Metasploit with the AI assistant: a scoped workflow"
date: 2025-11-07T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/penetrationtestingwithmetasploitandtheassistant-QDXSIP80PA.jpg
categories: ["Penetration Testing"]
featured: false
draft: false
questions:
  - "Why start with an Nmap pre-scan?"
  - "What is the difference between one-shot and live Metasploit?"
  - "How do I keep the test in scope?"
  - "How do I cancel a long-running job?"
  - "How do I turn findings into monitoring?"
answers:
  - "The pre-scan shows which ports and services are actually exposed so you can choose a module that matches the target. It also gives you a baseline for validating a fix. It is not a vulnerability finding by itself, and it does not replace written authorization or a defined scope."
  - "The one-shot path uses `call_penetration_expert`, which searches modules, reads the module options and runs one module. The live path uses `call_live_penetration_expert`, which owns a persistent msfconsole and uses `interact_msfconsole` so jobs and sessions survive between calls. Use live only when that state is required."
  - "Name the exact targets, the approved window and the agent in the request. Use auxiliary scanners for non-destructive checks and require explicit approval for an exploit module. Stop or cancel if the target looks unstable, and follow the Acceptable Use Policy and the written authorization."
  - "Use `function_status_with_message_id` with the returned `message_id` to check the job, and `cancel_functions` with the same ID to stop it. Cancellation may leave partial results; record them as partial and do not present them as a complete run. If the result is partial, say so and do not treat it as a completed module run."
  - "After remediation, add a recurring `nmap` or `nmapvuln` host for the service and read it with `get_host_data`. That catches new ports, service changes and drift without running Metasploit continuously. Keep the one-off modules for approved assessment windows. Review the chart and alert state after the change so the new baseline is visible."
---
Metasploit work through Ready for Quantum is a scoped, authorized workflow: choose an agent, do a non-invasive pre-scan, run the selected module, read the result, and decide whether to validate or monitor. The assistant delegates to the Penetration expert; it does not run Metasploit on its own. This guide shows the controls that keep the work bounded.

**In Ready for Quantum**, `call_security_expert` runs the Nmap pre-scan, `call_penetration_expert` runs a one-shot module workflow, and `call_live_penetration_expert` owns a persistent console. The Penetration expert uses `search_metasploit_modules`, `get_metasploit_module_info` and `run_metasploit`; the Live Penetration expert uses `interact_msfconsole`. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## Before you start

- **Authorization:** written permission from the system owner, covering active testing, the exact targets and the time window.
- **Scope:** explicit IPs, hostnames, ports and services. Do not add a target because it is reachable.
- **Window:** start and end time, the time zone and who can call a stop.
- **Agent:** a capable Linux or Windows agent that can reach the targets. Windows needs a separate Metasploit Framework installation; Android and ESP32 cannot run Metasploit.
- **Stop plan:** who cancels a job, how partial results are recorded, and what happens if the target becomes unstable.
- **Policy:** follow the Acceptable Use Policy. A lab or owned target is not a licence to test a third party.

## One-shot or live?

| Need | Use | What happens |
|---|---|---|
| A bounded module run | `call_penetration_expert` | Searches modules, reads options, runs one module and returns output |
| A session or handler that must survive | `call_live_penetration_expert` | Owns a persistent msfconsole; sessions and jobs remain between calls |
| A quick re-test after a fix | `call_penetration_expert` | Re-runs one module against one target |
| A multi-step engagement | `call_live_penetration_expert` | Uses `interact_msfconsole` with explicit session controls |

Use the one-shot path by default. Use the live path only when the engagement needs state that cannot be reconstructed safely.

## Step 1: pre-scan with the Security expert

Ask the assistant to run an authorized service scan from the chosen agent:

> Using the selected agent, run an authorized Nmap service scan on `203.0.113.25` and `203.0.113.31` with `-sV --reason --open`. Use safe scripts only; do not run intrusive NSE categories.

The assistant calls `call_security_expert`; the Security expert uses `run_nmap` with `scan_options` and `target`. Read the open ports, service names and versions. The scan is evidence for module choice, not a vulnerability finding by itself.

If the agent's Nmap is the ESP32 build, remember it is a bounded TCP scan: no NSE, UDP, raw SYN, OS fingerprinting or IPv6 CIDR, and `-sV` is a service-name hint rather than active version detection. Use a desktop agent for a full NSE scan.

## Step 2: select the module

Ask the assistant to delegate the module search:

> Search Metasploit for an auxiliary SSH version scanner and show the required options before running anything.

The assistant calls `call_penetration_expert`; the expert uses `search_metasploit_modules` with `keywords` and `agent_location`, then `get_metasploit_module_info` with `module_name` and `agent_location`. Read the options before running.

Prefer an auxiliary scanner for a non-destructive check. An exploit module needs explicit approval, a rollback plan and a clear statement of the expected impact. A module name is not a finding; the options and target still have to match the authorized scope.

## Step 3: run the module

A bounded request names the module, the exact target and the confirmed options:

> Run `auxiliary/scanner/ssh/ssh_version` against `203.0.113.25` from the selected agent. Use only the confirmed options and return the output.

`run_metasploit` requires `module_name`, `target` and `agent_location`; `module_options` should include only options confirmed by `get_metasploit_module_info`, such as `RHOSTS`, `RPORT` and `THREADS`. Keep the target list exact. Do not add a host you have not been authorized to test.

Do not batch unrelated modules into one request. Separate runs are easier to read, stop and evidence.

## Step 4: read the result

| Output | What it means | What it does not mean |
|---|---|---|
| Auxiliary scanner returns a version or banner | The service responded with that information | The service is vulnerable |
| Anonymous login succeeds | The service accepted an anonymous login | The whole host is compromised |
| Module reports a session | A session was established | The engagement is complete or safe to expand |
| Module fails | The attempt did not succeed | The target is secure |

Validate findings against versions, configuration and the module's own caveats. A successful auxiliary check is a lead, not a penetration test result. A failed exploit is not proof that the target is patched.

## Step 5: validate the fix

After a configuration change, re-run only the affected module and target. Compare the new result with the earlier one. If anonymous FTP was allowed and is now refused, that is evidence the configuration changed; it is not proof that every FTP path is safe.

Keep the before and after outputs together. The target, module, options, agent and time are part of the evidence.

## Step 6: track or cancel

Use `function_status_with_message_id` with the returned `message_id` to check a long-running job, and `cancel_functions` with the same ID to stop it. Cancel when the window is closing or the target looks unstable. Cancellation may leave partial results; record them as partial and do not present them as a complete run.

Do not poll a status repeatedly. Check once, wait for the delivered result, and check again only when the user asks for a fresh status.

## Step 7: use the persistent console when needed

For an engagement that needs sessions or handlers across calls, ask the assistant to delegate to the Live Penetration expert with a complete authorized request. The expert uses `interact_msfconsole` with one command at a time.

Useful controls:

- `session_list` refreshes the structured session metadata.
- `session_read` and `session_write` route to a specific session by `session_id`.
- `session_detach` returns to the console without stopping the target session.
- `session_stop` terminates only the selected session.
- `close` ends the console.

Use the same `agent_location` for the whole live session. Close the console when the engagement ends; do not leave a session running because it is convenient.

## Step 8: turn findings into monitoring

After the assessment, add a recurring check for the service that mattered:

- `add_host` with the `nmap` endpoint for service discovery.
- `add_host` with the `nmapvuln` endpoint for script-based checks on a capable .NET agent.
- `get_host_data` with dataset 0 to read the latest result.

This catches new ports, service changes and version drift without running Metasploit continuously. The [endpoint reference](https://readyforquantum.com/docs/endpoints/) lists the recurring checks, and the [platform guide](https://readyforquantum.com/docs/platforms/) explains agent coverage.

## Limits

- Metasploit needs a capable Linux or Windows agent and entitlement; Android and ESP32 cannot run it.
- A module result is not proof that the target is vulnerable or secure.
- The assistant executes requested tools; it does not hack autonomously or expand the scope.
- A live session is stateful and must be closed deliberately.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the pre-scan mechanics, read [how to run an Nmap scan through the AI assistant](https://blog.readyforquantum.com/posts/runningnmapscansthroughthequantumnetworkmonitorassistant/). When you have written authorization and a defined window, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=penetration-testing&utm_content=penetrationtestingwithmetasploitandtheassistant) and start with `get_agents` and `call_security_expert` before any module run.
