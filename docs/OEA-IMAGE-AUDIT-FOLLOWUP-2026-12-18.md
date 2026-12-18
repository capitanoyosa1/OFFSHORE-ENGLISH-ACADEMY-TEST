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
The master register contains 670 rows:
- 660 `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`
- 9 `REWORK_PENDING`
- 1 `HOLD_OWNER_CONFIRMATION`

The 13 newly promoted records were individually checked as clear, recognizable vocabulary cues. The practical standard accepts them as visual aids despite modest source resolution; this does not certify their text as operational data or the images as technical references.

The 9 remaining REWORK records are:
- `inspection-due-list.png` — Spanish translation remains embedded in the title area.
- `inspection-close-out.png` — Spanish translation remains embedded in the title area.
- `message-acknowledgement.png` — title is visibly clipped.
- `crane-slew-limit.png` — the sign misspells “CRANE”.
- `emergency-response-party.png` — scene reads as a crew meeting rather than a response party in action.
- `shipboard-pollution-response-plan.png` — document/title is clipped and unreadable.
- `emergency-contact-list.png` — contains realistic-looking phone numbers; do not publish as contact data.
- `designated-work-leader.png` — unrelated DP Console banner.
- `sign-on-record.png` — sample name and signature are visible.

The separate HOLD remains `professional-reference.png`; it contains a personal name and still requires owner confirmation or a fictional replacement.

## Recovered source archives and candidates
A new Library search and inspection recovered additional source material not present in the prior repository-only check:

- `OEA_6_tandas_27_paneles_2026-12-14.zip`: 27 separated JPEG panels, with a manifest naming six source collages (T01–T06). The panels are 500–1,402 px wide and remain explicitly unreviewed. Several are partial crops, split compositions or repeated scenes; none was auto-approved or mapped.
- `OEA-IMAGE-AUDIT-PACKAGE-2026-12-17.zip`: four collage JPGs (`oea_batch_1.jpg` through `oea_batch_4.jpg`), an indexed contact sheet, an inventory CSV and a 45-row REWORK list. Its README states the archive contains 158 PNGs and is a candidate/audit package, not an integration or approval package.
- `OEA_batch01_20_panels.zip` and `OEA_batch05_20_panels.zip`: 20 panel files each. They are retained as recovered source candidates; no term assignment or approval is inferred from filenames.
- `OEA_REWORK_DERIVATIVES_2026-12-18.zip`: corrected full-size candidates for inspection due list, inspection close-out and crane slew limit.
- `OEA_REWORK_PACK_V3.zip`: candidates for command philosophy, leadership style, crew appraisal and critical message format, plus duplicate inspection/crane candidates.
- `OEA_BATCH36_REWORK_CANDIDATES_2026-12-18.zip`: candidates for emergency call sign, emergency contact list and readiness declaration.

These ZIPs were inspected for contents and previewed. The corrected candidates are not yet committed to the TEST repository, so they are not counted as integrated or as replacements in the master register. The recovered early-batch panels and collages are also not yet term-reconciled or approved.

## 880-image target remains open
This follow-up does not certify the 880-image goal. The authoritative 880-item source list is still not recovered; the available historical draft has 885 rows and source material for batches 1–12 remains incomplete. Do not treat duplicate storage paths as additional unique illustrations or infer that the repository's 1,021 raster paths satisfy the 880-unique-image target.

## Protection and next checks
- All changes remain on the TEST audit branch; production `main` is untouched.
- No existing image source was deleted or overwritten.
- HOLD remains separate from REWORK.
- Next: recover the authoritative 880-item manifest and missing batch 1–12 sources; then reconcile unique image IDs, approved assets and remaining course terms. Finally, test representative lessons online and offline in Chrome/Android.

## Addendum — consolidated three-pass audit corrections (2026-12-18)

This addendum supersedes any ambiguous totals in the earlier follow-up.

- The 33-term queue has 33/33 assigned rows: 23 NEW_UPLOAD and 10 APPROVED_EXISTING. All 33 package image files are present. The two source candidates `designated-work-leader.png` and `sign-on-record.png` remain REWORK, while their terms use approved fallback routes.
- The earlier text saying “8 existing terms” is corrected to **10 existing assignments**.
- The current 731-term map audit has 731/731 routes, 666 distinct active image paths, 65 repeated assignments, zero missing files and zero missing CORE paths. The older 637-distinct-path reconciliation is stale.
- Twenty active map paths are absent from the exact-path master register. They all exist and are cached; this is a register reconciliation gap, not a broken-file count. Eleven are R32 batch-39 assets, eight are existing/33-queue paths, and one is `transport-arrangement.png`.
- The current master register has 660 approved, 9 REWORK and 1 HOLD. Reconciliation with the legacy 194-row ledger yields **14 unique active REWORK files plus 1 separate HOLD**, not just the 9 master rows and not the old 29 count.
- The 643 batch 13–38 images are all present in GitHub. Current QA classifies 570 as low-resolution references and 73 as visual candidates requiring technical validation; 379 exact paths appear in the master register (372 approved, 7 REWORK), while 264 do not.
- The historical inventory contains 876 rows (IDs 1–876), not an authoritative 880-row list. It overlaps the current 731-term scope only partially. The 880 target remains unverified.
- The earlier statement that the audit ZIP contains 158 PNGs is corrected: the ZIP contains four collage JPGs plus a contact sheet; the separate inventory CSV has 158 metadata rows (indices 000–157).
- The 13-image ready and visual-QA packages are exact duplicates; the 32-staging ZIP contains 17 image files, not 32. The 13-image packages are included in those 17, not additive.
- The 240 early-batch archive and corrected archive contain the same 240 image binaries; batch01 and batch05 ZIPs are subsets. Batches09–12 remain without a complete authoritative source set.
- Runtime browser rendering and actual offline reopening have not yet been certified.

See `docs/OEA-THREE-PASS-MASTER-IMAGE-AUDIT-2026-12-18.md` for the full three-pass findings, and `docs/OEA-731-TERM-THREE-PASS-ROUTE-AUDIT-2026-12-18.csv` / `docs/OEA-14-CURRENT-UNIQUE-REWORK-PLUS-HOLD-2026-12-18.csv` for row-level results.

## Superseding reconciliation — 18 Dec 2026
This earlier follow-up is superseded by `docs/OEA-MASTER-IMAGE-RECONCILIATION-2026-12-18.md`. The previous 23/8/2 batch disposition and 660/9/1 register counts are no longer the final values.

Verified current counts:
- Course scope: 640 unique vocabulary terms + 128 lesson images = 768 visual slots.
- Approved mapped terms: 144, using 144 distinct approved image paths.
- Term slots without approved map: 496.
- Lesson image slots without mapping: 128.
- Total unresolved course visual slots: 624.
- Current master register: 672 rows = 662 approved visual assets, 9 REWORK, 1 HOLD.
- The 33-term separation queue has 31 file routes verified and 2 approved-existing fallback routes verified; 12 queue terms overlap the 640-term course matrix and 21 are outside it.
- Nine duplicated or mismatched term-image routes were removed and are now counted as missing until a distinct visual is assigned.
- Corrected 768-row coverage: `docs/OEA-IMAGE-COVERAGE-RECONCILED-2026-12-18.csv`.
- Consolidated actionable backlog: `docs/OEA-COURSE-IMAGE-GAPS-624-2026-12-18.csv`.

Use the master reconciliation report as the single source for counts. Do not sum course gaps, candidate archives, REWORK, HOLD, or historical panel packages; these are different and overlapping work queues.
