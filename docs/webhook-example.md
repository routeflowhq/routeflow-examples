# Webhook Example

The `webhooks/node-basic-receiver` example shows how to receive a JSON webhook payload locally.

This is a generic receiver. It is not RouteFlow application code and does not define a stable RouteFlow public API contract.

## Run The Receiver

```bash
cd webhooks/node-basic-receiver
node server.mjs
```

The receiver listens on:

```text
http://localhost:8787/webhook
```

## Send A Test Payload

```bash
curl -X POST http://localhost:8787/webhook \
  -H 'Content-Type: application/json' \
  -d '{"event":"demo.stop.created","reference":"DEMO-WEBHOOK-001","suburb":"Rockhampton","state":"QLD"}'
```

Expected response:

```json
{"ok":true}
```

The receiver prints the payload to stdout with a received timestamp.

## Safety Notes

- Do not use this example as a production webhook server.
- Do not put secrets in example payloads.
- Do not publish real customer payloads.
- Do not treat the demo event names as a RouteFlow API contract.
