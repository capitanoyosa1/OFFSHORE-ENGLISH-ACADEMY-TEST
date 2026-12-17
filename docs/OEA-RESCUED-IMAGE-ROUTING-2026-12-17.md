# OEA rescued vocabulary image routing — 2026-12-17

Branch: `image-inventory-audit-2026-12-15`

## Integration work completed

The active application uses `js/oea-visual-map.js` for exact vocabulary-image routing, `index.html` for the tapped-word image preview, and `sw.js` for offline caching. It does not require copying these original PNGs into a new `assets/approved_terms/` directory. The source assets remain in their generated-batch folders.

A total of 103 of the 108 rescued images now have vocabulary routes: 92 exact filename-to-term matches were added to the semantic visual map, and 11 additional semantic aliases were added to both the semantic visual map and the tapped-word preview. The 11 alias routes are:

| Course vocabulary term | Source image |
|---|---|
| cargo segregation plan | `assets/generated_batches/OEA_batch21_25_separadas/backload-segregation.png` |
| supporting documentation | `assets/generated_batches/OEA_batch21_25_separadas/cargo-documentation-pack.png` |
| deck cargo sequence | `assets/generated_batches/OEA_batch21_25_separadas/loading-sequence-revision.png` |
| deck cargo manifest | `assets/generated_batches/OEA_batch21_25_separadas/offshore-supply-manifest.png` |
| delivery discrepancy | `assets/generated_batches/OEA_batch22_25_separadas/cargo-delivery-discrepancy.png` |
| cargo securing plan | `assets/generated_batches/OEA_batch21_25_separadas/deck-cargo-securing-inspection.png` |
| technician service report | `assets/generated_batches/OEA_batch26_25_separadas/service-provider-report.png` |
| passenger manifest | `assets/generated_batches/OEA_batch24_25_separadas/passenger-transfer-manifest.png` |
| crew-transfer log | `assets/generated_batches/OEA_batch24_25_separadas/personnel-transfer-record.png` |
| defect notification | `assets/generated_batches/OEA_batch26_25_separadas/deficiency-notice.png` |
| watch rotation | `assets/generated_batches/OEA_batch28_25_separadas/are-you-on-duty-today.png` |

All 11 source paths were fetched successfully from this branch and confirmed to exist. The 11 alias-route images are included in the service-worker precache list. The other exact-name assets are cached automatically on their first successful request by the service worker, avoiding a large all-at-once download. The service-worker cache version was incremented so clients request the updated asset set.

## Not force-mapped

These five visually rescued files were deliberately not assigned to a different vocabulary term merely to consume every file:

- `deck-cargo-lashing-inspection.png` — closest existing terms do not precisely describe the inspection image.
- `equipment-certificate.png` — no matching general equipment-certificate term; the course has specific certificate terms.
- `inspection-checklist-revision.png` — no matching generic checklist-revision term.
- `safety-equipment-inventory.png` — no matching inventory term; do not substitute it for a specific item of PPE or safety equipment.
- `offshore-service-report.png` — duplicate/near-duplicate concept of the service-report illustration already routed to `technician service report`; retained as a rescued source, not used as a second mapping.

Other rescued files without exact filename-to-vocabulary matches remain pending mapping review. No new vocabulary terms were invented.

## Validation boundary

- Verified: all 11 alias source paths exist; application loads the semantic visual map; all 92 exact-match routes and 11 aliases are present in the map; tapped-word preview contains the 11 aliases; service-worker cache version and precache list updated. JavaScript syntax checks passed for the semantic map, service worker, and modified preview function.
- Not yet verified: live browser rendering, Android/iOS display, or a full offline reload after service-worker activation.
- Therefore all 108 remain `VISUAL_RESCUED_PENDING_INTEGRATION` in the master ledger until runtime checks pass; the 103 routes are configured but not yet given final approval. This document does not declare final approval.
- `main` was not modified.
