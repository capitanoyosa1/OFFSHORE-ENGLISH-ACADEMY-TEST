/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache V4 audit repair: expanded section assessments, listening checks and current course assets.
   Does not access or clear localStorage (progress, points, reviews or translations). */

const CACHE = "oea-course-v4-full-image-audit-r46-20261218";

const MODULES = Array.from({ length: 16 }, (_, i) => "./course-data" + (i + 1) + ".js");
const MODULE_IMAGES = [
  "./assets/modulos/Modulo-01/bridge-communication.jpg",
  "./assets/modulos/Modulo-02/navigation-watch.jpg",
  "./assets/modulos/Modulo-03/safety-briefing.jpg",
  "./assets/modulos/Modulo-04/deck-inspection.jpg",
  "./assets/modulos/Modulo-05/cargo-operations.jpg",
  "./assets/modulos/Modulo-06/firefighting.jpg",
  "./assets/modulos/Modulo-07/engine-room.jpg",
  "./assets/modulos/Modulo-08/medical-emergency.jpg",
  "./assets/modulos/Modulo-09/offshore-vessel.jpg",
  "./assets/modulos/Modulo-10/radar-ecdis.jpg",
  "./assets/modulos/Modulo-11/deck-securing.jpg",
  "./assets/modulos/Modulo-12/platform-operations.jpg",
  "./assets/modulos/Modulo-13/team-leadership.jpg",
  "./assets/modulos/Modulo-14/lifesaving-equipment.jpg",
  "./assets/modulos/Modulo-15/engine-department.jpg",
  "./assets/modulos/Modulo-16/master-interview.jpg"
];
const CORE = [
  // r44: two exact approved lesson illustrations.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/equipment-service-report.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/emergency-call-sign.png",

  // r43: approved distinct leadership lesson illustration.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/leadership-style.png",

  // r41: approved distinct lesson-level illustrations.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/daily-vessel-report.png",
  "./assets/Términos/Modulo-03/Leccion-05/Vocabulary/transfer-postponement.png",

  // r40: three existing approved assets assigned to previously unmapped terms.
  "./assets/Términos/Modulo-03/Leccion-06/Vocabulary/wind-gust.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/pilot-card.png",
  "./assets/Términos/Modulo-11/Leccion-06/Vocabulary/deck-cargo-sequence.png",

  // r39: reuse two already-approved visuals assigned to previously unmapped course terms.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/bridge-watch-handover-checklist.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/crew-appraisal.png",

  // r35: ensure bridge fallback is precached for first offline lesson render.
  "./assets/assistant/instructores/bridge-navigation.jpg",
  // r33: resolve the three previously pending vocabulary illustrations.
  "./assets/Términos/Modulo-10/Leccion-03/Vocabulary/squat-effect.png",
  "./assets/Términos/Modulo-13/Leccion-05/Vocabulary/service-due-date.png",
  "./assets/Términos/Modulo-14/Leccion-02/Vocabulary/rest-hour-record.png",

  // r31: 92 user-directed approved contextual vocabulary illustrations.


  // Four additional unused approved visuals assigned in reconciliation pass r28.
  // Two approved English-only examples: stock availability and stop-work pause.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/spare-stock-availability.png",
  "./assets/Términos/Modulo-16/Leccion-07/Vocabulary/operational-pause.png",

  // Five existing approved English-only contextual illustrations recovered in semantic review.
  "./assets/Términos/Modulo-16/Leccion-04/Vocabulary/final-status-update.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-lifting-permit.jpg",
  "./assets/Términos/Modulo-16/Leccion-03/Vocabulary/standby-instruction.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/crew-retention.png",

  // Five visually confirmed approved English-first illustrations recovered by semantic review.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-position-report.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/wear-required-ppe.png",

  // Three approved English-only marine concept illustrations recovered by semantic review.
  "./assets/Términos/Modulo-15/Leccion-06/Vocabulary/unsafe-condition.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/proceed-to-location.png",
  "./assets/Términos/Modulo-10/Leccion-03/Vocabulary/under-keel-clearance.png",

  // Six exact maritime concept equivalents, visually checked and already approved.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/radio-watch.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/command-handover.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/communication-log.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/lifting-operation-toolbox-talk.png",
  "./assets/Términos/Modulo-08/Leccion-04/Vocabulary/exclusion-barrier.png",
  "./assets/Términos/Modulo-07/Leccion-03/Vocabulary/damage-control-team.png",

  // Six visually verified, previously approved phrase illustrations.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch27_25_separadas/i-didnt-catch-the-last-part.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch27_25_separadas/thats-a-good-point.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/im-just-heading-to-the-mess.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/ill-be-back-shortly.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/ill-take-care-of-it.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/im-not-sure-i-follow.png",

  // Newly approved 13-term image batch — included in install precache for offline lessons.
  // Existing approved visual recovered for the exact legacy term route.
  // Legacy offshore platform visual approved for vocabulary association.
  "./assets/assistant/instructores/offshore-platform.jpg",
  // Additional visual-only approvals from batch 32–34.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/repeat-instruction.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/rigging-arrangement-drawing.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/crane-wire-termination.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/route-validation.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/navigational-equipment-status.png",
  // Additional visual-only approvals from batch 31–32.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/equipment-isolation.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/maintenance-delivery-schedule.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/email-attachment.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/supplier-follow-up.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/shore-office-approval.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/vessel-public-address-system.png",
  // Batch 36 visual-only approvals: acknowledgement timing and message authentication.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/message-acknowledgement-time.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/message-authentication.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/shore-based-operations-office.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/navigation-light-configuration.png",
  
  
  
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/echo-sounder-alarm-setting.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/lifting-point-identification.png",
  "./assets/Términos/Modulo-16/Leccion-01/Vocabulary/distress-call.png",
  "./assets/Términos/Modulo-16/Leccion-01/Vocabulary/safety-message.png",
  
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/position-sensor-integrity.png",
  "./assets/Términos/Modulo-15/Leccion-08/Vocabulary/competency-matrix.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/thruster-response-time.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/emergency-generator.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/safety-equipment-inventory.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/inspection-checklist-revision.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/equipment-certificate.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/offshore-service-report.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/deck-cargo-lashing-inspection.png",
  "./assets/Términos/Modulo-11/Leccion-08/Vocabulary/cargo-segregation-plan.png",
  "./assets/Términos/Modulo-15/Leccion-08/Vocabulary/sea-time-calculation.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/class-recommendation.png",
  "./assets/Términos/Modulo-06/Leccion-05/Vocabulary/heavy-weather-precautions.png",
  "./assets/Términos/Modulo-06/Leccion-03/Vocabulary/lifeboat-station.png",
  "./assets/Términos/Modulo-06/Leccion-05/Vocabulary/weather-warning.png",
  "./assets/Términos/Modulo-07/Leccion-01/Vocabulary/emergency-fire-pump.png",
  "./assets/Términos/Modulo-06/Leccion-06/Vocabulary/fire-boundary.png",
  "./assets/Términos/Modulo-07/Leccion-01/Vocabulary/fire-hose-coupling.png",
  "./assets/Términos/Modulo-07/Leccion-01/Vocabulary/fire-main.png",
  "./assets/Términos/Modulo-07/Leccion-01/Vocabulary/hydrant-valve.png",
  "./assets/Términos/Modulo-06/Leccion-05/Vocabulary/weather-related-cancellation.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/dp-alert-consequence.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/failure-mode-effect-analysis.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/operational-capability.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/position-reference-coverage.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/reference-disagreement.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/reference-sensor-status.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/thruster-feedback-signal.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/cargo-compatibility-chart.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/hose-drain-procedure.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/tank-capacity-allowance.png",
  "./assets/Términos/Modulo-11/Leccion-06/Vocabulary/transfer-manifold-valve.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/coxswains-standing-order.png",
  "./assets/Términos/Modulo-12/Leccion-06/Vocabulary/maximum-operating-sea-state.png",
  "./assets/Términos/Modulo-12/Leccion-06/Vocabulary/transfer-cancellation-criterion.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/transfer-communication-channel.png",
  "./assets/Términos/Modulo-12/Leccion-06/Vocabulary/weather-standby-threshold.png",
  "./assets/Términos/Modulo-13/Leccion-04/Vocabulary/equipment-service-interval.png",
  "./assets/Términos/Modulo-13/Leccion-01/Vocabulary/extinguisher-service-tag.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/landing-facility-status.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/passenger-accommodation-limit.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/transfer-risk-assessment.png",
  "./assets/Términos/Modulo-13/Leccion-08/Vocabulary/lifeboat-inventory-sheet.png",
  "./assets/Términos/Modulo-13/Leccion-06/Vocabulary/likelihood-rating.png",
  "./assets/Términos/Modulo-13/Leccion-04/Vocabulary/operational-readiness.png",
  "./assets/Términos/Modulo-13/Leccion-06/Vocabulary/risk-matrix.png",
  "./assets/Términos/Modulo-13/Leccion-06/Vocabulary/risk-tolerance.png",
  "./assets/Términos/Modulo-13/Leccion-06/Vocabulary/severity-rating.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/maintenance-deferral.png",
  "./assets/Términos/Modulo-15/Leccion-03/Vocabulary/risk-assessment-matrix.png",
  "./", "./index.html", "./manifest.webmanifest", "./assets/portada/cover-ship.jpg",
  "./assets/icon-192.png", "./assets/icon-512.png",
  // Special aliases for rescued images also precached for offline use.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/backload-segregation.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/cargo-documentation-pack.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/loading-sequence-revision.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/offshore-supply-manifest.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/cargo-delivery-discrepancy.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/deck-cargo-securing-inspection.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/service-provider-report.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/passenger-transfer-manifest.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/personnel-transfer-record.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/deficiency-notice.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/are-you-on-duty-today.png",
  "./assets/Términos/Modulo-06/Leccion-03/Vocabulary/abandon-ship-signal.png",
  "./assets/Términos/Modulo-06/Leccion-04/Vocabulary/alarm-panel.png",
  "./assets/Términos/Modulo-06/Leccion-02/Vocabulary/all-stations-call.png",
  "./assets/Términos/Modulo-06/Leccion-04/Vocabulary/announcement-script.png",
  "./assets/Términos/Modulo-06/Leccion-04/Vocabulary/assembly-count.png",
  "./assets/Términos/Modulo-06/Leccion-01/Vocabulary/assembly-station.png",
  "./assets/Términos/Modulo-06/Leccion-04/Vocabulary/crew-accountability.png",
  "./assets/Términos/Modulo-06/Leccion-01/Vocabulary/deck-loudspeaker.png",
  "./assets/Términos/Modulo-06/Leccion-03/Vocabulary/emergency-announcement.png",
  "./assets/Términos/Modulo-06/Leccion-02/Vocabulary/evacuation-route.png",
  "./assets/Términos/Modulo-06/Leccion-01/Vocabulary/general-emergency-alarm.png",
  "./assets/Términos/Modulo-06/Leccion-01/Vocabulary/muster-list.png",
  "./assets/Términos/Modulo-06/Leccion-03/Vocabulary/muster-point.png",
  "./assets/Términos/Modulo-06/Leccion-01/Vocabulary/pa-system.png",
  "./assets/Términos/Modulo-06/Leccion-02/Vocabulary/passenger-briefing.png",
  "./assets/Términos/Modulo-06/Leccion-04/Vocabulary/public-address-circuit.png",
  "./assets/Términos/Modulo-06/Leccion-05/Vocabulary/restricted-deck-access.png",
  "./assets/Términos/Modulo-06/Leccion-02/Vocabulary/roll-call-sheet.png",
  "./assets/Términos/Modulo-06/Leccion-03/Vocabulary/safety-announcement.png",
  "./assets/Términos/Modulo-06/Leccion-05/Vocabulary/shelter-area.png",
  "./assets/Términos/Modulo-06/Leccion-02/Vocabulary/station-bill.png",
  "./assets/Términos/Modulo-05/Leccion-08/Vocabulary/technical-submittal.png",
  "./assets/Términos/Modulo-06/Leccion-08/Vocabulary/announcement-log.png",
  "./assets/Términos/Modulo-07/Leccion-01/Vocabulary/branch-pipe-nozzle.png",
  "./assets/Términos/Modulo-06/Leccion-07/Vocabulary/designated-assembly-point.png",
  "./assets/Términos/Modulo-06/Leccion-08/Vocabulary/emergency-broadcast.png",
  "./assets/Términos/Modulo-06/Leccion-06/Vocabulary/emergency-escape-route.png",
  "./assets/Términos/Modulo-06/Leccion-06/Vocabulary/emergency-team-leader.png",
  "./assets/Términos/Modulo-06/Leccion-07/Vocabulary/handrail.png",
  "./assets/Términos/Modulo-07/Leccion-02/Vocabulary/lifebuoy-self-igniting-light.png",
  "./assets/Términos/Modulo-07/Leccion-02/Vocabulary/lifebuoy-smoke-signal.png",
  "./assets/Términos/Modulo-07/Leccion-02/Vocabulary/lookout-bearing.png",
  "./assets/Términos/Modulo-06/Leccion-06/Vocabulary/man-overboard-alert.png",
  "./assets/Términos/Modulo-07/Leccion-02/Vocabulary/man-overboard-marker.png",
  "./assets/Términos/Modulo-06/Leccion-07/Vocabulary/mobility-assistance.png",
  "./assets/Términos/Modulo-06/Leccion-08/Vocabulary/muster-report.png",
  "./assets/Términos/Modulo-06/Leccion-08/Vocabulary/pa-amplifier.png",
  "./assets/Términos/Modulo-06/Leccion-08/Vocabulary/pa-override-switch.png",
  "./assets/Términos/Modulo-06/Leccion-07/Vocabulary/public-address-repetition.png",
  "./assets/Términos/Modulo-06/Leccion-07/Vocabulary/restricted-passageway.png",
  "./assets/Términos/Modulo-06/Leccion-06/Vocabulary/smoke-affected-space.png",
  "./assets/Términos/Modulo-07/Leccion-05/Vocabulary/collision-bulkhead.png",
  "./assets/Términos/Modulo-07/Leccion-08/Vocabulary/casualty-status.png",
  "./assets/Términos/Modulo-07/Leccion-08/Vocabulary/initial-incident-report.png",
  "./assets/Términos/Modulo-09/Leccion-08/Vocabulary/azimuth-thruster-unit.png",
  "./assets/Términos/Modulo-08/Leccion-08/Vocabulary/container-twistlock.png",
  "./assets/Términos/Modulo-09/Leccion-07/Vocabulary/uncommanded-thrust.png",
  "./assets/Términos/Modulo-10/Leccion-01/Vocabulary/course-over-ground.png",
  "./assets/Términos/Modulo-10/Leccion-01/Vocabulary/cross-track-error.png",
  "./assets/Términos/Modulo-10/Leccion-01/Vocabulary/wheel-over-position.png",
  "./assets/Términos/Modulo-10/Leccion-05/Vocabulary/engine-readiness-status.png",
  "./assets/Términos/Modulo-10/Leccion-05/Vocabulary/fog-lookout-sector.png",
  "./assets/Términos/Modulo-10/Leccion-04/Vocabulary/pilot-boarding-speed.png",
  "./assets/Términos/Modulo-10/Leccion-07/Vocabulary/position-cross-check.png",
  "./assets/Términos/Modulo-11/Leccion-05/Vocabulary/backload-acceptance.png",
  "./assets/Términos/Modulo-11/Leccion-04/Vocabulary/backload-inspection.png",
  "./assets/Términos/Modulo-11/Leccion-04/Vocabulary/cargo-quantity-record.png",
  "./assets/Términos/Modulo-11/Leccion-05/Vocabulary/return-manifest.png",
  "./assets/Términos/Modulo-11/Leccion-05/Vocabulary/returned-equipment-list.png",
  "./assets/Términos/Modulo-11/Leccion-07/Vocabulary/client-acceptance-signature.png",
  "./assets/Términos/Modulo-11/Leccion-07/Vocabulary/operational-performance-report.png",
  "./assets/Términos/Modulo-11/Leccion-07/Vocabulary/service-request-reference.png",
  "./assets/Términos/Modulo-12/Leccion-04/Vocabulary/passenger-accountability.png",
  "./assets/Términos/Modulo-12/Leccion-07/Vocabulary/passenger-assistance-request.png",
  "./assets/Términos/Modulo-12/Leccion-05/Vocabulary/transfer-suspension-signal.png",
  "./assets/Términos/Modulo-13/Leccion-04/Vocabulary/inspection-finding.png",
  "./assets/Términos/Modulo-13/Leccion-04/Vocabulary/defect-register.png",
  "./assets/Términos/Modulo-13/Leccion-05/Vocabulary/work-order-number.png",
  "./assets/Términos/Modulo-14/Leccion-01/Vocabulary/cabin-assignment.png",
  "./assets/Términos/Modulo-14/Leccion-02/Vocabulary/off-duty-period.png",
  "./assets/Términos/Modulo-14/Leccion-01/Vocabulary/weekly-roster.png",
  "./assets/Términos/Modulo-14/Leccion-08/Vocabulary/cabin-inspection.png",
  "./assets/Términos/Modulo-14/Leccion-04/Vocabulary/cabin-key.png",
  "./assets/Términos/Modulo-14/Leccion-08/Vocabulary/leave-pass.png",
  "./assets/Términos/Modulo-14/Leccion-07/Vocabulary/let-me-check-i-understood.png",
  "./assets/Términos/Modulo-14/Leccion-03/Vocabulary/overtime-record.png",
  "./assets/Términos/Modulo-14/Leccion-05/Vocabulary/personal-appointment.png",
  "./assets/Términos/Modulo-14/Leccion-03/Vocabulary/rest-hours.png",
  "./assets/Términos/Modulo-14/Leccion-04/Vocabulary/shore-pass-request.png",
  "./assets/Términos/Modulo-14/Leccion-06/Vocabulary/short-staffed.png",
  "./assets/Términos/Modulo-15/Leccion-02/Vocabulary/audit-finding.png",
  "./assets/Términos/Modulo-15/Leccion-01/Vocabulary/certificate-of-competency.png",
  "./assets/Términos/Modulo-15/Leccion-01/Vocabulary/command-experience.png",
  "./assets/Términos/Modulo-15/Leccion-01/Vocabulary/dp-certificate.png",
  "./assets/Términos/Modulo-14/Leccion-08/Vocabulary/mess-room-duty-rota.png",
  "./assets/Términos/Modulo-14/Leccion-08/Vocabulary/rest-hour-exception-report.png",
  "./assets/Términos/Modulo-15/Leccion-01/Vocabulary/sea-service-letter.png",
  "./assets/Términos/Modulo-15/Leccion-01/Vocabulary/stcw-endorsement.png",
  "./assets/Términos/Modulo-15/Leccion-05/Vocabulary/accountability.png",
  "./assets/Términos/Modulo-15/Leccion-04/Vocabulary/crew-development-plan.png",
  "./assets/Términos/Modulo-15/Leccion-03/Vocabulary/management-of-change.png",
  "./assets/Términos/Modulo-15/Leccion-02/Vocabulary/near-miss-report.png",
  // Batch 18: 14 visually approved term illustrations (technical caveats shown in the viewer).
  "./assets/Términos/Modulo-10/Leccion-02/Vocabulary/ais-target.png",
  "./assets/Términos/Modulo-10/Leccion-02/Vocabulary/arpa-vector.png",
  "./assets/Términos/Modulo-10/Leccion-02/Vocabulary/cpa-limit.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch18_25_separadas/dp-annual-trials.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch18_25_separadas/dp-operating-mode.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch18_25_separadas/generator-load-sharing.png",
  "./assets/Términos/Modulo-10/Leccion-02/Vocabulary/parallel-indexing.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch18_25_separadas/position-keeping-capability.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch18_25_separadas/power-reserve-margin.png",
  "./assets/Términos/Modulo-10/Leccion-02/Vocabulary/radar-overlay.png",
  "./assets/Términos/Modulo-10/Leccion-03/Vocabulary/safety-contour.png",
  "./assets/Términos/Modulo-10/Leccion-01/Vocabulary/set-and-drift.png",
  "./assets/Términos/Modulo-10/Leccion-01/Vocabulary/speed-over-ground.png",
  "./assets/Términos/Modulo-10/Leccion-03/Vocabulary/tcpa-limit.png",
  "./assets/assistant/instructores/01_mesa_de_cartas.jpg", "./assets/assistant/instructores/02_controles_de_proa.jpg",
  "./assets/assistant/instructores/03_consola_dp.jpg", "./assets/assistant/instructores/04_socaire.jpg",
  "./assets/assistant/instructores/05_cubierta.jpg", "./assets/assistant/instructores/06_departamento_de_maquinas.jpg",
  "./assets/assistant/instructores/07_cocina.jpg", "./assets/assistant/instructores/08_instruccion_general_monitor.jpg", "./oea-update.js",
  "./assessment-engine.js", "./js/oea-scene-enhancer.js", "./js/oea-visual-map.js",
   
   
   
   

  "./assets/Términos/Modulo-10/Leccion-05/Vocabulary/radar-range-scale.png",
  "./assets/Términos/Modulo-10/Leccion-02/Vocabulary/radar-overlay.png",
  "./assets/Términos/Modulo-01/Leccion-05/Vocabulary/helm-order.jpg",
  "./assets/Términos/Modulo-07/Leccion-01/Vocabulary/fire-main.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/terms/underway-fast-giant.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/terms/offshore-supply-vessel-harvey-condor.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/terms/dp-vessel-hos-black-rock.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/terms/maneuvering-c-rambler.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/terms/entering-port-avery-island.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/terms/alongside-fast-hauler-fast-tiger.jpg",
  ...MODULE_IMAGES, ...MODULES,
  // Approved replacements for 22 formerly missing SVG term routes.
  "./assets/Términos/Modulo-13/Leccion-02/Vocabulary/epirb-battery.png", // approved visual-map route
  "./assets/Términos/Modulo-13/Leccion-02/Vocabulary/sart-battery.png", // approved visual-map route
  "./assets/Términos/Modulo-14/Leccion-07/Vocabulary/could-you-speak-more-slowly.png", // approved visual-map route
  "./assets/Términos/Modulo-14/Leccion-07/Vocabulary/what-do-you-mean-by.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/how-was-your-watch.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/no-rush.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/i-appreciate-your-help.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/could-you-do-me-a-favour.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/that-works-for-me.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/would-you-mind.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/let-me-get-back-to-you.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/as-far-as-i-know.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/i-see-what-you-mean.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch28_25_separadas/have-a-safe-watch.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/vhf-radio.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/estimated-time-of-arrival.png", // approved visual-map route
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/estimated-time-of-departure.png", // approved visual-map route
  "./assets/Términos/Modulo-16/Leccion-01/Vocabulary/mayday-signal.png", // approved visual-map route
  "./assets/Términos/Modulo-16/Leccion-01/Vocabulary/pan-pan-signal.png", // approved visual-map route
  "./assets/Términos/Modulo-16/Leccion-02/Vocabulary/securite-message.png", // approved visual-map route
  "./assets/Términos/Modulo-09/Leccion-01/Vocabulary/gnss-input.png", // approved visual-map route
  "./assets/Términos/Modulo-09/Leccion-01/Vocabulary/dp-console.png", // approved visual-map route

  // Approved repository assets mapped to course terms in audit pass 1.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/call-sign.png",
  "./assets/Términos/Modulo-12/Leccion-05/Vocabulary/personnel-handover.png",
  "./assets/Términos/Modulo-11/Leccion-07/Vocabulary/service-completion-notice.png",
  "./assets/Términos/Modulo-10/Leccion-04/Vocabulary/wheel-order.png",
  "./assets/Términos/Modulo-09/Leccion-07/Vocabulary/joystick-input-fault.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-acknowledgement-protocol.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/communication-channel-failure.png",
  "./assets/Términos/Modulo-16/Leccion-08/Vocabulary/read-back-error.png",
  "./assets/Términos/Modulo-16/Leccion-08/Vocabulary/closed-loop-communication.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/emergency-command-structure.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch23_25_separadas/transfer-approach-briefing.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/lifting-exclusion-zone.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/dropped-object-prevention.png",
  "./assets/Términos/Modulo-12/Leccion-07/Vocabulary/boarding-sequence.png",
  "./assets/Términos/Modulo-08/Leccion-04/Vocabulary/lift-supervisor.png",
  "./assets/Términos/Modulo-15/Leccion-06/Vocabulary/corrective-measure.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-simultaneous-operations-matrix.jpg",
  "./assets/Términos/Modulo-07/Leccion-07/Vocabulary/oil-containment-barrier.png",
  "./assets/Términos/Modulo-10/Leccion-07/Vocabulary/bridge-resource-allocation.png",
  "./assets/Términos/Modulo-13/Leccion-05/Vocabulary/overdue-task.png",
  "./assets/Términos/Modulo-12/Leccion-04/Vocabulary/safe-transfer-zone.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/general-transfer-hose.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/cargo-manifold-assembly.png",
  "./assets/Términos/Modulo-12/Leccion-03/Vocabulary/transfer-weather-window.png",
  "./assets/Términos/Modulo-10/Leccion-06/Vocabulary/apparent-wind.jpg",
  "./assets/Términos/Modulo-10/Leccion-06/Vocabulary/visibility-range.png",
  "./assets/Términos/Modulo-09/Leccion-04/Vocabulary/weather-criterion.png",
  "./assets/Términos/Modulo-11/Leccion-08/Vocabulary/hose-pressure-certificate.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch21_25_separadas/bulk-transfer-checklist.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch21_25_separadas/cargo-transfer-log.png",
  "./assets/Términos/Modulo-12/Leccion-06/Vocabulary/bow-approach-angle.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/hydraulic-system.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/system-pressure-gauge.png",
  "./assets/Términos/Modulo-11/Leccion-02/Vocabulary/bulk-hose-coupling.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/marine-service-pump.png",
  "./assets/Términos/Modulo-13/Leccion-01/Vocabulary/hydrostatic-test.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-isolation-certificate.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/spare-part-component.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/equipment-repair.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch26_25_separadas/preventive-inspection.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/supplier-quotation.png",
  "./assets/Términos/Modulo-08/Leccion-04/Vocabulary/securing-arrangement.png",
  "./assets/Términos/Modulo-13/Leccion-07/Vocabulary/corrective-action-owner.png",
  "./assets/Términos/Modulo-13/Leccion-07/Vocabulary/safety-committee-minutes.png",
  "./assets/Términos/Modulo-16/Leccion-06/Vocabulary/decision-log-entry.png",
  "./assets/Términos/Modulo-12/Leccion-02/Vocabulary/passenger-count.png",
  "./assets/Términos/Modulo-13/Leccion-07/Vocabulary/close-out-evidence.png",
  "./assets/Términos/Modulo-16/Leccion-06/Vocabulary/command-intent.jpg",
  "./assets/Términos/Modulo-15/Leccion-02/Vocabulary/safety-leadership.png",
  "./assets/Términos/Modulo-16/Leccion-08/Vocabulary/message-priority.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-message-correction.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch26_25_separadas/manufacturers-maintenance-instruction.png",
  // Additional approved visuals assigned to terms in audit pass 2.
  "./assets/Términos/Modulo-10/Leccion-04/Vocabulary/fairway-speed.png",
  "./assets/Términos/Modulo-12/Leccion-05/Vocabulary/crew-transfer-manifest.png",
  "./assets/Términos/Modulo-08/Leccion-02/Vocabulary/tag-line-handling.png",
  "./assets/Términos/Modulo-09/Leccion-01/Vocabulary/hydroacoustic-reference.png",
  "./assets/Términos/Modulo-09/Leccion-04/Vocabulary/drift-off-warning.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/ship-supply-delivery.png",
  "./assets/Términos/Modulo-08/Leccion-06/Vocabulary/lashing-plan.png",
  "./assets/Términos/Modulo-10/Leccion-07/Vocabulary/master-pilot-exchange.png",
  // Final unused approved repository illustrations assigned in audit pass 3.
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/communications-hierarchy.png",
  "./assets/Términos/Modulo-16/Leccion-08/Vocabulary/bridge-emergency-checklist.jpg",
  "./assets/Términos/Modulo-16/Leccion-07/Vocabulary/communication-fallback.jpg",
  // Exact approved repository assets selected for the remaining map corrections.
  "./assets/Términos/Modulo-11/Leccion-01/Vocabulary/deck-cargo-manifest.png",
  "./assets/Términos/Modulo-11/Leccion-06/Vocabulary/deck-cargo-sequence.png",
  "./assets/Términos/Modulo-11/Leccion-03/Vocabulary/cargo-securing-plan.png",
  "./assets/Términos/Modulo-12/Leccion-08/Vocabulary/crew-transfer-log.png",
  "./assets/Términos/Modulo-14/Leccion-01/Vocabulary/watch-rotation.png",
  "./assets/Términos/Modulo-12/Leccion-01/Vocabulary/passenger-manifest.png",
  // Final unused approved asset assigned to the conning officer term.
  "./assets/Términos/Modulo-16/Leccion-07/Vocabulary/contingency-command.jpg",
  // Complete approved image repository precache: all approved register assets.
  "./assets/Términos/Modulo-07/Leccion-04/Vocabulary/absorbent-pad.png",
  "./assets/Términos/Modulo-07/Leccion-03/Vocabulary/bilge-alarm.png",
  "./assets/Términos/Modulo-07/Leccion-06/Vocabulary/casualty-assessment.png",
  "./assets/Términos/Modulo-07/Leccion-03/Vocabulary/casualty-report.png",
  "./assets/Términos/Modulo-07/Leccion-05/Vocabulary/collision-alarm-response.png",
  "./assets/Términos/Modulo-07/Leccion-05/Vocabulary/contact-damage.png",
  "./assets/Términos/Modulo-07/Leccion-07/Vocabulary/drain-cover.png",
  "./assets/Términos/Modulo-07/Leccion-04/Vocabulary/first-aid-kit.png",
  "./assets/Términos/Modulo-07/Leccion-03/Vocabulary/flooding-rate.png",
  "./assets/Términos/Modulo-07/Leccion-05/Vocabulary/impact-assessment.png",
  "./assets/Términos/Modulo-07/Leccion-04/Vocabulary/medical-evacuation.png",
  "./assets/Términos/Modulo-07/Leccion-06/Vocabulary/medical-locker.png",
  "./assets/Términos/Modulo-07/Leccion-06/Vocabulary/medical-log-entry.png",
  "./assets/Términos/Modulo-07/Leccion-07/Vocabulary/pollution-report.png",
  "./assets/Términos/Modulo-07/Leccion-04/Vocabulary/portable-submersible-pump.png",
  "./assets/Términos/Modulo-07/Leccion-02/Vocabulary/recovery-sling.png",
  "./assets/Términos/Modulo-07/Leccion-07/Vocabulary/spill-response-kit.png",
  "./assets/Términos/Modulo-07/Leccion-04/Vocabulary/stretcher-party.png",
  "./assets/Términos/Modulo-07/Leccion-06/Vocabulary/stretcher-securing-strap.png",
  "./assets/Términos/Modulo-07/Leccion-06/Vocabulary/telemedical-advice.png",
  "./assets/Términos/Modulo-07/Leccion-03/Vocabulary/watertight-door.png",
  "./assets/Términos/Modulo-07/Leccion-05/Vocabulary/watertight-integrity.png",
  "./assets/Términos/Modulo-07/Leccion-08/Vocabulary/assistance-request.png",
  "./assets/Términos/Modulo-08/Leccion-02/Vocabulary/boom-angle.png",
  "./assets/Términos/Modulo-08/Leccion-02/Vocabulary/cargo-basket.png",
  "./assets/Términos/Modulo-08/Leccion-03/Vocabulary/cargo-net.png",
  "./assets/Términos/Modulo-08/Leccion-02/Vocabulary/crane-radius.png",
  "./assets/Términos/Modulo-08/Leccion-03/Vocabulary/deck-strength.png",
  "./assets/Términos/Modulo-08/Leccion-03/Vocabulary/dunnage-block.png",
  "./assets/Términos/Modulo-08/Leccion-01/Vocabulary/hook-latch.png",
  "./assets/Términos/Modulo-07/Leccion-08/Vocabulary/initial-notification.png",
  "./assets/Términos/Modulo-08/Leccion-03/Vocabulary/lashing-rod.png",
  "./assets/Términos/Modulo-08/Leccion-02/Vocabulary/lifting-frame.png",
  "./assets/Términos/Modulo-08/Leccion-01/Vocabulary/lifting-plan.png",
  "./assets/Términos/Modulo-08/Leccion-04/Vocabulary/load-distribution.png",
  "./assets/Términos/Modulo-08/Leccion-01/Vocabulary/safe-working-load.png",
  "./assets/Términos/Modulo-08/Leccion-01/Vocabulary/shackle-pin.png",
  "./assets/Términos/Modulo-07/Leccion-07/Vocabulary/shore-notification.png",
  "./assets/Términos/Modulo-07/Leccion-08/Vocabulary/situation-update.png",
  "./assets/Términos/Modulo-08/Leccion-01/Vocabulary/sling-certificate.png",
  "./assets/Términos/Modulo-08/Leccion-04/Vocabulary/suspended-load.png",
  "./assets/Términos/Modulo-08/Leccion-03/Vocabulary/turnbuckle.png",
  "./assets/Términos/Modulo-09/Leccion-07/Vocabulary/control-command-mismatch.png",
  "./assets/Términos/Modulo-09/Leccion-08/Vocabulary/cooling-water-flow.png",
  "./assets/Términos/Modulo-08/Leccion-05/Vocabulary/crane-operator-cab.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/dp-capability-plot.png",
  "./assets/Términos/Modulo-08/Leccion-05/Vocabulary/dynamic-load.png",
  "./assets/Términos/Modulo-09/Leccion-03/Vocabulary/footprint-plot.png",
  "./assets/Términos/Modulo-09/Leccion-07/Vocabulary/heading-excursion.png",
  "./assets/Términos/Modulo-08/Leccion-05/Vocabulary/hoisting-speed.png",
  "./assets/Términos/Modulo-09/Leccion-07/Vocabulary/independent-joystick.png",
  "./assets/Términos/Modulo-08/Leccion-05/Vocabulary/lifting-accessory-register.png",
  "./assets/Términos/Modulo-08/Leccion-05/Vocabulary/load-cell.png",
  "./assets/Términos/Modulo-09/Leccion-08/Vocabulary/motor-winding-temperature.png",
  "./assets/Términos/Modulo-09/Leccion-08/Vocabulary/pitch-feedback.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/approved_terms/position-reference-weighting.png",
  "./assets/Términos/Modulo-09/Leccion-02/Vocabulary/power-management-system.png",
  "./assets/Términos/Modulo-09/Leccion-06/Vocabulary/reference-offset-trend.png",
  "./assets/Términos/Modulo-09/Leccion-05/Vocabulary/thrust-allocation-error.png",
  "./assets/Términos/Modulo-09/Leccion-08/Vocabulary/thruster-overload.png",
  "./assets/Términos/Modulo-11/Leccion-01/Vocabulary/backload-list.png",
  "./assets/Términos/Modulo-10/Leccion-06/Vocabulary/barometric-tendency.png",
  "./assets/Términos/Modulo-10/Leccion-05/Vocabulary/blind-pilotage.png",
  "./assets/Términos/Modulo-10/Leccion-07/Vocabulary/challenge-response-protocol.png",
  "./assets/Términos/Modulo-10/Leccion-07/Vocabulary/navigational-warning-update.png",
  "./assets/Términos/Modulo-10/Leccion-05/Vocabulary/radar-range-scale.png",
  "./assets/Términos/Modulo-10/Leccion-03/Vocabulary/shallow-contour.png",
  "./assets/Términos/Modulo-10/Leccion-06/Vocabulary/swell-direction.png",
  "./assets/Términos/Modulo-10/Leccion-04/Vocabulary/traffic-separation-zone.png",
  "./assets/Términos/Modulo-10/Leccion-04/Vocabulary/vts-reporting-point.png",
  "./assets/Términos/Modulo-10/Leccion-06/Vocabulary/weather-routing-advice.png",
  "./assets/Términos/Modulo-11/Leccion-02/Vocabulary/base-oil-tank.png",
  "./assets/Términos/Modulo-11/Leccion-02/Vocabulary/brine-supply.png",
  "./assets/Términos/Modulo-11/Leccion-01/Vocabulary/bulk-transfer.png",
  "./assets/Términos/Modulo-11/Leccion-03/Vocabulary/cargo-rail.png",
  "./assets/Términos/Modulo-11/Leccion-05/Vocabulary/cargo-rejection-notice.png",
  "./assets/Términos/Modulo-11/Leccion-02/Vocabulary/cement-discharge.png",
  "./assets/Términos/Modulo-11/Leccion-05/Vocabulary/damaged-cargo-report.png",
  "./assets/Términos/Modulo-11/Leccion-03/Vocabulary/deck-load-arrangement.png",
  "./assets/Términos/Modulo-11/Leccion-01/Vocabulary/dry-bulk.png",
  "./assets/Términos/Modulo-11/Leccion-06/Vocabulary/hose-watch.png",
  "./assets/Términos/Modulo-11/Leccion-01/Vocabulary/liquid-mud.png",
  "./assets/Términos/Modulo-11/Leccion-04/Vocabulary/loading-rate.png",
  "./assets/Términos/Modulo-11/Leccion-04/Vocabulary/offloading-rate.png",
  "./assets/Términos/Modulo-11/Leccion-03/Vocabulary/offshore-container.png",
  "./assets/Términos/Modulo-11/Leccion-02/Vocabulary/potable-water-transfer.png",
  "./assets/Términos/Modulo-11/Leccion-03/Vocabulary/pumping-capacity.png",
  "./assets/Términos/Modulo-11/Leccion-04/Vocabulary/tank-sounding.png",
  "./assets/Términos/Modulo-11/Leccion-08/Vocabulary/bulk-tank-valve.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch21_25_separadas/cargo-hose-pressure-rating.png",
  "./assets/Términos/Modulo-11/Leccion-08/Vocabulary/cargo-sample-bottle.png",
  "./assets/Términos/Modulo-11/Leccion-06/Vocabulary/cargo-watchkeeper.png",
  "./assets/Términos/Modulo-11/Leccion-06/Vocabulary/suspended-transfer.png",
  "./assets/Términos/Modulo-11/Leccion-08/Vocabulary/tank-vent-head.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch21_25_separadas/transfer-rate-limitation.png",
  "./assets/Términos/Modulo-12/Leccion-03/Vocabulary/abort-point.png",
  "./assets/Términos/Modulo-12/Leccion-01/Vocabulary/boarding-arrangement.png",
  "./assets/Términos/Modulo-12/Leccion-04/Vocabulary/boarding-platform.png",
  "./assets/Términos/Modulo-12/Leccion-02/Vocabulary/coxswain.png",
  "./assets/Términos/Modulo-12/Leccion-04/Vocabulary/disembarkation-point.png",
  "./assets/Términos/Modulo-12/Leccion-04/Vocabulary/embarkation-brief.png",
  "./assets/Términos/Modulo-12/Leccion-01/Vocabulary/embarkation-ladder.png",
  "./assets/Términos/Modulo-12/Leccion-02/Vocabulary/handhold-position.png",
  "./assets/Términos/Modulo-12/Leccion-02/Vocabulary/lifejacket-inspection.png",
  "./assets/Términos/Modulo-12/Leccion-02/Vocabulary/seat-belt-check.png",
  "./assets/Términos/Modulo-12/Leccion-03/Vocabulary/significant-wave-height.png",
  "./assets/Términos/Modulo-12/Leccion-03/Vocabulary/speed-restriction.png",
  "./assets/Términos/Modulo-12/Leccion-01/Vocabulary/step-over-point.png",
  "./assets/Términos/Modulo-12/Leccion-01/Vocabulary/transfer-basket.png",
  "./assets/Términos/Modulo-12/Leccion-05/Vocabulary/transfer-coordinator.png",
  "./assets/Términos/Modulo-12/Leccion-03/Vocabulary/transfer-limit.png",
  "./assets/Términos/Modulo-12/Leccion-07/Vocabulary/arrival-notification.png",
  "./assets/Términos/Modulo-12/Leccion-07/Vocabulary/departure-confirmation.png",
  "./assets/Términos/Modulo-12/Leccion-08/Vocabulary/embarkation-gate.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch23_25_separadas/landing-site-assessment.png",
  "./assets/Términos/Modulo-12/Leccion-08/Vocabulary/non-slip-step.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch23_25_separadas/passenger-briefing-card.png",
  "./assets/Términos/Modulo-12/Leccion-08/Vocabulary/passenger-restraint.png",
  "./assets/Términos/Modulo-12/Leccion-07/Vocabulary/passenger-safety-announcement.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch23_25_separadas/passenger-transfer-certificate.png",
  "./assets/Términos/Modulo-12/Leccion-05/Vocabulary/receiving-vessel.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch23_25_separadas/relative-heading.png",
  "./assets/Términos/Modulo-12/Leccion-06/Vocabulary/relative-vessel-movement.png",
  "./assets/Términos/Modulo-12/Leccion-08/Vocabulary/transfer-fender.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch24_25_separadas/boarding-assistance-team.png",
  "./assets/Términos/Modulo-13/Leccion-03/Vocabulary/breathing-air-cylinder.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch24_25_separadas/crew-boat-fendering.png",
  "./assets/Términos/Modulo-13/Leccion-03/Vocabulary/emergency-lighting.png",
  "./assets/Términos/Modulo-13/Leccion-03/Vocabulary/escape-route-marking.png",
  "./assets/Términos/Modulo-13/Leccion-01/Vocabulary/extinguisher-pressure-indicator.png",
  "./assets/Términos/Modulo-13/Leccion-03/Vocabulary/fire-door-seal.png",
  "./assets/Términos/Modulo-13/Leccion-01/Vocabulary/hydrostatic-release-unit.png",
  "./assets/Términos/Modulo-13/Leccion-02/Vocabulary/lifeboat-engine.png",
  "./assets/Términos/Modulo-13/Leccion-01/Vocabulary/liferaft-painter.png",
  "./assets/Términos/Modulo-13/Leccion-03/Vocabulary/muster-station-sign.png",
  "./assets/Términos/Modulo-13/Leccion-02/Vocabulary/release-hook.png",
  "./assets/Términos/Modulo-13/Leccion-02/Vocabulary/rescue-boat.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch24_25_separadas/transfer-station-keeping.png",
  "./assets/Términos/Modulo-13/Leccion-06/Vocabulary/additional-safeguard.png",
  "./assets/Términos/Modulo-13/Leccion-08/Vocabulary/breathing-apparatus-facepiece.png",
  "./assets/Términos/Modulo-13/Leccion-08/Vocabulary/emergency-light-battery.png",
  "./assets/Términos/Modulo-13/Leccion-08/Vocabulary/fire-damper-test.png",
  "./assets/Términos/Modulo-13/Leccion-08/Vocabulary/fire-extinguisher-seal.png",
  "./assets/Términos/Modulo-13/Leccion-07/Vocabulary/lesson-learned-bulletin.png",
  "./assets/Términos/Modulo-13/Leccion-05/Vocabulary/maintenance-history.png",
  "./assets/Términos/Modulo-13/Leccion-05/Vocabulary/planned-maintenance-system.png",
  "./assets/Términos/Modulo-13/Leccion-04/Vocabulary/replacement-record.png",
  "./assets/Términos/Modulo-13/Leccion-07/Vocabulary/safety-observation-card.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch25_25_separadas/statutory-survey.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch26_25_separadas/corrective-maintenance.png",
  "./assets/Términos/Modulo-14/Leccion-02/Vocabulary/crew-accommodation.png",
  "./assets/Términos/Modulo-14/Leccion-03/Vocabulary/crew-change.png",
  "./assets/Términos/Modulo-14/Leccion-01/Vocabulary/day-room.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch26_25_separadas/equipment-familiarisation.png",
  "./assets/Términos/Modulo-14/Leccion-01/Vocabulary/laundry-room.png",
  "./assets/Términos/Modulo-14/Leccion-02/Vocabulary/meal-schedule.png",
  "./assets/Términos/Modulo-14/Leccion-02/Vocabulary/mess-room-notice.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch26_25_separadas/safety-critical-equipment.png",
  "./assets/Términos/Modulo-14/Leccion-03/Vocabulary/shore-leave.png",
  "./assets/Términos/Modulo-14/Leccion-06/Vocabulary/catch-up-on-sleep.png",
  "./assets/Términos/Modulo-14/Leccion-03/Vocabulary/meal-break.png",
  "./assets/Términos/Modulo-14/Leccion-05/Vocabulary/meal-service.png",
  "./assets/Términos/Modulo-14/Leccion-06/Vocabulary/missed-meal.png",
  "./assets/Términos/Modulo-14/Leccion-06/Vocabulary/off-duty-activities.png",
  "./assets/Términos/Modulo-14/Leccion-04/Vocabulary/personal-effects.png",
  "./assets/Términos/Modulo-14/Leccion-05/Vocabulary/recreation-facilities.png",
  "./assets/Términos/Modulo-14/Leccion-04/Vocabulary/recreation-room.png",
  "./assets/Términos/Modulo-14/Leccion-05/Vocabulary/shore-leave-arrangement.png",
  "./assets/Términos/Modulo-14/Leccion-04/Vocabulary/sick-bay.png",
  "./assets/Términos/Modulo-14/Leccion-05/Vocabulary/watch-relief.png",
  "./assets/Términos/Modulo-14/Leccion-06/Vocabulary/well-rested.png",
  "./assets/Términos/Modulo-14/Leccion-08/Vocabulary/laundry-token.png",
  "./assets/Términos/Modulo-15/Leccion-03/Vocabulary/bridge-resource-management.png",
  "./assets/Términos/Modulo-15/Leccion-04/Vocabulary/command-assessment.png",
  "./assets/Términos/Modulo-15/Leccion-04/Vocabulary/competency-interview.png",
  "./assets/Términos/Modulo-15/Leccion-07/Vocabulary/conflicting-priorities.png",
  "./assets/Términos/Modulo-15/Leccion-03/Vocabulary/corrective-action-plan.png",
  "./assets/Términos/Modulo-15/Leccion-05/Vocabulary/crew-motivation.png",
  "./assets/Términos/Modulo-15/Leccion-05/Vocabulary/decision-making.png",
  "./assets/Términos/Modulo-15/Leccion-05/Vocabulary/delegation.png",
  "./assets/Términos/Modulo-15/Leccion-04/Vocabulary/emergency-leadership.png",
  "./assets/Términos/Modulo-15/Leccion-06/Vocabulary/immediate-action.png",
  "./assets/Términos/Modulo-15/Leccion-02/Vocabulary/incident-investigation.png",
  "./assets/Términos/Modulo-15/Leccion-06/Vocabulary/lessons-learned.png",
  "./assets/Términos/Modulo-15/Leccion-06/Vocabulary/near-miss-investigation.png",
  "./assets/Términos/Modulo-15/Leccion-04/Vocabulary/operational-decision.png",
  "./assets/Términos/Modulo-15/Leccion-03/Vocabulary/performance-review.png",
  "./assets/Términos/Modulo-15/Leccion-07/Vocabulary/professional-setback.png",
  "./assets/Términos/Modulo-15/Leccion-02/Vocabulary/root-cause-analysis.png",
  "./assets/Términos/Modulo-15/Leccion-05/Vocabulary/situational-awareness.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/backload.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/equipment-defect.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/equipment-fault.png",
  "./assets/Términos/Modulo-15/Leccion-08/Vocabulary/interview-panel.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/marine-maintenance-technician.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/operational-judgement.png",
  "./assets/Términos/Modulo-15/Leccion-07/Vocabulary/performance-gap.png",
  "./assets/Términos/Modulo-15/Leccion-07/Vocabulary/professional-development.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/sea-state.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/task-completed-status.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/transfer-hose-disconnection.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch30_25_separadas/weather-window.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/hydraulic-fluid-leak.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/hydraulic-pressure-transducer.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/marine-workshop.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/offshore-logistics.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/technical-supply-request.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/equipment-test.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch31_25_separadas/industrial-isolation-valve.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/attention-signal.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/casualty-transfer.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/damage-stability-information.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/emergency-assembly.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/emergency-bilge-suction.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/emergency-command-post.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/emergency-drill.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/emergency-towing-arrangement.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/keep-clear-zone.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/lifebuoy.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/listen-carefully.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/muster-station.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/remain-in-place.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/ship-medical-chest.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/shipboard-announcement.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/urgent-priority.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch32_25_separadas/vessel-emergency.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/cargo-shift.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/chart-datum.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/container-lashing-bridge.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/deck-cargo-securing-manual.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/emergency-shutdown.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/fire-control-plan.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/lifting-gear-inspection-colour-code.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/load-landing-area.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/load-landing-signal.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/no-go-area.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/oil-record-book.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/pollution-prevention-equipment.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/position-fixing-method.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/rigging-loft.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/vessel-damage-report.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/clearing-bearing.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/company-safety-management-system.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/management-responsibility.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/operational-risk-profile.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/performance-evidence.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/route-monitoring-alarm.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/strategic-decision.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/tidal-stream-atlas.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/training-matrix.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/visual-bearing.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch34_25_separadas/wheel-over-calculation.png",
  "./assets/Términos/Modulo-16/Leccion-07/Vocabulary/multi-agency-coordination.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/distress-relay.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/urgency-traffic.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch36_25_separadas/incident-command-transfer.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch37_25_separadas/operational-picture.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch37_25_separadas/emergency-debrief.png",
  "./assets/Términos/Modulo-10/Leccion-08/Vocabulary/fog-signal.png",
  "./assets/Términos/Modulo-10/Leccion-08/Vocabulary/echo-sounder-trace.png",
  "./assets/Términos/Modulo-10/Leccion-08/Vocabulary/gyro-error.png",
  "./assets/Términos/Modulo-10/Leccion-08/Vocabulary/parallel-index-line.png",
  "./assets/Términos/Modulo-09/Leccion-06/Vocabulary/environmental-force-imbalance.png",
  "./assets/Términos/Modulo-09/Leccion-05/Vocabulary/motor-current-spike.png",
  "./assets/Términos/Modulo-09/Leccion-05/Vocabulary/thruster-unavailable-alarm.png",
  "./assets/Términos/Modulo-09/Leccion-04/Vocabulary/offset-limit.png",
  "./assets/Términos/Modulo-09/Leccion-04/Vocabulary/reference-rejection.png",
  "./assets/Términos/Modulo-09/Leccion-03/Vocabulary/redundancy-group.png",
  "./assets/Términos/Modulo-09/Leccion-02/Vocabulary/thruster-allocation.png",
  "./assets/Términos/Modulo-09/Leccion-02/Vocabulary/motion-reference-unit.png",
  "./assets/Términos/Modulo-09/Leccion-02/Vocabulary/gyrocompass-input.png",
  "./assets/Términos/Modulo-09/Leccion-02/Vocabulary/laser-reference.png",
  "./assets/Términos/Modulo-09/Leccion-01/Vocabulary/taut-wire-reference.png",
  "./assets/Términos/Modulo-08/Leccion-08/Vocabulary/bow-shackle.png",
  "./assets/Términos/Modulo-08/Leccion-08/Vocabulary/master-link.png",
  "./assets/Términos/Modulo-08/Leccion-08/Vocabulary/wire-rope-sling.png",
  "./assets/Términos/Modulo-08/Leccion-06/Vocabulary/friction-mat.png",
  "./assets/Términos/Modulo-16/Leccion-02/Vocabulary/signal-strength.png",
  "./assets/Términos/Modulo-16/Leccion-03/Vocabulary/loss-of-communications.png",
  "./assets/Términos/Modulo-16/Leccion-03/Vocabulary/general-broadcast.png",
  "./assets/Términos/Modulo-16/Leccion-03/Vocabulary/radio-silence.png",
  "./assets/Términos/Modulo-16/Leccion-04/Vocabulary/command-decision.png",
  "./assets/Términos/Modulo-16/Leccion-04/Vocabulary/escalation-report.png",
  "./assets/Términos/Modulo-16/Leccion-05/Vocabulary/communication-breakdown.png",
  "./assets/Términos/Modulo-16/Leccion-05/Vocabulary/escalation-trigger.png",
  "./assets/Términos/Modulo-16/Leccion-05/Vocabulary/assertive-challenge.png",
  "./assets/Términos/Modulo-16/Leccion-06/Vocabulary/decision-threshold.png",
  "./assets/Términos/Modulo-16/Leccion-06/Vocabulary/contingency-option.png",
  "./assets/Términos/Modulo-16/Leccion-06/Vocabulary/risk-trade-off.png",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/OEA_batch33_25_separadas/crane-load-chart.png",
  "./assets/Términos/Modulo-11/Leccion-07/Vocabulary/client-representative.png",
  "./assets/Términos/Modulo-09/Leccion-06/Vocabulary/station-keeping-margin.jpg",
  "./assets/Términos/Modulo-09/Leccion-06/Vocabulary/weathervaning-mode.jpg",
  "./assets/Términos/Modulo-09/Leccion-06/Vocabulary/position-excursion.jpg",
  "./assets/Términos/Modulo-09/Leccion-05/Vocabulary/propeller-pitch-demand.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-conflicting-instruction.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-incident-timeline.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-phonetic-alphabet.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-repeat-request.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/35-urgency-priority.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-bridge-emergency-checklist.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-closed-loop-communication.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-command-intent.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-communication-channel-failure.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-communication-fallback.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-communication-log.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-communications-hierarchy.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/36-contingency-command.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/37-blackout-recovery.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/37-bus-tie-breaker.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/37-compass-deviation-card.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/37-consequence-analysis.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/37-drive-off-alert.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/37-thrust-loss.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-lifting-beam.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-permit-validity-period.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-position-reference-system.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-securing-point.jpg",
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/recovered-batches-35-38/38-work-at-height-permit.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/commercial-terms.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/incoterms.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/customs-declaration.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/purchase-requisition-number.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/supplier-confirmation.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/warehouse-collection.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/delivery-shortfall.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/urgent-procurement.jpg",
  "./assets/Términos/Modulo-05/Vocabulary-principal/vendor-evaluation.jpg",
  "./assets/Términos/Modulo-06/Vocabulary-principal/portable-megaphone.jpg",
  "./assets/Términos/Modulo-08/Leccion-06/Vocabulary/tensioning-lever.jpg",
  "./assets/Términos/Modulo-01/Leccion-08/Vocabulary/personnel-directory.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-02/Leccion-04/Vocabulary/worksite-handover.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-02/Leccion-01/Vocabulary/task-briefing.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-01/Vocabulary/approach-corridor.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-02/Leccion-03/Vocabulary/stop-work-authority.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-05/Vocabulary/operational-delay.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-04/Leccion-04/Vocabulary/spare-parts-request.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/_PENDIENTE_DE_ASIGNAR/generated_batches/manufacturers-part-number.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-04/Leccion-06/Vocabulary/return-to-service-approval.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-05/Leccion-04/Vocabulary/budget-approval.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-01/Leccion-01/Vocabulary/department-assignment.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-01/Leccion-01/Vocabulary/crew-complement.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-01/Leccion-05/Vocabulary/steering-gear-alarm.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-01/Leccion-07/Vocabulary/read-back.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-02/Leccion-03/Vocabulary/manual-handling.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-02/Leccion-05/Vocabulary/pre-job-briefing.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-02/Leccion-06/Vocabulary/oil-contaminated-deck.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-01/Vocabulary/standby-area.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-02/Vocabulary/manifold-connection.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-05/Vocabulary/transfer-postponement.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-06/Vocabulary/wind-gust.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-06/Vocabulary/weather-observation.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-03/Leccion-07/Vocabulary/stand-off-distance.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-04/Leccion-08/Vocabulary/hydraulic-accumulator.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-04/Leccion-04/Vocabulary/isolation-tag.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-05/Leccion-01/Vocabulary/purchase-order.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-05/Leccion-05/Vocabulary/goods-receipt-inspection.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-05/Leccion-05/Vocabulary/transport-arrangement.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-15/Leccion-08/Vocabulary/command-endorsement.png", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-15/Leccion-07/Vocabulary/career-progression.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/Términos/Modulo-16/Leccion-07/Vocabulary/status-update-interval.png", // 33-term image audit: offline lesson vocabulary

];
  // Approved visual assets from batches 15–38 are routed by js/oea-visual-map.js.
  // They are intentionally cached on first successful online request by the fetch handler below,
  // rather than bulk-precached, to avoid a large all-or-nothing PWA install.
