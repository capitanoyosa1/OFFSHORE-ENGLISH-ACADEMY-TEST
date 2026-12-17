# OEA — 880-image completeness audit (baseline)
Date: 2026-12-17
Branch: `image-inventory-audit-2026-12-15`
Scope: repository-wide image inventory, all 640 course vocabulary routes, approved/pending batch registers, and service-worker paths.

## Executive result
**The 880-image set is not complete or fully integrated.** The audit found missing source batches, broken image routes, and a mismatch between the stated target count and the historical manifest. Do not publish a “complete” status yet.

## Repository image inventory
- Image files present in the branch tree: **797**.
- Unique binary image contents by Git blob SHA: **726**.
- Exact duplicate file copies: **71**. Most are the same approved PNG copied into `assets/approved_terms/` while the original remains in its generated-batch folder; they are duplicate storage paths, not 71 additional illustrations.
- Individual PNG crops in batches 13–38: **643** (25 each in batches 13–37; 18 in batch 38).
- Approved register: **449** unique file rows; all 449 source paths exist.
- Pending disposition ledger: **194** unique file rows.
- Approved and pending rows have **zero path overlap** and reconcile exactly to the 643 batch PNGs: 449 + 194 = 643.

The 797 image-file count includes the 643 batch PNGs plus supporting app/scene images, the recovered JPG set and approved copies. It is not equivalent to 797 unique vocabulary illustrations.

## Target-count discrepancy
The user is tracking **880 images**. Historical repository documentation also describes a target of **874 approved, unique maritime illustrations**. No single 880-row authoritative manifest was recovered in this branch. These target definitions must be reconciled before a final 880/880 claim.

For reference only:
- Against 880 file paths, 797 present means a numerical gap of **83 paths**.
- Against 880 unique binary images, 726 unique means a numerical gap of **154 unique images**.
- Against the historical 874-unique-illustration target, 726 unique means a numerical gap of **148 unique images**.

These are inventory comparisons, not a verified list of exactly which 83/148/154 images are missing. Supporting images and duplicate copies mean they cannot be treated as approved vocabulary coverage.

## Missing early source batches
The current branch contains no individual image folders for batches 1–12.
- Batches 1–6: only a text register describing **27 panels** across six original collages is available. The original collages are not present in the branch.
- Batches 7–12: no source files or reliable itemized register were recovered.
- The historical recovery report says the backup ZIP was kept outside the repository. A search of the available Library did not locate that ZIP or the six original collage files.

Therefore batches 1–12 cannot be visually audited or integrated from the currently accessible source material. Do not invent their filenames or count them as approved.

## Course vocabulary route audit
The 16 course-data files contain **640 unique vocabulary entries**. The effective (last-declaration-wins) image map was compared with the actual repository tree:

| Route status | Terms | Meaning |
|---|---:|---|
| Mapped path exists | **412** | The effective visual-map path resolves to a real repository file. |
| Broken map, exact-name asset exists | **35** | The term has a same-slug image in a batch folder, but the effective map still points to a missing path. These require a controlled path correction after disposition checks. |
| No existing exact-name asset | **193** | No exact filename asset was found; locate a semantically correct existing image or create/review a new one. |
| **Total** | **640** | |

Thus **228/640 course terms still have an unresolved route**. A matching filename alone is not visual approval, and a technical HOLD or REWORK item must not be exposed in the course merely to make the route count look complete.

The visual map contains 888 effective term keys and 887 distinct image target paths; **337 distinct target paths do not exist** in the repository. Some are legacy aliases outside the 640 current course terms, so they need a separate key-by-key reconciliation rather than bulk creation of empty placeholder files.

## Service worker and offline findings
- The service-worker CORE list previously contained nonexistent asset URLs that could cause `cache.addAll()` to reject installation.
- Those nonexistent CORE entries were removed and the cache name was advanced.
- The current CORE and OPTIONAL_SCENES lists contain **152 distinct image paths**, all of which exist in the branch tree (0 missing paths).
- Service-worker JavaScript syntax check: **PASS**.
- The service worker also caches successful image fetches dynamically. Images outside the 152-item initial cache are not guaranteed offline until they have been requested while online.
- This only verifies the path list and syntax. It does not prove a deployed browser has installed the worker, downloaded every mapped image, or reopened the app offline.

The service worker currently caches images on successful online fetch as well as the initial CORE set. Many valid mapped paths are not part of the initial CORE list; they are only available offline after being requested while online. A full offline test must exercise the complete course image set or an explicit module-download flow.

## Detailed machine-readable inventories
- `docs/OEA-FULL-IMAGE-FILE-INVENTORY-797-2026-12-17.csv` — every image file path, blob SHA, duplicate group, approval/pending status, map references and CORE-cache membership.
- `docs/OEA-640-COURSE-TERM-IMAGE-ROUTE-AUDIT-2026-12-17.csv` — one row per course vocabulary term with the effective map path, existence check, and exact-filename fallback.

## Required closure sequence
1. Recover the original backup ZIP/collages or the original itemized register for batches 1–12; inspect those sources before assigning dispositions.
2. Resolve the 35 exact-name broken routes, respecting each image's approval/HOLD/REWORK state.
3. Resolve the other 193 course terms by finding a semantically correct existing image or producing a new one; do not use generic scene substitutions as exact vocabulary art.
4. Reconcile all 887 effective visual-map target paths, including non-course aliases, and remove or replace every nonexistent reference.
5. Reconcile the 880 target against the historical 874 unique illustration manifest and create one authoritative 880-row inventory with stable IDs and one disposition per image.
6. Run browser, Android/iOS, first-install, module-download and offline-reopen checks before marking any item fully integrated.

## Protection and status
- All work remains on `image-inventory-audit-2026-12-15`.
- `main` was not modified.
- This report is a baseline audit, not an approval of the remaining items and not a declaration that 880 images are integrated.
