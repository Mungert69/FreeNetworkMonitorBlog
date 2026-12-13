---
title: Build a custom command processor with the assistant
date: 2025-11-19T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/creatinganddeployingcustomcommandprocessorswiththeassistant-BUZWYB04ON.jpg
categories: ["Custom Development", "DevOps"]
featured: false
draft: false
questions:
  - "Why call get_agents first?"
  - "What does the processor class need?"
  - "How do I run and read it?"
  - "Can I retrieve, update or delete the source?"
  - "Where does it run?"
answers:
  - "The processor is compiled and run on a specific agent, so first choose an agent that supports dynamic .NET command processors. `get_agents` lists the locations; a cloud agent, a local Windows server and a Linux host have different capabilities. Android and ESP32 cannot load dynamic C#."
  - "The class name must be `<Type>CmdProcessor` and it must inherit `CmdProcessor`. Include a constructor, override `RunCommand(string arguments, CancellationToken, ProcessorScanDataObj?)` and override `GetCommandHelp()`. Include the required using statements and keep the source complete, because the agent compiles it. The agent rejects a source that does not match the required shape."
  - "The assistant delegates to `call_cmd_processor_expert`; the expert uses `run_cmd_processor` with `cmd_processor_type`, `arguments` and `agent_location`. Read stdout, stderr and the exit code. Structured JSON output is easier to parse, but it does not replace a clear exit code and a help string."
  - "Yes. `get_cmd_processor_list` shows what exists, `get_cmd_processor_source_code` returns the deployed source, `add_cmd_processor` adds or updates it, and `delete_cmd_processor` removes it. Store the source in version control so a later update is reviewable. Keep the retrieved source with the deployment date so you can compare the next version."
  - "It runs on a capable .NET agent with the agent's permissions. Android and ESP32 do not load dynamic C#; ESP32 has a fixed set of 9 bounded commands. Review the code before deploying, avoid secrets in output, and do not run a destructive command without explicit approval."
---
A command processor is a one-off .NET task that runs on a capable agent. The assistant can list, create, run, inspect and delete one through the Command Processor expert; it does not compile code on the ESP32 or run dynamic C# on Android. This guide shows the lifecycle and the guardrails.

