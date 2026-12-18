/* OFFSHORE ENGLISH ACADEMY — Service Worker
   Cache V4 audit repair: expanded section assessments, listening checks and current course assets.
   Does not access or clear localStorage (progress, points, reviews or translations). */

const CACHE = "oea-course-v4-full-image-audit-r25-20261218";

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
  "./assets/approved_terms/service-due-date.png",
  "./assets/approved_terms/rest-hour-record.png",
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
   
   
   
   

  "./assets/terms/crew-rank-officers.jpg",
  "./assets/terms/watch-merchant-bridge.jpg",
  "./assets/terms/radar-range-scale-merchant-tanker.jpg",
  "./assets/terms/radar-overlay-bulk-carrier.jpg",
  "./assets/terms/helm-order-merchant-freighter.jpg",
  "./assets/terms/rudder-angle-indicator-passenger-ship.jpg",
  "./assets/terms/engine-telegraph-photo.jpg",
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
