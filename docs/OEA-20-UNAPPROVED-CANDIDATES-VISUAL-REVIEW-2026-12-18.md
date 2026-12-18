# OEA — visual review of 20 unapproved same-basename candidates

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## Decision

All **20** same-basename PNG candidates were opened and visually inspected individually. **0 are approved for integration; 20 remain REWORK_PENDING.** Matching filenames did not override the visual review. Original source files remain unchanged and none of these candidates was added to the visual map or service-worker CORE.

| Batch | File | Disposition | Visual finding / required correction |
|---:|---|---|---|
| 26 | `inspection-due-list.png` | REWORK_PENDING | La tabla queda cortada en la parte inferior; además, estados Due y checks verdes aparecen juntos y pueden contradecirse. Rediseñar con filas completas y estados visualmente inequívocos. |
| 26 | `inspection-close-out.png` | REWORK_PENDING | Borde residual de tarjeta vecina y cierre inferior cortado; el estado CLOSED y la firma no quedan completos. |
| 30 | `command-philosophy.png` | REWORK_PENDING | La última línea de la lista queda cortada; recuperar el panel completo. |
| 30 | `leadership-style.png` | REWORK_PENDING | Los atributos marcados/no marcados no aclaran si son ejemplo o evaluación; añadir contexto didáctico y completar el encuadre. |
| 30 | `crew-appraisal.png` | REWORK_PENDING | Criterios inferiores del formulario cortados; recuperar todos los criterios. |
| 31 | `equipment-service-report.png` | REWORK_PENDING | Campos inferiores cortados y franja residual de otra tarjeta en el borde superior. |
| 31 | `daily-vessel-report.png` | REWORK_PENDING | Filas inferiores cortadas y nombre de buque visible; usar identificación ficticia y claramente ilustrativa. |
| 32 | `message-acknowledgement.png` | REWORK_PENDING | Título cortado a la derecha; la escena muestra radio genérica y no comunica con claridad el acuse de recibo. |
| 32 | `offshore-passenger.png` | REWORK_PENDING | Título cortado a la derecha; corregir encuadre y mantener el contexto de pasajero offshore. |
| 32 | `portable-gas-detector.png` | REWORK_PENDING | Título cortado a la derecha; rehacer con título y equipo completos. |
| 33 | `emergency-response-party.png` | REWORK_PENDING | Título incompleto a la derecha; rehacer con encuadre completo. |
| 33 | `shipboard-pollution-response-plan.png` | REWORK_PENDING | Texto inferior cortado y nombre de buque con apariencia de dato real; usar datos ficticios o eliminar identificadores. |
| 33 | `crane-slew-limit.png` | REWORK_PENDING | Error ortográfico visible en el rótulo del límite de giro; corregir texto y mantener la asociación visual. |
| 34 | `pilot-card.png` | REWORK_PENDING | Campos inferiores de la Pilot Card cortados; recuperar la tarjeta completa. |
| 34 | `bridge-watch-handover-checklist.png` | REWORK_PENDING | La lista de comprobación queda cortada en la parte inferior; no se ve el contenido completo. |
| 34 | `vessel-particulars.png` | REWORK_PENDING | Lista de características del buque cortada y nombre de buque visible; usar buque ficticio claramente ilustrativo. |
| 36 | `critical-message-format.png` | REWORK_PENDING | La ficha muestra nombre de buque, coordenadas y datos de emergencia que parecen operativos/reales; sustituir por datos claramente ficticios, esquemáticos y marcados SAMPLE. |
| 36 | `emergency-call-sign.png` | REWORK_PENDING | Incluye nombre de buque y call sign identificable; rehacer con identificadores ficticios claramente marcados SAMPLE. |
| 36 | `emergency-contact-list.png` | REWORK_PENDING | Muestra números telefónicos concretos y contactos que parecen reales; sustituir por datos ficticios no marcables (p. ej. XXX) y marcar SAMPLE. |
| 36 | `readiness-declaration.png` | REWORK_PENDING | La declaración usa nombre de buque y lenguaje que parece una declaración operativa; rehacer como ejemplo didáctico ficticio, marcado SAMPLE / NOT FOR OPERATIONAL USE. |

## Batch 36 privacy and operational-simulation safeguards

The four batch 36 candidates were also visually reviewed. They contain vessel identifiers, a call sign, specific position information, concrete telephone numbers, or operational-sounding readiness language. These must not be published as real operational records. Any replacement must use clearly fictional placeholders, avoid real contact details or coordinates, and carry a visible `SAMPLE` / `NOT FOR OPERATIONAL USE` label where appropriate.

## Integration decision

