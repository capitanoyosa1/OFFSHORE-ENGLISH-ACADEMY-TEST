# OEA — authoritative course-term image reconciliation

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Reconstructed course scope

The current 16 course-data files contain:
- 128 lessons × 5 vocabulary entries = **640 lesson vocabulary entries**.
- **91** additional module glossary entries.
- **731** unique term records in the reconstructed scope.

The earlier assignment-pass note claims 880 course vocabulary entries. The current 16 source files do not reproduce that total; the remaining 149 records are not itemized in the files/reports inspected. This audit does not invent missing terms.

## Reconciled assignment state

| Status | Count |
|---|---:|
| Existing approved image, working path, included in offline CORE | **496** |
| No exact visual-map key | **231** |
| Existing route not listed as approved in the master register | **4** |
| Broken mapped path | **0** |
| Approved path missing from offline CORE | **0** |
| **Total unique records** | **731** |

The four routes not approved in the current master register are:
- `crew rank` → `assets/terms/crew-rank-officers.jpg`
- `rudder angle indicator` → `assets/terms/rudder-angle-indicator-passenger-ship.jpg`
- `engine telegraph` → `assets/terms/engine-telegraph-photo.jpg`
- `wheelhouse` → `assets/terms/watch-merchant-bridge.jpg`

These files exist and are cached, but are not in the current approved register. They remain unresolved and were not promoted.

## Safe assignments completed

Since the initial inventory, **60 additional terms** have been assigned approved, existing, offline-cached visuals. These were selected from the master register using direct term matches or clear maritime-context visual associations; no HOLD/REWORK assets were used. The assignments are recorded individually in the CSV.

Two exact approved register matches from the initial pass are also mapped:
- `I didn't catch the last part.` → `assets/generated_batches/OEA_batch27_25_separadas/i-didnt-catch-the-last-part.png`
- `That's a good point.` → `assets/generated_batches/OEA_batch27_25_separadas/thats-a-good-point.png`

Both assets were already approved, present in the Git tree and in service-worker CORE. No new artwork or cache entry was needed.

## Reconciliation of the historical 94

The historical summary of 78 missing keys, 11 broken paths and 5 unapproved images is not reproducible against the current 731 source records. Current static verification finds 291 no-key records and four mapped routes without approval, with zero broken paths. The 94-item manifest itself was not found. Therefore the historic 94 cannot be declared closed, and the count must not be mixed with this current source-derived inventory.

## Integrity

- Course terms were extracted from all 16 current course-data files.
- Map keys were parsed as complete quoted source lines to preserve apostrophes in phrase terms.
- Image paths were compared against the recursive Git tree.
- Approval was compared against the master approved-asset register.
- Offline cache inclusion was checked against service-worker CORE.
- Work remains on TEST branch; production `main` was not modified.
- Static checks do not replace browser rendering or an actual offline installation/reopen test.
- Current status was recalculated from the updated item-level CSV after the 60 additional assignments.

Item-level detail: `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.csv`.
