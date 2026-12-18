# OEA — Squat Effect V5/V6 review addendum
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Review
V5 was retained in Library as a draft only. It improved the at-rest/underway comparison and added the low-pressure explanation, but the difference in hull immersion remained visually insufficiently explicit.

A further V6 generation was inspected in the current review. It improved the depiction of flow beneath the underway hull, but its increased-draft arrow extended below the keel and therefore did not represent the draft measurement correctly. V6 is rejected and was not saved to Library or repository.

## Current decisions
- `squat-effect.png`: REWORK_PENDING. V4 and V5 remain drafts; V6 rejected. Do not approve or integrate.
- `service-due-date.png`: V2 remains a visually acceptable draft candidate, not yet approved/integrated.
- `rest-hour-record.png`: V2 remains a visually acceptable draft candidate, not yet approved/integrated.

## Important limitation
The approved image-style reference files were not available in the Library folder inspected during this pass. Therefore the promised direct side-by-side comparison against exact approved reference PNGs has not been completed. Do not claim style-reference sign-off.

## Integrity
No source asset, master register, legacy ledger, visual map, or service-worker CORE entry was modified. No candidate was integrated into GitHub. Production `main` remains untouched.

## Required next steps
1. Obtain exact approved reference PNGs from the TEST repository tree for visual side-by-side comparison.
2. Correct Squat Effect so the draft arrow runs strictly from the undisturbed local waterline to the keel, with an unmistakably greater immersed depth underway; do not extend the arrow below the keel.
3. Reassess Service Due Date and Rest Hour Record against those references before any approval or integration.
