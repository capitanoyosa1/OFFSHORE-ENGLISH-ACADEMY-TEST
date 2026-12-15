# Import status — generated image batches 13–38

Date: 2026-12-15  
Repository: capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST  
Target branch: image-inventory-audit-2026-12-15

## Current transfer status

The working package contains 643 individual PNG crops from batches 13–38 (25 files in batches 13–37 and 18 in batch 38). The local master ZIP is approximately 69.7 MB. The technical CSV audit records dimensions, file sizes and SHA-256 hashes.

**These 643 PNG files have NOT been uploaded to this GitHub branch.** Only the audit and inventory documentation is present in the repository. Do not treat the local ZIP or its contents as repository assets.

## Important image-quality limitation

The PNGs are crops extracted from 5x5 contact sheets (batch 38: 5x4 sheet, 18 used cells), not independently rendered full-resolution illustrations. Their filenames are not proof that the visible scene matches the assigned maritime term. The files must remain review drafts until each image is visually checked against its term and scene.

Do not connect these files to the production visual map or mark them approved. Do not claim that any depicted vessel is a verified reproduction of Saavedra Tide.

## Files prepared locally

- OEA_ALL_BATCHES_13-38_643_PNG.zip — master package
- OEA_IMAGE_AUDIT_2026-12-15.csv — per-file technical audit
- OEA_IMAGE_AUDIT_2026-12-15.md — preliminary audit notes

## Required import and acceptance sequence

1. Transfer the ZIP contents to this branch under `assets/terms/review/batches/`, preserving batch folders and filenames.
2. Verify the imported file count and SHA-256 hashes against the technical CSV.
3. Reconcile each batch mapping CSV with the course manifest; do not infer term mappings from sequence numbers.
4. Review every crop visually for semantic match, legibility, cropping, duplicates and suitability for the lesson scene.
5. Only after approval, copy accepted images into their final asset paths and update the visual map.
6. Test every referenced path in desktop, Android and offline PWA mode.

## Branch safety

All work in this phase must stay on `image-inventory-audit-2026-12-15`. Do not modify `main`.
