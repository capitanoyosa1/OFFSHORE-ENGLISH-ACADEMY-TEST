# OEA — reconciliation of the reported 94 pending image assignments

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Decision

The reported 94-item list cannot safely be applied as-is. The repository contains conflicting audit snapshots and a course-data scope that does not reproduce the 880-entry count. No speculative term-to-image mappings were added.

## Conflicts verified on the current branch

1. `docs/OEA-APPROVED-IMAGE-ASSIGNMENT-PASS-2026-12-18.md` reports 623 approved assets and 94 unresolved terms (78 without a map key, 11 broken paths, 5 not approved).
2. `docs/OEA-IMAGE-AUDIT-STATUS-2026-12-18.md` reports a later master-register state of 645 rows: 621 approved, 23 REWORK_PENDING and 1 HOLD_OWNER_CONFIRMATION. It explicitly reopens three previously approved images (`squat-effect.png`, `service-due-date.png`, `rest-hour-record.png`) and holds `professional-reference.png`.
3. The current `js/oea-visual-map.js` still contains map routes for `service due date` and `rest hour record`, while `sw.js` still precaches those two images. This conflicts with the later status report, which says these routes were removed because the images were reopened as REWORK.
4. Parsing the 16 current course-data files yields 640 lesson-vocabulary entries plus 241 glossary entries (881 rows, 731 unique term strings). This does not reproduce the 880-entry scope claimed by the assignment-pass report.
5. The current exact-term map and current register do not reproduce the 78/11/5 split. A direct normalized comparison of current lesson vocabulary and glossary terms produces a different set; therefore the 94 names cannot be inferred from the published totals without the original itemized audit manifest.

## Safe disposition

- Do not mark any REWORK or HOLD asset as approved.
- Do not guess semantic substitutions for terms whose approved-equivalent status is not evidenced.
- Keep production `main` untouched.
- Treat the 94-item assignment-pass summary as superseded until its item-level list is reconciled against the current course-data files, current visual map, current master register and current service-worker CORE list.
- The separate 12-term new-art queue and 20-item REWORK queue remain distinct; neither can be silently converted into approved assignments.

## Required inputs for a valid close-out

Rebuild one authoritative row per unique target term from the current 16 course-data files, with source module/lesson, current map key, current path, Git-tree existence, master-register disposition and CORE precache status. Then resolve only exact or clearly representative assets whose master-register disposition is `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`. Any term without such an asset must remain explicitly pending new artwork or REWORK.

## Scope limitation

This document records a repository consistency blocker; it does not claim that 94 assignments have been completed, that the 880-image goal is certified, or that browser rendering/offline reopening has been tested.
