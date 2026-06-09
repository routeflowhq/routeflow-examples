# Node Basic Webhook Receiver

A dependency-free Node.js webhook receiver for local testing.

This is a generic example. It is not RouteFlow application code and does not define a RouteFlow public API contract.

## Run

```bash
node server.mjs
```

## Send A Test Payload

```bash
curl -X POST http://localhost:8787/webhook \
  -H 'Content-Type: application/json' \
  -d '{"event":"demo.stop.created","reference":"DEMO-WEBHOOK-001","suburb":"Rockhampton","state":"QLD"}'
```
