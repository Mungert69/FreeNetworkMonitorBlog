---
title: "Threat intelligence: what it adds to monitoring"
date: 2024-11-19T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NextLevelThreatIntelligenceWithAIIntegration-V46GNDU9P6.jpg
categories: ["Cybersecurity", "Reports and Data Analysis"]
featured: false
draft: false
questions:
  - "What is threat intelligence?"
  - "Does the platform ingest feeds?"
  - "How do I use it with monitoring?"
  - "What is the overclaim risk?"
  - "What are the limits?"
answers:
  - "Threat intelligence is context about actors, campaigns, indicators and vulnerabilities. It helps you decide what to prioritise, not what is happening on your network. The evidence still comes from your own checks and logs. Keep the feed as context, not as proof."
  - "No. The platform does not ingest an external intelligence feed, score indicators or attribute an actor. It records what a check returned from a selected agent. Intelligence lives in your process, not in the result. It is a process input, not a result field."
  - "Use it to choose which internet-facing services to watch, which vulnerable products to scan for, and which regions to test. Then run the check and keep the evidence. Context guides coverage; it does not replace a result. The check, agent and date are the evidence."
  - "The risk is saying a feed 'detects' an attack or attributes it. A match on an indicator is a lead. It is not proof, and a miss is not safety. Keep the language about context and prioritisation. A miss is not safety, and a match is not attribution."
  - "A feed can be stale, noisy or wrong. It does not see your internal traffic. Monitoring covers only the configured checks. Neither source alone proves compromise or innocence, so keep both in the record and review them regularly with the uncertainty explicit."
---
Threat intelligence is context, not a sensor. It tells you what to look at and why it matters. Monitoring tells you what your chosen targets actually returned. Keeping those roles separate is what makes both useful.

**In Ready for Quantum**, `https`, `nmap` and `quantumcert` provide the evidence; the intelligence process decides the scope. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## Where intelligence helps

| Question | Intelligence input | Check |
|---|---|---|
| Which service is exposed? | Known targeting of the product | `nmap` |
| Is TLS current? | Active TLS vulnerabilities | `https` |
| Is the certificate PQ-ready? | Migration priorities | `quantumcert` |
| Which region matters? | Campaign geography | Two agents |

## A practical loop

1. Pick a priority from the intelligence.
2. Map it to a service you own.
3. Choose the check that answers the question.
4. Record the result, agent and date.
5. Decide whether the risk changed.

## What it does not do

- Attribute an attack to a group.
- Prove that a host is compromised.
- Replace an incident response process.
- Ingest indicators automatically.
- Cover internal traffic.

## Language that holds

Say "this service is exposed on the tested ports" or "the certificate is within seven days of expiry". Avoid "the feed detected an attack". A match is a lead, not a conclusion.

## Limits

- Intelligence can be stale or noisy.
- Monitoring covers configured targets only.
- A clean result is not proof of safety.
- Attribution needs evidence beyond a feed.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the exposure check, read [Nmap and vulnerability assessment: beyond port scanning](https://blog.readyforquantum.com/posts/nmapandvulnerabilityassessmentbeyondportscanning/). To scope a target, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=nextlevelthreatintelligencewithaiintegration).
