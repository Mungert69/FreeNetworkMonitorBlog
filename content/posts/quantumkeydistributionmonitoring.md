---
title: "QKD monitoring: what the assistant can and cannot check"
date: 2025-06-22T09:00:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumKeyDistributionMonitoring-X2VGT3Q7Z8.jpg
categories: ["Post-Quantum Security", "TLS and Encryption"]
featured: false
draft: false
questions:
  - "Does the quantum endpoint monitor QKD?"
  - "What can I monitor around a QKD gateway?"
  - "What does quantumcert test?"
  - "How do I adjust the setup?"
  - "What needs vendor telemetry?"
answers:
  - "No. The `quantum` endpoint tests whether a TLS connection can negotiate the tested post-quantum key exchange. It does not measure a QKD channel, photon detectors or QBER. QKD monitoring needs the vendor's quantum-layer telemetry; a TLS check answers a different question."
  - "Monitor the management API and gateway with `https`, the DNS name with `dns`, reachability with `icmp` or `rawconnect`, and the service inventory with `nmap`. Add `quantum` and `quantumcert` for the TLS services that should be PQ-ready. These cover the classical control plane, not the quantum channel."
  - "`quantumcert` inspects the certificate for the tested post-quantum or hybrid signature/key property. It does not test QKD, and it does not prove that the connection negotiates a PQ key exchange. Use it with `quantum` when you need both TLS properties."
  - "Use `edit_host` to change the endpoint, port, timeout or agent, or to disable the host during a maintenance window. Use `reset_alerts` with `alert_type: monitor` or `predict` after you have verified the condition. Resetting does not repair the service. Keep the change within the approved window."
  - "QBER, photon detection rates, channel loss, timing and synchronisation, detector dark counts and protocol parameters need the QKD vendor's management interface, optical instruments or a dedicated QKD monitoring system. Do not present a ping or TLS check as a measurement of those."
---
Ready for Quantum does not monitor the QKD quantum channel. It monitors the classical services around a QKD deployment and, separately, tests post-quantum TLS. This guide shows what to add, what each result means, and where the QKD vendor's telemetry takes over.

**In Ready for Quantum**, `quantum` tests PQ TLS key exchange and `quantumcert` inspects the certificate property. Neither is a QKD measurement. Use `https` for the management API and gateway, `dns` for resolution, `icmp` or `rawconnect` for reachability and `nmap` for the service inventory. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## What the quantum endpoint actually tests

The `quantum` endpoint tests whether the service and the selected agent can negotiate the tested post-quantum key exchange. A pass means the tested connection negotiated the tested PQ/hybrid group. It does not mean the certificate is post-quantum, the service is fully migrated, or a QKD channel is healthy.

The `quantumcert` endpoint inspects the certificate for the tested PQ/hybrid property. A service can support a PQ key exchange without a PQ certificate, or the reverse. Neither endpoint measures QBER, photon detection or optical loss.

## What to monitor around a QKD gateway

| Service | Endpoint | What it tells you |
|---|---|---|
| Management API | `https` | Availability, certificate trust and expiry |
| Gateway TLS | `https` | The classical TLS endpoint, not the QKD channel |
| PQ TLS key exchange | `quantum` | The tested PQ/hybrid group was negotiated |
| PQ certificate property | `quantumcert` | The certificate uses the tested PQ/hybrid property |
| DNS | `dns` | Name resolution from the selected agent |
| Reachability | `icmp` or `rawconnect` | Path and TCP reachability |
| Service inventory | `nmap` | Open ports and service drift |

These checks answer classical questions. They do not replace the QKD controller's telemetry.

## Set it up

1. Add the management host with `https` and the agent that can reach it.
2. Add the gateway's TLS service with `https` for availability and certificate state.
3. Add `quantum` and `quantumcert` hosts for the same service if it should be PQ-ready.
4. Add `dns` for the hostname if resolution is part of the service.
5. Add `nmap` for the management host on an approved schedule if you need service drift.
6. Read `get_host_data` with dataset 0 to confirm the first readings.

One address can have several hosts with different endpoints. That is the right way to separate availability, TLS and PQ properties; do not force one check to answer everything.

## Read the result

| Result | What it means | What it does not mean |
|---|---|---|
| `quantum` passes | The tested connection negotiated the tested PQ/hybrid group | The QKD channel is healthy or the whole service is migrated |
| `quantum` fails | The tested group was not negotiated | The service is insecure in every respect |
| `quantumcert` passes | The certificate uses the tested PQ/hybrid property | The key exchange is PQ |
| `https` passes | The TLS connection and certificate are valid | The QKD optics or detector are healthy |
| `https` fails near expiry | The certificate is within seven days of expiry | The QKD link is down |

A failure is a fact about the tested property. Read the diagnostic text before changing a certificate or a QKD component.

## Adjust the setup

Use `edit_host` to change the endpoint, port, timeout or agent, or to disable a host during maintenance. Use `enable` again after the window. Use `reset_alerts` with `alert_type: monitor` or `predict` after you have verified the condition; resetting does not repair the service.

A disabled host produces a gap in the chart. That is expected, not an outage.

## What needs vendor telemetry

QBER, photon detection rates, channel loss, timing and synchronisation, detector dark counts, afterpulsing and protocol parameters are quantum-layer metrics. They come from the QKD vendor's management interface, optical instruments or a dedicated QKD monitoring system.

Do not present a ping, TLS or PQ check as a measurement of those metrics. Keep the QKD dashboard and the classical monitoring dashboard separate.

## Limits

- Ready for Quantum does not integrate with QKD optical equipment.
- It does not measure QBER, photon detection, channel loss or detector health.
- A `quantum` check tests a TLS connection, not a QKD channel.
- A ping or TCP check does not measure optical attenuation.
- QKD and PQC are different technologies; do not use the terms interchangeably.
- Authorization and the vendor's operating limits always apply.

## Next step

For the two-layer explanation, read [QKD monitoring: the quantum channel vs the network layer](https://blog.readyforquantum.com/posts/quantumkeydistributionqkdwhatyouneedtomonitor/). For the classical checks around a QKD deployment, review the [platform guide](https://readyforquantum.com/docs/platforms/) and [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=quantumkeydistributionmonitoring).
