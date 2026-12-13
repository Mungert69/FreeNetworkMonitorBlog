---
title: Preparing a website for the quantum threat
date: 2024-12-16T17:30:00
author: Mahadeva
image: /blogpics/apipicgen/PreparingYourWebsiteForTheQuantumThreat-OX1FYQNEW4.jpg
categories: ["Post-Quantum Security", "Websites and Web Data"]
featured: false
draft: false
questions:
  - "What should a website check?"
  - "Does the CDN matter?"
  - "What about old clients?"
  - "How do I roll it out?"
  - "What are the limits?"
answers:
  - "The TLS key exchange and the certificate signature, tested from the agent your users resemble. Add the certificate chain and expiry. A website is a public endpoint, so it is usually the first place a PQ change becomes visible. Start with the public edge."
  - "Yes. A CDN or load balancer may terminate TLS, so the property depends on the edge configuration, not the origin. Test the public hostname and, if you can, the origin separately. The two can differ, so do not assume they match."
  - "A new signature or key exchange can break an old browser or library. Test a canary client, keep a classical fallback and watch the error rate. A server-side pass is not proof that every user can connect. Compatibility is the real test."
  - "Start with a canary hostname or a small traffic share, test key exchange and certificate separately, then widen. Keep the rollback path and monitor the error rate and certificate state. Re-test after every edge change and after every library upgrade."
  - "A check covers one connection from one agent. It does not prove every client trusts the chain. It does not cover data at rest or the origin if the CDN terminates TLS. Keep the claim to the tested edge and client."
---
A website migration is a client-compatibility project as much as a server change. The CDN may terminate TLS, old browsers may reject the new chain, and the origin may never see the PQ session. Test the edge your users actually reach.

**In Ready for Quantum**, `quantum` and `quantumcert` test the public hostname from a chosen agent. Start with the [quantum guide](https://readyforquantum.com/docs/quantum/) and the [endpoint reference](https://readyforquantum.com/docs/endpoints/).

## The website checklist

| Item | Check |
|---|---|
| Key exchange | `quantum` on the public host |
| Certificate property | `quantumcert` |
| Chain and expiry | `https` and OpenSSL |
| CDN vs origin | Test both where possible |
| Old clients | Canary and error rate |

## CDN and origin

If the CDN terminates TLS, the edge decides the key exchange and the certificate. The origin may still use a classical connection. Test the public hostname for the user experience and the origin for the backend.

## Rollout

1. Pick a canary hostname.
2. Enable the change at the edge.
3. Test key exchange and certificate separately.
4. Watch the error rate and old-client reports.
5. Widen the rollout.
6. Keep the rollback path.

## What breaks

- Old browsers or libraries that reject the chain.
- A CDN that does not support the algorithm.
- A certificate authority that cannot issue the signature.
- A monitoring agent with an old library set.

## Limits

- One hostname and connection per check.
- Client trust is not proven by a server pass.
- No data-at-rest coverage.
- A classical result is not proof of incapability.

## Next step

For the migration plan, read [preparing for post-quantum cryptography: a practical guide](https://blog.readyforquantum.com/posts/preparingforpostquantumcryptographyapracticalguide/). To test a website, [open the assistant](https://readyforquantum.com/?assistant=open&utm_source=blog&utm_medium=article&utm_campaign=quantum&utm_content=preparingyourwebsiteforthequantumthreat).
