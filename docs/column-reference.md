# Column Reference

This reference describes common columns used in the synthetic examples.

## Core Stop Columns

| Column | Required | Purpose |
| --- | --- | --- |
| `stop_name` | Recommended | Human-readable label for the stop. |
| `address` | Recommended | Street or site address text. |
| `suburb` | Recommended | Australian suburb or locality. |
| `state` | Recommended | Australian state or territory abbreviation. |
| `postcode` | Recommended | Australian postcode. |
| `contact_name` | Optional | Person, role, or team to contact. |
| `phone` | Optional | Contact phone number. |
| `job_reference` | Recommended | Source job, order, booking, or ticket reference. |
| `notes` | Optional | Driver-facing operational note. |

## Time And Service Columns

| Column | Purpose |
| --- | --- |
| `delivery_window_start` | Earliest delivery time. |
| `delivery_window_end` | Latest delivery time. |
| `appointment_window_start` | Earliest field-service appointment time. |
| `appointment_window_end` | Latest field-service appointment time. |
| `service_minutes` | Expected time spent at the stop. |

## Classification Columns

| Column | Purpose |
| --- | --- |
| `job_type` | Delivery, pickup, service, inspection, install, or similar. |
| `priority` | Simple priority such as `normal` or `high`. |
| `skill_required` | Required technician skill, vehicle type, or equipment. |

## Practical Defaults

- Use uppercase state abbreviations: `QLD`, `NSW`, `VIC`, `WA`, `SA`, `TAS`, `ACT`, `NT`.
- Use 24-hour time where possible.
- Keep notes short.
- Use stable job references.
- Avoid placing multiple jobs in one row.
