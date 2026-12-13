---
title: "Root cause analysis: where monitoring stops"
date: 2025-06-13T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/AIPoweredRootCauseAnalysis-UHJ3WMQFON.jpg
categories: ["Troubleshooting", "AI and Automation"]
featured: false
draft: false
questions:
  - "What does monitoring give me?"
  - "How do I find the cause?"
  - "What is a good hypothesis?"
  - "Can AI prove the cause?"
  - "What are the limits?"
answers:
  - "A timeline: when the check changed, from which agent, and what the history looked like before. That narrows the window. It does not tell you which internal component failed or why. The cause is in the logs, the change record or the host."
  - "State the symptom, list the layers, and test the cheapest discriminating check first. Compare the same target from another agent. Change one variable at a time and record the result. Correlate with the deploy and change log, and keep the change log beside the timeline."
  - "One that predicts a result you can observe. 'If the path is the cause, a second agent should also fail' is testable. 'The network is bad' is not. A good hypothesis can be wrong and still move the investigation forward."
  - "No. It can summarise the timeline and suggest the next check. It cannot prove the cause from a monitoring result. Causation needs evidence from the layer that failed and a test that rules out the alternatives. Keep the claim narrow."
  - "A check covers one target from one agent. A correlation is not a cause. A quiet period can hide a problem. Always keep the scope and the agent with the result, and do not treat a single run as a trend. Authorization and the Acceptable Use Policy always apply."
---
Root cause analysis is a disciplined narrowing, not a story. Monitoring gives you the window and the service timeline. The cause is found by testing hypotheses against evidence from the layer that failed.

**In Ready for Quantum**, `get_host_data` and the chart build the timeline; diagnostics test the hypothesis. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [chart guide](https://readyforquantum.com/docs/charts/).

## Build the timeline

| Item | Source |
|---|---|
| First failure | Alert and chart |
| Last good reading | History |
| Agent | Result metadata |
| Change event | Deploy or config log |
| Recovery | Latest result |

## Test one hypothesis

1. Write the hypothesis and the predicted observation.
2. Run the cheapest check that can disprove it.
3. Compare another agent or period.
4. Record the result.
5. Move to the next layer.

## Good versus bad

- Good: "If the route changed, the second agent will see the same loss."
- Bad: "The network is the problem."
- Good: "If the certificate expired, OpenSSL will show the date."
- Bad: "TLS is broken."

## What AI can do

Summarise the timeline, suggest the next check and explain the output. It cannot prove causation from a single result.

## Limits

- One target, one agent.
- A correlation is not a cause.
- A clean check can hide a problem.
- Authorization always applies.

## Next step

For the anomaly workflow, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To test a hypothesis, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=diagnostics&utm_content=aipoweredrootcauseanalysis).
