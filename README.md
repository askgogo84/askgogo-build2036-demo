# AskGogo Calendar Approval Demo

A standalone BUILD 2036 prototype from CIQ AI Solutions. It demonstrates the lifecycle of a calendar action using a synthetic request and in-memory provider. The sample request uses a fixed natural-language format that a deterministic parser reads. No model calls, credentials, calendar accounts, or customer data are required.

## Run the demo

Serve this directory with a local HTTP server. For example, run `python -m http.server 8000` from this directory and open `http://localhost:8000` in a modern browser.

1. Preview the sample request and confirm the event details.
2. Approve with the matching read-back mode. The page shows a verified result and one simulated write.
3. Preview again and reject. The page reports zero writes.
4. Preview with unavailable or mismatched read-back and approve. The outcome stays unverified.

Run the policy tests with `node --test calendar.test.mjs` (Node.js 20 or later).

The demo explores the approval and verification policy. It uses a fixed parser and a simulated calendar, and reports no production performance measurements.

[Watch the 40-second walkthrough](demo.mp4)
