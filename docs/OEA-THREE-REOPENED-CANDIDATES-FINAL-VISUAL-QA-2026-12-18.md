# OEA — Three reopened candidates: final visual QA
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Scope
Inspected the exact PNG bytes materialized from Library for:
- `squat-effect-candidate-V4-DRAFT-2026-12-18.png`
- `service-due-date-candidate-V2-DRAFT-2026-12-18.png`
- `rest-hour-record-candidate-V2-DRAFT-2026-12-18.png`

This is a visual QA record only. It does not approve or integrate any candidate.

## Findings

| Target | Visual findings | Decision |
|---|---|---|
| `squat-effect.png` | Single-topic, English labels, merchant/offshore vessel, at-rest vs underway comparison, increased draft and reduced UKC are communicated. However, the dashed waterline/draft arrows are visually ambiguous: the viewer could confuse waterline, draft measurement, and wave height. | HOLD FOR REWORK. Correct waterline and vertical draft measurement before approval. |
| `service-due-date.png` | Single-topic, English-only, blank/undated calendar avoids an invented date. Checklist clearly communicates checking the schedule, servicing equipment, and recording completion. Strong didactic association. | VISUALLY ACCEPTABLE CANDIDATE; retain as DRAFT pending style-reference comparison and binary integration checks. |
| `rest-hour-record.png` | Single-topic, English title and clear blank primary table with Date, Work Period, Rest Period, Total Hours, Initials. No fabricated entries. Small secondary clipboard text is illegible but the main table is clear. | VISUALLY ACCEPTABLE CANDIDATE; retain as DRAFT pending style-reference comparison and binary integration checks. |

## Integrity
- All three original source images remain unchanged.
- No master-register or ledger disposition was changed.
- No candidate has been integrated into the Git tree, visual map, or service-worker CORE by this QA.
- Production `main` remains untouched.
- This report does not claim the 880-image inventory is complete.

## Next actions
1. Correct Squat Effect geometry: draw a single explicit sea-surface waterline for each condition and a vertical draft arrow from that waterline to the keel; do not use wave crests as measurement references.
2. Compare Service Due Date and Rest Hour Record against the approved OEA image-style references, then verify dimensions, file format, route mapping, and asset naming before binary ingestion.
3. Update approval records only after exact repository blobs and references are verified.
