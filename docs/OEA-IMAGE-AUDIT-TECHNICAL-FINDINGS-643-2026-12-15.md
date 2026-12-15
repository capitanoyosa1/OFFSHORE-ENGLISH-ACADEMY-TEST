# OEA image audit — individual inventory and technical findings (15 Dec 2026)

## Review performed
The seven contact sheets were visually reviewed against the individual filenames for all 643 PNG candidates in batches 13–38. The thumbnails predominantly show maritime/offshore equipment, vessel operations, bridge/DP systems, safety procedures, documents, crew communication, and shipboard life. Educational panels, checklists, screen mock-ups, and labels were not treated as defects by themselves.

## Findings
- 643/643 PNG files are present and open successfully; no corrupt PNG was detected.
- All files are RGB PNG.
- Dimensions are approximately 301 × 199 px for 625 files and approximately 274–275 px square for 18 files. These are low-resolution crops from contact sheets, not original high-resolution artwork.
- No exact perceptual-hash duplicates were detected in the supplied candidate set.
- Contact-sheet visual review found the subjects broadly plausible for their filenames. This is a screening result, not proof of technical correctness for every maritime detail.
- No images have been deleted or marked as definitively rejected. Keep these as visual references / thumbnail assets pending resolution and technical checks.

## Important technical limitation
The current individual PNGs are about 300 × 200 px. They may be acceptable as small vocabulary thumbnails, but they are not suitable as high-resolution master illustrations, zoomable diagrams, or large lesson hero images. The original high-resolution standalone artwork was not present in these separated crops. Do not upscale and represent it as genuine detail.

## Approval gates before production use
1. Confirm the term and intended lesson mapping against the OEA course data.
2. Check operational detail at native resolution (equipment form, PPE, signage, signals, rigging, DP references, navigation conventions).
3. Confirm any written labels are accurate and not misleading.
4. Use only at thumbnail size unless a high-resolution original is recovered or recreated.
5. Record any genuine mismatch individually; preserve all otherwise useful reference art.

## Repository state
This report and the revised 643-row register are stored on the working audit branch. The 643 candidate PNGs remain intact. Temporary import ZIP parts, contact-sheet JPGs, and original collage sources were removed from the active repository after the backup was created. The `main` branch was not modified.
