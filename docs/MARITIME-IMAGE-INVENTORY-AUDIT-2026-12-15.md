# Maritime image inventory audit — 15 December 2026

Repository: capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST
Source branch: v4-preview-staging-2026-12-12
Audit branch: image-inventory-audit-2026-12-15

## Verified findings
- 16 course data files were inspected: 16 modules and 128 lessons.
- The lessons contain 640 vocabulary entries, all 640 unique.
- The visual map contains 876 unique term-to-file entries.
- 637 course vocabulary terms match a key in the visual map.
- Three course vocabulary entries are not mapped: "manufacturer's part number", "I didn't catch the last part.", and "that's a good point."
- The assets/terms directory contains 15 files total, including its attribution CSV; only 14 are image binaries.
- Only 14 of the 876 mapped target filenames exist in assets/terms; 862 mapped target filenames are missing.
- One mapped target filename is assigned to two different terms: stop-work-authority.svg.

## Acceptance rules
1. Do not count a placeholder SVG or an unverified existing photograph as a finished illustration.
2. Each approved asset must depict the exact maritime meaning of its assigned term, not merely a related ship scene.
3. One unique image per term; no reuse of the same image for different terms.
4. Use the agreed semi-realistic anime visual language and consistent art direction.
5. Confirm technical meaning against the user's SMCP reference and course context before finalizing.
6. Preserve source/licensing records for any externally sourced reference image.
7. Test all image paths in the PWA before calling a batch complete.

## Current status
This is an inventory audit only. No new images were generated or imported in this commit. The requested final target remains 874 approved, unique maritime illustrations. The existing 876-entry visual map must be reconciled to that approved 874-term scope before assets are produced; do not arbitrarily delete two terms just to force the count.

## Next work
- Review the 876 visual-map entries against the SMCP and the 640 lesson vocabulary.
- Resolve the three unmapped course entries and the duplicated target filename.
- Approve an exact 874-term manifest.
- Produce and validate image batches, then import them into this staging branch.
