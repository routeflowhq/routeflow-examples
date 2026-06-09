# Messy To Clean Import Example

These synthetic examples show how a messy spreadsheet can be reshaped into a clearer route import.

Files:

- `examples/messy-import-before.csv`
- `examples/messy-import-after.csv`

## Before

The messy version combines address text, suburb/state hints, contact details, and delivery notes into broad fields.

That shape is common in real operations, but it makes route preparation harder because address and driver-note information are mixed together.

## After

The cleaned version separates:

- address;
- suburb;
- state;
- postcode;
- contact name;
- phone;
- job reference;
- priority;
- time window;
- driver notes.

## Cleanup Principles

- Put one stop in one row.
- Split address data from driver notes.
- Move phone numbers into their own field.
- Convert urgency into a clear `priority` value.
- Use time-window columns when a note implies a real timing constraint.
- Keep fragile/access instructions in `notes`.

This public example is about spreadsheet hygiene only. It does not reveal RouteFlow's private import, address matching, or routing internals.
