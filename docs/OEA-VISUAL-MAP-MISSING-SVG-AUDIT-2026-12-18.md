# OEA visual-map audit — missing SVG references

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Result

A full Git tree comparison found **75 visual-map entries pointing to absent SVG files** under `assets/terms/`. The current visual-map runtime does not provide a file-existence fallback for exact term images: the image is hidden or the inline illustration is removed when its source fails to load. These entries can therefore produce missing vocabulary artwork.

- **42** missing SVG references have a same-basename raster candidate elsewhere in the repository.
- **33** have no same-basename image candidate.
- A matching filename is only a candidate, not visual approval. In particular, source files already marked REWORK must not be routed as replacements.
- No image mapping was changed as part of this audit.

## Same-basename candidates — review disposition before remapping

- `EPIRB battery`: `assets/terms/epirb-battery.svg`; same-basename candidate: `assets/generated_batches/OEA_batch24_25_separadas/epirb-battery.png`
- `SART battery`: `assets/terms/sart-battery.svg`; same-basename candidate: `assets/generated_batches/OEA_batch24_25_separadas/sart-battery.png`
- `inspection due list`: `assets/terms/inspection-due-list.svg`; same-basename candidate: `assets/generated_batches/OEA_batch26_25_separadas/inspection-due-list.png`
- `inspection close-out`: `assets/terms/inspection-close-out.svg`; same-basename candidate: `assets/generated_batches/OEA_batch26_25_separadas/inspection-close-out.png`
- `Could you speak more slowly?`: `assets/terms/could-you-speak-more-slowly.svg`; same-basename candidate: `assets/generated_batches/OEA_batch27_25_separadas/could-you-speak-more-slowly.png`
- `What do you mean by...?`: `assets/terms/what-do-you-mean-by.svg`; same-basename candidate: `assets/generated_batches/OEA_batch27_25_separadas/what-do-you-mean-by.png`
- `How was your watch?`: `assets/terms/how-was-your-watch.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/how-was-your-watch.png`
- `No rush.`: `assets/terms/no-rush.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/no-rush.png`
- `I appreciate your help.`: `assets/terms/i-appreciate-your-help.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/i-appreciate-your-help.png`
- `Could you do me a favour?`: `assets/terms/could-you-do-me-a-favour.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/could-you-do-me-a-favour.png`
- `That works for me.`: `assets/terms/that-works-for-me.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/that-works-for-me.png`
- `Would you mind...?`: `assets/terms/would-you-mind.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/would-you-mind.png`
- `Let me get back to you.`: `assets/terms/let-me-get-back-to-you.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/let-me-get-back-to-you.png`
- `As far as I know...`: `assets/terms/as-far-as-i-know.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/as-far-as-i-know.png`
- `I see what you mean.`: `assets/terms/i-see-what-you-mean.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/i-see-what-you-mean.png`
- `Have a safe watch.`: `assets/terms/have-a-safe-watch.svg`; same-basename candidate: `assets/generated_batches/OEA_batch28_25_separadas/have-a-safe-watch.png`
- `command philosophy`: `assets/terms/command-philosophy.svg`; same-basename candidate: `assets/generated_batches/OEA_batch30_25_separadas/command-philosophy.png`
- `leadership style`: `assets/terms/leadership-style.svg`; same-basename candidate: `assets/generated_batches/OEA_batch30_25_separadas/leadership-style.png`
- `crew appraisal`: `assets/terms/crew-appraisal.svg`; same-basename candidate: `assets/generated_batches/OEA_batch30_25_separadas/crew-appraisal.png`
- `VHF`: `assets/terms/vhf-radio.svg`; same-basename candidate: `assets/generated_batches/OEA_batch30_25_separadas/vhf-radio.png`
- `service report`: `assets/terms/equipment-service-report.svg`; same-basename candidate: `assets/generated_batches/OEA_batch31_25_separadas/equipment-service-report.png`
- `daily report`: `assets/terms/daily-vessel-report.svg`; same-basename candidate: `assets/generated_batches/OEA_batch31_25_separadas/daily-vessel-report.png`
- `ETA`: `assets/terms/estimated-time-of-arrival.svg`; same-basename candidate: `assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-arrival.png`
- `ETD`: `assets/terms/estimated-time-of-departure.svg`; same-basename candidate: `assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-departure.png`
- `acknowledge`: `assets/terms/message-acknowledgement.svg`; same-basename candidate: `assets/generated_batches/OEA_batch32_25_separadas/message-acknowledgement.png`
- `passenger`: `assets/terms/offshore-passenger.svg`; same-basename candidate: `assets/generated_batches/OEA_batch32_25_separadas/offshore-passenger.png`
- `portable gas detector`: `assets/terms/portable-gas-detector.svg`; same-basename candidate: `assets/generated_batches/OEA_batch32_25_separadas/portable-gas-detector.png`
- `emergency party`: `assets/terms/emergency-response-party.svg`; same-basename candidate: `assets/generated_batches/OEA_batch33_25_separadas/emergency-response-party.png`
- `pollution response plan`: `assets/terms/shipboard-pollution-response-plan.svg`; same-basename candidate: `assets/generated_batches/OEA_batch33_25_separadas/shipboard-pollution-response-plan.png`
- `crane slew limit`: `assets/terms/crane-slew-limit.svg`; same-basename candidate: `assets/generated_batches/OEA_batch33_25_separadas/crane-slew-limit.png`
- `pilot card`: `assets/terms/pilot-card.svg`; same-basename candidate: `assets/generated_batches/OEA_batch34_25_separadas/pilot-card.png`
- `bridge watch handover checklist`: `assets/terms/bridge-watch-handover-checklist.svg`; same-basename candidate: `assets/generated_batches/OEA_batch34_25_separadas/bridge-watch-handover-checklist.png`
- `vessel particulars`: `assets/terms/vessel-particulars.svg`; same-basename candidate: `assets/generated_batches/OEA_batch34_25_separadas/vessel-particulars.png`
- `MAYDAY signal`: `assets/terms/mayday-signal.svg`; same-basename candidate: `assets/generated_batches/OEA_batch35_25_separadas/mayday-signal.png`
- `PAN-PAN signal`: `assets/terms/pan-pan-signal.svg`; same-basename candidate: `assets/generated_batches/OEA_batch35_25_separadas/pan-pan-signal.png`
- `SECURITE message`: `assets/terms/securite-message.svg`; same-basename candidate: `assets/generated_batches/OEA_batch35_25_separadas/securite-message.png`
- `critical message format`: `assets/terms/critical-message-format.svg`; same-basename candidate: `assets/generated_batches/OEA_batch36_25_separadas/critical-message-format.png`
- `emergency call sign`: `assets/terms/emergency-call-sign.svg`; same-basename candidate: `assets/generated_batches/OEA_batch36_25_separadas/emergency-call-sign.png`
- `emergency contact list`: `assets/terms/emergency-contact-list.svg`; same-basename candidate: `assets/generated_batches/OEA_batch36_25_separadas/emergency-contact-list.png`
- `readiness declaration`: `assets/terms/readiness-declaration.svg`; same-basename candidate: `assets/generated_batches/OEA_batch36_25_separadas/readiness-declaration.png`
- `GNSS input`: `assets/terms/gnss-input.svg`; same-basename candidate: `assets/generated_batches/OEA_batch38_18_separadas/gnss-input.png`
- `DP console`: `assets/terms/dp-console.svg`; same-basename candidate: `assets/generated_batches/OEA_batch38_18_separadas/dp-console.png`

