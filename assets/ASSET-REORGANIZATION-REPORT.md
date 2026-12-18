# Asset reorganization — 2026-12-18

Branch: `image-inventory-audit-2026-12-15`

## Vocabulary placement
- Course terms read: 731 (640 lesson terms and 91 module glossary terms).
- Existing exact images retained: 508.
- Additional mapped images placed: 220.
- Contextual aliases added: 11.
- Still unresolved after removing mismatched candidates and adding exact assets: 5 (conning position, outstanding item, course recorder, bridge wing, engine-room call).
- Module 1, lesson Vocabulary-principal: conning position
- Module 1, lesson 3: outstanding item
- Module 4, lesson 5: manufacturer's part number

## Module 1 principal vocabulary
Added separate visual assets for watch, handover, logbook and watch handover checklist.
Corrected direct routes for watchkeeping arrangement, standing order acknowledgement, steering mode selector, crew rank, crew complement, helm order, engine telegraph and rudder angle indicator.

## Source folder cleanup
- Pending source images moved out of approved_terms/generated_batches/terms collections: 292.
- Alternative or unmatched images preserved under `_ALTERNATIVAS` instead of being falsely assigned.
- Verified duplicate loose images removed from assets/approved_terms, assets/generated_batches and assets/terms: 14.
- Instructor assets remain under `assets/assistant/instructores`.

Modules 7–16 currently have no module-level `glossary` arrays in their course-data files; no module glossary terms were invented.

This is a file-placement and route-consistency pass, not a claim that every image has been individually re-approved visually. 

## Final correspondence correction
- Removed three clearly mismatched Module 1 principal images (chart datum → course recorder, crew-boat fendering → bridge wing, relative heading → engine-room call) from active term folders; preserved them under `_ALTERNATIVAS/Modulo-01`.
- Added the exact manufacturer’s part number image to Module 4, Lesson 5.
- Replaced two conversational phrase visuals with their exact phrase images in Module 14, Lesson 7.
- Replaced the Module 1 course alteration candidate with the wheel-over calculation visual.
