/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache V4 audit repair: expanded section assessments, listening checks and current course assets.
   Does not access or clear localStorage (progress, points, reviews or translations). */

const CACHE = "oea-course-v4-full-image-audit-r44-20261218";

const MODULES = Array.from({ length: 16 }, (_, i) => "./course-data" + (i + 1) + ".js");
const MODULE_IMAGES = [
  "./assets/module-photos/01_bridge-communication.jpg",
  "./assets/module-photos/02_navigation-watch.jpg",
  "./assets/module-photos/03_safety-briefing.jpg",
  "./assets/module-photos/04_deck-inspection.jpg",
  "./assets/module-photos/05_cargo-operations.jpg",
  "./assets/module-photos/06_firefighting.jpg",
  "./assets/module-photos/07_engine-room.jpg",
  "./assets/module-photos/08_medical-emergency.jpg",
  "./assets/module-photos/09_offshore-vessel.jpg",
  "./assets/module-photos/10_radar-ecdis.jpg",
  "./assets/module-photos/11_deck-securing.jpg",
  "./assets/module-photos/12_platform-operations.jpg",
  "./assets/module-photos/13_team-leadership.jpg",
  "./assets/module-photos/14_lifesaving-equipment.jpg",
  "./assets/module-photos/15_engine-department.jpg",
  "./assets/module-photos/16_master-interview.jpg"
];
const CORE = [
  // r44: two exact approved lesson illustrations.
  "./assets/generated_batches/OEA_batch31_25_separadas/equipment-service-report.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/emergency-call-sign.png",

  // r43: approved distinct leadership lesson illustration.
  "./assets/generated_batches/OEA_batch30_25_separadas/leadership-style.png",

  // r41: approved distinct lesson-level illustrations.
  "./assets/generated_batches/OEA_batch31_25_separadas/daily-vessel-report.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/transfer-postponement.png",

  // r40: three existing approved assets assigned to previously unmapped terms.
  "./assets/generated_batches/wind-gust.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/pilot-card.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/deck-cargo-sequence.png",

  // r39: reuse two already-approved visuals assigned to previously unmapped course terms.
  "./assets/generated_batches/OEA_batch34_25_separadas/bridge-watch-handover-checklist.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/crew-appraisal.png",

  // r35: ensure bridge fallback is precached for first offline lesson render.
  "./assets/bridge-navigation.jpg",
  // r33: resolve the three previously pending vocabulary illustrations.
  "./assets/approved_terms/squat-effect.png",
  "./assets/approved_terms/service-due-date.png",
  "./assets/approved_terms/rest-hour-record.png",

  // r31: 92 user-directed approved contextual vocabulary illustrations.


  // Four additional unused approved visuals assigned in reconciliation pass r28.
  // Two approved English-only examples: stock availability and stop-work pause.
  "./assets/generated_batches/OEA_batch31_25_separadas/spare-stock-availability.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/operational-pause.png",

  // Five existing approved English-only contextual illustrations recovered in semantic review.
  "./assets/generated_batches/OEA_batch35_25_separadas/final-status-update.png",
  "./assets/generated_batches/recovered-batches-35-38/38-lifting-permit.jpg",
  "./assets/generated_batches/OEA_batch35_25_separadas/standby-instruction.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/crew-retention.png",

  // Five visually confirmed approved English-first illustrations recovered by semantic review.
  "./assets/generated_batches/recovered-batches-35-38/35-position-report.jpg",
  "./assets/generated_batches/OEA_batch32_25_separadas/wear-required-ppe.png",

  // Three approved English-only marine concept illustrations recovered by semantic review.
  "./assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/proceed-to-location.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/under-keel-clearance.png",

  // Six exact maritime concept equivalents, visually checked and already approved.
  "./assets/generated_batches/OEA_batch36_25_separadas/radio-watch.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/command-handover.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/communication-log.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/lifting-operation-toolbox-talk.png",
  "./assets/approved_terms/exclusion-barrier.png",
  "./assets/approved_terms/damage-control-team.png",

  // Six visually verified, previously approved phrase illustrations.
  "./assets/generated_batches/OEA_batch27_25_separadas/i-didnt-catch-the-last-part.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/thats-a-good-point.png",
  "./assets/generated_batches/OEA_batch28_25_separadas/im-just-heading-to-the-mess.png",
  "./assets/generated_batches/OEA_batch28_25_separadas/ill-be-back-shortly.png",
  "./assets/generated_batches/OEA_batch28_25_separadas/ill-take-care-of-it.png",
  "./assets/generated_batches/OEA_batch28_25_separadas/im-not-sure-i-follow.png",

  // Newly approved 13-term image batch — included in install precache for offline lessons.
  // Existing approved visual recovered for the exact legacy term route.
  // Legacy offshore platform visual approved for vocabulary association.
  "./assets/offshore-platform.jpg",
  // Additional visual-only approvals from batch 32–34.
  "./assets/generated_batches/OEA_batch32_25_separadas/repeat-instruction.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/rigging-arrangement-drawing.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/crane-wire-termination.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/route-validation.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/navigational-equipment-status.png",
  // Additional visual-only approvals from batch 31–32.
  "./assets/generated_batches/OEA_batch31_25_separadas/equipment-isolation.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/maintenance-delivery-schedule.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/email-attachment.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/supplier-follow-up.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/shore-office-approval.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/vessel-public-address-system.png",
  // Batch 36 visual-only approvals: acknowledgement timing and message authentication.
  "./assets/generated_batches/OEA_batch36_25_separadas/message-acknowledgement-time.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/message-authentication.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/shore-based-operations-office.png",
  "./assets/approved_terms/navigation-light-configuration.png",
  
  
  
  "./assets/approved_terms/echo-sounder-alarm-setting.png",
  "./assets/approved_terms/lifting-point-identification.png",
  "./assets/approved_terms/distress-call.png",
  "./assets/approved_terms/safety-message.png",
  
  "./assets/approved_terms/position-sensor-integrity.png",
  "./assets/approved_terms/competency-matrix.png",
  "./assets/approved_terms/thruster-response-time.png",
  "./assets/approved_terms/emergency-generator.png",
  "./assets/approved_terms/safety-equipment-inventory.png",
  "./assets/approved_terms/inspection-checklist-revision.png",
  "./assets/approved_terms/equipment-certificate.png",
  "./assets/approved_terms/offshore-service-report.png",
  "./assets/approved_terms/deck-cargo-lashing-inspection.png",
  "./assets/approved_terms/cargo-segregation-plan.png",
  "./assets/approved_terms/sea-time-calculation.png",
  "./assets/approved_terms/class-recommendation.png",
  "./assets/approved_terms/heavy-weather-precautions.png",
  "./assets/approved_terms/lifeboat-station.png",
  "./assets/approved_terms/weather-warning.png",
  "./assets/approved_terms/emergency-fire-pump.png",
  "./assets/approved_terms/fire-boundary.png",
  "./assets/approved_terms/fire-hose-coupling.png",
  "./assets/approved_terms/fire-main-photo.png",
  "./assets/approved_terms/hydrant-valve.png",
  "./assets/approved_terms/weather-related-cancellation.png",
  "./assets/approved_terms/dp-alert-consequence.png",
  "./assets/approved_terms/failure-mode-effect-analysis.png",
  "./assets/approved_terms/operational-capability.png",
  "./assets/approved_terms/position-reference-coverage.png",
  "./assets/approved_terms/reference-disagreement.png",
  "./assets/approved_terms/reference-sensor-status.png",
  "./assets/approved_terms/thruster-feedback-signal.png",
  "./assets/approved_terms/cargo-compatibility-chart.png",
  "./assets/approved_terms/hose-drain-procedure.png",
  "./assets/approved_terms/tank-capacity-allowance.png",
  "./assets/approved_terms/transfer-manifold-valve.png",
  "./assets/approved_terms/coxswains-standing-order.png",
  "./assets/approved_terms/maximum-operating-sea-state.png",
  "./assets/approved_terms/transfer-cancellation-criterion.png",
  "./assets/approved_terms/transfer-communication-channel.png",
  "./assets/approved_terms/weather-standby-threshold.png",
  "./assets/approved_terms/equipment-service-interval.png",
  "./assets/approved_terms/extinguisher-service-tag.png",
  "./assets/approved_terms/landing-facility-status.png",
  "./assets/approved_terms/passenger-accommodation-limit.png",
  "./assets/approved_terms/transfer-risk-assessment.png",
  "./assets/approved_terms/lifeboat-inventory-sheet.png",
  "./assets/approved_terms/likelihood-rating.png",
  "./assets/approved_terms/operational-readiness.png",
  "./assets/approved_terms/risk-matrix.png",
  "./assets/approved_terms/risk-tolerance.png",
  "./assets/approved_terms/severity-rating.png",
  "./assets/approved_terms/maintenance-deferral.png",
  "./assets/approved_terms/risk-assessment-matrix.png",
  "./", "./index.html", "./manifest.webmanifest", "./assets/cover-ship.jpg",
  "./assets/icon-192.png", "./assets/icon-512.png",
  // Special aliases for rescued images also precached for offline use.
  "./assets/approved_terms/backload-segregation.png",
  "./assets/approved_terms/cargo-documentation-pack.png",
  "./assets/approved_terms/loading-sequence-revision.png",
  "./assets/approved_terms/offshore-supply-manifest.png",
  "./assets/approved_terms/cargo-delivery-discrepancy.png",
  "./assets/approved_terms/deck-cargo-securing-inspection.png",
  "./assets/approved_terms/service-provider-report.png",
  "./assets/approved_terms/passenger-transfer-manifest.png",
  "./assets/approved_terms/personnel-transfer-record.png",
  "./assets/approved_terms/deficiency-notice.png",
  "./assets/approved_terms/are-you-on-duty-today.png",
  "./assets/approved_terms/abandon-ship-signal.png",
  "./assets/approved_terms/alarm-panel.png",
  "./assets/approved_terms/all-stations-call.png",
  "./assets/approved_terms/announcement-script.png",
  "./assets/approved_terms/assembly-count.png",
  "./assets/approved_terms/assembly-station.png",
  "./assets/approved_terms/crew-accountability.png",
  "./assets/approved_terms/deck-loudspeaker.png",
  "./assets/approved_terms/emergency-announcement.png",
  "./assets/approved_terms/evacuation-route.png",
  "./assets/approved_terms/general-emergency-alarm.png",
  "./assets/approved_terms/muster-list.png",
  "./assets/approved_terms/muster-point.png",
  "./assets/approved_terms/pa-system.png",
  "./assets/approved_terms/passenger-briefing.png",
  "./assets/approved_terms/public-address-circuit.png",
  "./assets/approved_terms/restricted-deck-access.png",
  "./assets/approved_terms/roll-call-sheet.png",
  "./assets/approved_terms/safety-announcement.png",
  "./assets/approved_terms/shelter-area.png",
  "./assets/approved_terms/station-bill.png",
  "./assets/approved_terms/technical-submittal.png",
  "./assets/approved_terms/announcement-log.png",
  "./assets/approved_terms/branch-pipe-nozzle.png",
  "./assets/approved_terms/designated-assembly-point.png",
  "./assets/approved_terms/emergency-broadcast.png",
  "./assets/approved_terms/emergency-escape-route.png",
  "./assets/approved_terms/emergency-team-leader.png",
  "./assets/approved_terms/handrail.png",
  "./assets/approved_terms/lifebuoy-self-igniting-light.png",
  "./assets/approved_terms/lifebuoy-smoke-signal.png",
  "./assets/approved_terms/lookout-bearing.png",
  "./assets/approved_terms/man-overboard-alert.png",
  "./assets/approved_terms/man-overboard-marker.png",
  "./assets/approved_terms/mobility-assistance.png",
  "./assets/approved_terms/muster-report.png",
  "./assets/approved_terms/pa-amplifier.png",
  "./assets/approved_terms/pa-override-switch.png",
  "./assets/approved_terms/public-address-repetition.png",
  "./assets/approved_terms/restricted-passageway.png",
  "./assets/approved_terms/smoke-affected-space.png",
  "./assets/approved_terms/collision-bulkhead.png",
  "./assets/approved_terms/casualty-status.png",
  "./assets/approved_terms/initial-incident-report.png",
  "./assets/approved_terms/azimuth-thruster-unit.png",
  "./assets/approved_terms/container-twistlock.png",
  "./assets/approved_terms/uncommanded-thrust.png",
  "./assets/approved_terms/course-over-ground.png",
  "./assets/approved_terms/cross-track-error.png",
  "./assets/approved_terms/wheel-over-position.png",
  "./assets/approved_terms/engine-readiness-status.png",
  "./assets/approved_terms/fog-lookout-sector.png",
  "./assets/approved_terms/pilot-boarding-speed.png",
  "./assets/approved_terms/position-cross-check.png",
  "./assets/approved_terms/backload-acceptance.png",
  "./assets/approved_terms/backload-inspection.png",
  "./assets/approved_terms/cargo-quantity-record.png",
  "./assets/approved_terms/return-manifest.png",
  "./assets/approved_terms/returned-equipment-list.png",
  "./assets/approved_terms/client-acceptance-signature.png",
  "./assets/approved_terms/operational-performance-report.png",
  "./assets/approved_terms/service-request-reference.png",
  "./assets/approved_terms/passenger-accountability.png",
  "./assets/approved_terms/passenger-assistance-request.png",
  "./assets/approved_terms/transfer-suspension-signal.png",
  "./assets/approved_terms/inspection-finding.png",
  "./assets/approved_terms/defect-register.png",
  "./assets/approved_terms/work-order-number.png",
  "./assets/approved_terms/cabin-assignment.png",
  "./assets/approved_terms/off-duty-period.png",
  "./assets/approved_terms/weekly-roster.png",
  "./assets/approved_terms/cabin-inspection.png",
  "./assets/approved_terms/cabin-key.png",
  "./assets/approved_terms/leave-pass.png",
  "./assets/approved_terms/let-me-check-i-understood.png",
  "./assets/approved_terms/overtime-record.png",
  "./assets/approved_terms/personal-appointment.png",
  "./assets/approved_terms/rest-hours.png",
  "./assets/approved_terms/shore-pass-request.png",
  "./assets/approved_terms/short-staffed.png",
  "./assets/approved_terms/audit-finding.png",
  "./assets/approved_terms/certificate-of-competency.png",
  "./assets/approved_terms/command-experience.png",
  "./assets/approved_terms/dp-certificate.png",
  "./assets/approved_terms/mess-room-duty-rota.png",
  "./assets/approved_terms/rest-hour-exception-report.png",
  "./assets/approved_terms/sea-service-letter.png",
  "./assets/approved_terms/stcw-endorsement.png",
  "./assets/approved_terms/accountability.png",
  "./assets/approved_terms/crew-development-plan.png",
  "./assets/approved_terms/management-of-change.png",
  "./assets/approved_terms/near-miss-report.png",
  // Batch 18: 14 visually approved term illustrations (technical caveats shown in the viewer).
  "./assets/generated_batches/OEA_batch18_25_separadas/ais-target.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/arpa-vector.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/cpa-limit.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/dp-annual-trials.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/dp-operating-mode.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/generator-load-sharing.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/parallel-indexing.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/position-keeping-capability.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/power-reserve-margin.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/radar-overlay.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/safety-contour.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/set-and-drift.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/speed-over-ground.png",
  "./assets/generated_batches/OEA_batch18_25_separadas/tcpa-limit.png",
  "./assets/01_mesa_de_cartas.jpg", "./assets/02_controles_de_proa.jpg",
  "./assets/03_consola_dp.jpg", "./assets/04_socaire.jpg",
  "./assets/05_cubierta.jpg", "./assets/06_departamento_de_maquinas.jpg",
  "./assets/07_cocina.jpg", "./assets/08_instruccion_general_monitor.jpg", "./oea-update.js",
  "./assessment-engine.js", "./js/oea-scene-enhancer.js", "./js/oea-visual-map.js",
   
   
   
   

  "./assets/terms/radar-range-scale-merchant-tanker.jpg",
  "./assets/terms/radar-overlay-bulk-carrier.jpg",
  "./assets/terms/helm-order-merchant-freighter.jpg",
  "./assets/terms/fire-main-photo.jpg",
  "./assets/terms/underway-fast-giant.jpg",
  "./assets/terms/offshore-supply-vessel-harvey-condor.jpg",
  "./assets/terms/dp-vessel-hos-black-rock.jpg",
  "./assets/terms/maneuvering-c-rambler.jpg",
  "./assets/terms/entering-port-avery-island.jpg",
  "./assets/terms/alongside-fast-hauler-fast-tiger.jpg",
  ...MODULE_IMAGES, ...MODULES,
  // Approved replacements for 22 formerly missing SVG term routes.
  "./assets/generated_batches/OEA_batch24_25_separadas/epirb-battery.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch24_25_separadas/sart-battery.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch27_25_separadas/could-you-speak-more-slowly.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch27_25_separadas/what-do-you-mean-by.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/how-was-your-watch.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/no-rush.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/i-appreciate-your-help.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/could-you-do-me-a-favour.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/that-works-for-me.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/would-you-mind.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/let-me-get-back-to-you.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/as-far-as-i-know.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/i-see-what-you-mean.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch28_25_separadas/have-a-safe-watch.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch30_25_separadas/vhf-radio.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-arrival.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-departure.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch35_25_separadas/mayday-signal.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch35_25_separadas/pan-pan-signal.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch35_25_separadas/securite-message.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch38_18_separadas/gnss-input.png", // approved visual-map route
  "./assets/generated_batches/OEA_batch38_18_separadas/dp-console.png", // approved visual-map route

  // Approved repository assets mapped to course terms in audit pass 1.
  "./assets/generated_batches/OEA_batch30_25_separadas/call-sign.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/personnel-handover.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/service-completion-notice.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/wheel-order.png",
  "./assets/approved_terms/joystick-input-fault.png",
  "./assets/generated_batches/recovered-batches-35-38/35-acknowledgement-protocol.jpg",
  "./assets/generated_batches/OEA_batch36_25_separadas/communication-channel-failure.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/read-back-error.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/closed-loop-communication.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/emergency-command-structure.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/transfer-approach-briefing.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/lifting-exclusion-zone.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/dropped-object-prevention.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/boarding-sequence.png",
  "./assets/approved_terms/lift-supervisor.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/corrective-measure.png",
  "./assets/generated_batches/recovered-batches-35-38/38-simultaneous-operations-matrix.jpg",
  "./assets/approved_terms/oil-containment-barrier.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/bridge-resource-allocation.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/overdue-task.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/safe-transfer-zone.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/general-transfer-hose.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/cargo-manifold-assembly.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/transfer-weather-window.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/apparent-wind.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/visibility-range.png",
  "./assets/approved_terms/weather-criterion.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/hose-pressure-certificate.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/bulk-transfer-checklist.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/cargo-transfer-log.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/bow-approach-angle.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/hydraulic-system.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/system-pressure-gauge.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/bulk-hose-coupling.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/marine-service-pump.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/hydrostatic-test.png",
  "./assets/generated_batches/recovered-batches-35-38/38-isolation-certificate.jpg",
  "./assets/generated_batches/OEA_batch31_25_separadas/spare-part-component.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/equipment-repair.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/preventive-inspection.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/supplier-quotation.png",
  "./assets/approved_terms/securing-arrangement.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/corrective-action-owner.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/safety-committee-minutes.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/decision-log-entry.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/passenger-count.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/close-out-evidence.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/command-intent.png",
  "./assets/generated_batches/OEA_batch28_25_separadas/safety-leadership.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/message-priority.png",
  "./assets/generated_batches/recovered-batches-35-38/35-message-correction.jpg",
  "./assets/generated_batches/OEA_batch26_25_separadas/manufacturers-maintenance-instruction.png",
  // Additional approved visuals assigned to terms in audit pass 2.
  "./assets/generated_batches/OEA_batch19_25_separadas/fairway-speed.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/crew-transfer-manifest.png",
  "./assets/approved_terms/tag-line-handling.png",
  "./assets/approved_terms/hydroacoustic-reference.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/drift-off-warning.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/ship-supply-delivery.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/lashing-plan.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/master-pilot-exchange.png",
  // Final unused approved repository illustrations assigned in audit pass 3.
  "./assets/generated_batches/OEA_batch36_25_separadas/communications-hierarchy.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/bridge-emergency-checklist.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/communication-fallback.png",
  // Exact approved repository assets selected for the remaining map corrections.
  "./assets/generated_batches/OEA_batch19_25_separadas/deck-cargo-manifest.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/deck-cargo-sequence.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/cargo-securing-plan.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/crew-transfer-log.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/watch-rotation.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/passenger-manifest.png",
  // Final unused approved asset assigned to the conning officer term.
  "./assets/generated_batches/OEA_batch36_25_separadas/contingency-command.png",
  // Complete approved image repository precache: all approved register assets.
  "./assets/approved_terms/absorbent-pad.png",
  "./assets/approved_terms/bilge-alarm.png",
  "./assets/approved_terms/casualty-assessment.png",
  "./assets/approved_terms/casualty-report.png",
  "./assets/approved_terms/collision-alarm-response.png",
  "./assets/approved_terms/contact-damage.png",
  "./assets/approved_terms/drain-cover.png",
  "./assets/approved_terms/first-aid-kit.png",
  "./assets/approved_terms/flooding-rate.png",
  "./assets/approved_terms/impact-assessment.png",
  "./assets/approved_terms/medical-evacuation.png",
  "./assets/approved_terms/medical-locker.png",
  "./assets/approved_terms/medical-log-entry.png",
  "./assets/approved_terms/pollution-report.png",
  "./assets/approved_terms/portable-submersible-pump.png",
  "./assets/approved_terms/recovery-sling.png",
  "./assets/approved_terms/spill-response-kit.png",
  "./assets/approved_terms/stretcher-party.png",
  "./assets/approved_terms/stretcher-securing-strap.png",
  "./assets/approved_terms/telemedical-advice.png",
  "./assets/approved_terms/watertight-door.png",
  "./assets/approved_terms/watertight-integrity.png",
  "./assets/approved_terms/assistance-request.png",
  "./assets/approved_terms/boom-angle.png",
  "./assets/approved_terms/cargo-basket.png",
  "./assets/approved_terms/cargo-net.png",
  "./assets/approved_terms/crane-radius.png",
  "./assets/approved_terms/deck-strength.png",
  "./assets/approved_terms/dunnage-block.png",
  "./assets/approved_terms/hook-latch.png",
  "./assets/approved_terms/initial-notification.png",
  "./assets/approved_terms/lashing-rod.png",
  "./assets/approved_terms/lifting-frame.png",
  "./assets/approved_terms/lifting-plan.png",
  "./assets/approved_terms/load-distribution.png",
  "./assets/approved_terms/safe-working-load.png",
  "./assets/approved_terms/shackle-pin.png",
  "./assets/approved_terms/shore-notification.png",
  "./assets/approved_terms/situation-update.png",
  "./assets/approved_terms/sling-certificate.png",
  "./assets/approved_terms/suspended-load.png",
  "./assets/approved_terms/turnbuckle.png",
  "./assets/approved_terms/control-command-mismatch.png",
  "./assets/approved_terms/cooling-water-flow.png",
  "./assets/approved_terms/crane-operator-cab.png",
  "./assets/approved_terms/dp-capability-plot.png",
  "./assets/approved_terms/dynamic-load.png",
  "./assets/approved_terms/footprint-plot.png",
  "./assets/approved_terms/heading-excursion.png",
  "./assets/approved_terms/hoisting-speed.png",
  "./assets/approved_terms/independent-joystick.png",
  "./assets/approved_terms/lifting-accessory-register.png",
  "./assets/approved_terms/load-cell.png",
  "./assets/approved_terms/motor-winding-temperature.png",
  "./assets/approved_terms/pitch-feedback.png",
  "./assets/approved_terms/position-reference-weighting.png",
  "./assets/approved_terms/power-management-system.png",
  "./assets/approved_terms/reference-offset-trend.png",
  "./assets/approved_terms/thrust-allocation-error.png",
  "./assets/approved_terms/thruster-overload.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/backload-list.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/barometric-tendency.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/blind-pilotage.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/challenge-response-protocol.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/navigational-warning-update.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/radar-range-scale.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/shallow-contour.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/swell-direction.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/traffic-separation-zone.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/vts-reporting-point.png",
  "./assets/generated_batches/OEA_batch19_25_separadas/weather-routing-advice.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/base-oil-tank.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/brine-supply.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/bulk-transfer.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/cargo-rail.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/cargo-rejection-notice.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/cement-discharge.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/damaged-cargo-report.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/deck-load-arrangement.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/dry-bulk.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/hose-watch.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/liquid-mud.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/loading-rate.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/offloading-rate.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/offshore-container.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/potable-water-transfer.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/pumping-capacity.png",
  "./assets/generated_batches/OEA_batch20_25_separadas/tank-sounding.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/bulk-tank-valve.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/cargo-hose-pressure-rating.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/cargo-sample-bottle.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/cargo-watchkeeper.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/suspended-transfer.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/tank-vent-head.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/transfer-rate-limitation.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/abort-point.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/boarding-arrangement.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/boarding-platform.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/coxswain.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/disembarkation-point.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/embarkation-brief.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/embarkation-ladder.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/handhold-position.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/lifejacket-inspection.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/seat-belt-check.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/significant-wave-height.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/speed-restriction.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/step-over-point.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/transfer-basket.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/transfer-coordinator.png",
  "./assets/generated_batches/OEA_batch22_25_separadas/transfer-limit.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/arrival-notification.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/departure-confirmation.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/embarkation-gate.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/landing-site-assessment.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/non-slip-step.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/passenger-briefing-card.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/passenger-restraint.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/passenger-safety-announcement.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/passenger-transfer-certificate.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/receiving-vessel.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/relative-heading.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/relative-vessel-movement.png",
  "./assets/generated_batches/OEA_batch23_25_separadas/transfer-fender.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/boarding-assistance-team.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/breathing-air-cylinder.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/crew-boat-fendering.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/emergency-lighting.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/escape-route-marking.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/extinguisher-pressure-indicator.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/fire-door-seal.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/hydrostatic-release-unit.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/lifeboat-engine.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/liferaft-painter.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/muster-station-sign.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/release-hook.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/rescue-boat.png",
  "./assets/generated_batches/OEA_batch24_25_separadas/transfer-station-keeping.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/additional-safeguard.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/breathing-apparatus-facepiece.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/emergency-light-battery.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/fire-damper-test.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/fire-extinguisher-seal.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/lesson-learned-bulletin.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/maintenance-history.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/planned-maintenance-system.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/replacement-record.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/safety-observation-card.png",
  "./assets/generated_batches/OEA_batch25_25_separadas/statutory-survey.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/corrective-maintenance.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/crew-accommodation.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/crew-change.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/day-room.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/equipment-familiarisation.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/laundry-room.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/meal-schedule.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/mess-room-notice.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/safety-critical-equipment.png",
  "./assets/generated_batches/OEA_batch26_25_separadas/shore-leave.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/catch-up-on-sleep.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/meal-break.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/meal-service.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/missed-meal.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/off-duty-activities.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/personal-effects.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/recreation-facilities.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/recreation-room.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/shore-leave-arrangement.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/sick-bay.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/watch-relief.png",
  "./assets/generated_batches/OEA_batch27_25_separadas/well-rested.png",
  "./assets/generated_batches/OEA_batch28_25_separadas/laundry-token.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/bridge-resource-management.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/command-assessment.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/competency-interview.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/conflicting-priorities.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/corrective-action-plan.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/crew-motivation.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/decision-making.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/delegation.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/emergency-leadership.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/immediate-action.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/incident-investigation.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/lessons-learned.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/near-miss-investigation.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/operational-decision.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/performance-review.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/professional-setback.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/root-cause-analysis.png",
  "./assets/generated_batches/OEA_batch29_25_separadas/situational-awareness.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/backload.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/equipment-defect.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/equipment-fault.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/interview-panel.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/marine-maintenance-technician.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/operational-judgement.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/performance-gap.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/professional-development.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/sea-state.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/task-completed-status.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/transfer-hose-disconnection.png",
  "./assets/generated_batches/OEA_batch30_25_separadas/weather-window.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/hydraulic-fluid-leak.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/hydraulic-pressure-transducer.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/marine-workshop.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/offshore-logistics.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/technical-supply-request.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/equipment-test.png",
  "./assets/generated_batches/OEA_batch31_25_separadas/industrial-isolation-valve.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/attention-signal.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/casualty-transfer.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/damage-stability-information.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/emergency-assembly.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/emergency-bilge-suction.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/emergency-command-post.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/emergency-drill.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/emergency-towing-arrangement.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/keep-clear-zone.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/lifebuoy.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/listen-carefully.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/muster-station.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/remain-in-place.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/ship-medical-chest.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/shipboard-announcement.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/urgent-priority.png",
  "./assets/generated_batches/OEA_batch32_25_separadas/vessel-emergency.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/cargo-shift.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/chart-datum.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/container-lashing-bridge.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/deck-cargo-securing-manual.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/emergency-shutdown.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/fire-control-plan.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/lifting-gear-inspection-colour-code.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/load-landing-area.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/load-landing-signal.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/no-go-area.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/oil-record-book.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/pollution-prevention-equipment.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/position-fixing-method.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/rigging-loft.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/vessel-damage-report.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/clearing-bearing.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/company-safety-management-system.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/management-responsibility.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/operational-risk-profile.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/performance-evidence.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/route-monitoring-alarm.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/strategic-decision.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/tidal-stream-atlas.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/training-matrix.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/visual-bearing.png",
  "./assets/generated_batches/OEA_batch34_25_separadas/wheel-over-calculation.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/multi-agency-coordination.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/distress-relay.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/urgency-traffic.png",
  "./assets/generated_batches/OEA_batch36_25_separadas/incident-command-transfer.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/operational-picture.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/emergency-debrief.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/fog-signal.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/echo-sounder-trace.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/gyro-error.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/parallel-index-line.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/environmental-force-imbalance.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/motor-current-spike.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/thruster-unavailable-alarm.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/offset-limit.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/reference-rejection.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/redundancy-group.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/thruster-allocation.png",
  "./assets/generated_batches/OEA_batch37_25_separadas/motion-reference-unit.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/gyrocompass-input.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/laser-reference.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/taut-wire-reference.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/bow-shackle.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/master-link.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/wire-rope-sling.png",
  "./assets/generated_batches/OEA_batch38_18_separadas/friction-mat.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/signal-strength.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/loss-of-communications.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/general-broadcast.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/radio-silence.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/command-decision.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/escalation-report.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/communication-breakdown.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/escalation-trigger.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/assertive-challenge.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/decision-threshold.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/contingency-option.png",
  "./assets/generated_batches/OEA_batch35_25_separadas/risk-trade-off.png",
  "./assets/generated_batches/OEA_batch33_25_separadas/crane-load-chart.png",
  "./assets/generated_batches/OEA_batch21_25_separadas/client-representative.png",
  "./assets/approved_terms/station-keeping-margin.jpg",
  "./assets/approved_terms/weathervaning-mode.jpg",
  "./assets/approved_terms/position-excursion.jpg",
  "./assets/approved_terms/propeller-pitch-demand.jpg",
  "./assets/generated_batches/recovered-batches-35-38/35-conflicting-instruction.jpg",
  "./assets/generated_batches/recovered-batches-35-38/35-incident-timeline.jpg",
  "./assets/generated_batches/recovered-batches-35-38/35-phonetic-alphabet.jpg",
  "./assets/generated_batches/recovered-batches-35-38/35-repeat-request.jpg",
  "./assets/generated_batches/recovered-batches-35-38/35-urgency-priority.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-bridge-emergency-checklist.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-closed-loop-communication.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-command-intent.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-communication-channel-failure.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-communication-fallback.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-communication-log.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-communications-hierarchy.jpg",
  "./assets/generated_batches/recovered-batches-35-38/36-contingency-command.jpg",
  "./assets/generated_batches/recovered-batches-35-38/37-blackout-recovery.jpg",
  "./assets/generated_batches/recovered-batches-35-38/37-bus-tie-breaker.jpg",
  "./assets/generated_batches/recovered-batches-35-38/37-compass-deviation-card.jpg",
  "./assets/generated_batches/recovered-batches-35-38/37-consequence-analysis.jpg",
  "./assets/generated_batches/recovered-batches-35-38/37-drive-off-alert.jpg",
  "./assets/generated_batches/recovered-batches-35-38/37-thrust-loss.jpg",
  "./assets/generated_batches/recovered-batches-35-38/38-lifting-beam.jpg",
  "./assets/generated_batches/recovered-batches-35-38/38-permit-validity-period.jpg",
  "./assets/generated_batches/recovered-batches-35-38/38-position-reference-system.jpg",
  "./assets/generated_batches/recovered-batches-35-38/38-securing-point.jpg",
  "./assets/generated_batches/recovered-batches-35-38/38-work-at-height-permit.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/commercial-terms.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/incoterms.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/customs-declaration.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/purchase-requisition-number.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/supplier-confirmation.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/warehouse-collection.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/delivery-shortfall.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/urgent-procurement.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/vendor-evaluation.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/portable-megaphone.jpg",
  "./assets/generated_batches/OEA_batch39_25_separadas/tensioning-lever.jpg",
  "./assets/generated_batches/personnel-directory.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/worksite-handover.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/task-briefing.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/approach-corridor.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/stop-work-authority.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/operational-delay.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/spare-parts-request.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/manufacturers-part-number.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/return-to-service-approval.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/budget-approval.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/department-assignment.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/crew-complement.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/steering-gear-alarm.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/read-back.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/manual-handling.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/pre-job-briefing.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/oil-contaminated-deck.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/standby-area.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/manifold-connection.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/transfer-postponement.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/wind-gust.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/weather-observation.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/stand-off-distance.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/hydraulic-accumulator.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/isolation-tag.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/purchase-order.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/goods-receipt-inspection.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/transport-arrangement.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/OEA_batch30_25_separadas/command-endorsement.png", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/career-progression.jpg", // 33-term image audit: offline lesson vocabulary
  "./assets/generated_batches/OEA_batch36_25_separadas/status-update-interval.png", // 33-term image audit: offline lesson vocabulary

];
  // Approved visual assets from batches 15–38 are routed by js/oea-visual-map.js.
  // They are intentionally cached on first successful online request by the fetch handler below,
  // rather than bulk-precached, to avoid a large all-or-nothing PWA install.
const OPTIONAL_SCENES = [
  "./assets/bridge-navigation.jpg", "./assets/radio-vhf.jpg",
  "./assets/engine-room.jpg", "./assets/dp-operations.jpg",
  "./assets/deck-cargo.jpg", "./assets/safety-emergency.jpg",
  "./assets/offshore-platform.jpg", "./assets/listening-questions.jpg",
  "./assets/technical-explanation.jpg", "./assets/encouragement.jpg"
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
