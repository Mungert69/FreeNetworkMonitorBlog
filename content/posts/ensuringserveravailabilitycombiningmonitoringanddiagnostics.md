---
title: "Server availability: monitoring plus diagnostics"
date: 2025-10-19T23:58:00
author: Mahadeva
image: /blogpics/NetworkMonitoring/NetworkMonitoring_HL118D75.jpeg
categories: ["Network Monitoring", "Troubleshooting"]
featured: false
draft: false
questions:
  - "How do I choose where checks run?"
  - "Why https on port 443?"
  - "How do I triage 502 errors?"
  - "Can I tune a monitor mid-incident?"
  - "How do I verify recovery?"
answers:
  - "Use `get_agents` to list vantage points. A service scanner suits an internet-facing check; a local node is needed for private targets and on-path diagnostics such as ping and traceroute. Using both separates an application or TLS fault from a network path problem."
  - "Use `https` on port 443 so the check performs a TLS handshake and then an HTTP request over it. `http` speaks plain HTTP and is the wrong endpoint for a TLS port. The `https` result covers trust, expiry, status and response time."
  - "Run an Nmap service scan through the Security expert from the same vantage point, scoped to the relevant ports. If the port is open and the service looks normal, run ping and traceroute from a local agent. A clean path points to the application or load balancer."
  - "Yes. `edit_host` changes the timeout, agent or endpoint on the existing monitor, so you keep its history. Use the returned host id or address and, when logged out, the `auth_key`. Change one property at a time and confirm with `get_host_list`."
  - "`dataset_id` 0 returns the latest stored reading. Use `get_host_data` to confirm the service is healthy, then `reset_alerts` to clear the latched alert after you verify recovery. Monitoring continues, and a new regression raises a fresh alert. Keep the result with the incident record."
---
Availability work needs two modes: a continuous check that tells you something is wrong, and a diagnostic that tells you where. Use both, and keep the endpoint honest. A TLS service needs `https`, not `http` on port 443.

**In Ready for Quantum**, `add_host` creates the checks, `get_host_data` reads the result, `call_security_expert` runs Nmap and `run_busybox_command` runs local tools. Start with the [diagnostics guide](https://readyforquantum.com/docs/diagnostics/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## Pick the vantage points

> Which agents are available for an EU check and a local ping?

`get_agents` lists service scanners and any local agents. Use a service scanner for an internet-facing check and a local agent for private targets or on-path diagnostics.

## Add the monitors

For an HTTPS API, add `https` on 443, not `http`:

> Add `api.example.com` on `https` port 443 from the EU agent, and add an `icmp` check from the same agent.

The `https` check performs the TLS handshake and then an HTTP request over it. `http` speaks plain HTTP; on a TLS port it will fail or return a protocol error, which is a useful signal only if you expected plaintext.

## Verify the baseline

`get_host_data` with `dataset_id` 0 returns the latest reading. Confirm the status, response time, certificate state and the agent. The chart shows the trend behind the single value.

## When 502s appear

1. Confirm the check is failing and note the time.
2. Run a scoped Nmap service scan from the same vantage point.
3. Run ping and traceroute from a local agent.
4. Compare the results.

If 443 is open and serving the expected TLS but 502s persist, the problem is likely the application or a load balancer. If the port is filtered or the service changed, look at the firewall or a deployment.

Nmap goes through the Security expert. State the target, the ports and your authorisation.

## Tune during the incident

`edit_host` changes the timeout, agent or endpoint on the existing monitor. A longer timeout reduces false failures while a rollback propagates, but it also delays a real failure. Change it deliberately and restore it afterwards.

The auth key is needed only when you are not logged in.

## Verify recovery

1. `get_host_data` with `dataset_id` 0: is the service healthy again?
2. `get_host_data` with the alert flag: which alerts are still latched?
3. `reset_alerts` after you verify the condition.

Do not reset an alert while the service is still failing. That hides the incident, not the cause.

## Review the window

A date range on `get_host_data` shows the response time and status before and during the incident. Compare it with the ICMP check: a stable path with failing HTTP points to the application.

## Limits

- A check covers one target from one agent.
- A timeout is an execution budget, not a health verdict.
- Nmap and OpenSSL cover the tested target and connection.
- Alerts latch until reset.
- A clean result is not proof that every user is unaffected.

## Next step

For the wider investigation workflow, read [investigating network anomalies: a practical workflow](https://blog.readyforquantum.com/posts/usingaitoinvestigatenetworkanomaliesandresolveissues/). To set up the two checks, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=availability&utm_content=ensuringserveravailabilitycombiningmonitoringanddiagnostics).
