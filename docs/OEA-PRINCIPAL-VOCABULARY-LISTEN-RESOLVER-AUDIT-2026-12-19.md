# OEA principal vocabulary image and Listen resolver audit — 2026-12-19

## Scope
- Repository: OFFSHORE-ENGLISH-ACADEMY-TEST
- Base: `image-inventory-audit-2026-12-15`
- Branch: `vocabulary-listen-resolver-guard-2026-12-19`
- Scope: 240 principal-vocabulary entries (16 modules × 15 terms).
- Lesson vocabulary image routes (640 entries) were not edited.

## Verified inventory state
All 16 principal-vocabulary folders contain an IMAGE-REGISTER.csv with 15 terms. The registers list all terms as MISSING, including modules 1–6 where raster images exist in the principal-vocabulary folders. This is a register/code synchronization defect.

Modules 7–16 have no raster image files in their own Vocabulary-principal folders in this branch. Their 150 register entries therefore cannot be considered locally integrated, even though the code contains some cross-folder candidate routes.

## Static resolver audit
A route can exist in the repository and still be semantically wrong. A route can also be present in the generic term map but be rejected by moduleGlossaryImage because it is outside the module folder or its filename does not match the term.

The resolver was changed conservatively: module glossary Listen now calls moduleGlossaryImage for every module index, rather than using termImage as a cross-module fallback for modules 7–16. This prevents a principal-vocabulary Listen button from silently displaying an unrelated image from another module or a lesson folder. It does not create missing assignments; unresolved terms will have no term image until a directly matching, reviewed mapping is added.

## Findings requiring visual review
- M1: existing local assets have visual/semantic concerns documented in the 2026-12-19 audit conversation; do not approve solely by filename.
- M2–M6: local assets exist, but registers are MISSING and individual semantic/style review is still required.
- M7–M16: 150 terms need reviewed principal-vocabulary image assignments or new assets. Alternative collections contain candidates, not automatic approvals.

## Safety constraints
- Do not alter the 640 lesson vocabulary routes.
- Do not delete source assets.
- Do not mark candidates approved based only on filenames, commit dates, or route existence.
- Verify visual semantics, modern merchant-marine/offshore style, source batch/date evidence, and actual Listen behavior before final approval.
- The resolver change is a guardrail, not a claim that all 240 terms now have images.

## Validation still required
1. Browser test every module-principal Listen control.
2. Confirm the displayed image remains stable on repeated taps and section changes.
3. Confirm the image is not displayed by default before Listen.
4. Build and run a full 240-row route/visual audit after candidate dispositions are approved.
5. Reconcile IMAGE-REGISTER.csv statuses with real assignments and actual test results.
## Follow-up correction — 2026-12-19
A second inspection found that the first guard still returned a generic override before checking its module path. This allowed a shared key such as `briefing` to resolve to a lesson asset in another module. The resolver has now been tightened: an explicit override is accepted only when its path begins with the current module's own `Vocabulary-principal/` folder. Otherwise it returns an empty path. This is a conservative safety guard, not proof of full coverage.

The change does not validate the visual content of any image and does not guarantee that every principal glossary term has a usable image. The module glossary is populated from each module's top-level `vocabulary` data; the runtime uses that module index when resolving Listen. A browser-level check is still required to verify actual image display, no default reveal, stable repeated playback, and absence of console/network errors.

## Full 240-term static route reconciliation — 2026-12-19

The 16 `course-dataN.js` files were parsed and compared with the current resolver maps and the complete Git tree for this branch. Each module contains 15 principal-vocabulary terms (240 total). The resolver's current module-local path check was applied to each term; a route was counted only when the selected candidate was inside that module's `Vocabulary-principal/` directory and the exact file exists in the branch tree.

| Module | Raster files in own principal folder | Existing module-local mapped paths | Terms without a usable module-local path |
|---:|---:|---:|---:|
| 1 | 16 | 5 | 10 |
| 2 | 15 | 0 | 15 |
| 3 | 15 | 2 | 13 |
| 4 | 15 | 0 | 15 |
| 5 | 15 | 1 | 14 |
| 6 | 15 | 2 | 13 |
| 7 | 0 | 0 | 15 |
| 8 | 0 | 0 | 15 |
| 9 | 0 | 0 | 15 |
| 10 | 0 | 0 | 15 |
| 11 | 0 | 0 | 15 |
| 12 | 0 | 0 | 15 |
| 13 | 0 | 0 | 15 |
| 14 | 0 | 0 | 15 |
| 15 | 0 | 0 | 15 |
| 16 | 0 | 0 | 15 |
| **Total** | **91** | **10** | **230** |

The 10 path-existence matches are:
- M1: `watch`, `handover`, `logbook`, `instruction`, `status`.
- M3: `platform`, `weather window`.
- M5: `daily report`.
- M6: `announcement`, `emergency`.

**Important:** these 10 are only path-existence matches, not visual approvals. Some are potentially semantically broad or mismatched (for example, `daily report` currently points to `goods-received-report.png`, and `announcement` points to `voice-evacuation-message.png`). They must remain pending visual review and must not be marked approved from this static audit alone.

The 230 unresolved terms include:
- 140 terms in M7–M16: their own principal-vocabulary folders contain no raster images at all.
- 90 terms in M1–M6 that lack a usable same-module path under the current strict resolver.

All 16 `IMAGE-REGISTER.csv` files were also fetched: each contains 15 term rows and all 240 rows remain `MISSING` with blank image paths. This confirms register/code/asset reconciliation has not yet been completed. The registers were deliberately not changed because the 10 path matches have not passed visual review and the remaining terms have no validated assignment.

## What this audit does and does not establish

- Establishes: exact term inventory, file-tree inventory, current resolver-map path matches, and register status across all 16 modules.
- Does not establish: visual semantic correctness, modern style compliance, image creation date/provenance, image duplication across different files, or browser Listen behavior.
- No images were added, removed, renamed or reassigned. No lesson vocabulary route was changed.
