# OEA — Approved reference style comparison
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Exact approved references opened
- `assets/approved_terms/equipment-service-interval.png`
- `assets/approved_terms/rest-hours.png`

The reference PNGs were retrieved from the TEST Git tree as base64 and visually opened. Their shared visual language includes a maritime work context, adult anime-style crew/officer, navy/blue panels, clear English maritime labels, and practical vocabulary association. The older reference images are smaller and simpler; the new candidates are more polished/high-resolution but remain within the same broad visual family.

## Candidate comparison

### Service Due Date V2
File: `service-due-date-candidate-V2-DRAFT-2026-12-18.png`
- Single maritime deck context and adult merchant-marine officer.
- Navy/blue and gold accent palette; clear title.
- Blank/undated calendar avoids inventing a real maintenance date.
- Checklist labels are readable and directly support the term.
- No Spanish text, personal data, signatures, seals, or false certification.
- The large slogan “Plan maintenance on time” is appropriate educational reinforcement.

Decision: **VISUAL STYLE AND DIDACTIC REVIEW PASSED.** This is not repository-integrated and does not yet close the REWORK item.

### Rest Hour Record V2
File: `rest-hour-record-candidate-V2-DRAFT-2026-12-18.png`
- Single bridge context with adult uniformed officer.
- Navy/blue and gold accents consistent with the approved `rest-hours.png` reference.
- Main blank table clearly shows Date, Work Period, Rest Period, Total Hours, and Initials.
- No fabricated hours or personal records.
- Secondary clipboard detail is small, but the primary inset is legible and carries the vocabulary.
- No Spanish text or unrelated overlay.

Decision: **VISUAL STYLE AND DIDACTIC REVIEW PASSED.** This is not repository-integrated and does not yet close the REWORK item.

## Squat Effect
`squat-effect` remains REWORK_PENDING. V5/V6 review remains as recorded in the addendum. No style comparison can compensate for the incorrect draft-arrow geometry.

## Integration status and integrity
- Service Due Date V2 and Rest Hour Record V2 are visually accepted as candidates only.
- Their binary PNG files have not been committed to the repository tree.
- No master register, legacy ledger, visual map, or service-worker CORE disposition has been changed.
- Original source images remain unchanged.
- Production `main` remains untouched.
- No 880/880 completion claim is made.

## Next required operation
Perform binary ingestion of the two exact candidate PNGs into the TEST branch, verify blob SHA and file dimensions/format, update the appropriate asset references and records, and only then mark the two REWORK items integrated/approved.
