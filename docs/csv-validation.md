# CSV Validation

This repository includes a small dependency-free CSV shape checker.

It checks:

- CSV files have a header row;
- header names are not empty;
- header names are not duplicated;
- each row has the same number of cells as the header.

It does not check RouteFlow import behavior, address matching, route quality, or private product logic.

## Run

```bash
node scripts/validate-csv.mjs
```

Validate specific folders or files:

```bash
node scripts/validate-csv.mjs templates examples/rockhampton-delivery-run.csv
```

## Why This Exists

Public examples should be easy to copy and adapt. A basic CSV shape check catches common documentation mistakes before the examples are published.
