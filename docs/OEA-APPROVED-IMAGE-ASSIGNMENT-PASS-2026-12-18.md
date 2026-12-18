# OEA — Approved image assignment pass
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Result
- Course vocabulary entries audited: **880** across 16 course-data files.
- Terms with an existing, approved image assignment: **786**.
- Terms still without an approved, working image assignment: **94**.
- New term assignments resolved in this pass: **154** (compared with the pre-pass audit baseline of 632).
- Approved assets in the master register: **623 unique paths**.
- Approved assets now used at least once by `TERM_IMAGES`: **623 / 623**.
- All 623 approved asset paths are included in the service-worker `CORE` precache.

## Remaining 94 terms
| Status | Count | Meaning |
|---|---:|---|
| No map key | 78 | No term-to-image key exists yet. |
| Broken path | 11 | A map key exists, but its referenced image file is absent. |
| Not approved | 5 | A file exists, but its current visual is not approved for didactic integration. |
| **Total** | **94** | |

## Files updated
- `js/oea-visual-map.js`: mapped course terms to existing approved repository images; no new artwork was created in this pass.
- `sw.js`: added the approved repository assets to offline precache.
- Cache version: `oea-course-v4-full-image-audit-r26-20261218`.

## Integrity notes
- Only paths present in the approved asset register were used for new assignments.
- The 5 unapproved assets were not promoted to approved status.
- The 11 broken paths were not counted as assigned.
- The 78 terms without map keys remain pending for the next assignment/new-art pass.
- This is a static repository audit. Browser rendering and a real offline-install test have not been performed in this pass.