## No same-basename candidate

- `watch`: `assets/terms/watch.svg`; no same-basename image found.
- `handover`: `assets/terms/handover.svg`; no same-basename image found.
- `logbook`: `assets/terms/logbook.svg`; no same-basename image found.
- `briefing`: `assets/terms/briefing.svg`; no same-basename image found.
- `update`: `assets/terms/update.svg`; no same-basename image found.
- `permission`: `assets/terms/permission.svg`; no same-basename image found.
- `instruction`: `assets/terms/instruction.svg`; no same-basename image found.
- `report`: `assets/terms/report.svg`; no same-basename image found.
- `status`: `assets/terms/status.svg`; no same-basename image found.
- `delay`: `assets/terms/delay.svg`; no same-basename image found.
- `condition`: `assets/terms/condition.svg`; no same-basename image found.
- `confirm`: `assets/terms/confirm.svg`; no same-basename image found.
- `available`: `assets/terms/available.svg`; no same-basename image found.
- `proceed`: `assets/terms/proceed.svg`; no same-basename image found.
- `crew`: `assets/terms/crew.svg`; no same-basename image found.
- `task`: `assets/terms/task.svg`; no same-basename image found.
- `assign`: `assets/terms/assign.svg`; no same-basename image found.
- `supervise`: `assets/terms/supervise.svg`; no same-basename image found.
- `toolbox talk`: `assets/terms/toolbox-talk.svg`; no same-basename image found.
- `hazard`: `assets/terms/hazard-on-deck.svg`; no same-basename image found.
- `ppe`: `assets/terms/personal-protective-equipment.svg`; no same-basename image found.
- `tool`: `assets/terms/hand-tool.svg`; no same-basename image found.
- `worksite`: `assets/terms/worksite.svg`; no same-basename image found.
- `barrier`: `assets/terms/safety-barrier.svg`; no same-basename image found.
- `check`: `assets/terms/worksite-check.svg`; no same-basename image found.
- `understand`: `assets/terms/understand-instruction.svg`; no same-basename image found.
- `team`: `assets/terms/deck-work-team.svg`; no same-basename image found.
- `safe`: `assets/terms/safe-working-condition.svg`; no same-basename image found.
- `stop work`: `assets/terms/stop-work-authority.svg`; no same-basename image found.
- `approach`: `assets/terms/vessel-approach.svg`; no same-basename image found.
- `standby`: `assets/terms/standby-vessel.svg`; no same-basename image found.
- `clearance`: `assets/terms/operational-clearance.svg`; no same-basename image found.
- `cargo transfer`: `assets/terms/offshore-cargo-transfer.svg`; no same-basename image found.

