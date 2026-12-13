---
title: "Nmap for IoT: identifying devices and exposure"
date: 2024-12-07T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/NmapForIotSecurityIdentifyingAndSecuringSmartDevices-5IFXF70D52.jpg
categories: ["Nmap and Network Scanning", "IoT and Cloud Security"]
featured: false
draft: false
questions:
  - "How do I find IoT devices?"
  - "Which ports matter?"
  - "Can it check firmware?"
  - "Why are results odd?"
  - "What are the limits?"
answers:
  - "Start with host discovery on an owned subnet, then scan common ports on the live hosts. Many devices expose a web UI, SSH or MQTT. Keep the range small and record the agent. A scan finds reachable devices, not every device on the LAN."
  - "80 and 443 for a web UI, 22 for SSH, 1883/8883 for MQTT, and vendor-specific ports. A device may also use UDP or multicast, which a TCP scan will not show. Confirm the service before acting; a TCP scan cannot see them."
  - "No. Nmap sees ports and service hints. It does not read firmware, verify a signature or check a vendor advisory. Firmware security needs the device inventory and the vendor's update process. It is not a firmware audit or a patch check."
  - "Devices often lie about banners, use non-standard ports or block ICMP. A filtered result may be a firewall or a sleeping device. UDP and multicast discovery need a different tool. Always confirm with a second method or a direct check."
  - "A scan covers selected TCP ports from one agent. ESP32 Nmap is a bounded TCP scan without NSE, UDP or OS fingerprinting. A reachable device is not a secure device. Segmentation is the stronger control for IoT exposure. Review the device inventory quarterly."
---
IoT scanning is discovery with caveats. A device may answer on a web port, sleep most of the day, or use multicast that a TCP scan never sees. Treat the result as an inventory lead, not a security verdict.

**In Ready for Quantum**, `nmap` records a scoped exposure check and `run_nmap` handles a one-off. Start with the [Nmap guide](https://readyforquantum.com/docs/nmap/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## A scoped scan

1. Confirm the subnet is yours.
2. Run host discovery.
3. Scan common ports on live hosts.
4. Confirm the service on each open port.
5. Record the device and the agent.

## Common ports

| Port | Service | Note |
|---|---|---|
| 80/443 | Web UI | Check the page and certificate |
| 22 | SSH | Confirm the host key |
| 1883 | MQTT | Often plaintext |
| 8883 | MQTT over TLS | Check the certificate |
| 554 | RTSP | Camera stream |

## What the scan does not show

- UDP and multicast discovery.
- Firmware version and signature.
- Default credentials.
- Vendor advisories.
- Whether the device should be on that network.

## Segment and review

Put IoT devices on a separate VLAN where possible, restrict outbound access, and review the inventory quarterly. A scan can show exposure; segmentation reduces it.

## Limits

- Selected TCP ports only.
- A banner can be wrong.
- A sleeping device may look offline.
- ESP32 has no NSE or UDP.
- Authorization and the Acceptable Use Policy always apply.

## Next step

For the device-monitoring view, read [monitoring IoT devices: availability, sensors and limits](https://blog.readyforquantum.com/posts/theroleofaiinsecuringiotnetworksanddevices/). To scan an owned subnet, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=security&utm_content=nmapforiotsecurityidentifyingandsecuringsmartdevices).
