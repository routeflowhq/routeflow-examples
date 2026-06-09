# Address Quality Notes

Good routing starts with clean stop data. These checks are public, practical guidance only. They do not describe RouteFlow's private address-matching or route-readiness scoring.

## Common Issues

- Missing suburb or postcode.
- Suburb/postcode mismatch.
- State abbreviation missing or inconsistent.
- Address copied from free-text notes.
- Unit, suite, or level details mixed into the wrong field.
- Multiple delivery locations in one row.
- Driver instructions included inside the address field.

## Better Spreadsheet Shape

Prefer:

```text
address,suburb,state,postcode,notes
Synthetic Address 1,Rockhampton,QLD,4700,Call on arrival
```

Avoid:

```text
address
Synthetic Address 1 Rockhampton call on arrival sometime before lunch
```

## Operator Checklist

- [ ] Every stop has suburb, state, and postcode.
- [ ] Notes are separate from address text.
- [ ] Time windows use a consistent format.
- [ ] Duplicate stops are intentional.
- [ ] Depot/start location is clearly marked if included.
- [ ] Urgent jobs are marked with an explicit priority field.