## Required next actions

1. Reconcile every same-basename candidate against the master approved-asset register and the batch visual review.
2. Remap only to assets already marked `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION` and visually confirmed; do not map to REWORK, HOLD, or unreviewed source images.
3. Create or recover missing artwork for the remaining terms, then inspect each image individually against the approved OEA style.
4. Re-run the complete path audit, browser rendering checks, and offline reopen tests before claiming image coverage.

This is a broken-reference audit, not an approval of any candidate artwork and not a certification of the 880-image target.


## Reconciliation update — 2026-12-18

The 42 same-basename candidates were checked against the master approved-asset register. **22** had an explicit `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION` register row and were routed to their existing PNG files:

- Batch 24: EPIRB battery, SART battery.
- Batch 27: Could you speak more slowly?; What do you mean by...?
- Batch 28: How was your watch?; No rush.; I appreciate your help.; Could you do me a favour?; That works for me.; Would you mind...?; Let me get back to you.; As far as I know...; I see what you mean.; Have a safe watch.
- Batch 30: VHF.
- Batch 31: ETA, ETD.
- Batch 35: MAYDAY signal, PAN-PAN signal, SECURITE message.
- Batch 38: GNSS input, DP console.

These 22 existing approved PNGs are now used by the visual map and added to the service-worker CORE precache. The cache name was advanced to `oea-course-v4-full-image-audit-r12-20261218`.

The other **20** same-basename candidates were deliberately not routed: they have no approved row in the master register and correspond to unresolved/unreviewed source artwork. This includes candidates from batches 26 and 30–34, and selected batch 36 items. Their previous SVG routes remain unresolved until approved replacement derivatives are produced and reviewed.

## Post-repair verification

- Missing visual-map image paths reduced from **75 to 53**.
- All **22 repaired paths exist** in the Git tree and are in CORE precache.
- Service-worker image references: **260**, with **zero missing paths**.
- Conflicting duplicate term keys: **zero**.
- The remaining 53 broken SVG references consist of 33 with no same-basename candidate plus 20 whose same-basename candidate is not approved.
- No claim is made that the full 880-image target, browser rendering, or offline reopen behavior has been certified.


## Visual review of the 20 unapproved raster candidates

All 20 same-basename candidates without an approved master-register row were opened and visually inspected individually. **0 approved; 20 remain REWORK_PENDING.** The issues include clipped titles/forms, ambiguous checklist states, a spelling error, identifiable vessel details, and operational-looking contact/position data. None was routed into the map or offline CORE.

