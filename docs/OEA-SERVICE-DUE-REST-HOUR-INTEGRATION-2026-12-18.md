# OEA — Service Due Date and Rest Hour Record integration
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Binary verification
Both exact PNG files are present in `assets/approved_terms/` and were verified in the recursive Git tree:
- `service-due-date.png`: blob `8e9bd9087f301f9c64f334586c7110e4aa967809`, 2,172,364 bytes.
- `rest-hour-record.png`: blob `1429b576850aa03964b05638bb292216b836b9c2`, 2,004,674 bytes.

The blob contents were compared to the prepared source files by SHA; exact match confirmed.

## Integration changes
- `js/oea-visual-map.js`: exact semantic keys `service due date` and `rest hour record` map to their approved_terms PNG paths.
- `sw.js`: both PNG paths added to `CORE` for offline precaching.
- `assets/generated_batches/APPROVED-ASSET-REGISTER-ALL-2026-12-16.csv`: both items updated to `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`; technical notes explicitly state browser runtime/offline verification remains pending.
- `docs/OEA-PENDING-194-NORMALIZED-DISPOSITION-2026-12-17.csv`: corresponding original generated-batch sources changed to `SUPERSEDED_BY_APPROVED_DERIVATIVE`; historical originals are retained and not overwritten.

## Verification performed
- Recursive Git tree confirms both binary paths, sizes, and blob SHAs.
- Re-fetched all four edited text files and confirmed the exact mappings, CORE paths, master dispositions, and ledger dispositions.
- The new map and CORE entries use the same paths as the verified binary assets.

## Not yet performed
- Browser execution of the vocabulary image renderer.
- Service worker installation/activation and actual offline reload on Android/iOS.
- No claim is made that runtime/offline testing has passed.

## Integrity
- Original generated-batch images are retained.
- No unrelated master-register or ledger rows were changed.
- Production `main` was not modified.
