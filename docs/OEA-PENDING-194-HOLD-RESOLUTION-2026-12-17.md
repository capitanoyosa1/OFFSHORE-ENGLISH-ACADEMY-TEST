# OEA — resolution of seven formerly unresolved HOLD records
Date: 2026-12-17
Branch: `image-inventory-audit-2026-12-15`

## Visual approvals integrated
- `class-recommendation.png`: visually clear class-survey recommendation document; accepted as a vocabulary aid only. No classification or survey status is certified.
- `sea-time-calculation.png`: visually clear sea-service calculation record; sample vessel codes and day counts are illustrative only.

Both were copied byte-identically to `assets/approved_terms/`, routed in `js/oea-visual-map.js`, added to `sw.js` CORE cache, and registered as didactic visual approvals.

## HOLDs converted to explicit REWORK
- `sound-signal-interval.png`: fixed two-minute value can mislead as a universal rule.
- `squat-effect.png`: generic concept illustration carries the vessel name SAAVEDRA TIDE.
- `service-due-date.png`: contains a specific date that can become stale.
- `inspection-close-out.png`: adjacent-card residue and clipped lower close-out state.
- `rest-hour-record.png`: depicts repeated 12-hour work / 12-hour rest.

The original files remain unchanged. These five are now explicitly `REWORK_PENDING`, not HOLD.

## Ledger checkpoint
- 143 visually approved and integrated assets.
- 6 visually acceptable assets still lacking a unique term route.
- 45 REWORK_PENDING.
- 0 HOLD_UNRESOLVED.
- 194 total records reconciled.

Browser and offline runtime verification remains pending. Production `main` untouched.
