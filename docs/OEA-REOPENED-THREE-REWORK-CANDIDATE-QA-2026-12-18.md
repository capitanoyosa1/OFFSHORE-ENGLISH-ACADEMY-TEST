# OEA — Reopened three REWORK candidate QA
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Scope
Exact Library PNG files were materialized and reopened at full size for the three master-register items reopened to REWORK. This is a candidate QA note only. No source image, master-register disposition, visual-map route, or service-worker CORE entry was changed.

## Findings

| Asset | Candidate examined | Finding | Disposition |
|---|---|---|---|
| `squat-effect.png` | `squat-effect-candidate-DRAFT-2026-12-18.png` | The vessel/waterline geometry does not consistently communicate the claimed increased draft underway. The labeled comparison and visible hull immersion conflict. | REJECT CANDIDATE; REWORK remains open. |
| `service-due-date.png` | `service-due-date-candidate-DRAFT-2026-12-18.png` | Single-topic, English-only calendar and maintenance context. The marked 18th is an arbitrary example without month/year context, so it must not be presented as an actual due date. | RETAIN AS DRAFT ONLY; no approval or integration. Prefer a blank/undated calendar or clearly generic example. |
| `rest-hour-record.png` | `rest-hour-record-candidate-DRAFT-2026-12-18.png` | English title and table labels are clear, and the unrelated project overlay is absent. However, the columns “Work” and “Rest” do not specify hours/periods and the example is not sufficiently clear as a record. | RETAIN AS DRAFT ONLY; no approval or integration. |

## Additional generation attempts
Two further Rest Hour Record drafts were visually examined and rejected:
- One contained specific work/rest periods and totals that could be interpreted as a real record and were not internally consistent as a daily example.
- Another displayed equal 8-hour work and 8-hour rest values without explaining the remaining time, creating an ambiguous/incorrect example.

These rejected drafts were not uploaded to Library or repository.

## Integrity and integration
- The three original source assets remain unchanged.
- All three original dispositions remain REWORK_PENDING.
- No candidate was uploaded to the GitHub TEST tree, approved asset directory, visual map, or service-worker CORE.
- Production `main` remains untouched.
- No 880/880 completion claim is made.

## Next actions
1. Redesign Squat Effect with physically consistent side-by-side hull immersion and waterline geometry.
2. Redesign Service Due Date with a generic/undated due marker, avoiding an arbitrary calendar date that resembles a real maintenance instruction.
3. Redesign Rest Hour Record as a blank training form with explicit columns such as Date, Work Period, Rest Period, Total Work Hours, Total Rest Hours, and Crew Initials; avoid fabricated numeric entries.
4. Reopen each exact final PNG and only then consider binary repository ingestion and route/precache integration.
