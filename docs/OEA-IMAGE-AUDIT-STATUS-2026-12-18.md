# OFFSHORE ENGLISH ACADEMY — image audit status

Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`
Scope: repository-wide physical inventory, approved register, original pending ledger, current course visual map and service-worker precache.

## Current repository inventory

- **959 physical image paths** in the Git tree.
- **739 unique binary image contents** by Git blob SHA.
- **220 additional exact-copy paths**; these are duplicate storage copies, not additional unique illustrations.
- The physical count is not equivalent to the 880 target or to approved unique vocabulary coverage.

## Master approved-asset register

The current master register contains 645 rows:

| Disposition | Rows |
|---|---:|
| APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION | **621** |
| REWORK_PENDING | **23** |
| HOLD_OWNER_CONFIRMATION | **1** |
| **Total** | **645** |

The three reopened approved-register assets are:
- `squat-effect.png` — permanently embedded Spanish title/explanation; replace with English-only artwork.
- `service-due-date.png` — permanently embedded Spanish translation; replace with English-only artwork.
- `rest-hour-record.png` — unrelated project-status stamp (“45/45 Images Reworked Approved”) embedded in the course image; replace with a clean illustration.

The owner-confirmation hold is:
- `professional-reference.png` — the sample letter contains a personal name. Do not publish this image until the owner confirms intentional inclusion or authorizes a fictional placeholder.

## Original 194-row pending ledger

The 194 original source rows now reconcile as:

| Disposition | Rows | Meaning |
|---|---:|---|
| APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION | **160** | Original source row has a didactic approval disposition. |
| REWORK_PENDING | **29** | Active unresolved source/concept requiring a corrected image or exact replacement. |
| SUPERSEDED_BY_APPROVED_DERIVATIVE | **4** | Original source is preserved but a separate approved derivative already covers the course term. |
| HOLD_OWNER_CONFIRMATION | **1** | Public release held pending owner confirmation. |
| **Total** | **194** | |

The four superseded source files are:
- Batch 18: `thruster-response-time.png`
- Batch 30: `competency-matrix.png`
- Batch 32: `emergency-generator.png`
- Batch 33: `lifting-point-identification.png`

For each, the approved derivative is a separate file with a different Git blob SHA, is listed in the master register, has an exact course-map route and is included in service-worker CORE. The original source file is not reclassified as approved.

## Active REWORK by batch

| Batch | Active REWORK |
|---|---:|
| 19 | 2 |
| 25 | 1 |
| 26 | 3 |
| 30 | 6 |
| 31 | 2 |
| 32 | 3 |
| 33 | 3 |
| 34 | 9 |
| **Total** | **29** |

The 9 active batch 34 items are: bridge-watch-handover-checklist, distress-call, echo-sounder-alarm-setting, navigation-light-configuration, pilot-card, position-sensor-integrity, safety-message, urgency-message and vessel-particulars. Two other batch 34 files (navigational-equipment-status and route-validation) are approved candidates and already have exact map and precache entries.

## Corrections and reconciliation completed on 18 Dec

1. Batch 34 second visual review was recorded. The two already approved/integrated assets were reconciled; the remaining nine stay REWORK.
2. Batch 32–33 review distinguished source files from approved high-resolution derivatives. Two source rows were marked SUPERSEDED_BY_APPROVED_DERIVATIVE; six other concepts remain active REWORK.
3. Batch 30–31 review found six active batch 30 REWORK items and two batch 31 REWORK items. Competency matrix is covered by a separate approved derivative. Professional reference is held because of personal information in the derivative.
4. Batch 18–19 and 25–26 review found one superseded source and six active REWORK items. The squat-effect, service-due-date and rest-hour-record derivatives were reopened because they violate the English-only/default-language and clean-course-art requirements.
5. The six course routes `service due date`, `rest hour record`, `crew rank`, `rudder angle indicator`, `engine telegraph` and `wheelhouse` were removed from `js/oea-visual-map.js`; the corresponding files were removed from service-worker CORE. The cache name is now `oea-course-v4-full-image-audit-r27-20261218`.
6. The broad 35–38 visual-review tally was corrected: the 30 recovered JPG derivatives (8 + 8 + 6 + 8) are in the master approved register and exact visual map. `closed-loop-communication` is approved and integrated; it is not an active REWORK item.

## Course coverage and 880 target

The current reconstructed course scope contains **731 unique terms** (640 lesson vocabulary entries plus 91 glossary entries). The latest r27 reconciliation confirms **602 approved mapped terms and 129 terms without an approved map key**. All mapped course-term paths exist and are in service-worker CORE; no unapproved or REWORK/HOLD route remains active.

The overall 880/880 goal remains open and is not certified:
- No authoritative 880-row manifest has been recovered; historical records also refer to 874 unique illustrations and a 876-ID manifest.
- Original source material for batches 1–12 is still missing (batches 1–6 have only a text note describing 27 collage panels; batches 7–12 have no recovered itemized source).
- Static map and precache checks do not prove browser rendering, first install, Android/iOS behavior or offline reopening.

## Protection

- All work remains on `image-inventory-audit-2026-12-15`.
- Production `main` was not modified.
- No original image files were deleted or overwritten.
- HOLD remains separate from REWORK; a source image is never approved merely because a related derivative exists.
- Didactic visual approval is not technical or operational certification.


## Follow-up route integrity repair — 2026-12-18

A separate full-path audit found 75 absent SVG targets in `js/oea-visual-map.js`. Reconciliation against the approved-asset register allowed 22 safe repairs using already approved PNG assets. These 22 routes were corrected and their PNGs added to service-worker CORE. Cache version advanced to `oea-course-v4-full-image-audit-r12-20261218`.

Post-repair checks: 53 missing visual-map paths remain; 260 service-worker image references with zero missing files; zero conflicting duplicate visual-map keys. The 53 unresolved paths are 33 with no same-basename image candidate and 20 same-basename candidates lacking an approved register row. None were auto-approved or routed.

Detailed report: `docs/OEA-VISUAL-MAP-MISSING-SVG-AUDIT-2026-12-18.md`.

Browser rendering and real offline reopen tests remain outstanding. The 880-image goal is not certified.


## Visual review of unresolved same-basename candidates — 2026-12-18

The 20 remaining same-basename PNG candidates were individually inspected. None qualifies for integration: all 20 remain `REWORK_PENDING`. Findings include cropped text/forms, ambiguous instructional meaning, spelling errors, and identifiable vessel/position/contact information in sample-looking documents. No unapproved candidate was added to the visual map or CORE precache.

Detailed review: `docs/OEA-20-UNAPPROVED-CANDIDATES-VISUAL-REVIEW-2026-12-18.md`.

The 33 terms with no same-basename candidate were compared against the approved register for semantic alternatives. Related assets exist for a few concepts, but they are not exact enough to safely replace those vocabulary terms; no speculative substitutions were made. They remain unmapped until new artwork or a verified exact equivalent is available.


## Follow-up route integrity verification — 2026-12-18 (r13)

A complete follow-up scan found six additional approved phrase PNGs whose old SVG routes were broken but whose exact illustrations already had approved master-register rows. They were visually opened, routed to their exact approved PNGs, and added to CORE precache (batches 27–28). Service-worker cache is now `oea-course-v4-full-image-audit-r13-20261218`.

Post-change verification on the TEST branch:
- 823 visual-map entries checked; 53 still point to missing paths.
- The 53 are 33 terms without same-basename candidates and 20 candidates that remain unapproved/REWORK.
- 246 service-worker CORE image references; zero missing CORE paths.
- Zero missing service-worker image references.
- Zero duplicate exact map keys.
- Six recovered phrase illustrations exist, are mapped, and are cached.

These are static repository-path checks only; they do not prove browser rendering, installation, or offline reopen behavior.


## Semantic recovery of six additional missing routes — r14

Six missing map routes now use existing, approved, visually reviewed maritime illustrations: radio watch → watch; command handover → handover; communication log → logbook; lifting operation toolbox talk → toolbox talk; exclusion barrier → barrier; damage-control team → team. These are contextual examples of the broader terms, not universal definitions. All six are mapped and in CORE precache.

Post-change static verification:
- 823 visual-map entries; **47** missing paths remain.
- The 47 consist of **27** terms without a suitable approved same-basename or semantic equivalent and **20** candidates still unapproved/REWORK.
- 252 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache version: `oea-course-v4-full-image-audit-r14-20261218`.

This remains a static repository audit. Browser rendering and offline reopen behavior have not yet been tested.



## Three more semantic image routes recovered — r15

Three approved, English-only maritime illustrations were visually checked and mapped: unsafe condition → condition; proceed-to-location → proceed; under-keel clearance → clearance. All three are now in CORE precache.

Post-change static verification:
- 823 visual-map entries; **44** missing paths remain.
- The 44 consist of **24** terms without a suitable approved equivalent and **20** unapproved/REWORK candidates.
- 255 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r15-20261218`.

