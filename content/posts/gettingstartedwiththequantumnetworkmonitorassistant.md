---
title: Getting started with the AI monitoring assistant
date: 2025-10-26T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/gettingstartedwiththequantumnetworkmonitorassistant-4L1I0YYA07.jpg
categories: ["Getting Started"]
featured: false
draft: false
questions:
  - "What should I do if I'm not logged in?"
  - "How do I choose between a public and local agent?"
  - "What's the difference between https and httpfull?"
  - "How do I confirm my new host is being monitored?"
  - "How do I stop monitoring a host?"
answers:
  - "Ask the assistant to check `get_user_info`; if it reports you are not signed in, sign in and check again. Verify the account email before adding hosts; ownership and alerts are tied to the account. If you add a host without signing in, include an email address that can receive alerts."
  - "Use a service-provided location for a public website or internet-facing device. Use a local agent for a private address such as `192.168.x.x` or `localhost`, because the browser is the control surface, not the probe. `get_agents` lists the available locations; the location is part of the result, so the same address can behave differently from another network."
  - "`https` is a lightweight availability and certificate check: it connects, checks trust and expiry, and records the result. `httpfull` loads the rendered page with a browser-capable agent, which is closer to the user experience but slower. Android restricts browser automation and ESP32 has no browser."
  - "Ask for `get_host_data` with dataset 0 and the host address. Check the status, response time or metric, timestamp and agent. If no data appears, wait a short interval and check again. A failed check is different from a missing reading caused by an offline agent or a disabled host."
  - "Disable or delete the host from the host list; that stops the recurring checks. Resetting an alert only allows another notification and does not stop monitoring. If you may need the history later, disable the host first and delete it only when you are sure."
---
Getting started is four steps: sign in, choose an agent, add one host, and verify the first reading. The assistant can drive the same steps, but you should check the returned host ID and data rather than trusting the chat text. This walkthrough uses a website and a local device as examples.

**In Ready for Quantum**, the dashboard is the control surface and the selected agent performs the check. The assistant can add and edit hosts, retrieve readings and reset alerts; it does not watch the network on its own. Start with [the getting-started guide](https://readyforquantum.com/docs/getting-started/) and [the assistant guide](https://readyforquantum.com/docs/assistant/).

## Step 1: sign in and confirm the account

Ask the assistant to check `get_user_info`. If it reports that you are not signed in, sign in before you add anything. The account owns the hosts, the history and the alert destination. Verify the email address and enable notifications; an alert shown in the table and an email actually delivered are separate states.

If you are not signed in, the assistant may still be able to add a host, but you must supply an email address that can receive alerts. Do not use a shared or disposable address for a production monitor. When you are signed in, the account email is attached automatically.

On the dashboard, the account area shows whether the email is verified and whether notifications are enabled. That is the first screenshot to check before you troubleshoot a missing alert.

## Step 2: choose the agent

The agent is where the check runs. Ask the assistant to list the available locations with `get_agents`. A public website can use a service-provided location. A private address such as `192.168.x.x` or `localhost` needs a local agent on that network, because the browser is not the probe.

If you need a local agent, install it from the [download page](https://readyforquantum.com/download/) and select the registered location in the dashboard. The [platform guide](https://readyforquantum.com/docs/platforms/) explains which agents support which checks. The same address can produce a different result from another location; treat the location as part of the measurement.

## Step 3: add your first host

For a website, start with `https`. It checks availability, certificate trust and expiry without loading the full page. For a device, `icmp` is a simple reachability check; `rawconnect` proves a TCP port is reachable; `http` checks an HTTP response.

Ask the assistant to add the host, or use the dashboard's host form. A useful request includes the address, the endpoint and the agent:

> Add a host for `example.com` using the `https` endpoint on port 443, run it from the agent I selected, and show me the returned host ID.

The `add_host` result should include a host ID and the monitor location. Check the host list before assuming the host exists. One address can have several hosts: an `icmp` check, an `https` check and a `rawconnect` check can coexist with different ports or arguments.

## Step 4: verify the first reading

Do not tune anything until you have seen a reading. Ask for the latest data:

> Show me the latest `get_host_data` result for that host, using dataset 0.

Read the status, the response time or metric, the timestamp and the agent. A first reading confirms that the check can run; it does not establish a baseline. Watch a few cycles before deciding whether the value is normal.

If no data appears, check that the host is enabled, the agent is online and the endpoint is supported by that agent. A failed check is a result; a missing reading may mean the check has not run yet. The chart shows failures separately from successful readings.

## Step 5: tune without breaking the baseline

Change one setting at a time. The most common mistake is changing the endpoint, timeout, agent and threshold together, then not knowing which change fixed the problem.

- **Endpoint:** switch from `https` to `httpfull` only when the rendered page matters and the agent can run a browser. Android restricts browser automation; ESP32 has no browser.
- **Timeout:** this is the execution budget, not the polling interval. Raise it for a slow service; it will not fix a blocked network path.
- **Agent:** move the check to a location that reflects your users or can reach a private target.
- **Port and arguments:** keep them explicit; do not rely on a default port if the service uses another one.

Use `edit_host` for the change, then re-read the host to confirm it. The assistant's confirmation text is not the evidence; the host list and the next reading are.

## Step 6: alerts and removal

Once the readings look stable, decide what should alert. An availability alert uses the deployment's configured failure count; the default configuration requires five failed events (`DownCount > 4`), but it is configurable. A measurement limit is an optional low/high value in the displayed unit; equality is not a breach and a failed reading is not a value.

Alerts latch after notification. Reset an alert only after you have verified the condition; resetting allows another notification and does not repair the target.

To stop monitoring, disable or delete the host. Disabling preserves the history and stops the checks; deleting removes the host. Resetting an alert is not the same as stopping the monitor.

## What the assistant does and does not do

The assistant executes supported tools on request. It does not continuously watch your hosts, act autonomously or turn advice into a change. A useful check is always the same: did it return a function result with a target and an agent, and can you see the change in `get_host_list` or `get_host_data`?

## A first-week checklist

| Day | Check | What good looks like |
|---|---|---|
| 1 | Account email and notifications | Verified; alert email received |
| 1 | First host | Appears in the host list with the intended agent |
| 2 | First readings | Status, value and timestamp present |
| 3 | Baseline | No unexplained gaps; endpoint matches the question |
| 7 | Alert behaviour | Threshold or limit matches the observed baseline |
| 7 | Cleanup | No duplicate or unread hosts |

## Appendix: the tools used here

| Tool | Use |
|---|---|
| `get_user_info` | Confirm whether the session is signed in and which email is attached |
| `get_agents` | List the monitor locations available to the account |
| `add_host` | Add a host with address, endpoint, port or arguments and agent |
| `edit_host` | Change the endpoint, timeout, agent or other host settings |
| `get_host_list` | Confirm the host exists and inspect its configuration |
| `get_host_data` | Read the latest dataset, status and agent |
| `reset_alerts` | Allow another notification after triage |
| `get_available_endpoints` | Discover which endpoints the selected agent supports |

## Verify and next step

Confirm the host is enabled, assigned to the intended agent and producing readings. Then open the chart and check the failure arrows and current limit markers. For the fuller host-management workflow, read [AI host management: add and tune your first host](https://blog.readyforquantum.com/posts/masteringhostmanagementwithaiaddingmonitoringandoptimizinghosts/).

When you are ready to add your own first host, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=getting-started&utm_content=gettingstartedwiththequantumnetworkmonitorassistant) and ask it to show the returned host ID before you change anything else.
