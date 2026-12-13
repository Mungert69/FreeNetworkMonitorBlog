---
title: "Purpose-built processors: command, Connect or AgentFlow?"
date: 2025-10-26T00:05:00
author: Mahadeva
image: /blogpics/apipicgen/ensuringserveravailabilitycombiningmonitoringanddiagnostics-TLSCN2KGDO.jpg
categories: ["Custom Development", "Reports and Data Analysis"]
featured: false
draft: false
questions:
  - "What is a purpose-built processor?"
  - "When should I use a command processor?"
  - "When should I use a Connect?"
  - "When should I use AgentFlow?"
  - "Can the assistant build it for me?"
answers:
  - "It is a custom extension to the monitoring platform. Ready for Quantum has three: a one-off command processor, a periodic Connect and a saved AgentFlow graph. They differ in when they run, whether they keep history and how much state they carry. Choose by the job, not by the name."
  - "Use a command processor for a single task with arguments that should run on request: a disk check, a log fetch, a one-off diagnostic. It does not create history or alerts by itself. The assistant delegates to `call_cmd_processor_expert`, which can list, add, run, inspect and delete the processor."
  - "Use a Connect when the check should run on the monitoring schedule and produce history, limits and alerts. The assistant delegates to `call_connect_expert`, which uses `get_connect_list`, `get_connect_source_code`, `add_connect` and `delete_connect`. A Connect is not a one-off task and does not run on demand like a command processor."
  - "Use AgentFlow when the work has multiple steps, a decision branch, runtime inputs or a result that later nodes need. It is a saved JSON graph with a start node, nodes, tool specifications, branches, timeouts and outputs. The assistant delegates to `call_agent_flow_expert`, which saves and runs the graph through `add_agent_flow` and `run_agent_flow`."
  - "Yes, the assistant can draft the code or graph, but you must review it before deploying. A command processor or Connect runs with the agent's permissions; an AgentFlow can call the tools its graph exposes. Check the platform, the inputs, the secrets and the failure path. The assistant does not deploy unreviewed work autonomously."
---
A purpose-built processor is not one feature. It is a choice: a one-off command processor, a periodic Connect, or a saved AgentFlow graph. The assistant can create all three, but each has a different lifecycle and a different safety bar. This guide uses a multi-step network diagnostic to show which one fits.

**In Ready for Quantum**, the assistant delegates to `call_cmd_processor_expert` for a one-off command, `call_connect_expert` for a periodic check, and `call_agent_flow_expert` for a multi-step graph. Start with the [automation guide](https://readyforquantum.com/docs/automation/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## The three extension types

| Type | Runs | Keeps history | Best for |
|---|---|---|---|
| Command processor | On request | No | A single task with arguments |
| Connect | On the monitoring schedule | Yes | A periodic check with limits and alerts |
| AgentFlow | When you run the flow | Depends on the nodes | A multi-step workflow with branches or inputs |

A command processor is not a monitoring endpoint. A Connect is not a one-off task. An AgentFlow is not a background daemon. Pick the one that matches the trigger and the state.

## The diagnostic example

Imagine a branch-office check that should ping a host, resolve its name, read the interface state and, if the ping fails, run a traceroute. The same request can be built three ways:

- As a **command processor** if it runs once on demand and returns a combined report.
- As a **Connect** if it should run every few minutes and record the result.
- As an **AgentFlow** if the traceroute decision, retries or saved inputs make it a real workflow.

The rest of this guide shows the trade-offs.

## Option A: command processor

Use a command processor for a single task with arguments. The assistant calls `call_cmd_processor_expert`; the expert uses `get_cmd_processor_list`, `add_cmd_processor`, `run_cmd_processor`, `get_cmd_processor_source_code` and `delete_cmd_processor`.

The source must be a `CmdProcessor`, not a standalone console program. The class name is `<Type>CmdProcessor`, it inherits `CmdProcessor`, and it overrides `RunCommand` and `GetCommandHelp`. The agent compiles it, so the source must be complete.

A command processor is the simplest option when the work is a single run and you do not need a schedule. If you need history or alerts, use a Connect.

## Option B: Connect

A Connect is a custom periodic endpoint. It defines the check logic; the monitoring system handles the schedule. Use it when the result should become a chart, a limit or an alert.

The assistant calls `call_connect_expert`; the expert uses `get_connect_list`, `get_connect_source_code`, `add_connect` and `delete_connect`. `add_connect` takes `connect_type`, `source_code` and `agent_location`. The class name must match the connect type, and the status labels and measurement metadata must follow the platform contract.

A Connect is not run on demand like a command processor. If you need a manual run, use a command processor; if you need a schedule, use a Connect.

## Option C: AgentFlow

An AgentFlow is a saved JSON graph for multi-step work. The graph declares a start node, runtime inputs, nodes, the tool specifications a node may call, branches, timeouts and outputs. A node can be a template LLM node or a branching/decision node; a later node can use an earlier node's output.

The assistant calls `call_agent_flow_expert` to design or revise the graph. The expert uses `add_agent_flow` to save it, `list_agent_flows` and `get_agent_flow` to inspect it, `run_agent_flow` to run it with the declared arguments, and `delete_agent_flow` to remove it.

A compact view of the diagnostic flow:

| Node | Job | Output |
|---|---|---|
| gather | Ping, resolve the name and read the interface | Facts and errors |
| decide | Branch on the ping result | Next node |
| trace | Run traceroute when the branch requires it | Route and latency |
| report | Summarise the facts and the branch taken | Report |

Use AgentFlow when the task has a decision branch, a retry, runtime inputs or a later node that needs an earlier result. Do not use it for a single command with no state. It runs when requested; it is not a background service.

The graph is only as safe as the tools it exposes and the inputs it receives. Review the tool specifications, the branches and the timeout values before you run it.

## Choose the right one

| If the job is... | Use |
|---|---|
| A single task with arguments, run on demand | Command processor |
| A periodic check with history, limits and alerts | Connect |
| A multi-step workflow with branches, inputs or retries | AgentFlow |

Do not force a workflow into a command processor just because the first version is simpler. Do not turn a one-off task into a Connect just to get a chart. Match the trigger and the state.

## Guardrails

- Review generated code or graph JSON before deploying. The assistant drafts; you approve.
- A command processor or Connect runs with the agent's permissions. Use the least privilege that works.
- Do not put secrets in source, arguments, graph inputs or output.
- Test the empty, normal and failure paths.
- Android and ESP32 do not load dynamic C#; use a .NET agent for code extensions.
- An AgentFlow is not autonomous; it runs when requested.
- Keep the source or graph in version control so a later change is reviewable.

## Next step

For the command-processor build and debug loop, read [build a custom command processor with the assistant](https://blog.readyforquantum.com/posts/creatinganddeployingcustomcommandprocessorswiththeassistant/) and [debug a custom processor with the AI assistant](https://blog.readyforquantum.com/posts/debuggingwiththeassistantrunningeditingandretrievingcustomprocessorlogs/). When you know which extension fits, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=automation&utm_content=frompingtoprecisioncraftingpurposebuiltprocessorsfornetworkinsights) and start with `get_agents`.
