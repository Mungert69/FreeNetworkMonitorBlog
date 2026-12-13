---
title: "Database security monitoring: what to check from outside"
date: 2024-11-04T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/ImplementingAIStrategiesForEnhancedDatabaseSecurity-DGS77XIAZI.jpg
categories: ["Cybersecurity"]
featured: false
draft: false
questions:
  - "Can Ready for Quantum monitor a database?"
  - "What database checks can I run?"
  - "Can it detect SQL injection?"
  - "What internal controls are outside?"
  - "How do I start?"
answers:
  - "It can monitor the outside of the database service: the port, the TLS endpoint, the DNS name, the response and service drift. It does not read queries, audit logs, grants or storage encryption. Use it for exposure and availability, and use the database's own tools for internals."
  - "Use `rawconnect` or `nmap` for the port, `https` for a management API or TLS endpoint, `dns` for resolution and `quantumcert` for a certificate property. A recurring `nmap` check can show a new port or service. Each check answers one question."
  - "No. A port scan or TLS check does not test SQL injection. SQL injection is an application-layer test that needs an authorized web assessment and a request-level tool. Do not describe an Nmap result as a SQL injection finding. Use a web assessment for that."
  - "Query inspection, grants and roles, audit logs, encryption at rest, backup integrity, patch level and connection pooling are database-internal controls. They need the database engine, its monitoring and its owner. A network check cannot see them. Keep the boundary explicit in the report."
  - "Inventory the database endpoints, confirm authorization, add `rawconnect` and `dns` checks, add `https` for the management API and a recurring `nmap` for drift. Watch a baseline, set thresholds and give each check an owner. Review the checks after a week and remove what nobody reads."
---
A monitoring platform sees the outside of a database service: the port, the TLS endpoint, the DNS name and the response. It does not read queries, audit logs, grants or storage encryption. This guide shows what to check from outside and where the database owner's controls begin.

**In Ready for Quantum**, `rawconnect` checks a TCP port, `https` checks a management API or TLS endpoint, `dns` checks resolution and `nmap` shows service drift. A certificate property can be checked with `quantumcert`. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/).

## What you can check

| Question | Check | What it proves |
|---|---|---|
| Is the database port reachable? | `rawconnect` | A TCP connection completed |
| Is the management API up? | `https` | The API responded and its certificate was valid |
| Is the name resolving? | `dns` | Resolution from the selected agent |
| Did the service change? | `nmap` | Open ports and service names changed |
| Is the certificate PQ-ready? | `quantumcert` | The tested PQ/hybrid certificate property |

These are exposure and availability checks. They do not inspect the data or the query path.

## What you cannot check

- Query contents, slow-query logs or audit logs.
- Grants, roles and row-level security.
- Encryption at rest and key management.
- Backup integrity and restore time.
- Patch level and configuration hardening.
- SQL injection or application authorization flaws.

Those need the database engine, its monitoring, the application and the owner. A network check cannot see them.

## A safe exposure review

1. **Inventory** the database endpoints and the services that use them.
2. **Authorize** the scan; a database port is not a licence to probe.
3. **Check the port** with `rawconnect` from the agent that should reach it.
4. **Check the name** with `dns` from the same location.
5. **Check the management API** with `https` if one exists.
6. **Compare** the open ports with the baseline using `nmap`.
7. **Add** a recurring check for the exposure that matters.

Do not run an exploit module against a database without explicit authorization. A port scan is not a penetration test.

## What to monitor continuously

- `rawconnect` for the database port, from the network that should reach it.
- `https` for a management API or TLS endpoint.
- `dns` for the service name.
- `nmap` for service drift on an approved schedule.
- `https` or `quantumcert` for the certificate property where relevant.

Keep the check set small. A database with ten redundant checks is harder to read than one with three good ones.

## Limits

- No query, grant, audit or encryption-at-rest visibility.
- No SQL injection or application-layer testing.
- A port check does not prove the database is healthy.
- A service name from Nmap is a hint, not a version audit.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the authorized testing methodology, read [network penetration testing: a practical methodology](https://blog.readyforquantum.com/posts/networkpenetrationtestingacomprehensiveguide/). When you have the database endpoints and an owner, [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=database-security&utm_content=implementingaistrategiesforenhanceddatabasesecurity).
