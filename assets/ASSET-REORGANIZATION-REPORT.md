# Asset reorganization — 2026-12-18

Branch: `image-inventory-audit-2026-12-15`

## Vocabulary placement
- Course terms read: 731 (640 lesson terms and 91 module-glossary terms).
- Existing exact images retained in their correct folders: 508.
- Additional images placed into their corresponding term folders: 219.
- Total course terms with an assigned image: 727 of 731.
- Still without a suitable image: 4.
  - Module 1 — Vocabulary-principal: conning position.
  - Module 1 — Vocabulary-principal: course recorder.
  - Module 1 — Vocabulary-principal: bridge wing.
  - Module 1 — Lesson 6: engine-room call.

## Module 1 principal vocabulary
Added separate images for **watch**, **handover**, **logbook** and **watch handover checklist**.
Kept direct matches for watchkeeping arrangement, standing order acknowledgement and steering mode selector. Lesson-level images for crew rank, crew complement, helm order, engine telegraph, rudder angle indicator and course alteration are in their corresponding lesson folders.
Three mismatched images (chart datum, crew-boat fendering and relative heading) were removed from the active term folders and preserved under `_ALTERNATIVAS/Modulo-01`.

## Source folder cleanup
- All 292 images previously inside `_PENDIENTE_DE_ASIGNAR/approved_terms`, `generated_batches` and `terms` were relocated: assigned visuals went to their term folders; unmatched or alternate assets were preserved under `_ALTERNATIVAS`.
- The loose duplicate images under `assets/generated_batches` and `assets/terms` were removed after confirming identical image blobs already existed in organized term folders (14 files).
- There are no images remaining inside directories named `approved_terms`, `generated_batches` or `terms`.
- 17 instructor/shipboard scene images are under `assets/assistant/instructores`.
- `assets/assistant/felicitaciones` currently contains one existing congratulations image: `encouragement.jpg`. No other congratulations-specific images were found in the repository.

## Course-data limitation
Modules 7–16 currently have no module-level `glossary` arrays in their course-data files. Their `Vocabulary-principal` folders are therefore present but cannot be populated from a missing glossary list. No terms were invented.

This is a structural placement and route-consistency pass. It does not claim that every image has been individually re-approved visually.
