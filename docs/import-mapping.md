# Import Mapping Guide

This guide describes common spreadsheet columns for RouteFlow-style delivery, pickup, and field-service imports.

## Recommended Columns

| Column | Purpose | Example |
| --- | --- | --- |
| `stop_name` | Human-readable stop label | `Morning Drop 01` |
| `address` | Street/address text from the source spreadsheet | `Synthetic Address 1` |
| `suburb` | Australian suburb/locality | `Rockhampton` |
| `state` | Australian state or territory abbreviation | `QLD` |
| `postcode` | Australian postcode | `4700` |
| `contact_name` | Person or role at the stop | `Example Contact 01` |
| `phone` | Contact phone number | `0400 000 001` |
| `job_reference` | Source job/order/reference ID | `DEMO-DEL-001` |
| `notes` | Driver-facing operational notes | `Call on arrival` |

## Optional Columns

| Column | Purpose |
| --- | --- |
| `delivery_window_start` | Earliest delivery time |
| `delivery_window_end` | Latest delivery time |
| `appointment_window_start` | Earliest service appointment time |
| `appointment_window_end` | Latest service appointment time |
| `service_minutes` | Expected minutes at the stop |
| `job_type` | Delivery, pickup, service, inspection, install, or similar |
| `priority` | Simple operator priority such as `normal` or `high` |
| `skill_required` | Skill, vehicle, or technician requirement |

## Practical Tips

- Keep address components separate where possible.
- Use consistent state abbreviations such as `QLD`, `NSW`, `VIC`, `WA`, `SA`, `TAS`, `ACT`, and `NT`.
- Keep driver notes short and operational.
- Avoid mixing customer-only notes with driver-facing instructions.
- Use one row per stop.
- Use stable job references so imports can be checked later.