Browser rendering and offline reopen tests are still outstanding.



## Five additional semantic routes recovered — r16

Five approved, visually checked English-first illustrations were mapped: position report → report; engine readiness status → status; wear-required-PPE → PPE; position cross-check → check; “Let me check I understood” → understand. Two new images were added to CORE; three were already cached.

Post-change static verification:
- 823 visual-map entries; **39** missing paths remain.
- The 39 consist of **19** terms without a suitable approved equivalent and **20** unapproved/REWORK candidates.
- 257 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r16-20261218`.

Browser rendering and offline reopen tests remain outstanding.



## Five more semantic routes recovered — r17

Five approved English-only contextual illustrations were visually checked and mapped: final status update → update; lifting permit → permission; standby instruction → instruction; crew retention → crew; unsafe condition → hazard. Four unique image paths were newly added to CORE (hazard's image was already cached).

Post-change static verification:
- 823 visual-map entries; **34** missing paths remain.
- The 34 consist of **14** terms without a suitable approved equivalent and **20** unapproved/REWORK candidates.
- 261 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r17-20261218`.

Browser rendering and offline reopen tests remain outstanding.



## Route recovery and remaining new-art queue — r18

Two more approved English-only illustrations were visually checked and mapped: spare stock availability → available; operational pause → stop work. Both are in CORE precache.

