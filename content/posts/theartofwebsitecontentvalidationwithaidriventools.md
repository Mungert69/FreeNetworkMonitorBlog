---
title: "Website content validation: hashes and diffs"
date: 2025-01-23T00:03:00
author: Mahadeva
image: /blogpics/Cybersecurity/DALL·E 2023-04-16 20.05.27 - a photo of a golden padlock on top high definition glowing cpu circuit.png
categories: ["Websites and Web Data", "Cybersecurity"]
featured: false
draft: false
questions:
  - "What is content validation?"
  - "Hash or full page?"
  - "Why does it change?"
  - "How do I investigate?"
  - "What are the limits?"
answers:
  - "It compares the current rendered content with a saved baseline and flags a difference. In monitoring, that is `sitehash` against a trusted snapshot. It detects change, not intent. A release and a defacement look the same to a hash. That is the limit of a hash."
  - "A hash is small, fast and privacy-friendly. A full-page diff tells you what changed but stores more content and can include personal data. Start with the hash, then fetch the page only when it changes. Store the minimum and document it."
  - "A release, a CMS edit, a price change, a localised banner, a consent cookie or an actual defacement. Dynamic content and ads can make a hash noisy. Baseline only the stable part first; that greatly reduces noise and false flags."
  - "Check the release calendar and the CMS first. Fetch the page and compare the changed region. If the change is unexpected, follow the incident path and always preserve the evidence before you edit anything, and record the decision and its owner."
  - "A hash covers the rendered page from one agent. It does not prove who changed it. A dynamic page can change without a release. A clean baseline is not proof that the page is safe. Keep the baseline deliberate and documented."
---
Content validation is a simple idea with a subtle failure mode: everything changes. A hash is only useful if the baseline represents the page you actually want to protect, and if you know which changes are expected.

**In Ready for Quantum**, `sitehash` compares rendered content with a saved baseline; `httpfull` fetches the rendered page when you need the diff. Start with the [endpoint reference](https://readyforquantum.com/docs/endpoints/) and the [monitoring guide](https://readyforquantum.com/docs/monitoring/).

## Hash or diff

| Need | Choice |
|---|---|
| Detect any change | `sitehash` |
| See what changed | `httpfull` and a diff |
| Check a stable region | A selector or a smaller page |
| Avoid storing content | Hash only |

## Why it changes

- A release or CMS edit.
- A price, banner or localisation.
- A consent or ad script.
- A defacement or injected link.
- A rendering difference by agent.

## Investigate

1. Check the release calendar.
2. Fetch the page and compare.
3. Confirm with the owner.
4. If unexpected, preserve evidence and follow the incident plan.
5. Reset the baseline only after the change is approved.

## Limits

- Rendered content from one agent.
- Dynamic pages can be noisy.
- A change is not proof of compromise.
- A clean hash is not proof of safety.
- Authorization always applies.

## Next step

For the crawl scope, read [web crawling for monitoring: what to collect](https://blog.readyforquantum.com/posts/advancedwebcrawlinganddataextractionwithaiintegration/). To baseline a page, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=diagnostics&utm_content=theartofwebsitecontentvalidationwithaidriventools).