- Keep all 20 PNG sources out of `assets/approved_terms/`.
- Keep their broken SVG routes unresolved; do not route to unapproved candidates.
- Do not add any of these files to service-worker CORE.
- Create clean replacement derivatives in the approved OEA semi-realistic merchant-marine visual style, English-only, with complete framing and no unrelated borders or overlays.
- Inspect each replacement individually before updating the master register, visual map, and offline precache.

This review does not alter the original 194-row disposition ledger. Four batch 36 items were additional unregistered same-basename candidates and are documented here as REWORK_PENDING pending ledger reconciliation. No claim is made that the 880-image target or runtime/offline behavior is certified.



## Master-register reconciliation — 2026-12-18

All 20 reviewed candidates have now been added to `APPROVED-ASSET-REGISTER-ALL-2026-12-16.csv` with explicit `REWORK_PENDING` status. This is a disposition record only: it does not approve, copy, map, or cache any of the source images.

- 16 entries (batches 26 and 30–34) already had corresponding rows in the separate 194-row pending ledger.
- 4 batch 36 entries are supplemental to that 194-row ledger; they are now captured in the master register without changing the 194-row ledger's scope or row count.
- The 20 source paths are unique in the master register.
- All originals remain unchanged and none was added to `assets/approved_terms/`, the visual map, or service-worker CORE.


## Second visual pass — full-size crop and content verification

A second individual opening pass was completed for the remaining candidates, confirming the original REWORK decisions and refining the replacement requirements:

- **Batch 31 — `daily-vessel-report.png`:** the vessel name `SAAVEDRA TIDE` is legible on the ship illustration, and the report content is clipped at the lower edge. Replace the vessel identity with a neutral fictional label (e.g. `SAMPLE VESSEL`) and show the full report panel.
- **Batch 31 — `equipment-service-report.png`:** the lower report rows are clipped; a fragment of an unrelated red/white graphic is visible along the top edge. Remove the stray fragment and show the complete form.
- **Batch 32 — `message-acknowledgement.png`:** the heading is clipped at the right edge and `SAAVEDRA TIDE` appears in the background. The replacement should show a clear acknowledgement exchange (e.g. received / understood) without a vessel identity.
- **Batch 32 — `offshore-passenger.png`:** the heading is clipped and the same vessel identity appears in the background. Reframe and use a generic offshore support vessel without legible identifying marks.
- **Batch 32 — `portable-gas-detector.png`:** the title is clipped at the right edge. Keep the detector screen generic and ensure the full heading is visible.
- **Batch 33 — `emergency-response-party.png`:** the heading is clipped at the right edge. Keep the team scene, but restore safe margins around the full title.
- **Batch 33 — `shipboard-pollution-response-plan.png`:** the lower plan content is clipped and `SAAVEDRA TIDE` appears on the vessel. Use a generic vessel and show the full plan sheet.
- **Batch 34 — `bridge-watch-handover-checklist.png`:** the checklist extends below the crop. Redesign with fewer legible rows rather than shrinking text or clipping the checklist.
- **Batch 34 — `pilot-card.png`:** the lower pilot-card fields are clipped. Show a complete but simplified educational card, with no operationally sensitive particulars.
- **Batch 34 — `vessel-particulars.png`:** the list is clipped and the ship name `SAAVEDRA TIDE` is legible. Replace with a generic sample vessel and complete the list.

The second pass does not change any status: all remain `REWORK_PENDING`. The source files remain preserved and excluded from integration.


## Batch 36 — second visual inspection and replacement specification

The four source images were reopened and checked individually at their stored dimensions. The REWORK disposition is confirmed:

- `critical-message-format.png`: the sample identifies the vessel as `SAAVEDRA TIDE`, includes precise position coordinates, and describes a medical emergency. Replace with conspicuously fictional/sample data (e.g. `SAMPLE VESSEL`, `POSITION: SAMPLE ONLY`, `NATURE: TRAINING EXERCISE`); retain the message-field vocabulary without exposing real-looking operational particulars. Ensure the entire form is visible.
- `emergency-call-sign.png`: the speech bubble repeats the identifiable vessel name and a concrete call sign. Replace with `SAMPLE VESSEL` and `SAMPLE CALL SIGN`; do not reuse the original call sign.
- `emergency-contact-list.png`: the list shows concrete telephone numbers for emergency contacts. Replace every number with clearly non-dialable placeholders such as `NOT FOR USE` or `SAMPLE ONLY`; retain the contact-category vocabulary. Do not publish the displayed numbers as course contact details.
- `readiness-declaration.png`: the dialogue names the vessel and makes an unqualified statement that crew, equipment, and systems are ready to proceed. Redesign as an explicitly fictional classroom example with a visible `SAMPLE — NOT FOR OPERATIONAL USE` marking and neutral wording such as `Readiness is being reviewed`, not a real operational authorization.

