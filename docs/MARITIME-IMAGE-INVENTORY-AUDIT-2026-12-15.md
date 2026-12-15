# Maritime image inventory audit — 15 December 2026

Repository: capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST
Source branch: v4-preview-staging-2026-12-12
Audit branch: image-inventory-audit-2026-12-15

## Verified course inventory
- 16 course data files were inspected: 16 modules and 128 lessons.
- The lessons contain 640 vocabulary entries, all 640 unique.
- Three course vocabulary entries are not mapped as exact keys in the course visual map: "manufacturer's part number", "I didn't catch the last part.", and "that's a good point." The latter two are communication phrases, not concrete maritime objects; they should not be forced into object illustrations.

## Corrected visual-map inventory
A second line-by-line parse of the actual `js/oea-visual-map.js` file found that the earlier 876-entry count was incorrect. The current file contains:
- 888 term-to-file declarations in the source text.
- 885 distinct normalized term keys after removing three repeated declarations.
- 884 distinct target filenames.
- One target filename is assigned to two different concepts: `stop-work-authority.svg` is used by both "stop work" and "stop-work authority".
- Three repeated declarations are exact duplicates: "manufacturer's part number", "I didn't catch the last part.", and "That's a good point." (case/punctuation variants occur in the map).
- The `assets/terms` directory contains 15 files total, including the photo attribution CSV; only 14 are image files, all JPG photographs. There are no finished SVG illustrations in that directory.
- Therefore, 870 of the 884 distinct mapped target paths are not currently present as image files in `assets/terms`. This is a path-existence count, not a visual-quality assessment.

## SMCP glossary cross-check
The SMCP PDF supplied in the user's Library was checked through its glossary, including the glossary's continuation and VTS special terms. A direct normalized-name comparison against the current map found 16 exact glossary-to-map overlaps:
- Assembly station
- Briefing
- Check (mapped as worksite-check)
- Damage control team
- Urgency traffic
- ETA
- ETD
- General emergency alarm
- Lifeboat station
- Muster list
- Proceed
- PA system
- Standing orders
- Underway
- VHF
- Fairway speed

This is a strict name-match count, not a claim that the map contains only 16 SMCP-related concepts. Synonyms, inflected forms, and course-specific paraphrases still require manual semantic review. Conversely, a similar-sounding key is not accepted as an SMCP match without checking the official definition.

## Acceptance rules
1. Do not count a placeholder SVG or an unverified existing photograph as a finished illustration.
2. Each approved asset must depict the exact maritime meaning of its assigned term, not merely a related ship scene.
3. One unique image per approved concept; no reuse of the same image for different terms.
4. Use the agreed semi-realistic anime visual language and consistent art direction.
5. Confirm technical meaning against the user's SMCP reference and course context before finalizing.
6. Preserve source/licensing records for any externally sourced reference image.
7. Test all image paths in the PWA before calling a batch complete.

## Current status
This is an inventory and semantic cross-check only. No new images were generated or imported in this commit. The requested final target remains 874 approved, unique maritime illustrations. The current map has 885 distinct normalized keys, so it must be reconciled against the course and SMCP scope before selecting the final 874. Do not arbitrarily delete 11 keys simply to force the count.

## Next work
- Review all map concepts against the SMCP glossary and the 640 lesson vocabulary.
- Separate concrete maritime terms suitable for an illustration from abstract concepts, grammar items, and conversational phrases.
- Resolve the duplicated target filename and repeated declarations.
- Approve an exact 874-concept manifest with definitions and image briefs.
- Produce and validate individual illustrations in batches, then import them into this staging branch.
