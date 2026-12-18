# OFFSHORE ENGLISH ACADEMY — image audit follow-up
Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`

## Current repository-wide raster inventory
- 1,021 raster image paths in the current Git tree.
- 800 unique binary image contents by Git blob SHA.
- 220 exact-duplicate blob groups containing 221 extra paths.
- Duplicate paths are retained; no source files were deleted.
- These counts describe stored raster files, not unique approved vocabulary illustrations.

## Active visual map and offline path integrity
- 681 unique raster/SVG asset paths referenced by `js/oea-visual-map.js`.
- 0 missing visual-map paths.
- 712 unique image paths referenced by `sw.js`.
- 0 missing service-worker paths.
- Service-worker cache version: `oea-course-v4-full-image-audit-r37-20261218`.
- `index.html` loads `js/oea-visual-map.js`.
- Static path checks passed. Actual browser rendering, service-worker activation, first-install cache completion and offline reopening still require device testing.

## 33-term separation queue visual review
The 33 package files were checked individually in a contact-sheet review, with closer inspection of ambiguous examples. The active term map retains 33 valid, existing routes.

- 23 newly created images passed the visual association/style review and were added to the master register as `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`.
- 8 terms continue to use their previously approved visual assets; no low-resolution contact-sheet crop was substituted for the approved source.
- 2 package candidates remain `REWORK_PENDING`:
  - `designated-work-leader.png`: the image contains a prominent unrelated “16. DP Console” banner. The term now routes to the existing approved `assets/approved_terms/emergency-team-leader.png`.
  - `sign-on-record.png`: the sample crew list includes a personal-looking name and signature. The term now routes to the existing approved `assets/generated_batches/OEA_batch22_25_separadas/crew-transfer-manifest.png`.
- Both rejected source candidates are preserved in the repository and explicitly recorded as REWORK; they were not deleted or overwritten.
- The two fallback routes exist and are already approved in the master register.

## Master approval register after this review
The master register now contains 670 rows:
- 647 `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`
- 22 `REWORK_PENDING`
- 1 `HOLD_OWNER_CONFIRMATION`

The 23 approvals are didactic visual approvals only. They are not technical or operational certifications.

## 880-image target remains open
This follow-up does not certify the 880-image goal. The authoritative 880-item source list is still not recovered; the available historical draft has 885 rows and source material for batches 1–12 remains incomplete. Do not treat duplicate storage paths as additional unique illustrations or infer that the repository's 1,021 raster paths satisfy the 880-unique-image target.

## Protection and next checks
- All changes remain on the TEST audit branch; production `main` is untouched.
- No existing image source was deleted or overwritten.
- HOLD remains separate from REWORK.
- Next: recover the authoritative 880-item manifest and missing batch 1–12 sources; then reconcile unique image IDs, approved assets and remaining course terms. Finally, test representative lessons online and offline in Chrome/Android.
