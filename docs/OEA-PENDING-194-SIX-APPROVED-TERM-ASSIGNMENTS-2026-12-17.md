# OEA — assignment of six visually approved pending images
Date: 2026-12-17
Branch: `image-inventory-audit-2026-12-15`

All six records previously marked visually approved but without a unique active term route have now been assigned. Their batch `mapping.csv` rows contain exact term names, and each name already has one matching key in `js/oea-visual-map.js`.

| Course term | Assigned asset |
|---|---|
| cargo segregation plan | `assets/approved_terms/cargo-segregation-plan.png` |
| deck cargo lashing inspection | `assets/approved_terms/deck-cargo-lashing-inspection.png` |
| offshore service report | `assets/approved_terms/offshore-service-report.png` |
| equipment certificate | `assets/approved_terms/equipment-certificate.png` |
| inspection checklist revision | `assets/approved_terms/inspection-checklist-revision.png` |
| safety equipment inventory | `assets/approved_terms/safety-equipment-inventory.png` |

Actions:
- Copied all six original PNG Git blobs byte-identically into `assets/approved_terms/`; source files were preserved.
- Repointed each exact term key in `js/oea-visual-map.js` to its matching approved PNG.
- Added all six paths to the service-worker `CORE` precache list.
- Updated all six ledger records to `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`.
- Added six entries to the master approved-asset register.

The cargo-segregation-plan term previously pointed at `backload-segregation.png`; its exact batch-mapped image now owns that exact term key. The prior asset remains intact and can continue to serve its own distinct backload-segregation term if present.

After this change, the 194-row ledger should contain 149 approved and integrated assets, 45 rework items, and zero unmapped/HOLD records. Runtime browser/offline validation remains pending. Production `main` is untouched.
