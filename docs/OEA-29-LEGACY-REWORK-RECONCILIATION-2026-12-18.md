# OEA — 29 legacy-ledger REWORK reconciliation and resolution plan
Date: 2026-12-18
Repository: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Branch: `image-inventory-audit-2026-12-15`

## Scope
This report handles the 29 `REWORK_PENDING` rows in `docs/OEA-PENDING-194-NORMALIZED-DISPOSITION-2026-12-17.csv`, after the separate HOLD and 23-entry master-register pass as requested.

## Exact filename reconciliation

The filename-level comparison yields:
- **29** REWORK rows in the legacy ledger.
- **19** exact filename overlaps with the 23-entry master-register REWORK list.
- **10** ledger-only REWORK entries.
- **4** batch 36 entries are master-register-only additions and are not part of the 194-row ledger scope.
- Therefore the union of the two REWORK lists is **33 distinct filenames** (23 master + 29 ledger − 19 overlaps).

This corrects the earlier provisional comparison that reported only three overlaps. That earlier result was caused by a malformed quoted field in the master CSV confusing the parser. The comparison here uses the explicit status lines and exact filename field, and the master CSV quoting defect remains documented for controlled repair.

## A. Nineteen overlaps — do not count or process twice

These 19 files are already itemized in `docs/OEA-23-MASTER-REWORK-RESOLUTION-PLAN-2026-12-18.md`. Their correction requirements and candidate states are inherited from that plan; the ledger row must remain linked to the same work item, not treated as a second image.

| Batch | Filename | Reconciliation |
|---:|---|---|
| 19 | `squat-effect.png` | Master REWORK #1; English-only replacement required. |
| 25 | `service-due-date.png` | Master REWORK #2; remove embedded Spanish. |
| 26 | `rest-hour-record.png` | Master REWORK #3; remove unrelated 45/45 overlay. |
| 26 | `inspection-due-list.png` | Master REWORK #4; complete rows and consistent DUE/PENDING states. |
| 26 | `inspection-close-out.png` | Master REWORK #5; clean full-frame CLOSED illustration. |
| 30 | `command-philosophy.png` | Master REWORK #6; complete all principles. |
| 30 | `leadership-style.png` | Master REWORK #7; distinct instructional styles and clear context. |
| 30 | `crew-appraisal.png` | Master REWORK #8; complete five criteria; illustrative only. |
| 31 | `daily-vessel-report.png` | Master REWORK #9; complete sample report and fictional vessel identity. |
| 31 | `equipment-service-report.png` | Master REWORK #10; complete form and remove stray graphic. |
| 32 | `message-acknowledgement.png` | Master REWORK #11; clear acknowledgement exchange and complete title. |
| 32 | `offshore-passenger.png` | Master REWORK #12; complete title and generic vessel. |
| 32 | `portable-gas-detector.png` | Master REWORK #13; complete title and equipment framing. |
| 33 | `crane-slew-limit.png` | Master REWORK #14; correct heading typo and verify corrected derivative. |
| 33 | `emergency-response-party.png` | Master REWORK #15; restore complete heading. |
| 33 | `shipboard-pollution-response-plan.png` | Master REWORK #16; complete plan and remove vessel identity. |
| 34 | `bridge-watch-handover-checklist.png` | Master REWORK #17; complete simplified checklist. |
| 34 | `pilot-card.png` | Master REWORK #18; complete simplified educational card. |
| 34 | `vessel-particulars.png` | Master REWORK #19; complete list and use fictional sample vessel. |

## B. Ten ledger-only entries — individual follow-up required

The current ledger evidence for these ten says the recovery identity has not been reconciled to the exact filename, or records a batch 29–30 correction queue. No replacement is promoted based on a similar filename or neighboring topic.

