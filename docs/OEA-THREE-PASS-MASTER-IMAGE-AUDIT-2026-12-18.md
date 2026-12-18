# OFFSHORE ENGLISH ACADEMY — three-pass master image audit
Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`
Production `main`: unchanged

## Executive conclusion

The previous counts were mixing different scopes: current course terms, legacy inventory rows, image files, candidate crops, review packages, approval-register rows, and repeated copies of the same files.

The best current, non-overlapping snapshot is:

- **731 current course-term records**: all 731 have a current visual-map route; all 731 route files exist and are included in the service-worker CORE.
- Those 731 term records use **666 distinct image paths**. There are **65 repeated term assignments** across 55 shared-path groups; this is not 731 different images.
- Of the 666 active paths, **646 are recorded as approved** in the master register and **20 are missing from the master register**. All 20 files exist and are cached; this is a register/reconciliation gap, not a broken-file count.
- The current master register has **670 unique, existing paths**: 660 approved, 9 REWORK and 1 HOLD.
- Reconciling the current master register against the 194-row legacy ledger produces **14 unique active REWORK files plus 1 separate HOLD**. This is the current deduplicated work queue; do not use the old 29/33 count.
- The historical inventory file has **876 rows, not 880**. It is not the current course-term list and cannot certify an 880-image target.

The full current term-by-term route audit is in `OEA-731-TERM-THREE-PASS-ROUTE-AUDIT-2026-12-18.csv`. The deduplicated pending list is in `OEA-14-CURRENT-UNIQUE-REWORK-PLUS-HOLD-2026-12-18.csv`.

---

## Audit 1 — scope, provenance and source-package reconciliation

### 1.1 Current course scope versus historical inventories

| Source | Rows/items | What it actually represents | Treatment |
|---|---:|---|---|
| Current term reconciliation | 731 | 640 lesson-vocabulary records plus 91 glossary records | Current term scope |
| Older coverage matrix | 768 | 640 vocabulary rows plus 128 lesson-image slots; its statuses are all PENDING | Historical snapshot; re-audit lesson slots separately |
| Historical maritime image inventory | 876 | IDs 1–876; 862 marked MISSING_ASSET and 14 EXISTING_REVIEW_REQUIRED | Legacy inventory, not current course scope |
| Claimed 880-image total | 880 | No authoritative itemized 880-row manifest recovered | Unverified; do not certify |

The 876 historical inventory has 638 terms in common with the current 731-term reconciliation. It contains 238 historical-only terms, while 93 current terms do not appear in that historical inventory. Therefore, the 876 rows cannot be added to the current 731 terms.

If the older 128 lesson-image slots are still required, 731 term placements plus 128 lesson placements would be 859 explicit placements. The remaining 21 needed to reach 880 have no recovered itemized source list. IDs 877–880 are absent from the 876-row historical inventory.

### 1.2 The 643-image source set (batches 13–38)

- 643 separate PNGs: batches 13–37 contain 25 each; batch 38 contains 18.
- The 643 PNGs have unique SHA-256 hashes in the source audit and all 643 exact paths are present in the current TEST tree.
- The 92 MB backup contains those same 643 PNGs plus 35 contact-sheet/preview JPGs (678 image files in that backup total). Those 35 JPGs are review material, not 35 additional term assets.
- The four split archive parts concatenate to the same 643-image master ZIP. The four nested batch packages and the 26 individual batch ZIPs are alternate containers/copies of the same set, not additive image counts.
- Current QA classification: 570 are “KEEP AS LOW-RES REFERENCE; do not delete; not approved as high-resolution master”; 73 are “APPROVED AS VISUAL CANDIDATE; technical validation still required.”
- Exact path comparison against the current master register: 379 of the 643 are registered (372 approved, 7 REWORK); 264 are not represented by an exact path in the master register.
- “Approved for didactic visual use” and “approved as a high-resolution technical master” are different decisions. Do not collapse those two standards.

An older individual-QA CSV labels the 643 set as 488 REWORK and 155 subject-matter checks. That was a contact-sheet/style-screening snapshot under earlier stricter criteria. It conflicts with the later QA register and subsequent per-image approvals, so it is not the current pending count.

### 1.3 Early-batch and recovered source packages

- `OEA_separacion_laminas_disponibles.zip` and `OEA_revision_corregida_sin_sobrescrituras.zip` contain the same 240 image binaries. The batch-01 and batch-05 ZIPs are subsets of those same files. Do not count these as 480 or add the subsets again.
- The 240-file set covers batch folders 01–08; it does not provide a complete, authoritative source set for batches 09–12. A perceptual-hash screen found 13 near-duplicate visual-signature pairs inside the 240 entries (approximately 227 distinct signatures by that heuristic; this is not a semantic approval).
- `OEA_6_tandas_27_paneles_2026-12-14.zip` contains 27 separated JPEG crops linked to six source collages T01–T06. The original full collages are not included in that ZIP. These 27 crops remain unreviewed; they are not approved or mapped in bulk.
- `OEA_recortes_individuales_27_paneles_y_17_preferidos.zip` contains 44 files, but a perceptual-hash screen finds about 20 visual signatures (24 near-duplicate copies within that package). Do not count 44 as 44 confirmed unique concepts.
- No complete, authoritative source package for batches 09–12 was recovered in this pass.

### 1.4 The “157” image inventory and 45-term OCR recovery

- `OEA-157-IMAGE-INVENTORY.csv` actually has **158 rows**, indexed 000–157, with 158 unique SHA-256 values. Its filename is off by one.
- The separate OCR run processed only **67 of the 158** indexed images; 91 were not processed.
- The OCR recovery scope names 45 target terms. Its disposition is 17 individual visual candidates, 15 OCR-only/not staged, and 13 with no confirmed image. OCR text matches are candidates, not approvals.
- The ZIP called `OEA-IMAGE-AUDIT-PACKAGE-2026-12-17.zip` contains four collage JPGs plus a contact sheet and inventory/review files; it does **not** contain 158 individual PNGs as one older README suggested. The 158 rows are in the separate inventory metadata.
- The 13-image “ready” ZIP and 13-image visual-QA ZIP contain the same 13 exact binaries. The 32-staging ZIP contains 17 image files total, including those same 13 plus four more. Thus this is **17 unique staged image binaries**, not 13 + 13 + 17, and the “32” in the filename is not the image count.
- The 45-term OCR queue overlaps the legacy REWORK work and is not 45 additional current pending terms.

### 1.5 Other package deduplication

- The 33-image package contains 33 PNGs and all 33 are now present in the TEST tree. Its queue records 23 NEW_UPLOAD assignments and 10 APPROVED_EXISTING assignments.
- The 16-image ZIP contains 15 exact binaries already in the 33-image ZIP; it is not 16 additional images.
- The separate 17-approved-image ZIP has six term names in common with the 33-image package, but those six are different binaries/alternate visuals. They are concept-level overlaps, not exact file duplicates.
- The 30 JPG package for batches 35–38 is already in GitHub. All 30 files are present, registered, mapped and cached. Comparing the 30 JPGs with the 30 source PNG candidates finds 13 perceptual matches and 17 that do not match; do not count the 30 JPGs plus 30 source PNGs as 60 independent visual scenes.
- A 12-ZIP candidate/recovery subset contained 98 image entries but only 79 unique exact binaries after removing 19 duplicate entries. This is a package deduplication count, not 79 pending terms or 79 approvals.

---

## Audit 2 — current TEST repository, visual map and offline path integrity

### 2.1 Repository image inventory

- 1,021 raster image paths under `assets/`.
- 800 unique binary contents by Git blob SHA.
- 220 exact duplicate-blob groups, representing 221 extra paths.
- Duplicate paths were retained; no image was deleted during this audit.
- These counts include module photos, UI/cover images, candidate assets, approved assets and repeated copies. They are not 1,021 approved vocabulary illustrations.

### 2.2 Current 731-term route audit

The current visual map was re-read and normalized against all 731 term records. Each current route was checked against the Git tree and service-worker CORE.

| Check | Result |
|---|---:|
| Current term records | 731 |
| Terms with a visual-map route | 731 |
| Route files present in Git tree | 731 |
| Route files in service-worker CORE | 731 |
| Distinct active image paths | 666 |
| Reused term assignments | 65 |
| Shared-path groups | 55 |
| Active paths in approved master register | 646 |
| Active paths missing from master register | 20 |
| Missing image paths / missing CORE paths | 0 / 0 |

The previous 731-row reconciliation CSV was a stale snapshot (637 distinct paths). The new `OEA-731-TERM-THREE-PASS-ROUTE-AUDIT-2026-12-18.csv` records the effective current map path, existence, cache status, register status, reuse count and Git blob SHA for each term.

### 2.3 Twenty active paths absent from the master register

All 20 files exist and are cached; they are not broken links. They need exact-path registration and approval reconciliation:

**Existing/33-queue routes (8):**
- `assets/generated_batches/crew-complement.jpg`
- `assets/generated_batches/wind-gust.jpg`
- `assets/generated_batches/isolation-tag.jpg`
- `assets/generated_batches/hydraulic-accumulator.jpg`
- `assets/generated_batches/purchase-order.jpg`
- `assets/generated_batches/career-progression.jpg`
- `assets/generated_batches/OEA_batch30_25_separadas/command-endorsement.png`
- `assets/generated_batches/OEA_batch36_25_separadas/status-update-interval.png`

**R32 batch-39 routes (11):**
- `commercial-terms.jpg`
- `incoterms.jpg`
- `customs-declaration.jpg`
- `purchase-requisition-number.jpg`
- `supplier-confirmation.jpg`
- `warehouse-collection.jpg`
- `delivery-shortfall.jpg`
- `urgent-procurement.jpg`
- `vendor-evaluation.jpg`
- `portable-megaphone.jpg`
- `tensioning-lever.jpg`

All 11 R32 files are in `assets/generated_batches/OEA_batch39_25_separadas/`, and their map/CORE routes exist. The R32 manifest says they were individually visually reviewed and integrated, but the master approval register was not updated with those 11 exact paths.

**One additional 33-queue route:**
- `assets/generated_batches/transport-arrangement.png`

The two 33-package source candidates `designated-work-leader.png` and `sign-on-record.png` remain REWORK; their course terms currently route to approved fallback visuals (`emergency-team-leader.png` and `crew-transfer-manifest.png`). They are not counted as broken term routes.

### 2.4 Master register reconciliation

The current master register has 670 rows, 670 unique paths, and all 670 paths exist:
- 660 `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`
- 9 `REWORK_PENDING`
- 1 `HOLD_OWNER_CONFIRMATION`

Of the 660 approved register paths, 646 are currently used by the 731-term map and 14 are not currently used by those term routes. Conversely, 20 active map paths are not yet in the register. This is why “731 terms assigned” and “660 approved register rows” are not interchangeable counts.

The 30 recovered-batches-35–38 JPGs are each present, registered, mapped and cached. The 11 R32 images are present, mapped and cached but not registered. The 33 queue is fully assigned (23 new-upload assignments, 10 existing-image assignments), and all 33 package files are present; its exact register gaps are listed above.

---

## Audit 3 — current pending work, candidates and status deduplication

### 3.1 Current unique REWORK count

The current 194-row normalized ledger contains:
- 160 APPROVED
- 7 SUPERSEDED_BY_APPROVED_DERIVATIVE
- 26 REWORK_PENDING
- 1 HOLD_OWNER_CONFIRMATION

Of the 26 legacy-ledger REWORK filenames:
- 15 now have an approved status in the current master register.
- 6 remain REWORK in both the ledger and current master register.
- 5 remain REWORK in the ledger but are absent from the current master register.

The current master register has 9 REWORK rows: 6 overlap the ledger and 3 are master-only additions. Therefore the deduplicated union is **14 unique active REWORK files**, not 26, 29 or 33. The separate HOLD is `professional-reference.png`.

The seven superseded ledger entries are present as approved in the current master register and are not pending. The three reopened draft QA notes for Squat Effect, Service Due Date and Rest-Hour Record are older candidate-only notes; the current master register contains approved replacement assets for those three terms, so they are not current REWORK.

### 3.2 The 14 current REWORK files

1. `inspection-close-out.png`
2. `inspection-due-list.png`
3. `message-acknowledgement.png`
4. `crane-slew-limit.png`
5. `emergency-response-party.png`
6. `shipboard-pollution-response-plan.png`
7. `emergency-contact-list.png`
8. `designated-work-leader.png`
9. `sign-on-record.png`
10. `sound-signal-interval.png`
11. `appraisal-record.png`
12. `career-progression.png`
13. `command-endorsement.png`
14. `urgency-message.png`

The separate HOLD is `professional-reference.png`. Do not merge HOLD into REWORK.

The old `OEA-29-LEGACY-REWORK-RECONCILIATION` report says 29 legacy REWORK rows; the current 194-row ledger now contains 26. The old 29 count is stale and must not be used as the live total.

### 3.3 Corrected candidate-file counts

The 13-image ready package, 13-image visual-QA package and 32-staging package are not additive: the two 13-image packages contain the same 13 exact binaries, and those 13 are included in the 17 images in 32 staging. Thus the 32-staging set has 17 unique image files, not 32.

Across the recovered direct REWORK/correction packages, 20 unique candidate image files were found for 14 target concepts:
- V2/V3 combined: 7 unique files (six exact binaries repeated between V2 and V3).
- REWORK derivatives: 3.
- Batch-36 REWORK candidates: 3.
- Three reopened final candidates: 3.
- Three visual-revision candidates: 3.
- Inspection Close-Out integration package: 1.

These are candidate versions, not 20 outstanding terms and not 20 approved images. They provide direct candidate material for five of the current 14 REWORK terms: Inspection Due List, Inspection Close-Out, Crane Slew Limit, Emergency Contact List and Emergency Response Party. The other nine current REWORK terms have no verified standalone replacement in the recovered direct-candidate packages; OCR-only matches are not treated as standalone images.

The broader 12-ZIP candidate/recovery subset contains 98 image entries and 79 unique exact binaries after removing 19 exact duplicate copies. Many are approved recovery assets, alternate versions or new-term candidates, not current REWORK.

### 3.4 OCR and source-candidate queues are not additional pending totals

The 45-term OCR recovery set is a historical candidate search over the 158-image inventory. It has 17 staged visual candidates, 15 OCR-only candidates and 13 terms with no confirmed image. It is incomplete because OCR processed only 67/158 source images. The 45 rows overlap historical REWORK and later approvals; do not add 45 to the current 14.

The older 640-route audit, 768-row coverage matrix, 35-broken-route report, 23-entry master REWORK plan and 29-entry legacy REWORK report are historical snapshots. They must not be added to the current counts.

---

## Final count without double counting

| Work category | Current count | Meaning |
|---|---:|---|
| Current course terms assigned | 731 / 731 | Route exists and is cached |
| Distinct active term-map image paths | 666 | 65 assignments reuse paths |
| Active paths needing master-register reconciliation | 20 | Files exist; exact register rows missing |
| Unique current REWORK files | 14 | Deduplicated across current register and legacy ledger |
| Separate HOLD | 1 | Owner confirmation or fictional replacement |
| Lesson-image slots in old matrix | 128 | Separate scope; not yet validated against current implementation |
| Historical inventory | 876 rows | Legacy list; not the current 731-term scope |
| Claimed 880 target | Unverified | No authoritative 880-row manifest |

Do not sum the categories above: the 20 register gaps overlap two REWORK terms, and the 128 lesson-image slots are a separate historical scope.

## Required next sequence

1. Reconcile the 20 active map paths into the master register, after exact image-level review; do not auto-approve by filename.
2. Resolve the 14 unique REWORK files and the separate HOLD; keep one row per filename and link candidate versions instead of creating duplicate work items.
3. Recover or formally retire the missing batches 09–12 source scope and produce an authoritative, itemized image target list. Do not call it 880 until 880 unique IDs are documented.
4. Reconcile the 128 lesson-image slots against the current course implementation.
5. Perform actual browser rendering and offline reopen tests on Android/Chrome. Static route and CORE checks are passed; runtime rendering/cache activation is not yet certified.

No production `main` changes were made. No original images were deleted or overwritten.
