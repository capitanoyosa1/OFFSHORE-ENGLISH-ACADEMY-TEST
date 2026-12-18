# OEA — Integral repository image audit
Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`
Scope: static repository inventory, binary deduplication, register reconciliation, course mapping and service-worker CORE. Production `main` was not modified.

## Executive result

The repository inventory was checked against the recursive Git tree and the current project registers. The course's 731 vocabulary terms are fully assigned, but the requested 880-image collection cannot yet be certified as 880/880: the repository currently contains 970 raster paths representing 750 unique binary contents, while the historical draft manifest contains 885 rows (not 880) and is not a reliable exact-path manifest.

## 1. Actual image files in the TEST branch

| Measure | Verified result |
|---|---:|
| Raster image paths (PNG/JPG) | **970** |
| PNG paths | 876 |
| JPG paths | 94 |
| Unique binary contents by Git blob SHA | **750** |
| Exact duplicate-content groups | **220** |
| Extra paths within those duplicate groups | **220** |

Duplicate analysis:
- **218** groups are one byte-identical copy under `assets/approved_terms/` plus its source under `assets/generated_batches/`. These are legitimate integration/source pairs; keep both.
- **2** groups are cross-copies between a module photo and a term photo:
  - `assets/module-photos/06_firefighting.jpg` = `assets/terms/fire-main-photo.jpg`
  - `assets/module-photos/09_offshore-vessel.jpg` = `assets/terms/underway-fast-giant.jpg`
- No files were deleted. The full pair list is in `OEA-IMAGE-DUPLICATE-BLOB-REGISTER-2026-12-18.csv`.

## 2. Generated batch coverage

Raster files are present in batches 13–39 and the recovered 35–38 folder:
- Batches 13–37: 25 files each (625).
- Batch 38: 18 files.
- Batch 39: 11 files (the r32 additions).
- Recovered batches 35–38: 30 JPG files.
- Other image paths outside these batch folders: 286.

**Batches 1–12 are not present as individual batch folders in this branch.** A text-only preliminary inventory describes six original collages (27 panels) but the original collage binaries and source records for batches 1–12 were not recovered in this repository audit. This is a source-coverage gap, not proof those images never existed.

## 3. Master visual approval register

Current file: `assets/generated_batches/APPROVED-ASSET-REGISTER-ALL-2026-12-16.csv`.

| Status | Rows |
|---|---:|
| APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION | **624** |
| REWORK_PENDING | **20** |
| HOLD_OWNER_CONFIRMATION | **1** |
| **Total** | **645** |

All 645 registered repository paths exist in the branch tree.

### REWORK — keep separate; not approved
1. inspection due list — assets/generated_batches/OEA_batch26_25_separadas/inspection-due-list.png
2. inspection close-out — assets/generated_batches/OEA_batch26_25_separadas/inspection-close-out.png
3. command philosophy — assets/generated_batches/OEA_batch30_25_separadas/command-philosophy.png
4. leadership style — assets/generated_batches/OEA_batch30_25_separadas/leadership-style.png
5. crew appraisal — assets/generated_batches/OEA_batch30_25_separadas/crew-appraisal.png
6. daily vessel report — assets/generated_batches/OEA_batch31_25_separadas/daily-vessel-report.png
7. equipment service report — assets/generated_batches/OEA_batch31_25_separadas/equipment-service-report.png
8. message acknowledgement — assets/generated_batches/OEA_batch32_25_separadas/message-acknowledgement.png
9. offshore passenger — assets/generated_batches/OEA_batch32_25_separadas/offshore-passenger.png
10. portable gas detector — assets/generated_batches/OEA_batch32_25_separadas/portable-gas-detector.png
11. crane slew limit — assets/generated_batches/OEA_batch33_25_separadas/crane-slew-limit.png
12. emergency response party — assets/generated_batches/OEA_batch33_25_separadas/emergency-response-party.png
13. shipboard pollution response plan — assets/generated_batches/OEA_batch33_25_separadas/shipboard-pollution-response-plan.png
14. bridge watch handover checklist — assets/generated_batches/OEA_batch34_25_separadas/bridge-watch-handover-checklist.png
15. pilot card — assets/generated_batches/OEA_batch34_25_separadas/pilot-card.png
16. vessel particulars — assets/generated_batches/OEA_batch34_25_separadas/vessel-particulars.png
17. critical message format — assets/generated_batches/OEA_batch36_25_separadas/critical-message-format.png
18. emergency call sign — assets/generated_batches/OEA_batch36_25_separadas/emergency-call-sign.png
19. emergency contact list — assets/generated_batches/OEA_batch36_25_separadas/emergency-contact-list.png
20. readiness declaration — assets/generated_batches/OEA_batch36_25_separadas/readiness-declaration.png

### HOLD — owner confirmation required
- `professional reference` — `assets/approved_terms/professional-reference.png`. The sample reference letter contains a personal name. Replace it with a fictional placeholder or obtain explicit owner confirmation before public release. It is not included in the approved count.

## 4. QA register of 643 batch images

Current file: `docs/OEA-IMAGE-QA-REGISTER-643-2026-12-15.csv`.

| QA decision | Rows |
|---|---:|
| KEEP AS LOW-RES REFERENCE; not approved as high-resolution master | **570** |
| APPROVED AS VISUAL CANDIDATE; technical validation still required | **73** |
| **Total** | **643** |

All 643 paths in the QA register exist in the branch. The 570 low-resolution crops are retained as references only; do not treat them as approved high-resolution masters. The 73 candidates remain subject to technical validation. These QA categories are a separate register and must not be added to the master register's 645 rows as if they were disjoint assets.

## 5. Course vocabulary assignments and active visual routes

Current file: `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.csv`.

| Assignment status | Terms |
|---|---:|
| ASSIGNED_APPROVED_CACHED | 628 |
| ASSIGNED_APPROVED_CONTEXTUAL_CACHED | 92 |
| ASSIGNED_NEW_GENERATED_APPROVED_CACHED | 11 |
| **Total assigned** | **731 / 731** |

No `NO_MAP_KEY` rows remain.

Visual map and offline cache:
- 650 unique image asset paths referenced by `js/oea-visual-map.js`.
- All 650 paths now exist in the repository and are present in service-worker `CORE`.
- Two broken aliases were corrected to their verified batch-source paths:
  - deficient lighting → `assets/generated_batches/OEA_batch24_25_separadas/emergency-lighting.png`
  - hose assembly certificate → `assets/generated_batches/OEA_batch21_25_separadas/hose-pressure-certificate.png`
- The existing fallback `assets/bridge-navigation.jpg` was added to CORE.
- Service-worker cache advanced to `oea-course-v4-full-image-audit-r35-20261218`.
- Static JavaScript syntax validation passed for `js/oea-visual-map.js` and `sw.js`.
- Re-fetch validation confirms zero missing mapped image paths and zero mapped paths omitted from CORE.

This is static validation only. It does not replace an actual browser lesson render, service-worker activation, or offline reload test.

## 6. The 880-image target and historical manifest discrepancy

The available draft file `docs/MARITIME-IMAGE-MANIFEST-DRAFT-2026-12-15.csv` contains:
- **885 data rows**, not 880.
- **885 distinct term labels**.
- **884 distinct target filenames**; `stop-work-authority.svg` is listed for both “stop work” and “stop-work authority”.
- Only **14** target filenames have a basename match in the current repository, all in `assets/terms/`.
- **871** target filenames have no matching raster basename in the repository.

The draft's target paths are filenames only, not full repository paths. Basename matches do not automatically prove the image is semantically suitable. A row-by-row reconciliation was created at `docs/OEA-MARITIME-IMAGE-MANIFEST-RECONCILIATION-2026-12-18.csv`. The original draft was preserved.

Therefore, this branch does **not** contain an authoritative, reconciled 880-item manifest. A prior 876-row count belongs to an earlier inventory snapshot and is superseded by the 885-row draft currently present; neither one proves the intended 880 source assets. Do not invent five IDs, assume the 885 rows equal the 880-image target, or count copies as new unique illustrations.

## 7. Remaining work before certifying the complete 880-image collection

1. Recover the authoritative 880-item source list or the original ZIP/source files, including the missing batch 1–12 materials and the intended four/five-item reconciliation between the older 876/885 inventories and the 880 target.
2. Reconcile each target by stable ID and source filename, including the 14 basename matches, without assuming semantic approval from filename alone.
3. Resolve the 20 REWORK items individually and the single HOLD separately; do not merge their states.
4. Complete technical review of the 73 visual candidates; keep the 570 low-resolution crops as reference-only unless a high-resolution source is recovered.
5. Run actual browser tests for representative terms across modules, verify no broken images, activate the new service worker, and reopen the course offline on supported mobile browsers.
6. Confirm the GitHub Pages workflow for the final audit commit before claiming the preview deployment is current.

## Protection and integrity

- All changes are confined to `image-inventory-audit-2026-12-15`.
- Production `main` remains untouched.
- Originals and byte-identical source copies are retained.
- No HOLD or REWORK asset was silently promoted.
- The three r33 vocabulary assignments remain approved and integrated.