The 12 remaining non-REWORK terms were compared with approved images. Available candidates were either semantically too narrow/different or contained permanent Spanish overlays, so they were not substituted. Itemized rationale and new-art queue: `docs/OEA-12-REMAINING-TERMS-NEW-ART-QUEUE-2026-12-18.md`.

Post-change static verification:
- 823 visual-map entries; **32** missing paths remain.
- **12** terms need new approved artwork; **20** candidates remain REWORK_PENDING.
- 263 CORE image references; **0** missing CORE paths.
- **0** missing service-worker image references.
- **0** duplicate exact map keys.
- Cache: `oea-course-v4-full-image-audit-r18-20261218`.

Browser rendering and offline reopen tests remain outstanding.



## Master register reconciliation of the 20 reviewed candidates — 2026-12-18

The 20 visually reviewed unapproved same-basename candidates have now been explicitly recorded in the master asset register as `REWORK_PENDING`. This closes the missing-register-row gap without approving or integrating any source image.

Master register now contains **645 rows**:
- **621** `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`
- **23** `REWORK_PENDING` (3 pre-existing plus these 20 candidates)
- **1** `HOLD_OWNER_CONFIRMATION`

All 20 new source paths are unique. Sixteen correspond to existing rows in the separate 194-row pending ledger; four batch 36 items are supplemental and do not change that ledger's 194-row scope. No source was copied to approved assets, mapped, or added to offline CORE. The 880-image target remains uncertified.



## Master-register and broken-image resilience pass — r19

The 20 visually rejected candidates have been reconciled into the master asset register as `REWORK_PENDING` (16 overlap with the separate 194-row ledger; four batch 36 entries are supplemental). The register now has 645 rows: **621 approved**, **23 REWORK_PENDING**, and **1 HOLD_OWNER_CONFIRMATION**. No candidate source was promoted.

A small runtime-resilience fix was also made in `js/oea-visual-map.js`: when a term image URL fails to load, the failed image element is removed rather than leaving a broken-image icon in the lesson. This is not a substitute for resolving the missing art; it prevents a visibly broken placeholder while those items remain pending. The service-worker cache advanced to `oea-course-v4-full-image-audit-r19-20261218`.

r19 static verification:
- 823 visual-map entries; **32** paths still absent.
- 263 CORE image references; **0** missing files.
- **0** missing service-worker references.
- **0** duplicate exact map keys.
- Error fallback code present in the term-image insertion path.
- Browser rendering, real offline reopen, and Android/iOS behavior remain untested.



## Service-worker CORE syntax and offline asset-list check — r20

A syntax defect was found during review of the offline asset list: the `...MODULES` spread in the `CORE` array lacked a trailing comma before the following approved image entries. The comma has been added and the cache advanced to `oea-course-v4-full-image-audit-r20-20261218`.

Static path reconciliation after the fix:
- All **16/16** course-data files exist.
- All **16/16** module-photo files referenced by `MODULE_IMAGES` exist.
- All literal image references in the service worker resolve to existing tree paths.
- All listed optional scene assets resolve to existing paths.
- The `MODULES` and `MODULE_IMAGES` spreads are present in CORE, which is included in install-time `cache.addAll([...CORE, ...OPTIONAL_SCENES])`.

This is a source-level/static check. A real browser install, service-worker activation, offline reopen, and Android/iOS validation have not yet been run.



## First corrected REWORK derivative prepared — crane slew limit

The batch 33 source `crane-slew-limit.png` contains the typo “CRANG SLEW LIMIT”. A corrected English-only derivative was generated with the proper heading and warning text, clear crane swing/exclusion sector, and OEA semi-realistic merchant-marine anime style. Review record: `docs/OEA-CRANE-SLEW-LIMIT-REWORK-REVIEW-2026-12-18.md`.

