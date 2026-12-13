---
title: "AI host management: add and tune your first host"
date: 2024-11-23T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/MasteringHostManagementWithAIAddingMonitoringAndOptimizingHosts-7TTUYWK0O6.jpg
categories: ["Network Monitoring", "AI and Automation"]
featured: false
draft: false
questions:
  - "How do I add a host with the assistant?"
  - "What does the agent location change?"
  - "How do I change a host's timeout?"
  - "How do I get the latest readings?"
  - "Did the assistant actually run the change?"
answers:
  - "Name the address, endpoint, port or arguments, and the monitor location. The assistant calls `add_host` and should return the host ID and agent. Verify the host appears in `get_host_list` before you tune it. A description of what the assistant would do is not evidence that the host was added."
  - "It sets where the check runs. A public target can use a service location; a private address needs a local agent on that network. The same address can behave differently from another location, and location is part of the result. Delegated experts need it passed explicitly."
  - "Ask the assistant to edit the host and give the host ID and the timeout in milliseconds. A 30-second timeout is `30000`. Re-read the host with `get_host_data` or `get_host_list` to confirm the change. Timeout is the execution budget, not the polling interval."
  - "Ask for `get_host_data` with dataset 0. Check the status, value, timestamp and agent. A failure is different from a missing reading: the agent may be offline, the host disabled, or the check not yet run. Watch a few cycles before setting a threshold."
  - "Look for the returned function result, the target and the agent location, then confirm the change in `get_host_list` or `get_host_data`. The assistant executes supported tools on request; it does not watch or act autonomously. Advice or example output is not evidence of execution."
---
Host management is three actions: add a host with the right endpoint and agent, verify that readings are arriving, and change one setting at a time. The Ready for Quantum assistant can do all three, but a suggested command is not evidence that it ran. This walkthrough shows what to ask for and what to check in the result.

**In Ready for Quantum**, host management uses `add_host`, `edit_host`, `get_host_list` and `get_host_data`. The assistant runs the supported tool against your account; the selected agent performs the check. Start with [the getting-started guide](https://readyforquantum.com/docs/getting-started/) for the first-host flow and [the assistant guide](https://readyforquantum.com/docs/assistant/) for execution versus advice.

## What a host is

A host is a saved monitoring configuration, not necessarily a whole machine. It combines an address, an endpoint, a port or arguments, a timeout and a monitor location. One device can have several hosts: an `icmp` check, an `https` check and a `blebroadcast` metric can coexist without overwriting each other.

That is why adding a host is not the same as discovering a device. You are choosing a question and a place to ask it from. The endpoint determines what is measured; the location determines where the measurement runs. A public target can use a service location; a private address needs a local agent on that network.

Timeout is the execution budget for the check. It is not the polling interval and not a measurement limit. Skip cycles adjust how often the host runs; they do not change what a result means.

## Step 1: add the host

A useful prompt names the address, endpoint and location:

> Add a host for `example.com` using the `https` endpoint on port 443. Run it from the agent I have selected and show me the returned host ID.

The assistant should call `add_host` and return the function result, including the host ID and the agent location. If it only describes what it would do, the change did not run. Check the host list before assuming the host exists.

For a private target, say which local agent should run the check. For a public target, a service location is usually enough. If you are unsure which endpoints the agent supports, ask the assistant to list them or read the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Step 2: verify the first readings

Do not tune anything until you have seen a reading. Ask for the latest data:

> Show me the latest `get_host_data` result for that host, using dataset 0.

Read the status, the response time or metric, the timestamp and the agent. A first reading confirms that the check can run; it does not establish a baseline. Watch a few cycles before deciding whether the value is normal.

If the result is a failure, distinguish a failed check from a missing reading. A failure is a result; a missing reading may mean the agent is offline, the host is disabled or the check has not run yet. The chart shows failures separately from successful readings.

## Step 3: tune one setting at a time

The most common host-management mistake is changing the endpoint, timeout, threshold and limit together, then not knowing which change fixed the problem. Change one thing and observe the next result.

To change the timeout:

> Update the timeout for that host to 30 seconds.

The assistant should call `edit_host` with the host ID and the timeout in milliseconds. A timeout of 30 seconds is `30000`. Verify the change by reading the host again; do not rely on the confirmation text alone.

If the check is timing out, first confirm the target is reachable from the selected agent. A timeout is an execution budget, so raising it may help a slow service and will not fix a blocked network path.

## Step 4: add alerts only after the baseline

Once the readings look stable, decide what should alert. An availability alert uses the deployment's configured failure count; the default configuration requires five failed events (`DownCount > 4`), but it is configurable. A measurement limit is an optional low/high value in the displayed unit; equality is not a breach and a failed reading is not a value.

Set the condition that matches the question. If the host is a website, an `https` certificate failure and an `http` status failure are different alerts. If the host is a sensor, a voltage limit is a measurement alert, not an availability alert. The [alert guide](https://readyforquantum.com/docs/alerts/) explains the three types.

## What the assistant does and does not do

The assistant executes supported tools on request. It does not continuously watch your hosts, act autonomously or turn advice into a change. A useful check is always the same: did it return a function result with a target and an agent, and can you see the change in `get_host_list` or `get_host_data`?

Feature availability depends on the plan, the selected agent and installed dependencies. Android and ESP32 have narrower capability envelopes than a desktop .NET agent, so do not assume a tool that works on one agent works on every agent.

## A worked result to compare against

| Step | Ask for | What to verify |
|---|---|---|
| Add | `add_host` with address, endpoint, port and agent | Host ID returned; host appears in `get_host_list` |
| Read | `get_host_data` with dataset 0 | Status, value, timestamp and agent are present |
| Edit | `edit_host` with host ID and timeout | Re-read the host; the timeout changed |
| Alert | Failure threshold or low/high limit | The condition matches the endpoint and unit |

If any row is missing, stop and fix that step before moving on.

## Verify and next step

Confirm the host is enabled, assigned to the intended agent and producing readings. Then open the chart and check the failure arrows and current limit markers. If you need the fuller assistant workflow for editing and retrieving hosts, read [how to add and edit hosts with the assistant](https://blog.readyforquantum.com/posts/howtoaddandedithostswiththeassistant/).

When you are ready to run the same flow on your own target, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=assistant-playbook&utm_content=masteringhostmanagementwithaiaddingmonitoringandoptimizinghosts) and ask it to show the returned host ID before you change anything else.