All four remain `REWORK_PENDING`. Originals remain unchanged and excluded from the approved route map and offline CORE.


## Batch 36 — first replacement candidate generated

A new standalone `CRITICAL MESSAGE FORMAT` teaching illustration was generated after confirming the source's vessel identity, precise position, and medical-emergency particulars. The candidate replaces those with `SAMPLE VESSEL`, `SAMPLE ONLY`, and `TRAINING EXERCISE`; it retains the five message fields and prominently displays `SAMPLE — NOT FOR OPERATIONAL USE`. The full board is visible and the content is English-only.

Working candidate: `/mnt/data/wide_crisp_colorful_illustrated_poster_style_sce.png` (1536 × 1024).

This is a generated candidate only. It has not been uploaded to TEST, re-opened from GitHub, approved, mapped, or cached. Original batch 36 source remains unchanged and `REWORK_PENDING`.


## Batch 36 derivative-generation quality gate — 2026-12-18

During the next correction attempt, several generated drafts repeatedly returned the **Critical Message Format** topic even though the intended targets were Emergency Call Sign and Emergency Contact List. These are topic mismatches and are rejected; they must not be renamed or repurposed as replacements for the requested terms.

The only candidate that may be considered for the Critical Message Format concept is the explicitly labeled sample/training board. It is still pending visual comparison, repository upload, and verification. No candidate has been integrated.

The remaining batch 36 work is still:
- Emergency Call Sign — must visually teach the spoken vessel call sign/radio identification, using a clearly fictional `SAMPLE VESSEL` and `SAMPLE CALL SIGN`.
- Emergency Contact List — must show contact categories with non-dialable placeholders such as `NOT FOR USE`, never realistic phone numbers.
- Readiness Declaration — must be a classroom-only review example with a prominent `SAMPLE — NOT FOR OPERATIONAL USE` warning and no operational authorization language.

All four source files remain unchanged and `REWORK_PENDING`.


## Batch 36 — Emergency Call Sign replacement candidate

A standalone `EMERGENCY CALL SIGN` candidate has now been generated. It shows a merchant-marine officer transmitting on a handheld VHF radio, a sample MAYDAY opening using `SAMPLE VESSEL`, and a checklist of the information to include: call sign, nature of emergency, position, and intention. The lower warning is clearly marked `SAMPLE — NOT FOR OPERATIONAL USE`.

Candidate file: `/mnt/data/a_clean_crisp_anime_style_maritime_training_illu.png` (1536 × 1024).

Visual review: the subject is now correctly Emergency Call Sign (not Critical Message Format), the vessel identity is generic, the complete panel is visible, and no real contact details or precise coordinates appear. The panel teaches the required call-sign element but does not invent a specific call-sign value. Suitable to retain as a candidate pending binary ingestion and final repository-side inspection; not yet approved or integrated.

Original batch 36 `emergency-call-sign.png` remains unchanged and `REWORK_PENDING`.


## Batch 36 — Emergency Contact List replacement candidate

A standalone `EMERGENCY CONTACT LIST` candidate was generated and reviewed. It shows Coast Guard, Port Control, Offshore Platform, Medical/Medevac, Company DPA, and MRCC categories. Every contact value is replaced by `NOT FOR USE` or `SAMPLE ONLY`; no phone numbers are shown. The lower warning reads `TRAINING EXAMPLE — NOT FOR OPERATIONAL USE`.

Candidate file: `/mnt/data/a_bright_clean_colorful_anime_style_instructiona.png` (1536 × 1024).

The subject is correctly Emergency Contact List, the six categories are readable, and the warning is prominent. This candidate is suitable to proceed to repository-ingestion review only after exact binary upload and re-open verification. It is not approved or integrated yet.

Original batch 36 `emergency-contact-list.png` remains unchanged and `REWORK_PENDING`.


## Batch 36 — Readiness Declaration generation rejection

The generation attempt for `readiness-declaration.png` returned unrelated Emergency Call Sign artwork (and earlier a combined triptych with a READY stamp). Both are rejected for this term. A readiness declaration must be a standalone educational review form, clearly marked `SAMPLE — NOT FOR OPERATIONAL USE`, with neutral status language such as `Readiness items under review`; it must not state or imply that a vessel, crew, or equipment is cleared to proceed. No generated artwork is accepted for this term yet.

## Batch 36 candidate summary after this continuation

- Emergency Call Sign: standalone sample-vessel radio call candidate generated; pending binary upload and repository re-open verification.
- Emergency Contact List: standalone list of six contact categories with `NOT FOR USE` / `SAMPLE ONLY` placeholders and prominent training warning; pending binary upload and repository re-open verification.
- Readiness Declaration: no acceptable standalone replacement generated; topic-mismatched drafts rejected.