The source remains unchanged and `REWORK_PENDING`. The corrected derivative is created in the working session but still awaits binary upload to the TEST branch and final re-open verification. It is not yet counted as approved, mapped, or cached. Do not change the master register disposition until repository ingestion is verified.


## Second visual pass on unapproved candidates — 2026-12-18

A second full-size visual pass confirmed the previously recorded REWORK decisions for the remaining candidates in batches 31–34. It specifically confirmed clipped report/checklist/card content, a stray graphic fragment, clipped headings, and visible `SAAVEDRA TIDE` vessel markings on several samples. Batch 36 examples continue to require fictionalized identifiers/contact data and `SAMPLE / NOT FOR OPERATIONAL USE` safeguards. Detailed item-by-item findings are recorded in `docs/OEA-20-UNAPPROVED-CANDIDATES-VISUAL-REVIEW-2026-12-18.md` (commit `5d6417938d08ca007c02c8e6b05c74ef4127aad6`).

No source image was changed or promoted. The corrected crane-slew derivative is still not committed as a repository asset; its status remains pending binary ingestion. Counts remain unchanged: 621 approved, 23 rework, and 1 owner-confirmation hold in the 645-row master register. This work does not certify 880/880 completion or browser/offline runtime behavior.


## Corrected derivative prepared — inspection close-out

The batch 26 `inspection-close-out.png` source has a permanent Spanish subtitle, a neighboring-card fragment at the top, and clipped lower close-out content. A new English-only semi-realistic merchant-marine anime derivative was generated and visually checked at full size. It shows the complete heading, all three checklist lines, and a clear CLOSED state. Review record: `docs/OEA-INSPECTION-CLOSE-OUT-REWORK-REVIEW-2026-12-18.md`.

The original remains unchanged and `REWORK_PENDING`. The new derivative remains outside the repository pending binary ingestion and repository-side verification; it has not been promoted, mapped, or cached. Approved/rework/hold totals remain unchanged.


## Corrected derivative prepared — inspection due list

The batch 26 `inspection-due-list.png` source has a Spanish subtitle, a clipped lower table, and contradictory status cues (DUE labels paired with green completion ticks). A new English-only derivative was generated and visually checked: four complete equipment rows consistently show DUE / PENDING, without completion ticks or identifying vessel marks. Review: `docs/OEA-INSPECTION-DUE-LIST-REWORK-REVIEW-2026-12-18.md`.

The original remains unchanged and `REWORK_PENDING`. The derivative is not yet uploaded into TEST, approved, mapped, or cached. Master-register counts remain unchanged.


## Batch 30 REWORK image preparation log

Reviewed the three batch 30 sources and recorded their precise issues. Generated command-philosophy draft imagery was not promoted: subsequent generations repeated the same heading instead of producing a distinct leadership-style visual, and therefore are explicitly excluded. Crew Appraisal artwork remains to be generated. Detailed preparation log: `docs/OEA-BATCH30-REWORK-IMAGE-REVIEW-2026-12-18.md`. All original assets remain `REWORK_PENDING`; register, visual map and service-worker CORE are unchanged.


## Batch 30 continuation — Leadership Style

A standalone Leadership Style candidate has been generated and visually reviewed: captain briefing the crew on a vessel bridge, with four distinct leadership approaches (Democratic, Transformational, Situational, Servant), complete heading and board, English-only content. It remains a candidate pending binary upload and repository-side re-open verification.

A triptych draft containing a Crew Appraisal panel was rejected for integration because it combines three terms in one image. Crew Appraisal still requires a standalone illustration. No original disposition changed and no candidate was promoted, mapped, or cached. Review log updated in commit `cb7326b03f2df6c8b73b53639ea88d6af28f8f92`.


## Batch 30 continuation — standalone Crew Appraisal candidate

A dedicated single-topic `CREW APPRAISAL` illustration was generated: an officer conducting an appraisal discussion with a crew member, with five complete criteria (Safety, Teamwork, Competence, Reliability, Development). It is English-only, fully framed, and uses the merchant-marine shipboard office setting. It remains a candidate pending repository binary upload and verification; no approval, map, or offline-cache changes were made. The review log was updated in commit `04d0e6eef65da7dd273fc91daf514d63d4f1e980`.

The separate `LEADERSHIP STYLE` standalone candidate remains pending repository ingestion. The three-panel combined draft is not accepted as a term asset. Original files and dispositions remain unchanged.


## Batch 30 candidate selection and six-image handoff — 2026-12-18

A standalone Command Philosophy candidate was selected after full-size visual comparison. It clearly presents Safety First, Teamwork Always, Operational Excellence, and Respect & Integrity without the foreground obstruction seen in the alternate draft. The standalone Leadership Style and Crew Appraisal candidates remain pending repository ingestion. The combined triptych remains rejected as a single-term image.