Detailed item-by-item findings: `docs/OEA-20-UNAPPROVED-CANDIDATES-VISUAL-REVIEW-2026-12-18.md`.

The remaining 33 no-same-basename terms were also compared semantically against approved assets. Some related illustrations exist (for example watch relief/rotation for “watch”, personnel/command handover for “handover”, and passenger briefing for “briefing”), but these are narrower or different concepts, not reliable substitutes for the missing exact term illustrations. They remain unmapped pending a specific visual review or new artwork. No generic scene was promoted to an exact term image.



## Additional six approved phrase routes recovered — 2026-12-18

A follow-up source scan found six more absent SVG references that were not included in the initial 75-item candidate table. All six exact phrase illustrations already had explicit approved rows in the master register and were individually opened for visual confirmation:

- Batch 27: `I didn't catch the last part.`, `That's a good point.`
- Batch 28: `I'm just heading to the mess.`, `I'll be back shortly.`, `I'll take care of it.`, `I'm not sure I follow.`

The six map entries now point to their exact approved PNGs, and all six PNGs are in service-worker CORE. Cache version advanced to `oea-course-v4-full-image-audit-r13-20261218`.

## Current exact path verification after follow-up

- Visual-map entries checked: **823**.
- Missing map paths: **53** (the 33 no-same-basename terms plus 20 unapproved same-basename candidates).
- Service-worker CORE image references: **246**; missing CORE paths: **0**.
- All six additional approved phrase routes exist and are cached.
- Exact duplicate map keys: **0**.
- Missing service-worker image references: **0**.

The six additional routes reduce the actual missing-map total from 59 to 53. This explains the earlier discrepancy between the first report summary and the complete map scan. Browser render and offline reopen tests are still outstanding.


## Six additional approved maritime concept equivalents mapped — 2026-12-18 (r14)

A second semantic review identified six missing SVG routes for which an existing approved image is a clear maritime concept equivalent. Each candidate was opened and visually checked before routing:

| Missing term | Approved image used | Reason |
|---|---|---|
| watch | `assets/generated_batches/OEA_batch36_25_separadas/radio-watch.png` | A radio watch is a recognizable shipboard watch duty. |
| handover | `assets/generated_batches/OEA_batch34_25_separadas/command-handover.png` | Direct depiction of command handover between officers. |
| logbook | `assets/generated_batches/OEA_batch36_25_separadas/communication-log.png` | A shipboard log record; narrower than a general logbook but a clear logbook example. |
| toolbox talk | `assets/generated_batches/OEA_batch33_25_separadas/lifting-operation-toolbox-talk.png` | Direct depiction of a toolbox talk before a lifting operation. |
| barrier | `assets/approved_terms/exclusion-barrier.png` | Direct visual example of a safety exclusion barrier. |
| team | `assets/approved_terms/damage-control-team.png` | Direct shipboard team example in an emergency response context. |

These are semantic equivalents/examples, not claims that the images depict every possible use of the broader words. They were mapped only after confirming the asset was already approved and its image did not conflict with the English-first display standard. All six were added to CORE precache.

### r14 post-change verification

- Visual-map entries checked: **823**.
- Missing map paths: **47** (27 remaining terms without a suitable approved same-basename or semantic equivalent, plus 20 unapproved/REWORK candidates).
- Service-worker CORE image references: **252**; missing CORE paths: **0**.
- Missing service-worker image references: **0**.
- Duplicate exact map keys: **0**.
- Cache: `oea-course-v4-full-image-audit-r14-20261218`.

Browser rendering and offline reopen tests remain outstanding.



## Three more approved English-only maritime examples mapped — r15

A further visual pass identified three approved images that directly illustrate missing maritime vocabulary concepts without Spanish text overlays:

- `condition` → `assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png` (a clearly depicted unsafe condition).
- `proceed` → `assets/generated_batches/OEA_batch32_25_separadas/proceed-to-location.png` (direct instruction to proceed).
- `clearance` → `assets/generated_batches/OEA_batch19_25_separadas/under-keel-clearance.png` (a maritime clearance concept).

Each was opened and visually checked. The images were already approved in the master register; all three are now mapped and cached.

### r15 path verification

