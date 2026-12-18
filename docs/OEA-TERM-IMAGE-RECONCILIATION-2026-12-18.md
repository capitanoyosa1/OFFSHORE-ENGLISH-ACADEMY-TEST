# OEA — authoritative course-term image reconciliation

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Reconstructed course scope

The current 16 course-data files contain:
- 128 lessons × 5 vocabulary entries = **640 lesson vocabulary entries**.
- **91** additional module glossary entries.
- **731** unique term records in the reconstructed scope.

The earlier 880-entry summary is not reproduced by the current course files. The remaining 149 historical records are not itemized in the current source files/reports inspected. This audit does not invent missing terms.

## Current reconciled assignment state

The item-level CSV has been rebuilt from the current course-data rows, effective `TERM_IMAGES` declarations, Git tree, current approval register and service-worker CORE list.

| Status | Count |
|---|---:|
| Existing approved image, working path, included in offline CORE | **602** |
| No current approved map key | **129** |
| Broken mapped path | **0** |
| Mapped route not approved / on HOLD / REWORK | **0** |
| **Total unique records** | **731** |

The prior CSV reported 496 approved assignments and 231 terms without a key. Review of the JavaScript source found **184 mapping lines (143 unique normalized keys) misplaced inside the `meaningObserver` callback instead of the `TERM_IMAGES` object**, making the file syntactically invalid and those mappings inactive. They were restored to `TERM_IMAGES`; 83 of the restored keys correspond to current course terms and 60 are legacy aliases. After excluding six ineligible routes, completing 16 new approved assignments plus one improved match, and then adding nine further approved assignments, the current verified approved assignment count is 602.

## Six routes removed from course mapping

These routes were removed from `js/oea-visual-map.js` and their image files removed from service-worker CORE. No original binaries were deleted.

**Not listed as approved in the current master register:**
- `crew rank` → `assets/terms/crew-rank-officers.jpg`
- `rudder angle indicator` → `assets/terms/rudder-angle-indicator-passenger-ship.jpg`
- `engine telegraph` → `assets/terms/engine-telegraph-photo.jpg`
- `wheelhouse` → `assets/terms/watch-merchant-bridge.jpg`

**Reopened as REWORK_PENDING:**
- `service due date` → `assets/approved_terms/service-due-date.png` (permanent Spanish translation embedded).
- `rest hour record` → `assets/approved_terms/rest-hour-record.png` (unrelated project-status stamp embedded).

`squat effect` remains REWORK_PENDING and has no active course map route.

## Current approval-register state

The itemized master register contains **645 rows**:
- **621 APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION**
- **23 REWORK_PENDING**
- **1 HOLD_OWNER_CONFIRMATION**

The 20 individually reviewed unapproved candidates remain REWORK_PENDING and are not promoted. The separate HOLD for `professional-reference.png` remains excluded pending owner confirmation.

## Reuse and unused approved repertoire

The 602 approved term assignments currently use **510 unique image paths**. This means **92 term assignments reuse an image path already assigned to another term** (80 repeated-path groups). Both latest passes avoided adding repeated paths.

There are **111 approved register paths** not currently used by the 731 course-term records. These are potential candidates for the next assignment pass, but each proposed match must be semantically appropriate and must not be a HOLD or REWORK asset.

## Offline and integrity checks

- All 602 currently assigned approved image paths exist in the Git tree.
- All 602 are included in service-worker CORE.
- No broken paths remain among the 731 current course terms.
- Service-worker cache version: `oea-course-v4-full-image-audit-r27-20261218`.
- The phrase terms `I didn't catch the last part.` and `That's a good point.` remain mapped to their approved existing illustrations.
- The malformed trailing map insertion was removed; the phrase mappings remain in the `TERM_IMAGES` object.
- Work remains on the TEST branch; production `main` was not modified.
- These are static repository checks. Browser rendering, PWA installation and real offline reopening on Android/iOS remain untested.

## Next work

Continue with the 129 terms lacking an approved map key. Match only unused approved assets with a clear, recognizable visual relationship. Do not force an association when the image is too narrow, misleading or already assigned elsewhere. Keep REWORK and HOLD separate, and create new artwork only for terms with no suitable approved image.


## Approved-image assignment pass — 2026-12-18 (r27)

Sixteen previously unmapped course terms received one unused approved image each, and one existing duplicate assignment was improved with a more specific unused image. All 17 paths were verified as present, approved in the master register and already included in service-worker CORE. No new artwork was generated and no image path was reused by this pass.

New assignments: `current direction`, `crew competency record`, `worksite boundary`, `function test`, `weather assessment`, `voice evacuation message`, `emergency contact point`, `crew response team`, `contamination control`, `damaged insulation`, `deck loading plan`, `material requisition`, `consignment tracking`, `temporary access boundary`, `announcement priority`, and `bearing housing`.

Improved match: `appraisal record` now uses the approved `performance-evidence.png` illustration rather than sharing the competency-matrix illustration.

Updated result after the second r27 pass: **602 assigned approved images; 129 terms still without an approved map key; 0 broken course-term paths; 0 mapped unapproved routes.**


## Second approved-image assignment pass — 2026-12-18 (r27)

Nine further terms were assigned distinct, unused approved images: `cargo acceptance`, `transfer authorisation`, `connection integrity`, `offshore installation`, `document revision`, `emergency communication failure`, `conning command`, `watch alarm` and `hand signal`. All nine files were verified present, approved and already in service-worker CORE. No image path was reused.

Current total: **602 approved mapped terms; 129 terms without an approved map key; 510 unique image paths; 92 repeated uses across 80 groups**. The 129 pending terms remain open for further approved-asset matching or new artwork where no suitable image exists.


## Assignment pass r28 — 2026-12-18

Four terms were assigned distinct, unused approved assets: `deficient lighting` → `emergency-lighting.png`; `hose assembly certificate` → `hose-pressure-certificate.png`; `cargo manifest discrepancy` → `cargo-delivery-discrepancy.png`; `requisition approval` → `shore-office-approval.png`. The two assets not previously in service-worker CORE were added to precache. Current totals: **606/731 assigned**, **125 without approved map keys**, **0 broken paths**, **0 active unapproved routes**, **512 unique paths**, and **94 repeated uses**. Static verification only; browser rendering and offline reopening remain pending.


The r28 preview deployment succeeded (GitHub Actions run `50300711026`, run 879). The preview is published at https://capitanoyosa1.github.io/OFFSHORE-ENGLISH-ACADEMY-TEST/ . Static workflow validation passed; browser rendering and real offline reopening have not yet been tested.


## Assignment pass r29 — 2026-12-18

Thirteen distinct unused approved images were assigned to 13 terms and were already present in CORE. The reconciliation now reports **619/731 assigned**, **112 pending**, **0 broken paths**, **0 active unapproved routes**, **525 unique image paths**, and **94 repeated uses**. No artwork was generated in this pass; unresolved terms still require suitable artwork or approved candidates.


## Assignment pass r30 — 2026-12-18

Six further terms received distinct approved images already in CORE. Current totals: **625/731 assigned**, **106 pending**, **0 broken paths**, **0 active unapproved routes**, **531 unique paths**, **94 repeated uses**. Terms without suitable approved visuals remain pending rather than being given misleading substitutes.


Service-worker cache version updated to `oea-course-v4-full-image-audit-r30-20261218` to deliver the latest map changes to existing installations. `js/oea-visual-map.js` is included in CORE.
