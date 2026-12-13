---
title: Debug a custom processor with the AI assistant
date: 2025-11-21T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/debuggingwiththeassistantrunningeditingandretrievingcustomprocessorlogs-2EQ5GBNLKD.jpg
categories: ["Troubleshooting", "Custom Development"]
featured: false
draft: false
questions:
  - "What is the safest way to test a processor?"
  - "Why call get_agents first?"
  - "How do I find why it failed?"
  - "How do I patch it?"
  - "How do I verify the fix?"
answers:
  - "Use a dry-run or test mode with verbose output, a small input and no external side effects. Read stdout, stderr and the exit code before changing anything. If the processor can write data, keep the first run non-destructive and use a known test file or target."
  - "The processor is installed on a specific agent, so first choose that agent with `get_agents`. The same processor name can exist on another agent with different code, permissions or files. All list, help, run, source and update operations need the correct agent location."
  - "Start with the run result: stdout, stderr and the exit code. Then use `get_cmd_processor_help` for the expected arguments and `get_cmd_processor_source_code` to inspect the deployed code. If the processor writes a log file, read it with a supported command; there is no separate log-retrieval tool in the current surface."
  - "Retrieve the source with `get_cmd_processor_source_code`, make the smallest fix and submit the complete source through `add_cmd_processor`. Confirm the build diagnostics, then re-run the same test. Keep the before and after source under version control so the change is reviewable. Keep the before and after results together so the fix is auditable."
  - "Re-run the same arguments in the safe mode and confirm the exit code is 0 with empty stderr. Then run the real path if appropriate and compare the output. Check the log file or output for the expected success message, and confirm the bug case no longer throws."
---
Debug a custom processor in four moves: reproduce with a safe run, read the output, inspect the deployed source, then patch and re-test. The assistant delegates to the Command Processor expert; it does not have a separate magic log tool. This guide shows a loop that keeps the change reviewable.

**In Ready for Quantum**, the primary assistant calls `call_cmd_processor_expert` with a message and an `agent_location`. The expert uses `get_cmd_processor_list`, `get_cmd_processor_help`, `get_cmd_processor_source_code`, `add_cmd_processor`, `run_cmd_processor` and `delete_cmd_processor`. Start with the [automation guide](https://readyforquantum.com/docs/automation/) and the [assistant guide](https://readyforquantum.com/docs/assistant/).

## Start with the agent and the processor

Ask for the agent list and confirm where the processor is installed:

> List the available agents, then list the command processors on the agent where `LogShip` is installed.

The assistant calls `call_cmd_processor_expert`; the expert uses `get_cmd_processor_list` with the chosen `agent_location`. The same processor name can exist on another agent with different code or permissions, so do not debug the wrong copy.

Then read the usage:

> Show `get_cmd_processor_help` for `LogShip` on that agent.

The help tells you the supported arguments and the expected exit codes. Do not invent a flag because an older article used it.

## Reproduce safely

Run the processor with a small, known input and a non-destructive mode:

> Run `LogShip` with `--source /var/log/app.log --since 10m --verbose --dry-run` and return stdout, stderr and the exit code.

The expert uses `run_cmd_processor` with `cmd_processor_type`, `arguments` and `agent_location`. A dry run should not send data or change an external system. Keep the input bounded so the output is readable.

## Read the failure

| Signal | What it usually means | First check |
|---|---|---|
| Exit code 0, empty stderr | The processor completed | Did it do the expected work? |
| Exit code 1 with a stack trace | An unhandled exception | Source, input file and permissions |
| Exit code 2 | A warning or threshold path | The processor's documented convention |
| Empty stderr, wrong output | A logic or parsing issue | The source and the input format |
| Timeout or no result | A slow dependency or a stuck call | Timeout, network and cancellation |

Read the first error, not the last line of a long output. If the processor prints structured JSON, parse the status and message fields before reading the prose.

## Logs: what is available

The run result is the primary log: stdout, stderr and the exit code. There is no separate `get_cmd_processor_logs` tool in the current assistant surface. If the processor writes a log file, ask the expert to include the path in its output, then read that file with a supported command on the agent, or add a small command processor that returns the last lines.

Do not tell the user that the assistant can retrieve arbitrary logs unless the agent has a command that can read them. A log path without a reader is not evidence.

## Inspect the source

Ask for the deployed source:

> Show `get_cmd_processor_source_code` for `LogShip` on that agent.

Read the method that failed. A common bug is an empty or null batch: the code iterates lines without checking whether the source range produced zero entries. A safe guard returns early and logs the skip:

```csharp
if (batch?.Lines is null || batch.Lines.Count == 0)
{
    _logger.LogInformation("No lines to ship; skipping send.");
    return new ResultObj { Success = true, Message = "No lines to ship." };
}
```

The exact types depend on the processor. The principle is the same: handle the empty case before the send path.

## Patch and re-test

Submit the complete revised source through `add_cmd_processor`; the expert compiles and replaces the processor. Read the build diagnostics. A partial file or a missing using directive is a deployment failure.

Re-run the same command in the safe mode:

> Run `LogShip` with `--source /var/log/app.log --since 10m --verbose --dry-run` again and return stdout, stderr and the exit code.

A clean result is exit code 0, empty stderr and the expected skip or success message. Then run the real path if appropriate and confirm the output. Keep the before and after source and results together.

## Prevent recurrence

- Validate inputs before the main path: missing file, empty batch, malformed argument.
- Log the skip or warning with enough context to diagnose it, but no secrets.
- Return a clear exit code: 0 OK, 2 warning, 1 error.
- Keep the source in version control and review every update.
- Test the empty, normal and failure cases, not only the happy path.
- Bound output with `number_lines` and `page` when the processor can produce a lot.

## Guardrails

- The processor runs with the agent's permissions; use the least privilege that works.
- Review the source before deploying; a generated patch is still code you own.
- Do not print secrets, tokens or customer data in output or logs.
- Do not run a destructive command without explicit approval and a rollback plan.
- Android and ESP32 do not load dynamic C#; use a .NET agent.
- A command processor is not a sandbox.

## Next step

For the build and lifecycle, read [build a custom command processor with the assistant](https://blog.readyforquantum.com/posts/creatinganddeployingcustomcommandprocessorswiththeassistant/). When you have a failing processor and a chosen .NET agent, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=automation&utm_content=debuggingwiththeassistantrunningeditingandretrievingcustomprocessorlogs) and start with `get_agents` and `get_cmd_processor_help`.
