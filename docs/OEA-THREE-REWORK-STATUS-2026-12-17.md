# OEA — three remaining rework items (2026-12-17)

Branch: `image-inventory-audit-2026-12-15`  
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`

This note records the state without promoting unverified artwork into the approved asset directory.

| Term | Current disposition | Integration decision |
|---|---|---|
| Inspection Close-out | A corrected standalone candidate is available in the current ChatGPT work session as `inspection-close-out-final.jpg`. It shows a deck officer completing and signing an inspection report with a visible CLOSED mark. | Not yet in GitHub. Do not mark integrated until the binary is committed and visual-map routing is verified. |
| Command Endorsement | No verified, term-specific replacement image is available in the current work session. | Remains REWORK_PENDING. Do not substitute a generic STCW endorsement or command-handover image. |
| Command Philosophy | No verified, term-specific replacement image is available in the current work session. | Remains REWORK_PENDING. Do not substitute generic leadership/teamwork artwork. |

## Integrity rules
- Preserve the existing generated-batch originals.
- Do not move unapproved images into `assets/approved_terms/`.
- Do not add broken paths to `js/oea-visual-map.js`.
- Do not count a candidate as uploaded, integrated, or approved until the binary exists in the branch and the exact term mapping resolves to it.
- Production `main` remains untouched.
