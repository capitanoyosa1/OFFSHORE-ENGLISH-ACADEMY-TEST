# OEA image audit correction — 15 Dec 2026

## Scope and correction
The earlier preliminary register assigned 488 images a blanket `REWORK` status because they contained prominent text, panels, or diagrams. That rule was too broad and is withdrawn. For this maritime-English course, a checklist, bridge display, permit, plan, alarm panel, or annotated equipment image can be the correct teaching visual.

## Current inventory
- 643 individual PNG candidate illustrations remain in `assets/generated_batches/OEA_batch13_25_separadas` through `OEA_batch38_18_separadas`.
- No exact duplicate PNGs were found in the supplied inventory (SHA-256 check).
- Visual contact-sheet screening shows many assets plausibly match their filenames and maritime concepts. This is not a full-resolution technical approval.
- All 643 are therefore retained as candidates pending individual review; none is to be discarded solely for having text or a diagram.
- None of the 643 is considered integrated into the course until its mapping and code reference are verified.

## Repository cleanup completed on this branch
- Removed four temporary import-part blobs `assets/OEA_BATCHES_PART_00..03`.
- Removed 26 contact-sheet JPEGs and six original collage/source images from the active repository.
- These source materials are preserved in the external backup ZIP supplied in this conversation.
- Preserved the 643 individual PNGs and their per-batch mapping files.
- Application assets outside `assets/generated_batches` were not changed.
- `main` was not modified.

## Required individual approval checks
For each PNG, verify:
1. The depicted object, action, or document matches the filename and intended SMCP/maritime term.
2. Merchant-marine/offshore context is correct (not military-navy imagery).
3. Equipment geometry, PPE, rigging, signals, labels, and operational context are credible.
4. The image is legible at lesson display size and has no misleading AI-generated text or unsafe procedural implication.
5. It is not a near-duplicate of another lesson visual.
6. The target lesson/module mapping is explicit before adding a production code reference.

## Status vocabulary
- `RETAIN_PENDING_INDIVIDUAL_REVIEW`: candidate preserved; not yet technically approved.
- `REWORK`: use only after a specific mismatch is documented.
- `APPROVED_FOR_INTEGRATION`: only after full-resolution and subject-matter checks plus verified lesson mapping.

The revised CSV register accompanying this audit supersedes the blanket decisions in the earlier preliminary register. Do not treat the earlier 488 `REWORK` labels as final findings.