- 823 visual-map entries.
- **44** missing map paths remain.
- 255 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r15-20261218`.

The 44 unresolved paths are 24 terms without a suitable approved equivalent and 20 unapproved/REWORK candidates. Static path verification only; browser and offline reopen tests remain outstanding.



## Five more approved English-first routes recovered — r16

Five additional missing terms now use existing approved illustrations that were individually opened and checked for visual relevance and absence of Spanish overlays:

- `report` → `assets/generated_batches/recovered-batches-35-38/35-position-report.jpg` (position report as a shipboard report example).
- `status` → `assets/approved_terms/engine-readiness-status.png` (engine readiness status panel).
- `ppe` → `assets/generated_batches/OEA_batch32_25_separadas/wear-required-ppe.png` (crew member with required PPE).
- `check` → `assets/approved_terms/position-cross-check.png` (navigation position cross-check).
- `understand` → `assets/approved_terms/let-me-check-i-understood.png` (clear confirmation-of-understanding phrase).

The latter three assets were already in CORE; the position report and PPE image were added to CORE. The mapping uses these as contextual examples of the broader vocabulary terms.

### r16 static verification

- 823 map entries checked; **39** missing map paths remain.
- 257 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r16-20261218`.

The 39 unresolved paths comprise 19 terms without a suitable approved equivalent and 20 unapproved/REWORK candidates. Browser render and offline reopen testing are still outstanding.



## Five additional approved semantic routes recovered — r17

Five missing generic vocabulary routes were matched to already approved, individually reviewed, English-only contextual illustrations:

- `update` → `assets/generated_batches/OEA_batch35_25_separadas/final-status-update.png`.
- `permission` → `assets/generated_batches/recovered-batches-35-38/38-lifting-permit.jpg` (a permit/authorization example).
- `instruction` → `assets/generated_batches/OEA_batch35_25_separadas/standby-instruction.png`.
- `crew` → `assets/generated_batches/OEA_batch34_25_separadas/crew-retention.png`.
- `hazard` → `assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png`.

The four new unique image paths were added to CORE; the hazard image was already cached from the condition route. These are contextual teaching examples, not universal definitions.

### r17 static verification
- 823 visual-map entries; **34** missing paths remain.
- Remaining 34: **14** terms without a suitable approved equivalent and **20** unapproved/REWORK candidates.
- 261 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r17-20261218`.

Browser rendering and offline reopen tests remain outstanding.



## Two more approved routes recovered — r18

Two additional approved, visually inspected, English-only illustrations were mapped:

- `available` → `assets/generated_batches/OEA_batch31_25_separadas/spare-stock-availability.png` (stock availability board).
- `stop work` → `assets/generated_batches/OEA_batch36_25_separadas/operational-pause.png` (crew member clearly signaling an operational stop).

Both were added to service-worker CORE. The remaining non-REWORK terms were checked against the approved register; 12 have no suitable approved English-only equivalent. See `docs/OEA-12-REMAINING-TERMS-NEW-ART-QUEUE-2026-12-18.md`.

### r18 static verification
- 823 map entries; **32** missing paths remain.
- The 32 comprise **12** terms needing new artwork and **20** unapproved/REWORK candidates.
- 263 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r18-20261218`.

Browser rendering and offline reopen tests remain outstanding.



## Register reconciliation of 20 REWORK candidates — 2026-12-18

All 20 same-basename candidates have now been added to the master asset register as `REWORK_PENDING`, so they are no longer unregistered. They remain intentionally unmapped and uncached. The 16 batch 26/30–34 entries overlap the separate pending-194 ledger; four batch 36 entries are supplemental to that ledger. No changes were made to the ledger's original 194-row scope.



## r19 runtime resilience and register status

The term-image insertion function now removes an image element if its source fails to load. This prevents a broken-image icon from appearing while missing/REWORK routes are being resolved; it does not replace the missing artwork or count as route repair. The service-worker cache is `oea-course-v4-full-image-audit-r19-20261218`.

The 20 rejected candidate paths are now explicitly registered as `REWORK_PENDING`. Master register: 645 rows (621 approved, 23 REWORK_PENDING, 1 HOLD). The 194-row pending ledger remains unchanged; four batch 36 candidates are supplemental to it.

Post-change static checks: 823 map entries; 32 absent map targets; 263 CORE image references with zero missing files; zero missing service-worker references; zero duplicate exact keys. Runtime browser/offline tests remain outstanding.
