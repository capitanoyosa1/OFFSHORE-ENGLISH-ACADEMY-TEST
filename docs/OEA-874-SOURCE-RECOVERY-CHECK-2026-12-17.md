# OEA — 874-image source recovery check
Date: 2026-12-17
Target branch: `image-inventory-audit-2026-12-15`
Status: **BLOCKED — missing original source material; no placeholder images or false approvals created.**

## User objective
Integrate the historical target of **874 unique maritime vocabulary illustrations** into the course, with stable term-to-image routing and correct offline availability.

## Repository and branch discovery
The following GitHub repository states were inspected for source batches 1–12, image archives, collages, image manifests, and term registers:

- `OFFSHORE-ENGLISH-ACADEMY-TEST`, branch `image-inventory-audit-2026-12-15` (current audit branch).
- `OFFSHORE-ENGLISH-ACADEMY-TEST`, branch `main`.
- `OFFSHORE-ENGLISH-ACADEMY-TEST`, branch `v4-preview-staging-2026-12-12` (branch inventory previously checked during audit).
- `OFFSHORE-ENGLISH-ACADEMY`, branch `main`.
- `OFFSHORE-ENGLISH-ACADEMY`, branch `integration-audited-v4`.
- `OFFSHORE-ENGLISH-ACADEMY`, branch `OEA-V4-UPDATE`.
- `OFFSHORE-ENGLISH-ACADEMY`, branch `v4-audit-repair-2026-12-11`.

The detailed recursive tree of `integration-audited-v4` contains generated image batches beginning at batch 13 and continuing through batch 38. No source folders for batches 1–12, no original image ZIP, and no six original collages were found in the inspected repository trees. The other inspected branches do not provide a recovered early-batch source set.

## Verified current baseline
The audit baseline on the target branch records:
- 797 image file paths in the tree.
- 726 unique image binaries (Git blob SHA deduplication).
- 643 individual PNG source images in batches 13–38.
- 449 approved-register rows and 194 pending-disposition rows, reconciling to those 643 batch PNGs.
- 640 course vocabulary terms, of which 412 currently have an existing effective mapped path, 35 have an exact-name source image but a broken route and unresolved disposition, and 193 have no exact-name asset match.
- The historical target of 874 unique illustrations is not represented by a recovered authoritative 874-row manifest.

These are separate measures: 726 unique binaries is not the same as 726 approved course illustrations, and the 640 current course terms do not establish the full 874-image historical manifest.

## What is required to complete the 874
The following source material is still required to proceed without inventing image identities or approving unreviewed content:
1. The original ZIP/archive containing the historical batches, especially batches 1–12; or
2. The six original collages for batches 1–6 plus an itemized source register for batches 7–12; and
3. The authoritative 874-item manifest (stable ID, English term, batch, filename or source reference, and existing disposition), if it is separate from those archives.

Once supplied, the recovery sequence is: extract and inventory; deduplicate by binary hash; reconcile IDs and filenames against the 874 manifest; inspect every image under the project's visual acceptance standard; preserve HOLD separately from REWORK; route only approved assets; update the course image map and offline/module-download lists; then verify every route and offline retrieval.

## Safety and integrity decisions
- No generic image, scene image, or duplicate copy was counted as a missing vocabulary illustration.
- No HOLD item was silently approved or moved to REWORK.
- No REWORK item was silently approved.
- No placeholder image or fabricated filename was added.
- No changes were made to the production `main` branch.

## Immediate blocker
The missing early-batch originals and authoritative 874-item manifest are not present in any inspected repository branch. They must be recovered from the original device, cloud drive, chat attachment, or backup ZIP before the 874 can be truthfully completed. The audit and current integration work remain on the TEST branch.
