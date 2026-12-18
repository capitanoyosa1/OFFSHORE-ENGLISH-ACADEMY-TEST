# OEA — Master Image Reconciliation (three audits)
Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`
Status: consolidated reconciliation; `main` untouched.

This report supersedes conflicting preliminary counts in earlier audit notes. Counts below distinguish course demand, mapped approved visuals, candidate archives, source panels, stored paths and exact duplicate file contents. They must not be added together as if they were independent images.

## Executive result — confirmed course demand

The active course source files `course-data1.js` through `course-data16.js` were parsed directly:
- 16 modules.
- 8 lessons per module = 128 lessons.
- 5 vocabulary terms per lesson = 640 vocabulary entries.
- All 640 English vocabulary terms are unique (no repeated English term strings in the 128 lesson vocabulary arrays).
- The course README was corrected from the stale 315 count to 640.

The current coverage matrix has exactly 768 visual slots:
- 640 term illustrations.
- 128 lesson/scene illustrations.

### Corrected coverage status
The 640-term matrix was reconciled against the live `TERM_IMAGES` map, actual Git tree paths and the master visual-approval register. Nine duplicate or semantically mismatched shared routes were removed before final counting.

| Course visual requirement | Count |
|---|---:|
| Vocabulary terms with an approved mapped image | 148 |
| Vocabulary terms without a valid approved map | 492 |
| Lesson images still without a mapped lesson visual | 123 |
| **Total visual slots still unresolved** | **615** |
| **Total course visual slots** | **768** |

The 148 approved vocabulary mappings use 148 distinct image paths. Separately, 5 lesson-specific images have been assigned from previously approved, unused assets; these use 2 additional distinct paths, with no overlap against the vocabulary paths.
The 496 missing term routes are not all automatically requests for new artwork: some may be resolved by finding and assigning an existing approved asset. Each must be matched individually before approval.
On 2026-12-18, 5 lesson-photo slots were resolved using distinct approved visuals: Daily reports, Cargo transfer, Leadership questions, Maintenance records, and Initial VHF call. The remaining 123 lesson slots and 492 term slots are pending. The visual router includes lesson-context matching and the Service Worker precaches all five lesson images (cache r44).

The canonical corrected file is `docs/OEA-IMAGE-COVERAGE-RECONCILED-2026-12-18.csv`; the current 615-row pending backlog is `docs/OEA-COURSE-IMAGE-GAPS-615-2026-12-18.csv`. It records the mapped path, file-existence check, master-register status and reconciled disposition for all 768 rows.

## Audit 1 — repository storage, duplicates and approval register

Current TEST branch tree:
- 1,025 raster image paths under `assets/` (four verified replacement binaries added after the three-audit snapshot).
- 804 unique Git blob contents by exact Git blob SHA.
- 221 extra duplicate paths across 220 duplicate-blob groups.
- 735 raster paths under `assets/generated_batches/`.
- 239 raster paths under `assets/approved_terms/`.
- 51 raster paths elsewhere under `assets/`.

These are storage counts, not course coverage counts. Exact Git blob matching detects byte-identical duplicates only; visually similar or recompressed copies may not share a blob SHA.

Master approval register:
- 676 records total (four verified REWORK replacements appended on 2026-12-18).
- 666 `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`.
- 9 `REWORK_PENDING`.
- 1 `HOLD_OWNER_CONFIRMATION`.

The 666 approvals are visual/didactic statuses across the asset library. 148 currently map to the 640-term course matrix as unique approved routes. The other approved-register entries must not be treated as already covering a course term without a verified mapping.
Two previously unregistered files already used by the map were added to the register after individual inspection: `crew-complement.jpg` and `purchase-order.jpg`.
Four visually approved REWORK replacements were subsequently uploaded and registered: `crane-slew-limit-corrected.jpg`, `inspection-close-out-corrected.jpg`, `inspection-due-list-corrected.jpg`, and `emergency-contact-list-candidate.png`. Each has a unique Git blob within `assets/approved_terms/`. These four concepts are outside the active 640-term course matrix, so they do not change the course coverage totals, do not create `TERM_IMAGES` routes, and are not added to the Service Worker precache until an exact course use is established.


### Nine duplicate or mismatched routes corrected
The following mappings had reused an image path already assigned to another term. The extra route was removed rather than falsely counting the same image twice:
- relieving officer (kept command handover).
- night order book (kept standing orders).
- outstanding item (kept position reference weighting).
- course alteration (kept wheel-over calculation).
- conning position (kept DP capability plot).
- job safety analysis (kept risk assessment).
- protective gloves (kept the “As far as I know” scene; its image was plainly not protective gloves).
- hose string (kept transfer hose).
- minimum stock quantity (kept stock level).

The removed routes now appear as missing in the corrected coverage CSV until distinct suitable approved images are assigned. No image file was deleted.

## Audit 2 — candidate archives and overlapping packages

### The 643-image source archive
The four nested batch ZIPs contain 643 individual raster files:
- batches 13–19: 175.
- batches 20–25: 150.
- batches 26–31: 150.
- batches 32–38: 168.

All 643 files have unique SHA-256 content across those four nested ZIPs. The individual QA register classifies:
- 488 as `REWORK`.
- 155 as `NEEDS SUBJECT-MATTER CHECK`.
- 643 as having `No production integration`.

These 643 are source candidates, not approved course coverage. Do not add 643 to the 1,021 repository paths or to the 768 course slots.

### The 13/32/45 reconciliation packages
- `OEA-13-CANDIDATES-READY-FOR-INTEGRATION`: 13 unique image candidates.
- `OEA-13-VISUAL-QA`: the exact same 13 image bytes (not another 13); its QA classifies 11 as approved for learning and 2 as held, while its README says not yet committed/mapped at the time of that package.
- `OEA-32-CANDIDATES-STAGING`: 17 unique image files. Thirteen are exact byte duplicates of the 13-candidate package; only 4 are additional unique image candidates.
- `OEA-32-CANDIDATE-DISPOSITION.csv`: 45 target rows split into 17 visual candidates requiring review, 15 OCR-only/not staged and 13 with no confirmed image. These are 45 reconciliation targets, not 45 images.

### Early source panels and crop archives
The recovered early-source archive family contains:
- Six-collage T01–T06 archive: 27 separated panels.
- Batch 01 archive: 20 panels.
- Batch 05 archive: 20 panels.
- `OEA_separacion_laminas_disponibles.zip`: 240 PNG panels/crops.
- `OEA_revision_corregida_sin_sobrescrituras.zip`: the exact same 240 image bytes as the 240-panel separation archive (not another 240).
- `OEA_paneles_separados_asignados.zip`: 220 image files, all exact byte matches within the 240-panel archive (not another 220).
- The 240-panel archive includes the 40 exact images from batch01 and batch05; therefore batch01/batch05 are not additional to the 240.
- The 27 T01–T06 panels have no exact-byte overlap with the 240-panel archive.

Deduplicated early-source pool: **267 unique image contents** (240 + 27). All remain crops/source candidates; the package README explicitly says they require visual QA and duplicate resolution and have not been uploaded to GitHub. The filenames/term folders are provisional and do not constitute approval.

### Other candidate and replacement packages
- The 33-term package contains 33 PNG illustrations plus a contact sheet; the contact sheet is not a 34th term image. Twelve terms overlap the 640-term coverage matrix; 21 are outside it. All 33 queue routes are now verified: 31 direct file routes and 2 approved-existing fallback routes. The two rejected source candidates (designated work leader and sign-on record) remain preserved but are not used as approved routes.
- The 17-image final-approved archive contains 17 files; 13 are exact byte matches to images in the 44-image preferred-crop archive. It is not 17 additional unique assets on top of that archive.
- The 44-image crop/preferred archive contributes 31 image contents not duplicated in the 17-image archive (27 panel crops + 4 additional preferred crops); do not count its 13 repeated files twice.
- The 13-candidate package and the 13-image visual-QA package contain the exact same 13 image bytes. The latest repository register supersedes the package README's older “not yet committed” note: 12 of these named targets are currently approved in the master register and professional reference remains HOLD.
- The 32-candidate staging package contains 17 unique images; 13 are exact byte duplicates of the 13-candidate package and 4 are additional candidates. Its 45-row disposition CSV is 17 visual candidates, 15 OCR-only/not staged and 13 with no confirmed image.
- Batch 35–38 illustration packages contain 38 unique candidate image variants across 30 target terms (batch35 initial 8 + batch35 final-review 8 + batch36 8 + batch37 6 + batch38 8). The two batch35 packages depict the same 8 target terms but are different image bytes/versions. They remain candidates, not approved course coverage.
- Replacement Batch 001 contains 25 unique crop candidates and its README marks them DRAFT_REVIEW_REQUIRED; none is automatically approved.
- Rework archives contain 16 unique candidate images across the inspected ZIPs: V2 has 6, V3 has 7 with 6 exact duplicates of V2 (7 unique across V2/V3), derivatives have 3, batch36 rework has 3 and the separate three-final-candidate ZIP has 3. These are versions/candidates, not 16 new course requirements.
- Eleven additional loose DRAFT images were found and hashed: 2 professional-reference variants, 2 rest-hour-record variants, 2 service-due-date variants and 5 squat-effect variants. All 11 have unique bytes within this set and do not duplicate the representative archive image sets; they remain DRAFT candidates and do not change the register dispositions.
- The 240-file corrected/no-overwrite package is a duplicate of the 240-panel separation archive, not an additional 240.
- Across the representative archive image sets examined in this audit, there are **1,087 unique byte contents** after exact-SHA deduplication, with 32 duplicate instances between package sets. Including the 11 loose DRAFT images gives **1,098 unique byte contents in the inspected sets**. This is an archive inventory subset, not an approved-asset count or course-coverage count. Duplicate container ZIPs (including the 643 outer/nested copies) are not added again.

## Audit 3 — source target, term coverage and remaining work

### What “880 images” means
No authoritative 880-row term/image manifest was recovered in the current repository and Library searches. A generated poster that says “880 images certified” is not an inventory and is not evidence of 880 approved assets.

The verifiable active course requirement is currently 768 visual slots (640 vocabulary terms + 128 lesson images). The 880 target may be a broader historical asset-production goal, but it cannot be reconciled or reported as complete until its authoritative item list is found.

### Separate unresolved queues
1. **Current course coverage:** 624 unresolved slots (496 term routes + 128 lesson visuals).
2. **Master-register rework:** 9 assets; none of these nine terms appears in the 640-term coverage matrix.
3. **Master-register HOLD:** 1 asset (`professional reference`); it is not one of the 640 course terms.
4. **643 archived batch candidates:** 488 rework + 155 subject-matter checks; none has production integration in that QA ledger.
5. **Early source panels:** 67 unreviewed source images; no term assignment inferred.
6. **33-term separation queue:** 33 targets, of which 12 are also in the 640-term coverage matrix and 21 are outside it. Do not count this queue as 33 extra course gaps.

These queues overlap in purpose and sometimes in term names; they are deliberately reported separately and must not be summed into one “missing image” number.

## Technical integrity checks
- All visual-map referenced asset paths exist in the TEST branch tree at the last static check.
- All Service Worker image paths exist in the TEST branch tree at the last static check.
- Service Worker cache version: `oea-course-v4-full-image-audit-r38-20261218`.
- `index.html` loads `js/oea-visual-map.js`.
- Static checks do not prove browser rendering, successful Service Worker activation, first-install cache completion or offline reopening. Those require an actual Chrome/Android device test.

## Correct next execution order
1. Resolve the 496 unmatched course terms by searching the existing 662 approved library assets first; only create new images when no suitable approved visual exists.
2. Build and assign 128 distinct lesson images, then update the same coverage CSV.
3. Resolve the 9 REWORK assets and 1 HOLD separately; keep HOLD separate from REWORK.
4. Review the 643 archived batch candidates against the 640 terms, reusing only assets that pass the visual and subject-matter checks; do not bulk-import them.
5. Review the 67 early source panels and recover the authoritative 880 target list if that broader target is still required.
6. Run Chrome/Android online/offline rendering tests before claiming end-to-end completion.

No existing image sources were deleted or overwritten. All changes remain on the TEST audit branch; `main` is untouched.
