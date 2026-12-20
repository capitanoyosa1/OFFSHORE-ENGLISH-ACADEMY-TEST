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
