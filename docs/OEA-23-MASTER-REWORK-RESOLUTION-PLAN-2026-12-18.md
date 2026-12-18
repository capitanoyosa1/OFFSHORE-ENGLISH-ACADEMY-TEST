# OEA — 23 REWORK master-register resolution plan
Date: 2026-12-18
Branch: `image-inventory-audit-2026-12-15`

## Scope and safeguards
This work itemizes the 23 entries marked `REWORK_PENDING` in the 645-row master register. It is a resolution plan based on the existing visual-review reports and candidate-package QA, not an approval or integration event. All originals remain unchanged. No candidate is promoted to `assets/approved_terms/`, the visual map, or service-worker CORE by this report. Production `main` remains untouched.

## Itemized disposition

| # | Batch | Asset | Confirmed issue / correction required | Current derivative status | Next action |
|---:|---:|---|---|---|---|
| 1 | 19 | `squat-effect.png` | Spanish translation and explanatory sentence are embedded; course Spanish must remain optional. | No verified replacement recorded. | Create English-only visual; preserve original. |
| 2 | 25 | `service-due-date.png` | Spanish translation embedded in artwork. | No verified replacement recorded. | Create English-only visual; preserve original. |
| 3 | 26 | `rest-hour-record.png` | Unrelated “45/45 Images Reworked Approved” project overlay. | No verified replacement recorded. | Create clean English-only record illustration; preserve original. |
| 4 | 26 | `inspection-due-list.png` | Bottom table clipped; DUE labels conflict with green completion checks. | Corrected candidate prepared in batch 26 handoff; not repository-ingested. | Re-open exact candidate; confirm complete rows and consistent DUE/PENDING status. |
| 5 | 26 | `inspection-close-out.png` | Adjacent-card fragment and clipped lower CLOSED/signature area. | Corrected candidate prepared in batch 26 handoff; not repository-ingested. | Re-open exact candidate; confirm clean frame and complete close-out content. |
| 6 | 30 | `command-philosophy.png` | Final line of principles clipped. | Standalone candidate selected; included in V2 handoff, not repository-ingested. | Re-open exact selected candidate and verify all four principles. |
| 7 | 30 | `leadership-style.png` | Checked/unchecked attributes ambiguous as an evaluation. | Standalone candidate prepared; included in V2 handoff, not repository-ingested. | Re-open exact candidate; ensure four leadership styles are distinct and clearly instructional. |
| 8 | 30 | `crew-appraisal.png` | Lower appraisal criteria clipped. | Standalone candidate prepared; included in V2 handoff, not repository-ingested. | Re-open exact candidate; confirm all five criteria and clarify indicators are illustrative, not a real appraisal. |
| 9 | 31 | `daily-vessel-report.png` | Lower rows clipped; identifiable vessel name visible. | No verified replacement recorded. | Create complete sample report with generic SAMPLE VESSEL identity. |
| 10 | 31 | `equipment-service-report.png` | Lower report rows clipped and unrelated red/white graphic fragment at top. | No verified replacement recorded. | Create complete form; remove stray fragment. |
| 11 | 32 | `message-acknowledgement.png` | Heading clipped; identifiable vessel marking; image does not clearly teach acknowledgement. | No verified replacement recorded. | Create clear received/understood exchange, full heading, no vessel identity. |
| 12 | 32 | `offshore-passenger.png` | Heading clipped and identifiable vessel marking visible. | No verified replacement recorded. | Reframe complete title and generic offshore passenger vessel. |
| 13 | 32 | `portable-gas-detector.png` | Heading clipped at right edge. | No verified replacement recorded. | Recreate with complete heading and detector visible. |
| 14 | 33 | `crane-slew-limit.png` | Heading typo (“CRANG SLEW LIMIT”). | Corrected English-only derivative prepared locally; not repository-ingested. | Re-open exact derivative; verify spelling, warning and swing/exclusion-sector association. |
| 15 | 33 | `emergency-response-party.png` | Heading clipped at right edge. | No verified replacement recorded. | Recreate full heading and recognizable response-team scene. |
| 16 | 33 | `shipboard-pollution-response-plan.png` | Lower plan content clipped; identifiable vessel marking visible. | No verified replacement recorded. | Use generic vessel, full plan panel and no identifying marks. |
| 17 | 34 | `bridge-watch-handover-checklist.png` | Checklist extends below crop. | No verified replacement recorded. | Redesign with fewer legible rows; keep full checklist in frame. |
| 18 | 34 | `pilot-card.png` | Lower pilot-card fields clipped. | No verified replacement recorded. | Create complete simplified educational card without sensitive operational particulars. |
| 19 | 34 | `vessel-particulars.png` | List clipped and identifiable vessel name visible. | No verified replacement recorded. | Use fictional SAMPLE VESSEL and complete list. |
| 20 | 36 | `critical-message-format.png` | Identifiable vessel, precise position and emergency details appear operational. | Sample/training candidate prepared locally; not repository-ingested. | Re-open exact candidate; verify SAMPLE fields and NOT FOR OPERATIONAL USE warning. |
| 21 | 36 | `emergency-call-sign.png` | Identifiable vessel/call sign in original. | Draft exists but lacks displayed SAMPLE CALL SIGN value and explicit NOT FOR OPERATIONAL USE footer. | Refine candidate; do not approve current draft. |
| 22 | 36 | `emergency-contact-list.png` | Original has concrete phone numbers. | Candidate has six contact categories, non-dialable placeholders and training warning; not repository-ingested. | Re-open exact candidate; verify no dialable numbers and warning. |
| 23 | 36 | `readiness-declaration.png` | Original implies operational readiness/authorization. | Candidate has five empty boxes, UNDER REVIEW and SAMPLE — NOT FOR OPERATIONAL USE; not repository-ingested. | Re-open exact candidate; confirm no signature, READY stamp or clearance language. |

## Candidate status summary
- Prepared candidates/derivatives exist for 10 of the 23 entries: two batch 26, three batch 30, one batch 33, and four batch 36.
- Of those, batch 36 Emergency Call Sign still needs refinement; the other nine require exact-file re-open verification before any approval decision.
- No candidate listed here has been verified as uploaded into the TEST Git tree and integrated into the course.
- The remaining 13 entries have no verified replacement candidate recorded in the current audit evidence.

## Required completion gate for each item
1. Keep the original source unchanged.
2. Generate or select one standalone replacement in the approved OEA semi-realistic merchant-marine anime style; English-first; complete framing; no unrelated overlays.
3. Inspect the exact final PNG individually at full size.
4. Upload the exact binary to the TEST branch and reopen it from GitHub for verification.
5. Only after that, update the master register, approved asset location, exact visual-map key, and service-worker CORE; run static path checks.
6. Test actual browser rendering and offline reopen before calling the item fully integrated.

## CSV integrity note
The master register's `rest-hour-record.png` row has a malformed/unclosed quoted final field in the current CSV text, which causes ordinary CSV parsers to absorb following rows. The 23 REWORK entries were counted from the 23 explicit REWORK status lines in the repository text, not from a parser that silently repairs or guesses malformed CSV. Repair the CSV quoting in a separate controlled commit before machine-based downstream reconciliation; do not alter any disposition during that repair.

## Current result
This document closes the item-level planning pass only. It does not change any REWORK disposition, approve any image, or certify 880/880. The HOLD is handled separately first, as requested by the project owner.