All original sources remain unchanged and `REWORK_PENDING`. No candidate has been approved, added to approved_terms, visual map, or service-worker CORE.


## Batch 36 — Readiness Declaration attempts continued; drafts rejected

The latest attempts produced:
1. A standalone form with checked items and a prominent `READY` stamp, implying an actual operational readiness determination.
2. A second signed declaration with all readiness items checked and another `READY` stamp.
3. A three-topic triptych combining Emergency Call Sign, Emergency Contact List, and Readiness Declaration, with a “READY FOR SAFE OPERATIONS” conclusion.

All three are rejected for this learning asset. The first two visually imply that a real vessel/crew/equipment readiness review has been completed; the third violates the requirement for one standalone image per vocabulary term and still implies clearance to operate.

No Readiness Declaration replacement is accepted. A valid candidate must be standalone, clearly labeled `SAMPLE — NOT FOR OPERATIONAL USE`, show review fields as blank/unchecked or `UNDER REVIEW`, and avoid signatures, completion stamps, or language declaring the vessel ready to proceed. The source remains unchanged and `REWORK_PENDING`.


## Batch 36 — Readiness Declaration standalone candidate prepared

A new standalone `READINESS DECLARATION` candidate was generated and visually reviewed. It shows a merchant-marine officer reviewing a checklist on the bridge. The checklist has five empty boxes (Safety Equipment, Crew Readiness, Systems Status, Weather Conditions, Operational Plan), and a clear `UNDER REVIEW` status panel. A prominent red footer reads `SAMPLE — NOT FOR OPERATIONAL USE`.

Candidate file: `/mnt/data/wide_crisp_anime_style_illustration_of_a_ship_bri.png` (1536 × 1024).

This version passes the key visual safety gate: no completed checkboxes, no signature, no READY stamp, no operational clearance claim. The board's explanatory sentence describes the purpose of a readiness declaration; the actual state remains explicitly UNDER REVIEW and SAMPLE ONLY. Candidate is suitable to proceed to binary ingestion review, but is not approved or integrated until the exact binary is uploaded to TEST and reopened for verification.

Original batch 36 `readiness-declaration.png` remains unchanged and `REWORK_PENDING`.


## Batch 36 — three-candidate review package assembled

The following exact generated files were assembled into a standalone review package:
- `emergency-call-sign-candidate.png` — `SAMPLE VESSEL` radio-call teaching panel.
- `emergency-contact-list-candidate.png` — contact categories with `NOT FOR USE` / `SAMPLE ONLY` placeholders.
- `readiness-declaration-candidate.png` — empty checklist, `UNDER REVIEW`, and `SAMPLE — NOT FOR OPERATIONAL USE`.

Package: `OEA_BATCH36_REWORK_CANDIDATES_2026-12-18.zip` (5,804,346 bytes). ZIP integrity check passed. The archive was saved to the user's Library at `/OFFSHORE ENGLISH ACADEMY/REWORK/OEA_BATCH36_REWORK_CANDIDATES_2026-12-18.zip`.

The package is a handoff/review deliverable, not a repository integration. All three candidates remain pending exact binary upload to the TEST branch, repository-side reopen/visual verification, and master-register reconciliation. The original source files remain unchanged and REWORK_PENDING. No visual-map or service-worker changes were made.


## Batch 36 — package contents re-opened and checked individually

The exact three PNGs inside `OEA_BATCH36_REWORK_CANDIDATES_2026-12-18.zip` were reopened from the assembled package for a stricter second-pass check:

- `emergency-contact-list-candidate.png`: topic and six categories are clear; every contact value is a non-dialable placeholder and the warning `TRAINING EXAMPLE — NOT FOR OPERATIONAL USE` is prominent. Candidate may proceed to final repository-ingestion review.
- `readiness-declaration-candidate.png`: all five checkboxes are empty, status is `UNDER REVIEW`, and `SAMPLE — NOT FOR OPERATIONAL USE` is prominent. No signature or READY/clearance stamp. Candidate may proceed to final repository-ingestion review.
- `emergency-call-sign-candidate.png`: the radio-transmission topic is correct and `SAMPLE VESSEL` is used, but the graphic does not actually display a sample call-sign value and lacks the explicit `SAMPLE — NOT FOR OPERATIONAL USE` footer. Retain as a useful draft, but require one final refinement before approval.

Thus the ZIP is valid as a handoff archive, but it is **not** a fully approved three-image set. No candidate has been uploaded to the TEST Git tree, added to approved_terms, visual map, or offline CORE. All original sources remain unchanged and REWORK_PENDING.
