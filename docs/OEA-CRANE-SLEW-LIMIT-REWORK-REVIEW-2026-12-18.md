# OEA — Crane Slew Limit REWORK review

Date: 2026-12-18  
Branch: `image-inventory-audit-2026-12-15`  
Source: `assets/generated_batches/OEA_batch33_25_separadas/crane-slew-limit.png`

## Source finding

The source image contains the misspelling **“CRANG SLEW LIMIT”** in its warning sign. The concept is otherwise recognizable, but the visible typo is not acceptable in an English-learning asset.

## Corrected derivative produced

A new derivative was generated in the approved OEA visual direction: professional semi-realistic anime, merchant-marine/offshore context, adult crew member, navy-and-gold heading, and a clear crane slew/exclusion sector. The warning text is corrected to **“SLEW LIMIT”** and the main heading reads **“CRANE SLEW LIMIT”**. The derivative has no Spanish overlay.

Local working artifact: `/mnt/data/crane-slew-limit-corrected.jpg`  
Dimensions: 800 × 600 JPEG.

## Disposition

- Original source remains unchanged.
- Source remains `REWORK_PENDING` in the master register and pending-194 ledger.
- The derivative is **created, awaiting repository upload and final in-repository review**.
- It has **not** been copied into `assets/approved_terms/`, added to the visual map, or added to service-worker CORE.
- Do not count it as approved or integrated until the exact repository binary is present and verified.

## Visual review

The corrected derivative removes the typo, preserves the maritime crane-slew association, clearly shows the restricted swing sector, and uses English-only labels. It is suitable to advance to repository-ingestion review, but not yet approved for course integration because the binary is not yet in the TEST repository.

## Next steps

1. Upload the exact derivative binary to the TEST branch under `assets/approved_terms/crane-slew-limit.jpg`.
2. Re-open the committed repository asset and confirm it matches this reviewed derivative.
3. Only then update the register, exact term route, and offline CORE cache.
4. Keep `main` untouched.