**In Ready for Quantum**, the primary assistant calls `call_cmd_processor_expert` with a message and an `agent_location`. The expert uses `get_cmd_processor_list`, `get_cmd_processor_help`, `get_cmd_processor_source_code`, `add_cmd_processor`, `run_cmd_processor` and `delete_cmd_processor`. Start with the [automation guide](https://readyforquantum.com/docs/automation/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## Command processor, Connect or AgentFlow?

| Need | Use | Runs |
|---|---|---|
| A one-off task with arguments | Command processor | On request |
| A periodic check with history and alerts | Connect | On the monitoring schedule |
| A saved multi-step workflow | AgentFlow | When you run the flow |

A command processor is not a monitoring endpoint. It does not create history or alerts by itself. If the task should recur, build a Connect or add a host with the matching endpoint.

## Before you build

- Choose a capable .NET agent with `get_agents`; confirm it can load dynamic command processors.
- Check what already exists with `get_cmd_processor_list`; do not duplicate a built-in command.
- Define the inputs, the exit codes and the output format.
- Decide what the command must never do: delete data, restart a service, change a firewall or print a secret.
- Plan how you will review the source and who approves a deployment.

## The lifecycle

1. **Choose the agent:** `get_agents`.
2. **List:** `get_cmd_processor_list` on that agent.
3. **Create or update:** `add_cmd_processor` with `cmd_processor_type`, `source_code` and `agent_location`.
4. **Confirm the contract:** `get_cmd_processor_help` for usage and options.
5. **Run:** `run_cmd_processor` with `cmd_processor_type`, `arguments` and `agent_location`.
6. **Read:** stdout, stderr and the exit code.
7. **Inspect:** `get_cmd_processor_source_code` for review and version control.
8. **Delete:** `delete_cmd_processor` when it is no longer needed.

The assistant should return the function result, the agent and the command output. A description of what the expert would do is not evidence that the processor was created or run.

## The class contract

The source must be a command processor, not a standalone console program. A standalone `Main` will not compile into the framework.

```csharp
public class DiskSpaceCheckCmdProcessor : CmdProcessor
{
    public DiskSpaceCheckCmdProcessor(
        ILogger logger,
        ILocalCmdProcessorStates states,
        IRabbitRepo rabbitRepo,
        NetConnectConfig netConfig)
        : base(logger, states, rabbitRepo, netConfig) { }

    public override Task<ResultObj> RunCommand(
        string arguments,
        CancellationToken cancellationToken,
        ProcessorScanDataObj? scan = null)
    {
        // parse arguments, run the check, return ResultObj
    }

    public override string GetCommandHelp()
        => "Usage: DiskSpaceCheck --path C:\\ --warn 10";
}
```

Use the required using statements, keep the class name aligned with `cmd_processor_type`, and make the source complete. The agent compiles it, so a missing using directive or a helper class outside the submitted source is a deployment failure.

## Run and read the result

Ask the assistant to run the processor with exact arguments:

> Run `DiskSpaceCheck` on the selected agent with `--path C:\ --warn 15` and return stdout, stderr and the exit code.

The expert uses `run_cmd_processor`. A useful convention is exit code `0` for OK, `2` for a warning and `1` for an error, with structured JSON on stdout. That makes automation easier, but the exit code and help text still matter. Do not parse a human-readable string if the processor can emit JSON.

Keep output bounded. Do not print secrets, tokens, full file contents or customer data. If the output is long, use `number_lines` and `page` rather than dumping everything into the chat.

## Update, inspect and delete

To update, submit the full new source through `add_cmd_processor`; the expert compiles and replaces the processor. To review what is deployed, use `get_cmd_processor_source_code` and store it in version control. To remove it, use `delete_cmd_processor`.

A source retrieval is also a safety check: confirm the deployed code matches the reviewed code. Do not assume an earlier review still applies after an update.

## AgentFlow for multi-step work

A command processor runs one task. When the work is a sequence — gather context, decide, call a tool, evaluate the result, branch or retry — use AgentFlow.

An AgentFlow is a saved JSON graph. It declares a start node, runtime inputs, node prompts, the tool specifications a node may call, branches, timeouts and outputs. The assistant calls `call_agent_flow_expert` to design or revise the graph; the expert uses `add_agent_flow` to save it, `list_agent_flows` and `get_agent_flow` to inspect it, `run_agent_flow` to run it with the declared arguments, and `delete_agent_flow` to remove it.

Use AgentFlow when the task has more than one step or a decision branch, when a later node needs an earlier node's output, when the workflow should be saved and run again by name, or when you need timeouts or an evaluator node. Do not use it for a single command with no state. It runs when requested; it is not a background daemon. A flow is only as safe as the tools it may call and the inputs it receives.

## Guardrails

- The processor runs with the agent's permissions. Use the least privilege that works.
- Review the source before deployment. A generated processor is still code you are responsible for.
- Do not put secrets in source, arguments or output.
- Do not run destructive commands without explicit approval and a rollback plan.
- Test on a non-production agent first where possible.
- Android and ESP32 do not load dynamic C#; use a .NET agent.
- A command processor is not a sandbox and not a replacement for change control.

## Next step

For the debugging side, read [debugging with the assistant: running, editing and retrieving custom processor logs](https://blog.readyforquantum.com/posts/debuggingwiththeassistantrunningeditingandretrievingcustomprocessorlogs/). When you have a reviewed processor and a chosen .NET agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=automation&utm_content=creatinganddeployingcustomcommandprocessorswiththeassistant) and start with `get_agents` and `get_cmd_processor_list`.