A six-candidate handoff package was created locally at `/mnt/data/OEA_REWORK_PACK_V2.zip`, including Crane Slew Limit, Inspection Close-Out, Inspection Due List, Leadership Style, Crew Appraisal, and Command Philosophy. The package is not evidence of repository integration. No binary was committed, reopened, or verified from GitHub; no candidate is promoted, mapped, or cached. Original sources and all existing register dispositions remain unchanged. Detailed review updated in commit `89f085e6498848c74d8f758defab069e67ce038e`.


## Batch 36 individual visual verification

Reopened all four batch 36 REWORK sources individually. Findings confirm identifying vessel text, concrete operational particulars, realistic-looking contact numbers, and an unqualified readiness declaration. Replacement requirements are now recorded in the 20-candidate visual review report (commit `55b18d079c7aeebde6b951ce45c06a781347f6d0`). The four sources remain REWORK_PENDING; none was changed, promoted, mapped, or cached.


## Batch 36 — first replacement candidate

Generated a standalone `CRITICAL MESSAGE FORMAT` candidate using sample-only vessel and position fields, `TRAINING EXERCISE` nature, and a prominent `SAMPLE — NOT FOR OPERATIONAL USE` warning. The candidate retains the five message-field labels and full board framing. Detailed findings and candidate disposition are in the visual review report (commit `16d3e8ddda08bcf84789acd89d6e653a83e62cea`).

Candidate is not yet uploaded to TEST, approved, mapped, or cached. Original source remains `REWORK_PENDING`. The updated local review bundle is `OEA_REWORK_PACK_V3.zip` (seven candidate images plus README); this bundle is not itself repository integration.


## Batch 36 generation quality gate

Generated drafts intended for Emergency Call Sign and Emergency Contact List repeatedly rendered Critical Message Format instead. These topic-mismatched drafts have been rejected and are not counted as corrected candidates. No batch 36 image was integrated or promoted. The detailed rejection and remaining replacement specifications are recorded in the 20-candidate visual review report (commit `7616b15c6f012f6bc8ad6941eee3230c553bf8cb`).


## Batch 36 continuation — two standalone candidates prepared

Two distinct batch 36 candidates were generated and visually reviewed:
- Emergency Call Sign: VHF radio transmission using `SAMPLE VESSEL`, plus a checklist of call sign, nature of emergency, position, and intention.
- Emergency Contact List: Coast Guard, Port Control, Offshore Platform, Medical/Medevac, Company DPA, and MRCC categories; all contact values are placeholders (`NOT FOR USE` / `SAMPLE ONLY`) and the panel is marked `TRAINING EXAMPLE — NOT FOR OPERATIONAL USE`.

Both remain candidates pending exact binary ingestion and repository-side re-open verification. Readiness Declaration attempts continued to return unrelated Emergency Call Sign art or a combined triptych, so those drafts were rejected. No original status changed; no candidate was promoted, mapped, or cached. Detailed review: `docs/OEA-20-UNAPPROVED-CANDIDATES-VISUAL-REVIEW-2026-12-18.md` (commit `59d316144f212ddd78fd54236c7cda92e8e3b622`).


## Readiness Declaration candidate quality gate

Three further generated attempts were visually checked and rejected: two standalone designs displayed completed checklists and READY stamps/signatures, and one was a combined triptych ending in READY FOR SAFE OPERATIONS. None is suitable for a didactic image because it could be mistaken for an operational readiness authorization and/or violates the single-term image requirement. The valid replacement specification now requires a standalone SAMPLE — NOT FOR OPERATIONAL USE form, blank/unchecked or UNDER REVIEW fields, and no signatures or READY/clearance wording. Detailed disposition: `docs/OEA-20-UNAPPROVED-CANDIDATES-VISUAL-REVIEW-2026-12-18.md` (commit `9f287a364368ca62da2da7ff490799a8cf355967`).


## Batch 36 — Readiness Declaration candidate now prepared

A standalone `READINESS DECLARATION` candidate has been generated: an officer reviews a five-item checklist (Safety Equipment, Crew Readiness, Systems Status, Weather Conditions, Operational Plan) with every checkbox empty, a clear `UNDER REVIEW` status, and a prominent `SAMPLE — NOT FOR OPERATIONAL USE` warning. It contains no signature, READY stamp, or operational clearance claim. Candidate path in working session: `/mnt/data/wide_crisp_anime_style_illustration_of_a_ship_bri.png` (1536 × 1024).

This candidate has not yet been uploaded to the repository or integrated. All batch 36 source files remain unchanged and REWORK_PENDING. Detailed visual review recorded in the candidate report (commit `3368bd635b83d3a90f1f59ca93b5115071bcfcdc`).


