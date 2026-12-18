# OEA Listen Image and Instructor Routing Audit — 2026-12-18

## Scope
This pass routes the 640 vocabulary terms taught across 128 lessons (5 terms per lesson). The separate module-level vocabulary panels (15 items per module) are outside this 640-term route set and still require their own complete image assignment if they are to display a dedicated term image.

## Implemented
- Added 640 exact term-to-image routes in `js/oea-visual-map.js`.
- Every route points to the corresponding lesson folder under `assets/Términos/Modulo-XX/Leccion-XX/Vocabulary/`.
- Verified 640 distinct route keys and 640 distinct file paths; all 640 target files exist.
- Removed the automatic image insertion observer and inline-illustration renderer. Tapping a vocabulary word now reveals translation only; it does not insert an image.
- Term images are selected only for the term's `Listen` action.
- Non-term audio uses one of eight instructor illustrations selected from the spoken text plus lesson title/objective and section context.
- Updated `js/oea-scene-enhancer.js` so the image is displayed in the speaking bubble without cropping, only while the Listen bubble is active.
- Added all 640 term images to the service-worker cache. The 200 missing term-image cache entries were added.
- Removed 229 stale service-worker CORE paths that pointed to files absent from this branch.
- Retained the eight instructor images and updated their inventory.
- Removed nine generic scene photographs from `assets/assistant/instructores/`; they had no application-code references after contextual instructor routing was enabled.
- Updated the service-worker cache version to `oea-course-v4-term-listen-640-instructor-routing-r48-20261218`.

## Duplicate-content finding
The 640 lesson image files resolve to 582 distinct file contents. There are 51 exact duplicate-content groups affecting 109 term routes (58 extra duplicate assignments). The routes remain mapped so Listen does not show a missing image, but those duplicate visuals are not considered cleared. No replacement was made where this branch did not contain a verified, unique approved alternative. The unassigned/alternative image archive was preserved rather than deleting source material or guessing a replacement.

## Validation
The deployment workflow now checks:
- 640 term routes exist and are unique by term and path.
- All 640 mapped term image files exist and are included in the offline CORE cache.
- All eight instructor images exist and are included in the offline CORE cache.
- Module photos still match the 16 photos declared by the application.
- Every offline cache path exists.

## Branch safety
Changes are confined to `image-inventory-audit-2026-12-15`. The `main` branch was not modified.


## Deployment validation update
The workflow's route parser reads the generated map entries line-by-line so terms containing apostrophes remain valid. The legacy one-off transfer-postponement path assertion was removed; the workflow now validates the complete 640-route map and its offline-cache coverage directly.
