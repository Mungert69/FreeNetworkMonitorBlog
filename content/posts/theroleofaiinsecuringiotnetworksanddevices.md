---
title: "Monitoring IoT devices: availability, sensors and limits"
date: 2024-12-29T03:53:51
author: Mahadeva
image: /blogpics/apipicgen/10EssentialNetworkMonitoringToolsFor2024-UXM3V58GWU.jpg
categories: ["IoT and Cloud Security", "Network Monitoring"]
featured: false
draft: false
questions:
  - "How do I start monitoring IoT devices?"
  - "How do I add a device like a thermostat?"
  - "What data can I collect?"
  - "Can it secure the devices?"
  - "What are the limits?"
answers:
  - "List the devices, decide what question you need answered (is it reachable, is the web UI responding, what does its sensor report) and which agent can see it. Then add a host per device with the matching endpoint. Monitoring is per host and per check, not a discovery sweep."
  - "Add a host with the device address, the endpoint that matches the service (`icmp` for reachability, `http`/`https` for a web UI, `rawconnect` for a port) and the agent location. Set the port, timeout and alert email. A thermostat with no open service is best checked by ping."
  - "Reachability and response time, HTTP status and content change, TLS certificate state, open ports with Nmap, and BLE sensor readings such as battery, temperature, humidity or power from supported advertisements. It stores the check results, not the device's own telemetry history."
  - "No. It monitors reachability, services and sensor advertisements; it does not manage firmware, patch devices, isolate them on a VLAN, change credentials or inspect their internals. Those remain network and device administration tasks, and they need a separate management or security tool."
  - "Coverage depends on the endpoint and the agent's network position. BLE needs a nearby agent and a supported advertisement format. A reachable device is not a secure device, and a quiet device is not proof of health. Plan the checks around the question you can actually answer."
---
IoT monitoring answers a narrow set of questions well: is the device reachable, is its service responding, and what does its sensor advertise? It is not device security, firmware management or a replacement for network segmentation. This guide sets the boundary and shows the checks that work.

**In Ready for Quantum**, add one host per device with the matching endpoint, use `get_host_data` for the latest result, and use `blebroadcast` for supported BLE sensors. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [sensors guide](https://readyforquantum.com/docs/sensors/).

## Decide the question first

| Question | Endpoint | Note |
|---|---|---|
| Is the device on the network? | `icmp` | ICMP may be blocked by the device |
| Is its web UI up? | `http` or `https` | Checks status and optionally content |
| Is a specific port open? | `rawconnect` | A TCP connect, not a service audit |
| What ports and services exist? | `nmap` | On a supported desktop agent |
| What does the sensor report? | `blebroadcast` | Needs a nearby agent and a supported format |

Pick the smallest check that answers the question. A camera, a thermostat and a solar controller need different checks.

## Add a device

Add a host with the address, the endpoint, the port and the agent location. A device with no web service is best checked by `icmp` or `rawconnect`; adding an `https` check to a device without TLS produces a failure, not a finding.

For a web-managed device, use `https` so you also see certificate trust and expiry. For a plain HTTP admin page, use `http` and enable content change only if you want to detect a changed page.

## BLE sensors

`blebroadcast` decodes passive advertisements for Victron Instant Readout, Ruuvi RAWv2 and BTHome v2, with automatic units. It needs a nearby agent, a supported advertisement format and no pairing. It reads what the device broadcasts; it does not connect, configure or control the device.

See the [BLE metrics reference](https://readyforquantum.com/docs/ble-metrics/) for the supported fields.

## Investigate a device

When a device looks wrong, confirm the host and agent, then read the latest result and the chart. Use Nmap through the Security expert to see open ports, and OpenSSL for TLS detail. If the question is file integrity on a Linux host behind the device, that is a separate `configintegrity` check.

An on-demand diagnostic does not create history. If the check should recur, add a host.

## What this is not

- It is not IoT device security or a vulnerability scanner for firmware.
- It does not patch, isolate or reconfigure devices.
- It does not replace VLAN segmentation or a network access control policy.
- It does not read the device's internal telemetry database.
- A reachable device is not a secure device.

## Limits

- Coverage depends on the endpoint and the agent's network position.
- BLE needs a nearby agent and a supported format.
- Nmap on ESP32 is a bounded TCP scan without NSE, UDP or OS fingerprinting.
- A quiet period is not proof that the device is healthy.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the monitoring model, read [real-time network monitoring: detect anomalies early](https://blog.readyforquantum.com/posts/realtimenetworkmonitoringdetectinganomaliesbeforetheybecomethreats/). To watch a device and its sensor, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=iot&utm_content=theroleofaiinsecuringiotnetworksanddevices).