## Batch 36 candidate handoff package

A ZIP package containing three standalone visual candidates (Emergency Call Sign, Emergency Contact List, Readiness Declaration) was assembled and integrity-checked: `OEA_BATCH36_REWORK_CANDIDATES_2026-12-18.zip` (5,804,346 bytes). It was saved to the user's Library under `/OFFSHORE ENGLISH ACADEMY/REWORK/`. This is a review handoff only: no candidate is counted as approved or integrated. Binary upload to the TEST Git branch and repository-side verification remain outstanding; source dispositions, visual map, and offline CORE remain unchanged.


## Batch 36 package second-pass QA

The three PNGs inside the handoff ZIP were reopened individually. Emergency Contact List and Readiness Declaration meet their candidate-level visual safeguards and can proceed to repository-ingestion review. Emergency Call Sign is a correct-topic draft but still lacks a displayed sample call-sign value and an explicit `SAMPLE — NOT FOR OPERATIONAL USE` footer; it is not ready for approval. None of the three has been integrated into the TEST repository tree; the archive is a Library handoff only. Detailed item review: `docs/OEA-20-UNAPPROVED-CANDIDATES-VISUAL-REVIEW-2026-12-18.md` (commit `9364dbc5e204bae4ff85ae8af8891753029ff23a`).


## Current course-term reconciliation — 2026-12-18 (r27)

The latest item-level reconciliation covers all 731 unique terms in the 16 current course-data files (640 lesson terms plus 91 glossary terms): **602 approved working routes**, **129 terms without a current approved map key**, **0 broken paths**, and **0 mapped routes using an unapproved/HOLD/REWORK image**. All 602 assigned paths exist and are included in service-worker CORE. The itemized record is `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.csv` and its summary is `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.md`.

The prior item-level CSV reported 496 approved assignments and 231 missing keys. Source inspection found 184 mapping lines (143 unique normalized keys) misplaced inside the `meaningObserver` callback rather than the `TERM_IMAGES` object, causing JavaScript validation to fail and leaving those mappings inactive. The 143 keys were restored to `TERM_IMAGES`; 83 correspond to current course terms and 60 are legacy aliases. Six ineligible routes were removed: four assets not listed in the approval register and the two reopened REWORK images (`service-due-date.png`, `rest-hour-record.png`). No image binary was deleted or overwritten. The 129 unresolved terms remain the next assignment queue. Static verification only; browser rendering and real offline reopening remain pending.


## Assignment pass r27 — 2026-12-18

Sixteen new terms were mapped to unused approved illustrations, and `appraisal record` was reassigned to the unused `performance-evidence.png` asset. The 17 selected files were already present in CORE, so no cache-list expansion was needed. The reconciled course ledger now reports **602 approved mapped terms, 129 without an approved key, 0 broken paths and 0 active unapproved routes**. The 602 mappings use 510 unique image paths (92 repeated uses across 80 groups); neither pass added repeated paths. Nine additional terms were assigned in the second pass.

The JavaScript map now passes the workflow's JavaScript validation step. The subsequent GitHub Pages publication step failed; therefore no successful preview deployment is claimed. Browser rendering and offline reopening remain pending.


## Second assignment pass r27 — 2026-12-18

Nine additional course terms were mapped to distinct unused approved illustrations: cargo acceptance, transfer authorisation, connection integrity, offshore installation, document revision, emergency communication failure, conning command, watch alarm and hand signal. All nine paths exist, are approved and are included in CORE. The updated course ledger now records **602 approved mapped terms, 129 without an approved key, 0 broken paths and 0 active unapproved routes**. These assignments did not increase image reuse.


## Assignment pass r28 — 2026-12-18

Four additional pending terms were assigned unused, approved images: deficient lighting → emergency lighting; hose assembly certificate → hose pressure certificate; cargo manifest discrepancy → cargo delivery discrepancy; requisition approval → shore-office approval. The two newly cached files (emergency lighting and hose pressure certificate) were added to service-worker CORE. All four assignments use distinct paths that were not previously assigned to the current 731 course terms. The reconciliation now records **606 approved assignments, 125 terms without an approved map key, 0 broken paths and 0 active unapproved routes**. Unique paths increase from 510 to **512**; repeated uses increase from 92 to **94**. Two of the four assignments reuse an already-integrated illustration because the existing image depicts the same concept (cargo discrepancy and shore-office approval); the other two use newly added distinct paths. Cache version: `oea-course-v4-full-image-audit-r30-20261218`. Static validation only; browser rendering and real offline reopen remain outstanding.