| # | Batch | Filename | Current evidence | Required next action |
|---:|---:|---|---|---|
| 1 | 19 | `sound-signal-interval.png` | Recovery identity not reconciled; provisional 42/45 recovery count does not prove this file was recovered. | Locate exact source/candidate; visually inspect signal interval association and any numerical text. Preserve REWORK until verified. |
| 2 | 30 | `appraisal-record.png` | Recovery identity not reconciled. Distinct from `crew-appraisal.png`; do not merge by topic similarity. | Locate exact source; inspect record content, legibility, privacy and whether it appears to be a real personnel record. Create fictional sample if needed. |
| 3 | 30 | `career-progression.png` | Recovery identity not reconciled. A separately reviewed Career Progression illustration exists in project history, but exact filename/binary identity must be proven before linking it. | Compare exact binary and hash/path with reviewed illustration; verify ranks/stripes and labels. Do not auto-approve from name similarity. |
| 4 | 30 | `command-endorsement.png` | Batch 29–30 correction queue; ledger says correct/redesign derivative. | Recover original and inspect exact wording, signatures/approval cues and whether it implies an actual authorization. Prepare fictional educational example if required. |
| 5 | 34 | `distress-call.png` | Recovery identity not reconciled. | Locate exact source and inspect call sequence/labels for clear vocabulary association; remove identifying vessel/call-sign data if present. |
| 6 | 34 | `echo-sounder-alarm-setting.png` | Recovery identity not reconciled. | Locate exact source; inspect legibility and whether any settings could be mistaken for universal operational limits. Keep as vocabulary illustration, not a technical setting recommendation. |
| 7 | 34 | `navigation-light-configuration.png` | Recovery identity not reconciled. | Locate exact source; check visual association and labels. Avoid presenting an inaccurate configuration as authoritative navigation guidance. |
| 8 | 34 | `position-sensor-integrity.png` | Recovery identity not reconciled. | Locate exact source; inspect DP/navigation context and labels. Avoid implying certification or operational verification. |
| 9 | 34 | `safety-message.png` | Recovery identity not reconciled. | Locate exact source; inspect message category and readability; ensure it is an educational example, not a live vessel instruction. |
| 10 | 34 | `urgency-message.png` | Recovery identity not reconciled. | Locate exact source; inspect urgency-message association and wording; distinguish urgency from distress without creating operationally misleading instruction. |

## Batch-level work queue

- Batch 19: 1 ledger-only item; plus 1 overlap already in master.
- Batch 30: 3 ledger-only items; plus 3 overlaps already in master.
- Batch 34: 6 ledger-only items; plus 6 overlaps already in master.
- Batches 25, 26, 31, 32, 33: all ledger REWORK entries overlap with the master list.

## Completion rules
1. Retrieve the exact original binary from the TEST tree or source archive; verify path and hash. Similar names do not prove identity.
2. Inspect the exact image individually at full size against the approved OEA semi-realistic merchant-marine style.
3. Decide whether it is salvageable by crop/edit or requires a new standalone illustration. Keep source unchanged.
4. Use English visible by default; Spanish only through optional course help. Avoid personal identifiers, real phone numbers, real vessel/call-sign particulars, and operational-looking authorization.
5. Inspect the final exact PNG. Only then upload to TEST, reopen from GitHub, update the master register and ledger consistently, map the exact course term, and add it to offline CORE.
6. Test browser rendering and offline reopen. A static file/path check alone is not runtime approval.

## Ledger data-quality note
The ledger's header defines six columns, but some rows have unquoted commas in the `next_action` text, producing more than six CSV fields. The file is still readable as line-oriented records for batch, filename, source path and disposition, but it must be normalized with proper CSV quoting before automated downstream processing. Do not alter dispositions while repairing quoting.

## Current outcome
- All 29 ledger REWORK filenames are accounted for in this report.
- Nineteen are linked to existing master-register work items; ten are additional distinct files.
- No status has been changed and no new image is approved or integrated by this reconciliation.
- The separate batch 30 `professional-reference.png` HOLD remains outside the 29 REWORK items and must retain its hold until the fictional replacement is completed and verified.
- This report does not certify the 880-image target or browser/offline runtime behavior.

## Addendum — corrected live reconciliation (2026-12-18, three-pass audit)

The earlier 29-row statement is a historical snapshot and is no longer the live ledger count. Re-reading the current `OEA-PENDING-194-NORMALIZED-DISPOSITION-2026-12-17.csv` gives 194 rows:
- 160 APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION
- 7 SUPERSEDED_BY_APPROVED_DERIVATIVE
- 26 REWORK_PENDING
- 1 HOLD_OWNER_CONFIRMATION

Cross-checking those 26 legacy REWORK filenames against the current 670-row master register:
- 15 now have an approved master-register disposition.
- 6 remain REWORK in both ledgers.
- 5 remain REWORK in the legacy ledger but have no exact filename row in the current master register.

The current master register has 9 REWORK rows: 6 shared with the legacy ledger and 3 master-only additions. Therefore the current deduplicated union is **14 unique active REWORK files**, plus the separate `professional-reference.png` HOLD. Do not use the old 29-row or 33-filename union as the live count.

The authoritative current queue is `docs/OEA-14-CURRENT-UNIQUE-REWORK-PLUS-HOLD-2026-12-18.csv`. The three-pass master report is `docs/OEA-THREE-PASS-MASTER-IMAGE-AUDIT-2026-12-18.md`. No original file was deleted and no HOLD was merged into REWORK.
