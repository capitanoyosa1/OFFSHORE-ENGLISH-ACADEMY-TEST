# OEA — Semantic image replacement audit

Date: 2026-12-18  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Branch: `image-inventory-audit-2026-12-15`

## User's binding criteria

- Use only images already present in the existing OEA repositories/repertoires.
- Candidate must be newer than the currently assigned/source image. Use batch provenance and dated review records where available; if age cannot be demonstrated, do not promote it.
- Candidate must pass the OEA visual rules: exact maritime meaning, English-only, complete framing, readable heading/content, no stray collage fragments, no personal/operational identifiers, and consistent merchant-marine visual style.
- Do not replace with a merely similar but semantically different image.
- Do not generate or import external/new artwork for this pass.

## Replacement integrated

| Term | Previous active route | Existing repository candidate | Evidence and decision |
|---|---|---|---|
| Inspection close-out (Module 13 glossary) | `assets/Términos/Modulo-13/Leccion-07/Vocabulary/close-out-evidence.png` | `assets/Términos/_ALTERNATIVAS/NO-ASIGNADAS/coleccion-aprobadas/inspection-close-out-corrected.jpg` | Approved corrected derivative dated 2026-12-18 in its review record; source batch 26 is older. Full-size image inspected: exact close-out checklist, English-only, full framing, corrected/verified/closed states. Replaced in visual map, registered against the actual repository path, and added to service-worker CORE. |

## Candidates deliberately not promoted

- **Sound signal interval:** the Module 10 alternative shows a horn and interval timer, but its approval status and relative age versus the active image cannot be proven from the current master register/history. Do not use it yet.
- **Command endorsement:** the alternative is visually more legible, but is not registered as approved and its newer provenance is not established. Keep current assignment; pending.
- **Inspection due list:** the corrected derivative is described in a review record, but the exact binary is absent from the current Git tree. The existing document-revision image is not an exact substitute. Pending.
- **Message acknowledgement / time:** the batch 36 approved register references a file that is absent from the current Git tree. The existing alternative is not shown as approved/newer in the register. Pending.
- **Crane slew limit:** a corrected exact derivative exists in the repository and is visually acceptable, but this term is not an active course-map key in the current course vocabulary. Do not create an unused route.
- **Emergency contact list:** an approved sample candidate exists, but this concept is not an active course-map key. It is a training illustration only, not a real contact directory.
- **Emergency response party:** the available alternative still reads as a muster/crew meeting rather than a response party in action; do not promote.
- **Shipboard pollution response plan:** no exact newer approved alternative found.
- **Designated work leader:** the current candidate has an unrelated DP Console banner; the approved emergency-team-leader visual is a different role and was not substituted.
- **Sign-on record:** the current sample includes personal-looking name/signature; the crew-transfer manifest is not an exact sign-on record. No exact newer approved alternative found.
- **Appraisal record / Career progression:** current active lesson images were visually inspected and are clear, English-only and term-specific. No newer approved exact replacement was identified.
- **Urgency message:** current image directly depicts the GMDSS urgency message; no newer approved exact replacement identified.
- **Professional reference:** remains HOLD_OWNER_CONFIRMATION; not included in this replacement pass.

## Correction to the earlier two-image trial

The earlier proposed Sound Signal Interval and Command Endorsement alternatives were not supported by sufficient approval/provenance evidence. Their map changes were reverted, their service-worker entries removed, and the module registers restored. They are not counted as completed replacements.

## Technical verification

- The Inspection Close-Out glossary key now points to the existing corrected repository image.
- The corrected image is present in the Git tree and in service-worker CORE.
- Service-worker cache version was advanced.
- No original image was deleted or overwritten.
- All changes remain on the TEST branch; production `main` was not touched.
- GitHub Actions must complete successfully after this audit commit. Browser/Android visual and offline testing remain separate device checks.

## Outcome

**1 verified replacement integrated.** Other candidates remain pending unless their exact binary, approval status, recency and semantic fit can all be confirmed. A missing or uncertain candidate is not treated as approved.