The r28 GitHub Pages preview workflow (run `50300711026`, run number 879) completed successfully. JavaScript validation, Pages configuration, upload and publication all succeeded. Preview URL: https://capitanoyosa1.github.io/OFFSHORE-ENGLISH-ACADEMY-TEST/ . Browser-level visual and offline-reopen checks remain outstanding.


## Assignment pass r29 — 2026-12-18

Thirteen pending terms received distinct, previously unused approved images: standby position, defective repeater, course alteration, steering mode selector, wave period, hose handling team, test bench, lockout device, shore-base inventory, tool inspection register, broadcast intelligibility, announcement repeat interval and sound signal interval. All 13 files were already in service-worker CORE, so the offline cache list did not need expansion. Totals: **619/731 assigned**, **112 without an approved map key**, **0 broken paths**, **0 active unapproved routes**, **525 unique image paths**, and **94 repeated uses**. Static validation and browser/offline verification are separate; no browser visual check is claimed.


## Assignment pass r30 — 2026-12-18

Six more terms were assigned distinct unused approved images: standing order acknowledgement, competent person, hazardous energy, platform radio identifier, installation manager and crew muster confirmation. All six paths were already in service-worker CORE. Totals: **625/731 assigned**, **106 without an approved map key**, **0 broken paths**, **0 active unapproved routes**, **531 unique image paths**, **94 repeated uses**. No new artwork was generated in this pass.


The service-worker cache was bumped to `oea-course-v4-full-image-audit-r30-20261218` so installed PWAs fetch the updated visual map; `js/oea-visual-map.js` is already in CORE. The latest r30 preview workflow is queued/pending at time of this note.


## r31 — 92 approved visuals assigned to pending terms — 2026-12-18

At the user's direction, all 92 unused assets with an APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION disposition were assigned one-to-one to 92 distinct pending course terms using the closest available contextual/lexical association. All 92 paths were already registered as approved; all are now explicit visual-map routes and have been added to service-worker CORE where absent. The reconciliation marks these as ASSIGNED_APPROVED_CONTEXTUAL_CACHED and exact_approved_asset_match=false to distinguish contextual associations from exact matches. This is a visual vocabulary aid only, not technical equivalence or operational instruction. The source register dispositions were not changed. The three known REWORK items (squat effect, service due date, rest-hour record) remain excluded.

New assignments: 92. Pending before: 106. Pending after: 14 (11 eligible unmatched terms plus 3 REWORK items). New unique paths: 92. Cache: oea-course-v4-full-image-audit-r31-20261218.

Unmatched eligible terms: commercial terms; incoterms; customs declaration; purchase requisition number; supplier confirmation; warehouse collection; delivery shortfall; urgent procurement; vendor evaluation; portable megaphone; tensioning lever. REWORK exclusions: squat effect; service due date; rest-hour record.

Browser rendering and offline reopen validation remain outstanding.


## r32 — 11 new term illustrations generated — 2026-12-18

Generated 11 individual 640×640 candidate images for the final 11 non-REWORK pending terms: commercial terms; incoterms; customs declaration; purchase requisition number; supplier confirmation; warehouse collection; delivery shortfall; urgent procurement; vendor evaluation; portable megaphone; tensioning lever. Each has a dedicated filename and a matching visual concept. The contact sheet was split into 11 files and packaged as `OEA-r32-11-new-term-images.zip`. The new manifest is `docs/OEA-R32-11-NEW-IMAGES-MANIFEST-2026-12-18.md`.

These are awaiting individual visual approval and binary integration. They have not yet been counted as assigned/integrated, and no routes were added to avoid broken references. The three REWORK terms remain separate.


## r32 — 11 new generated term images integrated — 2026-12-18

The 11 r32 JPG files were uploaded by the repository owner to `assets/generated_batches/OEA_batch39_25_separadas/` and verified individually in the TEST branch. The contact sheet was visually reviewed: all 11 are distinct, recognizable merchant-marine vocabulary associations and suitable as learning aids.

- Added 11 term routes to `js/oea-visual-map.js`.
- Added all 11 paths to service-worker CORE and advanced the cache to `oea-course-v4-full-image-audit-r32-20261218`.
- Updated all 11 corresponding glossary/lesson rows in `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.csv`.
- Reconciled course scope: **728 assigned / 731 total**, **3 without a map key**. The remaining three are the separately excluded REWORK terms: `squat effect`, `service due date`, and `rest-hour record`.
- Static syntax validation passed for both `js/oea-visual-map.js` and `sw.js`; ledger count verified at 731 rows with 11 r32 assignments.
- Master approved-asset register was not located among the accessible paths in this pass; its separate register-row reconciliation remains outstanding. No changes were made to `main`.

This is static repository validation. Browser rendering, offline reopening, and a successful GitHub Pages workflow must still be checked before claiming full deployment verification.


