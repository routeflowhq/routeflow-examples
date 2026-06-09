# Spreadsheet To Route Walkthrough

This walkthrough shows how a simple spreadsheet can become a driver-ready route plan.

The examples are synthetic. They do not describe RouteFlow's private routing, address-matching, or route-readiness logic.

## 1. Start With One Row Per Stop

Each delivery, pickup, or service job should be one spreadsheet row.

Useful fields:

- stop name;
- address;
- suburb;
- state;
- postcode;
- contact name;
- phone;
- job reference;
- time window;
- driver notes.

## 2. Keep Address Data Separate

Prefer separate fields:

```text
address,suburb,state,postcode
Synthetic Delivery Address 11,Allenstown,QLD,4700
```

Avoid mixing instructions into address text:

```text
address
Synthetic Delivery Address 11 Allenstown QLD call before lunch
```

## 3. Keep Driver Notes Operational

Good notes:

- `Call on arrival`
- `Leave at reception`
- `Requires access code`

Poor notes:

- long internal order history;
- billing comments;
- private customer notes that drivers do not need.

## 4. Add Time Windows When They Matter

Use consistent time formats:

```text
delivery_window_start,delivery_window_end
09:00,11:00
```

If a stop does not have a real appointment or delivery promise, leave time windows blank rather than inventing one.

## 5. Check The Spreadsheet Before Import

Before importing:

- every stop should have suburb, state, and postcode;
- notes should be separate from address text;
- time windows should use one format;
- duplicates should be intentional;
- the depot/start row should be clearly marked if included;
- urgent stops should have a clear priority or note.

## 6. Route Planning Happens After Cleanup

Clean input data makes the route-planning step more reliable. The public examples here focus on spreadsheet shape and import readiness, not private RouteFlow optimisation internals.
