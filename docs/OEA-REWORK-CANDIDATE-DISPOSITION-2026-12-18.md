# OEA — Visual disposition of corrected REWORK candidates
Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`
Scope: 13 candidate files across REWORK Derivatives, REWORK Pack V3 and Batch 36 Rework Candidates.
Method: visual contact-sheet inspection reconciled against the current master approval register. Decisions are didactic visual dispositions only, not technical or operational validation.

## Reconciliation
- 13 candidate files visually inspected.
- 10 distinct target concepts.
- 4 existing REWORK targets now have a visually acceptable replacement candidate.
- 6 concepts already have an approved master asset; their new candidate variants are not needed and must not create duplicate mappings.
- 3 alternate versions are superseded.
- All four selected replacement binaries are now present in `assets/approved_terms/` on the audit branch and have been added to the master approval register. Their Git blob IDs are unique within the 239-file `approved_terms` directory.

## Four REWORK targets — replacement candidates selected

| Target concept | Selected file | Decision | Reason |
|---|---|---|---|
| Crane slew limit | `crane-slew-limit-corrected.jpg` | APPROVE_REPLACEMENT | Clear offshore crane, marked slew boundary and deck exclusion context; cleaner than the Pack V3 alternate. |
| Inspection close-out | `inspection-close-out-corrected.jpg` | APPROVE_REPLACEMENT | Clear completed-findings checklist and closed status; full scene is readable. |
| Inspection due list | `inspection-due-list-corrected.jpg` | APPROVE_REPLACEMENT | Clearly depicts an inspection register with equipment, due and status columns. |
| Emergency contact list | `emergency-contact-list-candidate.png` | APPROVE_REPLACEMENT | Clearly depicts a shipboard contact directory with role labels; placeholder/non-use wording is visible and no real contact numbers are presented. Keep it illustrative, not as an operational directory. |

## Six concepts already approved — retain current master assets
These candidate files are not additional assets to integrate. Preserve the existing approved register entries and existing mapped/approved files:
- Command philosophy — `command-philosophy-candidate.png` is an alternate; retain the already-approved `command-philosophy.png`.
- Crew appraisal — `crew-appraisal-candidate.png` is an alternate; retain the already-approved `crew-appraisal.png`.
- Critical message format — `critical-message-format-candidate.png` is an alternate; retain the already-approved `critical-message-format.png`. The sample is a vocabulary cue only, not an operational template.
- Leadership style — `leadership-style-candidate.png` is an alternate; retain the already-approved `leadership-style.png`.
- Emergency call sign — `emergency-call-sign-candidate.png` is an alternate; retain the already-approved `emergency-call-sign.png` as a fictional radio-call illustration, not a real vessel identifier.
- Readiness declaration — `readiness-declaration-candidate.png` is an alternate; retain the already-approved `readiness-declaration.png` as an illustrative checklist.

## Superseded alternate versions — do not integrate
- `crane-slew-limit-candidate.png` — superseded by `crane-slew-limit-corrected.jpg`.
- `inspection-close-out-candidate.png` — superseded by `inspection-close-out-corrected.jpg`.
- `inspection-due-list-candidate.png` — superseded by `inspection-due-list-corrected.jpg`.

## Source packages
- `OEA_REWORK_DERIVATIVES_2026-12-18.zip` — 3 corrected replacements.
- `OEA_REWORK_PACK_V3.zip` — 7 alternates/candidates.
- `OEA_BATCH36_REWORK_CANDIDATES_2026-12-18.zip` — 3 candidates.

## Integration status
The four APPROVE_REPLACEMENT assets are now integrated into the repository asset library and master approval register. They are not counted as course coverage: the four concepts are outside the active 640-term course matrix. No `TERM_IMAGES` routes were added, and no Service Worker precache entries were added, because these assets are not currently used by course lessons. If a future course term uses one, verify exact-term fit first, then add its unique route and offline cache entry. Do not add duplicate routes for the six already-approved concepts. The three superseded alternates remain excluded.