const OPTIONAL_SCENES = [
  "./assets/assistant/instructores/bridge-navigation.jpg", "./assets/assistant/instructores/radio-vhf.jpg",
  "./assets/assistant/instructores/engine-room.jpg", "./assets/assistant/instructores/dp-operations.jpg",
  "./assets/assistant/instructores/deck-cargo.jpg", "./assets/assistant/instructores/safety-emergency.jpg",
  "./assets/assistant/instructores/offshore-platform.jpg", "./assets/assistant/instructores/listening-questions.jpg",
  "./assets/assistant/instructores/technical-explanation.jpg", "./assets/assistant/felicitaciones/encouragement.jpg"
];
self.addEventListener("install", event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // All scene images used by lessons are required for a complete offline install.
    await cache.addAll([...CORE, ...OPTIONAL_SCENES]);
    await self.skipWaiting();
  })());
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith("oea-course-") && key !== CACHE).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET") return;
  const requestURL = new URL(request.url);
  if (requestURL.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cached = await caches.match(request);
    if (cached) return cached;
    try {
      const response = await fetch(request);
      if (response && response.ok) {
        const cache = await caches.open(CACHE);
        await cache.put(request, response.clone());
      }
      return response;
    } catch (_) {
      if (request.mode === "navigate") {
        const offlinePage = await caches.match("./index.html");
        if (offlinePage) return offlinePage;
      }
      return new Response("This resource is not available offline.", {
        status: 503, statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    }
  })());
});
