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
- Three selected replacement binaries are present on the audit branch under the existing approved alternatives path and are registered in the master approval register: crane slew limit, inspection close-out and emergency contact list. On 2026-12-19, the newly generated 1448x1086 (4:3) JPEG was selected as the official first-choice visual master for inspection due list. It is prepared locally and recorded in the master register, but its binary is not yet committed to the branch; binary integration remains pending.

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
Three APPROVE_REPLACEMENT binaries are already in the repository at their verified alternatives paths. Exact-term glossary routes were added for `crane slew limit` (Module 8) and `emergency contact list` (Module 16); the existing `inspection close-out` route was retained. Their three exact paths are included in the Service Worker CORE precache. `inspection due list` (Module 13) has an official visual master selected (2026-12-19) but remains pending binary commit; no broken route or cache entry was added. These are module-glossary associations, not additions to the 640 lesson-term coverage count. The emergency contact list is illustrative only, not an operational directory. Do not add duplicate routes for the six already-approved concepts. The three superseded alternates remain excluded.