## r33 — three pending REWORK terms resolved — 2026-12-18

The repository owner uploaded corrected English-only replacements to `assets/approved_terms/`. Each binary was fetched from the TEST branch and visually inspected:

- `squat-effect.png`: offshore vessel illustration clearly showing reduced under-keel clearance; no embedded Spanish.
- `service-due-date.png`: clean calendar/due-date illustration in English, without a fabricated operational date.
- `rest-hour-record.png`: clean rest-hour log with Date, Work Hours, Rest Hours and Remarks; no unrelated project stamp.

Integration completed:
- Added exact semantic mappings and approved-term entries in `js/oea-visual-map.js`.
- Added all three files to service-worker CORE; cache advanced to `oea-course-v4-full-image-audit-r33-20261218`.
- Updated the three term rows in `docs/OEA-TERM-IMAGE-RECONCILIATION-2026-12-18.csv` to `ASSIGNED_APPROVED_CACHED`.
- Updated the master approved-asset register to `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`.
- Updated the historical generated-source ledger to `SUPERSEDED_BY_APPROVED_DERIVATIVE`; original source images remain retained.

Static syntax validation passed for both `js/oea-visual-map.js` and `sw.js`. All three exact paths, mappings, cache entries, and reconciliation rows were re-fetched and confirmed in the TEST branch.

Course vocabulary reconciliation is now **731/731 terms assigned** (no remaining `NO_MAP_KEY` rows). This closes the three outstanding vocabulary-image assignments. It does not certify the entire 880-image repository audit or browser/offline runtime: actual lesson rendering, service-worker installation, offline reload, and Pages deployment status remain to be checked. Production `main` remains untouched.


## Integral repository audit — 2026-12-18

Published the full audit in `docs/OEA-INTEGRAL-IMAGE-AUDIT-2026-12-18.md`.

- Current raster tree: 970 paths (876 PNG, 94 JPG), 750 unique binary contents, 220 exact duplicate groups.
- Of the 220 duplicate groups, 218 are byte-identical approved-term/source-batch pairs and two are module-photo/term-photo cross-copies. No duplicate was deleted.
- Master approval register: 645 rows = 624 approved, 20 REWORK_PENDING, 1 HOLD_OWNER_CONFIRMATION; every registered path exists.
- QA register: 643 paths = 570 low-resolution references and 73 visual candidates pending technical validation; every QA path exists.
- Course vocabulary: 731/731 assigned.
- Visual map: 650 unique referenced image paths; all exist and are cached in CORE after repairing two aliases and precaching the bridge fallback. Service-worker cache is r35. Static syntax checks passed.
- Historical draft manifest: 885 rows (not 880), 884 distinct target filenames, 14 basename matches and 871 with no matching basename. The 880-item source list is not authoritative/reconciled; batches 1–12 are absent as individual source folders.
- Added `docs/OEA-IMAGE-DUPLICATE-BLOB-REGISTER-2026-12-18.csv` and `docs/OEA-MARITIME-IMAGE-MANIFEST-RECONCILIATION-2026-12-18.csv`.

The inventory and static route/cache reconciliation are complete for the data currently available in this branch. The full 880-image certification remains OPEN pending recovery of the authoritative source inventory, individual disposition of the 20 REWORK and one HOLD, technical review of the 73 candidates, and real browser/offline verification. Production `main` remains untouched.


## Individual review of the 20 REWORK items — 2026-12-18

All 20 PNGs were opened individually. Each is a low-resolution contact-sheet crop (~300×200 px), so none is promoted to an approved master. The 20 rows in the master register now contain an individual replacement brief and explicit reason for retaining REWORK. A separate review file documents the visual finding and replacement requirement for each term: `docs/OEA-20-REWORK-INDIVIDUAL-VISUAL-REVIEW-2026-12-18.md`.

Specific content corrections captured in the briefs include: clipped Message Acknowledgement heading; misspelled “CRANG” on Crane Slew Limit; generic/non-emergency scene for Emergency Response Party; clipped Pollution Response Plan text; Pilot Card composition needing pilot-specific manoeuvring data; Critical Message Format needing fictional/masked data; Emergency Call Sign needing a non-operational example; Emergency Contact List needing blank/masked phone numbers.

- Individual visual reviews: 20/20.
- Promoted to approved: 0.
- REWORK retained with individual replacement briefs: 20.
- HOLD Professional Reference: unchanged and separate.
- Original files deleted: 0.
- Course map changed: no; these low-resolution candidates are not mapped as new approved masters.

The 20 replacement assets still need to be generated as independent high-resolution files, uploaded, visually reviewed, and then integrated into the map and offline cache. The 20 REWORK items are **not yet resolved**.
