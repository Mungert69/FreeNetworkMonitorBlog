---
title: "Scheduling scans: from one-off to recurring checks"
date: 2024-12-05T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/ProactiveSecurityWithAISchedulingAndAutomatingScans-22DHP8AU4S.jpg
categories: ["Network Monitoring", "Alerts and Incident Response"]
featured: false
draft: false
questions:
  - "How do I schedule a scan?"
  - "One-off or scheduled?"
  - "Can I change the schedule?"
  - "What should I schedule?"
  - "Do scheduled scans alert?"
answers:
  - "Add a host with the endpoint, port or arguments and the agent. The platform runs the check on the agent's schedule. `add_host` is the tool; `nmap` and `nmapvuln` are the recurring scan endpoints. You do not need a separate cron job."
  - "A one-off `run_nmap` is an investigation; it does not create history or alerts. A host with the `nmap` or `nmapvuln` endpoint recurs, stores results and can alert. Use the one-off to learn the target; use the host to watch it."
  - "Use `edit_host` to change the endpoint, arguments, timeout or agent, or to disable the host during a window. `skip_cycles` changes how often the host runs. Reset the baseline after a material change so the threshold still makes sense. Keep the old baseline until the new one is stable."
  - "Schedule the checks that answer a stable question: certificate expiry, availability, DNS resolution, service drift and a bounded vulnerability scan. Do not schedule a broad all-port scan or an exploit module without a specific reason and approval. Keep the list short and readable."
  - "A failed check can alert according to the deployment's failure threshold. Measurement limits and predictive alerts are separate. Alerts latch after notification; reset after verification. A scheduled scan is not a guarantee that no change occurred between runs. Review the alert after a change window."
---
A scheduled scan is a host with an endpoint, not a reminder to run a command. Choose the endpoint, the agent and the cadence; the platform records history and alerts. The assistant can add or edit the host; it does not run a background cron.

**In Ready for Quantum**, `add_host` creates the recurring check. Use `nmap` for a recurring service scan, `nmapvuln` for a scripted scan, `https` for availability and certificates, `dns` for resolution and `sitehash` for content change. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [getting-started guide](https://readyforquantum.com/docs/getting-started/).

## One-off or scheduled?

| Need | Use | History and alerts |
|---|---|---|
| Investigate now | `run_nmap` via the Security expert | No |
| Recurring service scan | `nmap` host | Yes |
| Recurring scripted scan | `nmapvuln` host | Yes |
| Recurring certificate check | `https` host | Yes |
| Recurring resolution check | `dns` host | Yes |

A one-off scan is a snapshot. A scheduled host is a record.

## Add the schedule

1. **Choose the endpoint** that answers the question.
2. **Choose the agent** that can reach the target.
3. **Set the port or arguments** explicitly.
4. **Set the timeout** for the expected run time.
5. **Enable** the host and confirm it appears in `get_host_list`.
6. **Watch a baseline** before setting a threshold.

One address can have several hosts with different endpoints. That is cleaner than one host trying to answer everything.

## Change or pause it

Use `edit_host` to change the endpoint, arguments, timeout or agent. Use `skip_cycles` to adjust cadence. Disable the host during a maintenance window and re-enable it afterwards; do not delete it unless you also want to lose the history.

After a material change, reset the baseline. A threshold that was right for the old path may be wrong for the new one.

## What to schedule

- Certificate and availability checks.
- DNS resolution from the locations that matter.
- Service drift on exposed hosts.
- A bounded vulnerability scan on an approved target.
- A content check for a page that should not change.

Do not schedule a broad all-port scan, an exploit module or a scan against a target you do not own. A schedule makes a bad scan run more often.

## Alerts

A failed check can alert according to the deployment's configured failure threshold. Measurement limits and predictive alerts are separate. Alerts latch after notification; reset after verification.

A scheduled scan is not a guarantee that no change occurred between runs. It is a sample at the agent's cadence.

## Limits

- Cadence depends on the agent, endpoint and schedule.
- ESP32 Nmap is bounded and has no NSE.
- A one-off scan does not create history or alerts.
- A scan covers the target, ports and scripts it was given.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the scan itself, read [Nmap vulnerability scans: a practical guide](https://blog.readyforquantum.com/posts/detectingnetworkvulnerabilitieswithaidrivennmapscans/). When you know the target and cadence, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=scheduled-scans&utm_content=proactivesecuritywithaischedulingandautomatingscans) and add the host.
