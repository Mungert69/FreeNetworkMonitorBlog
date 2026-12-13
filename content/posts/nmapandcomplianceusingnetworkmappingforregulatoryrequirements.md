---
title: "Nmap for compliance: evidence, not certification"
date: 2024-12-22T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NmapAndComplianceUsingNetworkMappingForRegulatoryRequirements-UMKP49LB3X.jpg
categories: ["Compliance and Governance", "Nmap and Network Scanning"]
featured: false
draft: false
questions:
  - "Can Nmap help with compliance?"
  - "What can it evidence?"
  - "Which frameworks does it fit?"
  - "What is missing?"
  - "How do I keep records?"
answers:
  - "Yes, as evidence. Nmap can show that a scan was run, which hosts responded and which services were open on a date. It cannot certify that a control operates or that an organisation meets a framework. The mapping, policy and owner are still required."
  - "It can evidence an asset list, exposed services, service changes and a scan history. Those are useful for an inventory or change-control control. They do not cover access review, encryption at rest, backup restore or policy compliance. Keep the scan and the control mapping together."
  - "It can support controls in frameworks such as PCI DSS, HIPAA or GDPR, but the framework does not accept a scan as certification. Map the evidence to the specific control and keep the policy, owner and review. Do not claim compliance from the scan."
  - "Policy, access control, encryption, backup restore, training, incident review and legal interpretation. A scan is one input. The audit also asks who approved the scope, who reviewed the result and what was done about it. Those are not in a network scan."
  - "Keep the target, agent, date, scan options, raw output and the owner. Use the `nmap` or `nmapvuln` host for recurring evidence and `get_host_data` for the result. Store the record with the control it supports, not in a generic folder. Review it before the audit."
---
Nmap can give you an asset list, a service snapshot and a scan record. Those are useful evidence for a control, but they do not certify compliance. The gap between the scan and the audit is the mapping, the owner and the policy.

**In Ready for Quantum**, `nmap` and `nmapvuln` hosts create recurring scan records; `get_host_list` shows the configured hosts and `get_host_data` returns the result. The reports guide explains the summary exports. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [reports guide](https://readyforquantum.com/docs/reports/).

## What Nmap can evidence

| Control question | Evidence | Limit |
|---|---|---|
| What assets do we have? | Hosts that responded to a discovery scan | A host that blocks discovery may be missed |
| What services are exposed? | Open ports and service names | A service may be filtered or misidentified |
| Did the exposure change? | Scan-to-scan comparison | A change is a prompt, not a verdict |
| Did we scan on schedule? | Host history and timestamps | The scan may not cover every port |
| What did we do? | Remediation and retest record | The scan alone does not prove the fix |

An asset list from a scan is a snapshot, not a CMDB. State the scope and the date.

## What is missing

- Access review and least privilege.
- Encryption at rest and key management.
- Backup integrity and restore.
- Policy, training and incident review.
- Legal interpretation and certification.
- The owner who approves the scope and the remediation.

A scan is one input to an audit. It is not the audit.

## Build the evidence pack

1. **Scope** the control, the hosts and the period.
2. **Scan** with an authorized agent and a bounded port list.
3. **Record** the target, agent, date and options.
4. **Attach** the raw output or a redacted excerpt.
5. **Map** the result to the control and the owner.
6. **Record** the remediation and the retest.
7. **Review** the pack before the audit.

The [compliance reporting](https://blog.readyforquantum.com/posts/automatingnetworkcompliancereporting/) guide covers the evidence pack and the export types.

## Framework examples

- **PCI DSS:** asset inventory, exposed services and change records can support a control; the standard also needs policy, access control and segmentation evidence.
- **HIPAA:** network exposure and scan records can support safeguards; risk analysis and policy are separate.
- **GDPR:** network evidence is not a data-protection impact assessment. Do not claim GDPR compliance from a scan.

Use the framework's own wording for the control. Do not paraphrase it into a claim the scan cannot support.

## Records to keep

- The target and port list.
- The agent location.
- The date and time.
- The scan options and script set.
- The raw output or a redacted excerpt.
- The owner and the remediation.
- The retest result.

A screenshot without the target and agent is weak evidence. A recurring host with history is stronger.

## Limits

- A scan covers the target, ports and scripts it was given.
- A clean scan is not proof that no vulnerability exists.
- ESP32 Nmap is bounded and has no NSE.
- A scan is not a certification or a legal opinion.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the evidence pack, read [compliance reporting: evidence, not a certificate](https://blog.readyforquantum.com/posts/automatingnetworkcompliancereporting/). When you have the control and the owner, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=compliance&utm_content=nmapandcomplianceusingnetworkmappingforregulatoryrequirements).
