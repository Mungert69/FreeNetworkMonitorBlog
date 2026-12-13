---
title: "QKD monitoring: the quantum channel vs the network layer"
date: 2025-05-11T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/QuantumKeyDistributionQKDWhatYouNeedToMonitor-JD9UBT6I8V.jpg
categories: ["Post-Quantum Security", "Network Monitoring"]
featured: false
draft: false
questions:
  - "Does Ready for Quantum monitor QKD?"
  - "What QKD metrics need specialist tools?"
  - "What can Ready for Quantum monitor around QKD?"
  - "Is QKD the same as PQC?"
  - "What should a QKD operator monitor first?"
answers:
  - "No. It does not measure the quantum channel, photon detectors or QBER. It monitors the classical services around a QKD deployment: management APIs, TLS endpoints, DNS, reachability and service inventory. The quantum-layer telemetry comes from the QKD vendor's equipment and specialist tooling."
  - "QBER, photon detection rates, channel loss, timing and synchronisation, detector dark counts, afterpulsing and protocol parameters are quantum-layer metrics. They need the vendor's management interface, optical instruments or a dedicated QKD monitoring system. A TLS or ping check cannot measure them."
  - "Use `https` for the management API and certificate, `quantum` and `quantumcert` for post-quantum TLS properties, `icmp` or `rawconnect` for reachability, `dns` for resolution and `nmap` for the service inventory. These checks tell you whether the classical control plane is reachable and correctly configured."
  - "No. QKD distributes keys using quantum states over a dedicated channel; PQC replaces public-key algorithms with post-quantum cryptography. They solve different problems and use different infrastructure. A PQ TLS check is not a QKD measurement, and a QKD link does not make a website's TLS post-quantum ready."
  - "Start with the vendor's quantum telemetry for QBER, loss and detector health, then add classical checks for the management API, TLS certificate, DNS and reachability. Keep the two alert streams separate so a quantum-layer alarm is not confused with a management-plane outage."
---
QKD monitoring has two layers. The quantum channel needs QBER, detector, loss and timing telemetry from the QKD vendor. The classical control and management services need availability, TLS, DNS and API checks. Ready for Quantum monitors the second layer; it does not measure the quantum channel. This guide separates the two.

**In Ready for Quantum**, use `https` for the management API and certificate, `quantum` and `quantumcert` for post-quantum TLS properties, `icmp` or `rawconnect` for reachability, `dns` for resolution and `nmap` for service inventory. Start with the [quantum readiness guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The quantum layer

These are QKD-specific measurements. They come from the vendor's equipment, optical instruments or a dedicated QKD monitoring system.

| Metric | What it indicates | Typical source |
|---|---|---|
| QBER | Error rate in the transmitted quantum bits | QKD controller or vendor API |
| Photon detection rate | Detector throughput and channel loss | Detector telemetry |
| Channel loss | Optical attenuation on the fibre or free-space path | Optical power monitoring |
| Timing and synchronisation | Alignment between sender and receiver | QKD controller |
| Detector dark counts and afterpulsing | Detector noise and artefacts | Detector diagnostics |
| Protocol parameters | Basis choice, privacy amplification, error correction | QKD management interface |

A high QBER can indicate eavesdropping, hardware failure or environmental noise. A TLS check cannot see it. A ping cannot see it. Do not present a classical check as QKD monitoring.

## The classical layer

A QKD deployment also has servers, controllers, management APIs, databases, DNS and inter-site links. Those are ordinary network services, and they are where Ready for Quantum fits.

| Service | Check | What it tells you |
|---|---|---|
| Management API | `https` | Availability, certificate trust, expiry |
| Controller or KMS | `https` or `rawconnect` | Reachability and service response |
| DNS | `dns` | Name resolution from the selected agent |
| Inter-site link | `icmp` or `rawconnect` | Path reachability, not optical loss |
| Service inventory | `nmap` | Open ports and service drift |
| PQ TLS property | `quantum` / `quantumcert` | Tested PQ key exchange or certificate property |

These checks do not measure the quantum channel. They tell you whether the classical control plane is reachable and configured as expected.

## QKD is not PQC

QKD and post-quantum cryptography are different:

- **QKD** distributes keys using quantum states over a dedicated channel and hardware.
- **PQC** replaces RSA/ECC with post-quantum algorithms in software and protocols such as TLS.

A QKD link does not make a website's TLS post-quantum ready. A `quantum` or `quantumcert` check does not measure a QKD link. Keep the terms separate in reports and dashboards.

## What to monitor first

1. **Quantum layer:** QBER, channel loss, detector health and synchronisation, from the vendor's telemetry.
2. **Management plane:** the QKD controller and management API with `https`.
3. **Name resolution:** `dns` for the management hostnames.
4. **Reachability:** `icmp` or `rawconnect` for the controller and inter-site path.
5. **Service inventory:** `nmap` for the management hosts, on an approved schedule.
6. **PQ TLS:** `quantum` and `quantumcert` for the services that should be PQ-ready, not for the QKD channel.

Keep the quantum alarms and the classical alerts separate. A management-plane outage is not a QBER event, and a QBER rise is not a TLS failure.

## Limits

- Ready for Quantum does not integrate with QKD optical equipment.
- It does not measure QBER, photon detection, channel loss or detector health.
- A `quantum` check tests a TLS connection, not a QKD channel.
- A ping or TCP check does not measure optical attenuation.
- Vendor telemetry and specialist tools remain necessary for the quantum layer.
- Authorization and the vendor's operating limits always apply.

## Next step

For the TLS property that Ready for Quantum does test, read [how to test post-quantum TLS on your website](https://blog.readyforquantum.com/posts/preparingforquantumcomputingthreats/). For the classical checks around a QKD deployment, review the [platform guide](https://readyforquantum.com/docs/platforms/) and [compare current plans](https://readyforquantum.com/subscription/?utm_source=blog&utm_medium=article&utm_campaign=quantum-readiness&utm_content=quantumkeydistributionqkdwhatyouneedtomonitor).
