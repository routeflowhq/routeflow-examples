# RouteFlow Examples

Synthetic examples for Australian delivery, pickup, and field-service route planning workflows.

This repository is maintained by RouteFlow: https://routeflow.com.au

## What This Is

- CSV templates for spreadsheet-based route imports.
- Fake Australian delivery and service-run examples.
- Import mapping notes for common spreadsheet columns.
- A generic webhook receiver example for local testing.
- Plain-language address-quality guidance.

## What This Is Not

- Not the RouteFlow app source code.
- Not RouteFlow routing or address-matching logic.
- Not real customer data.
- Not production deployment configuration.
- Not a public API contract.

## Structure

```text
templates/
  delivery-run-basic.csv
  pickup-and-service-run.csv
  field-service-run.csv
  pharmacy-delivery-run.csv
  parts-delivery-run.csv
  waste-pickup-run.csv
examples/
  rockhampton-delivery-run.csv
  brisbane-field-service-run.csv
  messy-import-before.csv
  messy-import-after.csv
scripts/
  validate-csv.mjs
webhooks/
  node-basic-receiver/
docs/
  template-index.md
  import-mapping.md
  address-quality.md
  spreadsheet-to-route.md
  column-reference.md
  messy-to-clean-import.md
  csv-validation.md
  webhook-example.md
```

## Start Here

- [Spreadsheet to route walkthrough](docs/spreadsheet-to-route.md)
- [Template index](docs/template-index.md)
- [Import mapping guide](docs/import-mapping.md)
- [Column reference](docs/column-reference.md)
- [Messy to clean import example](docs/messy-to-clean-import.md)
- [Address quality notes](docs/address-quality.md)
- [CSV validation](docs/csv-validation.md)
- [Webhook example](docs/webhook-example.md)

## Check The Examples

Run the dependency-free CSV shape checker:

```bash
node scripts/validate-csv.mjs
```

## Synthetic Data Notice

All names, addresses, phone numbers, order references, coordinates, and notes in this repository are fake examples. They are designed to show import shape, not represent real customers or real delivery jobs.

## Support Boundary

Issues and pull requests are welcome for mistakes or improvements in the public examples and documentation.

For RouteFlow product support, sales, or private account questions, use the contact path on https://routeflow.com.au. Do not post customer data, private route sheets, credentials, or production webhook payloads in this repository.

## License

MIT License. See [LICENSE](LICENSE).
