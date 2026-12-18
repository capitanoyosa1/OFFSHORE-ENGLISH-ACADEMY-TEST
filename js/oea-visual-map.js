/* OEA V4 — semantic visual routing for vocabulary and lesson audio.
   Exact term images only; never substitute a generic area image for a named vocabulary term.
   The original main branch is untouched. */
(() => {
  'use strict';
  if (window.OEAVisualMapperInstalled) return;
  window.OEAVisualMapperInstalled = true;

  // Exact vocabulary visuals: original offline diagrams, not generic scene substitutes.
  // Add mappings only when the visual directly teaches the named term.
  const TERM_IMAGES = Object.freeze({
    'service due date': 'assets/approved_terms/service-due-date.png',
    'rest hour record': 'assets/approved_terms/rest-hour-record.png',
  
    'navigation light configuration': 'assets/approved_terms/navigation-light-configuration.png',
    'echo sounder alarm setting': 'assets/approved_terms/echo-sounder-alarm-setting.png',
    'lifting point identification': 'assets/approved_terms/lifting-point-identification.png',
    'distress call': 'assets/approved_terms/distress-call.png',
    'safety message': 'assets/approved_terms/safety-message.png',
    'position sensor integrity': 'assets/approved_terms/position-sensor-integrity.png',
    'competency matrix': 'assets/approved_terms/competency-matrix.png',
    'thruster response time': 'assets/approved_terms/thruster-response-time.png',
    'emergency generator': 'assets/approved_terms/emergency-generator.png',
    'watch': 'assets/generated_batches/OEA_batch36_25_separadas/radio-watch.png',
    'wheelhouse': 'assets/terms/watch-merchant-bridge.jpg',
    'handover': 'assets/generated_batches/OEA_batch34_25_separadas/command-handover.png',
    'logbook': 'assets/generated_batches/OEA_batch36_25_separadas/communication-log.png',
    'briefing': 'assets/terms/briefing.svg',
    'update': 'assets/generated_batches/OEA_batch35_25_separadas/final-status-update.png',
    'permission': 'assets/generated_batches/recovered-batches-35-38/38-lifting-permit.jpg',
    'instruction': 'assets/generated_batches/OEA_batch35_25_separadas/standby-instruction.png',
    'report': 'assets/generated_batches/recovered-batches-35-38/35-position-report.jpg',
    'status': 'assets/approved_terms/engine-readiness-status.png',
    'delay': 'assets/terms/delay.svg',
    'condition': 'assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png',
    'confirm': 'assets/terms/confirm.svg',
    'available': 'assets/generated_batches/OEA_batch31_25_separadas/spare-stock-availability.png',
    'proceed': 'assets/generated_batches/OEA_batch32_25_separadas/proceed-to-location.png',
    'underway': 'assets/terms/underway-fast-giant.jpg',
    'offshore supply vessel': 'assets/terms/offshore-supply-vessel-harvey-condor.jpg',
    'dynamic positioning': 'assets/terms/dp-vessel-hos-black-rock.jpg',
    'maneuvering': 'assets/terms/maneuvering-c-rambler.jpg',
    'entering port': 'assets/terms/entering-port-avery-island.jpg',
    'alongside': 'assets/terms/alongside-fast-hauler-fast-tiger.jpg',
    'crew rank': 'assets/terms/crew-rank-officers.jpg',
    'crew': 'assets/generated_batches/OEA_batch34_25_separadas/crew-retention.png',
    'task': 'assets/terms/task.svg',
    'assign': 'assets/terms/assign.svg',
    'supervise': 'assets/terms/supervise.svg',
    'toolbox talk': 'assets/generated_batches/OEA_batch33_25_separadas/lifting-operation-toolbox-talk.png',
    'hazard': 'assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png',
    'ppe': 'assets/generated_batches/OEA_batch32_25_separadas/wear-required-ppe.png',
    'tool': 'assets/terms/hand-tool.svg',
    'worksite': 'assets/terms/worksite.svg',
    'barrier': 'assets/approved_terms/exclusion-barrier.png',
    'check': 'assets/approved_terms/position-cross-check.png',
    'understand': 'assets/approved_terms/let-me-check-i-understood.png',
    'team': 'assets/approved_terms/damage-control-team.png',
    'safe': 'assets/terms/safe-working-condition.svg',
    'stop work': 'assets/generated_batches/OEA_batch36_25_separadas/operational-pause.png',
    'platform': 'assets/offshore-platform.jpg',
    'approach': 'assets/terms/vessel-approach.svg',
    'standby': 'assets/terms/standby-vessel.svg',
    'clearance': 'assets/generated_batches/OEA_batch19_25_separadas/under-keel-clearance.png',
    'cargo transfer': 'assets/terms/offshore-cargo-transfer.svg',
    'defect notification': 'assets/approved_terms/deficiency-notice.png',
    'helm order': 'assets/terms/helm-order-merchant-freighter.jpg',
    'rudder angle indicator': 'assets/terms/rudder-angle-indicator-passenger-ship.jpg',
    'engine telegraph': 'assets/terms/engine-telegraph-photo.jpg',
    'technician service report': 'assets/approved_terms/service-provider-report.png',
    'supporting documentation': 'assets/approved_terms/cargo-documentation-pack.png',
    'delivery discrepancy': 'assets/approved_terms/cargo-delivery-discrepancy.png',
    'technical submittal': 'assets/approved_terms/technical-submittal.png',
    'pa system': 'assets/approved_terms/pa-system.png',
    'deck loudspeaker': 'assets/approved_terms/deck-loudspeaker.png',
    'general emergency alarm': 'assets/approved_terms/general-emergency-alarm.png',
    'muster list': 'assets/approved_terms/muster-list.png',
    'assembly station': 'assets/approved_terms/assembly-station.png',
    'evacuation route': 'assets/approved_terms/evacuation-route.png',
    'roll-call sheet': 'assets/approved_terms/roll-call-sheet.png',
    'station bill': 'assets/approved_terms/station-bill.png',
    'passenger briefing': 'assets/approved_terms/passenger-briefing.png',
    'all-stations call': 'assets/approved_terms/all-stations-call.png',
    'emergency announcement': 'assets/approved_terms/emergency-announcement.png',
    'abandon-ship signal': 'assets/approved_terms/abandon-ship-signal.png',
    'lifeboat station': 'assets/approved_terms/lifeboat-station.png',
    'muster point': 'assets/approved_terms/muster-point.png',
    'safety announcement': 'assets/approved_terms/safety-announcement.png',
    'public-address circuit': 'assets/approved_terms/public-address-circuit.png',
    'alarm panel': 'assets/approved_terms/alarm-panel.png',
    'announcement script': 'assets/approved_terms/announcement-script.png',
    'crew accountability': 'assets/approved_terms/crew-accountability.png',
    'assembly count': 'assets/approved_terms/assembly-count.png',
    'weather warning': 'assets/approved_terms/weather-warning.png',
    'restricted deck access': 'assets/approved_terms/restricted-deck-access.png',
    'heavy-weather precautions': 'assets/approved_terms/heavy-weather-precautions.png',
    'shelter area': 'assets/approved_terms/shelter-area.png',
    'weather-related cancellation': 'assets/approved_terms/weather-related-cancellation.png',
    'fire boundary': 'assets/approved_terms/fire-boundary.png',
    'smoke-affected space': 'assets/approved_terms/smoke-affected-space.png',
    'man-overboard alert': 'assets/approved_terms/man-overboard-alert.png',
    'emergency team leader': 'assets/approved_terms/emergency-team-leader.png',
    'emergency escape route': 'assets/approved_terms/emergency-escape-route.png',
    'designated assembly point': 'assets/approved_terms/designated-assembly-point.png',
    'handrail': 'assets/approved_terms/handrail.png',
    'restricted passageway': 'assets/approved_terms/restricted-passageway.png',
    'mobility assistance': 'assets/approved_terms/mobility-assistance.png',
    'public-address repetition': 'assets/approved_terms/public-address-repetition.png',
    'announcement log': 'assets/approved_terms/announcement-log.png',
    'pa amplifier': 'assets/approved_terms/pa-amplifier.png',
    'pa override switch': 'assets/approved_terms/pa-override-switch.png',
    'muster report': 'assets/approved_terms/muster-report.png',
    'emergency broadcast': 'assets/approved_terms/emergency-broadcast.png',
    'fire main': 'assets/approved_terms/fire-main-photo.png',
    'hydrant valve': 'assets/approved_terms/hydrant-valve.png',
    'emergency fire pump': 'assets/approved_terms/emergency-fire-pump.png',
    'fire hose coupling': 'assets/approved_terms/fire-hose-coupling.png',
    'branch-pipe nozzle': 'assets/approved_terms/branch-pipe-nozzle.png',
    'man-overboard marker': 'assets/approved_terms/man-overboard-marker.png',
    'lifebuoy self-igniting light': 'assets/approved_terms/lifebuoy-self-igniting-light.png',
    'lifebuoy smoke signal': 'assets/approved_terms/lifebuoy-smoke-signal.png',
    'lookout bearing': 'assets/approved_terms/lookout-bearing.png',
    'recovery sling': "assets/approved_terms/recovery-sling.png",
    'bilge alarm': "assets/approved_terms/bilge-alarm.png",
    'watertight door': "assets/approved_terms/watertight-door.png",
    'flooding rate': "assets/approved_terms/flooding-rate.png",
    'damage-control team': "assets/approved_terms/damage-control-team.png",
    'casualty report': "assets/approved_terms/casualty-report.png",
    'medical evacuation': "assets/approved_terms/medical-evacuation.png",
    'first-aid kit': "assets/approved_terms/first-aid-kit.png",
    'stretcher party': "assets/approved_terms/stretcher-party.png",
    'portable submersible pump': "assets/approved_terms/portable-submersible-pump.png",
    'absorbent pad': "assets/approved_terms/absorbent-pad.png",
    'collision bulkhead': 'assets/approved_terms/collision-bulkhead.png',
    'contact damage': "assets/approved_terms/contact-damage.png",
    'watertight integrity': "assets/approved_terms/watertight-integrity.png",
    'impact assessment': "assets/approved_terms/impact-assessment.png",
    'collision alarm response': "assets/approved_terms/collision-alarm-response.png",
    'casualty assessment': "assets/approved_terms/casualty-assessment.png",
    'medical locker': "assets/approved_terms/medical-locker.png",
    'telemedical advice': "assets/approved_terms/telemedical-advice.png",
    'stretcher securing strap': "assets/approved_terms/stretcher-securing-strap.png",
    'medical log entry': "assets/approved_terms/medical-log-entry.png",
    'oil containment barrier': "assets/approved_terms/oil-containment-barrier.png",
    'spill response kit': "assets/approved_terms/spill-response-kit.png",
    'pollution report': "assets/approved_terms/pollution-report.png",
    'drain cover': "assets/approved_terms/drain-cover.png",
    'shore notification': "assets/approved_terms/shore-notification.png",
    'initial incident report': 'assets/approved_terms/initial-incident-report.png',
    'casualty status': 'assets/approved_terms/casualty-status.png',
    'initial notification': "assets/approved_terms/initial-notification.png",
    'situation update': "assets/approved_terms/situation-update.png",
    'assistance request': "assets/approved_terms/assistance-request.png",
    'safe working load': "assets/approved_terms/safe-working-load.png",
    'lifting plan': "assets/approved_terms/lifting-plan.png",
    'sling certificate': "assets/approved_terms/sling-certificate.png",
    'shackle pin': "assets/approved_terms/shackle-pin.png",
    'hook latch': "assets/approved_terms/hook-latch.png",
    'boom angle': "assets/approved_terms/boom-angle.png",
    'crane radius': "assets/approved_terms/crane-radius.png",
    'tag-line handling': "assets/approved_terms/tag-line-handling.png",
    'cargo basket': "assets/approved_terms/cargo-basket.png",
    'lifting frame': "assets/approved_terms/lifting-frame.png",
    'lashing rod': "assets/approved_terms/lashing-rod.png",
    'turnbuckle': "assets/approved_terms/turnbuckle.png",
    'dunnage block': "assets/approved_terms/dunnage-block.png",
    'cargo net': "assets/approved_terms/cargo-net.png",
    'deck strength': "assets/approved_terms/deck-strength.png",
    'suspended load': "assets/approved_terms/suspended-load.png",
    'exclusion barrier': "assets/approved_terms/exclusion-barrier.png",
    'lift supervisor': "assets/approved_terms/lift-supervisor.png",
    'load distribution': "assets/approved_terms/load-distribution.png",
    'securing arrangement': "assets/approved_terms/securing-arrangement.png",
    'dynamic load': "assets/approved_terms/dynamic-load.png",
    'load cell': "assets/approved_terms/load-cell.png",
    'hoisting speed': "assets/approved_terms/hoisting-speed.png",
    'crane operator cab': "assets/approved_terms/crane-operator-cab.png",
    'lifting accessory register': "assets/approved_terms/lifting-accessory-register.png",
    'container twistlock': 'assets/approved_terms/container-twistlock.png',
    'hydroacoustic reference': "assets/approved_terms/hydroacoustic-reference.png",
    'power-management system': "assets/approved_terms/power-management-system.png",
    'footprint plot': "assets/approved_terms/footprint-plot.png",
    'weather criterion': "assets/approved_terms/weather-criterion.png",
    'thrust allocation error': "assets/approved_terms/thrust-allocation-error.png",
    'reference offset trend': "assets/approved_terms/reference-offset-trend.png",
    'uncommanded thrust': 'assets/approved_terms/uncommanded-thrust.png',
    'joystick input fault': "assets/approved_terms/joystick-input-fault.png",
    'heading excursion': "assets/approved_terms/heading-excursion.png",
    'control command mismatch': "assets/approved_terms/control-command-mismatch.png",
    'independent joystick': "assets/approved_terms/independent-joystick.png",
    'azimuth thruster unit': 'assets/approved_terms/azimuth-thruster-unit.png',
    'pitch feedback': "assets/approved_terms/pitch-feedback.png",
    'thruster overload': "assets/approved_terms/thruster-overload.png",
    'motor winding temperature': "assets/approved_terms/motor-winding-temperature.png",
    'cooling-water flow': "assets/approved_terms/cooling-water-flow.png",
    'dp capability plot': "assets/approved_terms/dp-capability-plot.png",
    'position reference weighting': "assets/approved_terms/position-reference-weighting.png",
    'reference disagreement': 'assets/approved_terms/reference-disagreement.png',
    'dp alert consequence': 'assets/approved_terms/dp-alert-consequence.png',
    'thruster response time': 'assets/approved_terms/thruster-response-time.png',
    'power reserve margin': "assets/generated_batches/OEA_batch18_25_separadas/power-reserve-margin.png",
    'dp operating mode': "assets/generated_batches/OEA_batch18_25_separadas/dp-operating-mode.png",
    'position keeping capability': "assets/generated_batches/OEA_batch18_25_separadas/position-keeping-capability.png",
    'reference sensor status': 'assets/approved_terms/reference-sensor-status.png',
    'failure mode effect analysis': 'assets/approved_terms/failure-mode-effect-analysis.png',
    'thruster feedback signal': 'assets/approved_terms/thruster-feedback-signal.png',
    'generator load sharing': "assets/generated_batches/OEA_batch18_25_separadas/generator-load-sharing.png",
    'dp annual trials': "assets/generated_batches/OEA_batch18_25_separadas/dp-annual-trials.png",
    'operational capability': 'assets/approved_terms/operational-capability.png',
    'position reference coverage': 'assets/approved_terms/position-reference-coverage.png',
    'course over ground': 'assets/approved_terms/course-over-ground.png',
    'speed over ground': "assets/generated_batches/OEA_batch18_25_separadas/speed-over-ground.png",
    'set and drift': "assets/generated_batches/OEA_batch18_25_separadas/set-and-drift.png",
    'cross-track error': 'assets/approved_terms/cross-track-error.png',
    'wheel-over position': 'assets/approved_terms/wheel-over-position.png',
    'parallel indexing': "assets/generated_batches/OEA_batch18_25_separadas/parallel-indexing.png",
    'radar overlay': "assets/generated_batches/OEA_batch18_25_separadas/radar-overlay.png",
    'ais target': "assets/generated_batches/OEA_batch18_25_separadas/ais-target.png",
    'arpa vector': "assets/generated_batches/OEA_batch18_25_separadas/arpa-vector.png",
    'cpa limit': "assets/generated_batches/OEA_batch18_25_separadas/cpa-limit.png",
    'tcpa limit': "assets/generated_batches/OEA_batch18_25_separadas/tcpa-limit.png",
    'safety contour': "assets/generated_batches/OEA_batch18_25_separadas/safety-contour.png",
    'shallow contour': "assets/generated_batches/OEA_batch19_25_separadas/shallow-contour.png",
    'under-keel clearance': "assets/generated_batches/OEA_batch19_25_separadas/under-keel-clearance.png",
    'vts reporting point': "assets/generated_batches/OEA_batch19_25_separadas/vts-reporting-point.png",
    'traffic separation zone': "assets/generated_batches/OEA_batch19_25_separadas/traffic-separation-zone.png",
    'fairway speed': "assets/generated_batches/OEA_batch19_25_separadas/fairway-speed.png",
    'pilot boarding speed': 'assets/approved_terms/pilot-boarding-speed.png',
    'wheel order': "assets/generated_batches/OEA_batch19_25_separadas/wheel-order.png",
    'fog lookout sector': 'assets/approved_terms/fog-lookout-sector.png',
    'radar range scale': "assets/generated_batches/OEA_batch19_25_separadas/radar-range-scale.png",
    'blind pilotage': "assets/generated_batches/OEA_batch19_25_separadas/blind-pilotage.png",
    'engine readiness status': 'assets/approved_terms/engine-readiness-status.png',
    'barometric tendency': "assets/generated_batches/OEA_batch19_25_separadas/barometric-tendency.png",
    'apparent wind': "assets/generated_batches/OEA_batch19_25_separadas/apparent-wind.png",
    'swell direction': "assets/generated_batches/OEA_batch19_25_separadas/swell-direction.png",
    'visibility range': "assets/generated_batches/OEA_batch19_25_separadas/visibility-range.png",
    'weather routing advice': "assets/generated_batches/OEA_batch19_25_separadas/weather-routing-advice.png",
    'master-pilot exchange': "assets/generated_batches/OEA_batch19_25_separadas/master-pilot-exchange.png",
    'bridge resource allocation': "assets/generated_batches/OEA_batch19_25_separadas/bridge-resource-allocation.png",
    'challenge-response protocol': "assets/generated_batches/OEA_batch19_25_separadas/challenge-response-protocol.png",
    'navigational warning update': "assets/generated_batches/OEA_batch19_25_separadas/navigational-warning-update.png",
    'position cross-check': 'assets/approved_terms/position-cross-check.png',
    'deck cargo manifest': "assets/approved_terms/offshore-supply-manifest.png",
    'backload list': "assets/generated_batches/OEA_batch19_25_separadas/backload-list.png",
    'bulk transfer': "assets/generated_batches/OEA_batch20_25_separadas/bulk-transfer.png",
    'dry bulk': "assets/generated_batches/OEA_batch20_25_separadas/dry-bulk.png",
    'liquid mud': "assets/generated_batches/OEA_batch20_25_separadas/liquid-mud.png",
    'brine supply': "assets/generated_batches/OEA_batch20_25_separadas/brine-supply.png",
    'potable-water transfer': "assets/generated_batches/OEA_batch20_25_separadas/potable-water-transfer.png",
    'base-oil tank': "assets/generated_batches/OEA_batch20_25_separadas/base-oil-tank.png",
    'cement discharge': "assets/generated_batches/OEA_batch20_25_separadas/cement-discharge.png",
    'bulk hose coupling': "assets/generated_batches/OEA_batch20_25_separadas/bulk-hose-coupling.png",
    'pumping capacity': "assets/generated_batches/OEA_batch20_25_separadas/pumping-capacity.png",
    'cargo rail': "assets/generated_batches/OEA_batch20_25_separadas/cargo-rail.png",
    'offshore container': "assets/generated_batches/OEA_batch20_25_separadas/offshore-container.png",
    'deck-load arrangement': "assets/generated_batches/OEA_batch20_25_separadas/deck-load-arrangement.png",
    'cargo securing plan': "assets/approved_terms/deck-cargo-securing-inspection.png",
    'loading rate': "assets/generated_batches/OEA_batch20_25_separadas/loading-rate.png",
    'offloading rate': "assets/generated_batches/OEA_batch20_25_separadas/offloading-rate.png",
    'tank sounding': "assets/generated_batches/OEA_batch20_25_separadas/tank-sounding.png",
    'cargo quantity record': 'assets/approved_terms/cargo-quantity-record.png',
    'backload inspection': 'assets/approved_terms/backload-inspection.png',
    'returned equipment list': 'assets/approved_terms/returned-equipment-list.png',
    'backload acceptance': 'assets/approved_terms/backload-acceptance.png',
    'damaged cargo report': "assets/generated_batches/OEA_batch20_25_separadas/damaged-cargo-report.png",
    'return manifest': 'assets/approved_terms/return-manifest.png',
    'cargo rejection notice': "assets/generated_batches/OEA_batch20_25_separadas/cargo-rejection-notice.png",
    'deck cargo sequence': "assets/approved_terms/loading-sequence-revision.png",
    'hose watch': "assets/generated_batches/OEA_batch20_25_separadas/hose-watch.png",
    'transfer manifold valve': 'assets/approved_terms/transfer-manifold-valve.png',
    'cargo watchkeeper': "assets/generated_batches/OEA_batch21_25_separadas/cargo-watchkeeper.png",
    'suspended transfer': "assets/generated_batches/OEA_batch21_25_separadas/suspended-transfer.png",
    'service completion notice': "assets/generated_batches/OEA_batch21_25_separadas/service-completion-notice.png",
    'operational performance report': 'assets/approved_terms/operational-performance-report.png',
    'service request reference': 'assets/approved_terms/service-request-reference.png',
    'client acceptance signature': 'assets/approved_terms/client-acceptance-signature.png',
    'tank vent head': "assets/generated_batches/OEA_batch21_25_separadas/tank-vent-head.png",
    'cargo sample bottle': "assets/generated_batches/OEA_batch21_25_separadas/cargo-sample-bottle.png",
    'bulk tank valve': "assets/generated_batches/OEA_batch21_25_separadas/bulk-tank-valve.png",
    'hose pressure certificate': "assets/generated_batches/OEA_batch21_25_separadas/hose-pressure-certificate.png",
    'cargo segregation plan': 'assets/approved_terms/cargo-segregation-plan.png',
    'cargo hose pressure rating': "assets/generated_batches/OEA_batch21_25_separadas/cargo-hose-pressure-rating.png",
    'bulk transfer checklist': "assets/generated_batches/OEA_batch21_25_separadas/bulk-transfer-checklist.png",
    'deck cargo securing inspection': 'assets/approved_terms/deck-cargo-securing-inspection.png',
    'cargo compatibility chart': 'assets/approved_terms/cargo-compatibility-chart.png',
    'tank capacity allowance': 'assets/approved_terms/tank-capacity-allowance.png',
    'loading sequence revision': 'assets/approved_terms/loading-sequence-revision.png',
    'cargo transfer log': "assets/generated_batches/OEA_batch21_25_separadas/cargo-transfer-log.png",
    'hose drain procedure': 'assets/approved_terms/hose-drain-procedure.png',
    'backload segregation': 'assets/approved_terms/backload-segregation.png',
    'offshore supply manifest': 'assets/approved_terms/offshore-supply-manifest.png',
    'cargo documentation pack': 'assets/approved_terms/cargo-documentation-pack.png',
    'transfer rate limitation': "assets/generated_batches/OEA_batch21_25_separadas/transfer-rate-limitation.png",
    'cargo delivery discrepancy': 'assets/approved_terms/cargo-delivery-discrepancy.png',
    'deck cargo lashing inspection': 'assets/approved_terms/deck-cargo-lashing-inspection.png',
    'offshore service report': 'assets/approved_terms/offshore-service-report.png',
    'passenger manifest': "assets/approved_terms/passenger-transfer-manifest.png",
    'boarding arrangement': "assets/generated_batches/OEA_batch22_25_separadas/boarding-arrangement.png",
    'embarkation ladder': "assets/generated_batches/OEA_batch22_25_separadas/embarkation-ladder.png",
    'transfer basket': "assets/generated_batches/OEA_batch22_25_separadas/transfer-basket.png",
    'step-over point': "assets/generated_batches/OEA_batch22_25_separadas/step-over-point.png",
    'handhold position': "assets/generated_batches/OEA_batch22_25_separadas/handhold-position.png",
    'seat-belt check': "assets/generated_batches/OEA_batch22_25_separadas/seat-belt-check.png",
    'lifejacket inspection': "assets/generated_batches/OEA_batch22_25_separadas/lifejacket-inspection.png",
    'passenger count': "assets/generated_batches/OEA_batch22_25_separadas/passenger-count.png",
    'coxswain': "assets/generated_batches/OEA_batch22_25_separadas/coxswain.png",
    'significant wave height': "assets/generated_batches/OEA_batch22_25_separadas/significant-wave-height.png",
    'transfer weather window': "assets/generated_batches/OEA_batch22_25_separadas/transfer-weather-window.png",
    'abort point': "assets/generated_batches/OEA_batch22_25_separadas/abort-point.png",
    'speed restriction': "assets/generated_batches/OEA_batch22_25_separadas/speed-restriction.png",
    'transfer limit': "assets/generated_batches/OEA_batch22_25_separadas/transfer-limit.png",
    'boarding platform': "assets/generated_batches/OEA_batch22_25_separadas/boarding-platform.png",
    'embarkation brief': "assets/generated_batches/OEA_batch22_25_separadas/embarkation-brief.png",
    'disembarkation point': "assets/generated_batches/OEA_batch22_25_separadas/disembarkation-point.png",
    'passenger accountability': 'assets/approved_terms/passenger-accountability.png',
    'safe transfer zone': "assets/generated_batches/OEA_batch22_25_separadas/safe-transfer-zone.png",
    'crew-transfer manifest': "assets/generated_batches/OEA_batch22_25_separadas/crew-transfer-manifest.png",
    'transfer coordinator': "assets/generated_batches/OEA_batch22_25_separadas/transfer-coordinator.png",
    'receiving vessel': "assets/generated_batches/OEA_batch23_25_separadas/receiving-vessel.png",
    'transfer suspension signal': 'assets/approved_terms/transfer-suspension-signal.png',
    'personnel handover': "assets/generated_batches/OEA_batch23_25_separadas/personnel-handover.png",
    'maximum operating sea state': 'assets/approved_terms/maximum-operating-sea-state.png',
    'bow approach angle': "assets/generated_batches/OEA_batch23_25_separadas/bow-approach-angle.png",
    'relative vessel movement': "assets/generated_batches/OEA_batch23_25_separadas/relative-vessel-movement.png",
    'weather standby threshold': 'assets/approved_terms/weather-standby-threshold.png',
    'transfer cancellation criterion': 'assets/approved_terms/transfer-cancellation-criterion.png',
    'passenger safety announcement': "assets/generated_batches/OEA_batch23_25_separadas/passenger-safety-announcement.png",
    'boarding sequence': "assets/generated_batches/OEA_batch23_25_separadas/boarding-sequence.png",
    'arrival notification': "assets/generated_batches/OEA_batch23_25_separadas/arrival-notification.png",
    'departure confirmation': "assets/generated_batches/OEA_batch23_25_separadas/departure-confirmation.png",
    'passenger assistance request': 'assets/approved_terms/passenger-assistance-request.png',
    'transfer fender': "assets/generated_batches/OEA_batch23_25_separadas/transfer-fender.png",
    'embarkation gate': "assets/generated_batches/OEA_batch23_25_separadas/embarkation-gate.png",
    'passenger restraint': "assets/generated_batches/OEA_batch23_25_separadas/passenger-restraint.png",
    'non-slip step': "assets/generated_batches/OEA_batch23_25_separadas/non-slip-step.png",
    'crew-transfer log': "assets/approved_terms/personnel-transfer-record.png",
    'transfer approach briefing': "assets/generated_batches/OEA_batch23_25_separadas/transfer-approach-briefing.png",
    "coxswain's standing order": 'assets/approved_terms/coxswains-standing-order.png',
    'passenger transfer certificate': "assets/generated_batches/OEA_batch23_25_separadas/passenger-transfer-certificate.png",
    'landing-site assessment': "assets/generated_batches/OEA_batch23_25_separadas/landing-site-assessment.png",
    'relative heading': "assets/generated_batches/OEA_batch23_25_separadas/relative-heading.png",
    'transfer communication channel': 'assets/approved_terms/transfer-communication-channel.png',
    'passenger briefing card': "assets/generated_batches/OEA_batch23_25_separadas/passenger-briefing-card.png",
    'crew boat fendering': "assets/generated_batches/OEA_batch24_25_separadas/crew-boat-fendering.png",
    'passenger transfer manifest': 'assets/approved_terms/passenger-transfer-manifest.png',
    'passenger accommodation limit': 'assets/approved_terms/passenger-accommodation-limit.png',
    'transfer station keeping': "assets/generated_batches/OEA_batch24_25_separadas/transfer-station-keeping.png",
    'boarding assistance team': "assets/generated_batches/OEA_batch24_25_separadas/boarding-assistance-team.png",
    'landing facility status': 'assets/approved_terms/landing-facility-status.png',
    'transfer risk assessment': 'assets/approved_terms/transfer-risk-assessment.png',
    'personnel transfer record': 'assets/approved_terms/personnel-transfer-record.png',
    'extinguisher service tag': 'assets/approved_terms/extinguisher-service-tag.png',
    'hydrostatic test': "assets/generated_batches/OEA_batch24_25_separadas/hydrostatic-test.png",
    'liferaft painter': "assets/generated_batches/OEA_batch24_25_separadas/liferaft-painter.png",
    'hydrostatic release unit': "assets/generated_batches/OEA_batch24_25_separadas/hydrostatic-release-unit.png",
    'extinguisher pressure indicator': "assets/generated_batches/OEA_batch24_25_separadas/extinguisher-pressure-indicator.png",
    'EPIRB battery': 'assets/generated_batches/OEA_batch24_25_separadas/epirb-battery.png',
    'SART battery': 'assets/generated_batches/OEA_batch24_25_separadas/sart-battery.png',
    'lifeboat engine': "assets/generated_batches/OEA_batch24_25_separadas/lifeboat-engine.png",
    'release hook': "assets/generated_batches/OEA_batch24_25_separadas/release-hook.png",
    'rescue boat': "assets/generated_batches/OEA_batch24_25_separadas/rescue-boat.png",
    'emergency lighting': "assets/generated_batches/OEA_batch24_25_separadas/emergency-lighting.png",
    'escape-route marking': "assets/generated_batches/OEA_batch24_25_separadas/escape-route-marking.png",
    'muster-station sign': "assets/generated_batches/OEA_batch24_25_separadas/muster-station-sign.png",
    'breathing-air cylinder': "assets/generated_batches/OEA_batch24_25_separadas/breathing-air-cylinder.png",
    'fire-door seal': "assets/generated_batches/OEA_batch24_25_separadas/fire-door-seal.png",
    'equipment service interval': 'assets/approved_terms/equipment-service-interval.png',
    'inspection finding': 'assets/approved_terms/inspection-finding.png',
    'defect register': 'assets/approved_terms/defect-register.png',
    'replacement record': "assets/generated_batches/OEA_batch25_25_separadas/replacement-record.png",
    'operational readiness': 'assets/approved_terms/operational-readiness.png',
    'planned maintenance system': "assets/generated_batches/OEA_batch25_25_separadas/planned-maintenance-system.png",
    'work order number': 'assets/approved_terms/work-order-number.png',
    'overdue task': "assets/generated_batches/OEA_batch25_25_separadas/overdue-task.png",
    'maintenance history': "assets/generated_batches/OEA_batch25_25_separadas/maintenance-history.png",
    'risk matrix': 'assets/approved_terms/risk-matrix.png',
    'likelihood rating': 'assets/approved_terms/likelihood-rating.png',
    'severity rating': 'assets/approved_terms/severity-rating.png',
    'risk tolerance': 'assets/approved_terms/risk-tolerance.png',
    'additional safeguard': "assets/generated_batches/OEA_batch25_25_separadas/additional-safeguard.png",
    'safety committee minutes': "assets/generated_batches/OEA_batch25_25_separadas/safety-committee-minutes.png",
    'corrective action owner': "assets/generated_batches/OEA_batch25_25_separadas/corrective-action-owner.png",
    'close-out evidence': "assets/generated_batches/OEA_batch25_25_separadas/close-out-evidence.png",
    'lesson learned bulletin': "assets/generated_batches/OEA_batch25_25_separadas/lesson-learned-bulletin.png",
    'safety observation card': "assets/generated_batches/OEA_batch25_25_separadas/safety-observation-card.png",
    'fire-extinguisher seal': "assets/generated_batches/OEA_batch25_25_separadas/fire-extinguisher-seal.png",
    'fire damper test': "assets/generated_batches/OEA_batch25_25_separadas/fire-damper-test.png",
    'lifeboat inventory sheet': 'assets/approved_terms/lifeboat-inventory-sheet.png',
    'breathing-apparatus facepiece': "assets/generated_batches/OEA_batch25_25_separadas/breathing-apparatus-facepiece.png",
    'emergency-light battery': "assets/generated_batches/OEA_batch25_25_separadas/emergency-light-battery.png",
    'statutory survey': "assets/generated_batches/OEA_batch25_25_separadas/statutory-survey.png",
    'class recommendation': 'assets/approved_terms/class-recommendation.png',
    'equipment certificate': 'assets/approved_terms/equipment-certificate.png',
    "manufacturer's maintenance instruction": "assets/generated_batches/OEA_batch26_25_separadas/manufacturers-maintenance-instruction.png",
    'inspection checklist revision': 'assets/approved_terms/inspection-checklist-revision.png',
    'safety equipment inventory': 'assets/approved_terms/safety-equipment-inventory.png',
    'deficiency notice': 'assets/approved_terms/deficiency-notice.png',
    'corrective maintenance': "assets/generated_batches/OEA_batch26_25_separadas/corrective-maintenance.png",
    'preventive inspection': "assets/generated_batches/OEA_batch26_25_separadas/preventive-inspection.png",
    'service provider report': 'assets/approved_terms/service-provider-report.png',
    'inspection due list': 'assets/terms/inspection-due-list.svg',
    'equipment familiarisation': "assets/generated_batches/OEA_batch26_25_separadas/equipment-familiarisation.png",
    'safety critical equipment': "assets/generated_batches/OEA_batch26_25_separadas/safety-critical-equipment.png",
    'maintenance deferral': 'assets/approved_terms/maintenance-deferral.png',
    'inspection close-out': 'assets/terms/inspection-close-out.svg',
    'watch rotation': "assets/approved_terms/are-you-on-duty-today.png",
    'day room': "assets/generated_batches/OEA_batch26_25_separadas/day-room.png",
    'laundry room': "assets/generated_batches/OEA_batch26_25_separadas/laundry-room.png",
    'cabin assignment': 'assets/approved_terms/cabin-assignment.png',
    'weekly roster': 'assets/approved_terms/weekly-roster.png',
    'crew accommodation': "assets/generated_batches/OEA_batch26_25_separadas/crew-accommodation.png",
    'mess-room notice': "assets/generated_batches/OEA_batch26_25_separadas/mess-room-notice.png",
    'meal schedule': "assets/generated_batches/OEA_batch26_25_separadas/meal-schedule.png",
    'off-duty period': 'assets/approved_terms/off-duty-period.png',
    'crew change': "assets/generated_batches/OEA_batch26_25_separadas/crew-change.png",
    'shore leave': "assets/generated_batches/OEA_batch26_25_separadas/shore-leave.png",
    'rest hours': 'assets/approved_terms/rest-hours.png',
    'meal break': "assets/generated_batches/OEA_batch27_25_separadas/meal-break.png",
    'overtime record': 'assets/approved_terms/overtime-record.png',
    'sick bay': "assets/generated_batches/OEA_batch27_25_separadas/sick-bay.png",
    'cabin key': 'assets/approved_terms/cabin-key.png',
    'personal effects': "assets/generated_batches/OEA_batch27_25_separadas/personal-effects.png",
    'recreation room': "assets/generated_batches/OEA_batch27_25_separadas/recreation-room.png",
    'shore-pass request': 'assets/approved_terms/shore-pass-request.png',
    'meal service': "assets/generated_batches/OEA_batch27_25_separadas/meal-service.png",
    'watch relief': "assets/generated_batches/OEA_batch27_25_separadas/watch-relief.png",
    'shore leave arrangement': "assets/generated_batches/OEA_batch27_25_separadas/shore-leave-arrangement.png",
    'recreation facilities': "assets/generated_batches/OEA_batch27_25_separadas/recreation-facilities.png",
    'personal appointment': 'assets/approved_terms/personal-appointment.png',
    'well-rested': "assets/generated_batches/OEA_batch27_25_separadas/well-rested.png",
    'short-staffed': 'assets/approved_terms/short-staffed.png',
    'catch up on sleep': "assets/generated_batches/OEA_batch27_25_separadas/catch-up-on-sleep.png",
    'missed meal': "assets/generated_batches/OEA_batch27_25_separadas/missed-meal.png",
    'off-duty activities': "assets/generated_batches/OEA_batch27_25_separadas/off-duty-activities.png",
    'Could you speak more slowly?': 'assets/generated_batches/OEA_batch27_25_separadas/could-you-speak-more-slowly.png',
    "I didn't catch the last part.": 'assets/generated_batches/OEA_batch27_25_separadas/i-didnt-catch-the-last-part.png',
    'What do you mean by...?': 'assets/generated_batches/OEA_batch27_25_separadas/what-do-you-mean-by.png',
    'Let me check I understood.': 'assets/approved_terms/let-me-check-i-understood.png',
    "That's a good point.": 'assets/generated_batches/OEA_batch27_25_separadas/thats-a-good-point.png',
    'leave pass': 'assets/approved_terms/leave-pass.png',
    'cabin inspection': 'assets/approved_terms/cabin-inspection.png',
    'laundry token': "assets/generated_batches/OEA_batch28_25_separadas/laundry-token.png",
    'mess-room duty rota': 'assets/approved_terms/mess-room-duty-rota.png',
    'rest-hour exception report': 'assets/approved_terms/rest-hour-exception-report.png',
    'How was your watch?': 'assets/generated_batches/OEA_batch28_25_separadas/how-was-your-watch.png',
    "I'm just heading to the mess.": 'assets/generated_batches/OEA_batch28_25_separadas/im-just-heading-to-the-mess.png',
    "I'll be back shortly.": 'assets/generated_batches/OEA_batch28_25_separadas/ill-be-back-shortly.png',
    'No rush.': 'assets/generated_batches/OEA_batch28_25_separadas/no-rush.png',
    'Are you on duty today?': 'assets/approved_terms/are-you-on-duty-today.png',
    'I appreciate your help.': 'assets/generated_batches/OEA_batch28_25_separadas/i-appreciate-your-help.png',
    'Could you do me a favour?': 'assets/generated_batches/OEA_batch28_25_separadas/could-you-do-me-a-favour.png',
    "I'll take care of it.": 'assets/generated_batches/OEA_batch28_25_separadas/ill-take-care-of-it.png',
    'That works for me.': 'assets/generated_batches/OEA_batch28_25_separadas/that-works-for-me.png',
    "I'm not sure I follow.": 'assets/generated_batches/OEA_batch28_25_separadas/im-not-sure-i-follow.png',
    'Would you mind...?': 'assets/generated_batches/OEA_batch28_25_separadas/would-you-mind.png',
    'Let me get back to you.': 'assets/generated_batches/OEA_batch28_25_separadas/let-me-get-back-to-you.png',
    'As far as I know...': 'assets/generated_batches/OEA_batch28_25_separadas/as-far-as-i-know.png',
    'I see what you mean.': 'assets/generated_batches/OEA_batch28_25_separadas/i-see-what-you-mean.png',
    'Have a safe watch.': 'assets/generated_batches/OEA_batch28_25_separadas/have-a-safe-watch.png',
    'certificate of competency': 'assets/approved_terms/certificate-of-competency.png',
    'STCW endorsement': 'assets/approved_terms/stcw-endorsement.png',
    'sea-service letter': 'assets/approved_terms/sea-service-letter.png',
    'DP certificate': 'assets/approved_terms/dp-certificate.png',
    'command experience': 'assets/approved_terms/command-experience.png',
    'safety leadership': "assets/generated_batches/OEA_batch28_25_separadas/safety-leadership.png",
    'audit finding': 'assets/approved_terms/audit-finding.png',
    'incident investigation': "assets/generated_batches/OEA_batch29_25_separadas/incident-investigation.png",
    'root-cause analysis': "assets/generated_batches/OEA_batch29_25_separadas/root-cause-analysis.png",
    'near-miss report': "assets/approved_terms/near-miss-report.png",
    'corrective-action plan': "assets/generated_batches/OEA_batch29_25_separadas/corrective-action-plan.png",
    'risk assessment matrix': 'assets/approved_terms/risk-assessment-matrix.png',
    'management of change': 'assets/approved_terms/management-of-change.png',
    'performance review': "assets/generated_batches/OEA_batch29_25_separadas/performance-review.png",
    'bridge resource management': "assets/generated_batches/OEA_batch29_25_separadas/bridge-resource-management.png",
    'command assessment': "assets/generated_batches/OEA_batch29_25_separadas/command-assessment.png",
    'competency interview': "assets/generated_batches/OEA_batch29_25_separadas/competency-interview.png",
    'operational decision': "assets/generated_batches/OEA_batch29_25_separadas/operational-decision.png",
    'emergency leadership': "assets/generated_batches/OEA_batch29_25_separadas/emergency-leadership.png",
    'crew development plan': "assets/approved_terms/crew-development-plan.png",
    'delegation': "assets/generated_batches/OEA_batch29_25_separadas/delegation.png",
    'situational awareness': "assets/generated_batches/OEA_batch29_25_separadas/situational-awareness.png",
    'decision-making': "assets/generated_batches/OEA_batch29_25_separadas/decision-making.png",
    'crew motivation': "assets/generated_batches/OEA_batch29_25_separadas/crew-motivation.png",
    'accountability': 'assets/approved_terms/accountability.png',
    'unsafe condition': "assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png",
    'immediate action': "assets/generated_batches/OEA_batch29_25_separadas/immediate-action.png",
    'near-miss investigation': "assets/generated_batches/OEA_batch29_25_separadas/near-miss-investigation.png",
    'corrective measure': "assets/generated_batches/OEA_batch29_25_separadas/corrective-measure.png",
    'lessons learned': "assets/generated_batches/OEA_batch29_25_separadas/lessons-learned.png",
    'professional setback': "assets/generated_batches/OEA_batch29_25_separadas/professional-setback.png",
    'conflicting priorities': "assets/generated_batches/OEA_batch29_25_separadas/conflicting-priorities.png",
    'performance gap': "assets/generated_batches/OEA_batch30_25_separadas/performance-gap.png",
    'professional development': "assets/generated_batches/OEA_batch30_25_separadas/professional-development.png",
    'sea-time calculation': 'assets/approved_terms/sea-time-calculation.png',
    'competency matrix': 'assets/approved_terms/competency-matrix.png',
    'interview panel': "assets/generated_batches/OEA_batch30_25_separadas/interview-panel.png",
    'command philosophy': 'assets/terms/command-philosophy.svg',
    'leadership style': 'assets/terms/leadership-style.svg',
    'operational judgement': "assets/generated_batches/OEA_batch30_25_separadas/operational-judgement.png",
    'crew appraisal': 'assets/terms/crew-appraisal.svg',
    'backload': "assets/generated_batches/OEA_batch30_25_separadas/backload.png",
    'VHF': 'assets/generated_batches/OEA_batch30_25_separadas/vhf-radio.png',
    'call sign': "assets/generated_batches/OEA_batch30_25_separadas/call-sign.png",
    'weather window': "assets/generated_batches/OEA_batch30_25_separadas/weather-window.png",
    'sea state': "assets/generated_batches/OEA_batch30_25_separadas/sea-state.png",
    'manifold': "assets/generated_batches/OEA_batch30_25_separadas/cargo-manifold-assembly.png",
    'hose': "assets/generated_batches/OEA_batch30_25_separadas/general-transfer-hose.png",
    'disconnect': "assets/generated_batches/OEA_batch30_25_separadas/transfer-hose-disconnection.png",
    'completed': "assets/generated_batches/OEA_batch30_25_separadas/task-completed-status.png",
    'technician': "assets/generated_batches/OEA_batch30_25_separadas/marine-maintenance-technician.png",
    'defect': "assets/generated_batches/OEA_batch30_25_separadas/equipment-defect.png",
    'fault': "assets/generated_batches/OEA_batch30_25_separadas/equipment-fault.png",
    'hydraulic': "assets/generated_batches/OEA_batch31_25_separadas/hydraulic-system.png",
    'pressure': "assets/generated_batches/OEA_batch31_25_separadas/system-pressure-gauge.png",
    'leak': "assets/generated_batches/OEA_batch31_25_separadas/hydraulic-fluid-leak.png",
    'spare part': "assets/generated_batches/OEA_batch31_25_separadas/spare-part-component.png",
    'repair': "assets/generated_batches/OEA_batch31_25_separadas/equipment-repair.png",
    'test': "assets/generated_batches/OEA_batch31_25_separadas/equipment-test.png",
    'isolate': 'assets/generated_batches/OEA_batch31_25_separadas/equipment-isolation.png',
    'valve': "assets/generated_batches/OEA_batch31_25_separadas/industrial-isolation-valve.png",
    'pump': "assets/generated_batches/OEA_batch31_25_separadas/marine-service-pump.png",
    'pressure transducer': "assets/generated_batches/OEA_batch31_25_separadas/hydraulic-pressure-transducer.png",
    'workshop': "assets/generated_batches/OEA_batch31_25_separadas/marine-workshop.png",
    'service report': 'assets/terms/equipment-service-report.svg',
    'shore office': 'assets/generated_batches/OEA_batch31_25_separadas/shore-based-operations-office.png',
    'daily report': 'assets/terms/daily-vessel-report.svg',
    'request': "assets/generated_batches/OEA_batch31_25_separadas/technical-supply-request.png",
    'delivery': "assets/generated_batches/OEA_batch31_25_separadas/ship-supply-delivery.png",
    'schedule': 'assets/generated_batches/OEA_batch31_25_separadas/maintenance-delivery-schedule.png',
    'quotation': "assets/generated_batches/OEA_batch31_25_separadas/supplier-quotation.png",
    'attachment': 'assets/generated_batches/OEA_batch31_25_separadas/email-attachment.png',
    'follow-up': 'assets/generated_batches/OEA_batch31_25_separadas/supplier-follow-up.png',
    'logistics': "assets/generated_batches/OEA_batch31_25_separadas/offshore-logistics.png",
    'ETA': 'assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-arrival.png',
    'ETD': 'assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-departure.png',
    'approval': 'assets/generated_batches/OEA_batch31_25_separadas/shore-office-approval.png',
    'stock availability': "assets/generated_batches/OEA_batch31_25_separadas/spare-stock-availability.png",
    'urgent': "assets/generated_batches/OEA_batch32_25_separadas/urgent-priority.png",
    'acknowledge': 'assets/terms/message-acknowledgement.svg',
    'public address': 'assets/generated_batches/OEA_batch32_25_separadas/vessel-public-address-system.png',
    'announcement': "assets/generated_batches/OEA_batch32_25_separadas/shipboard-announcement.png",
    'muster station': "assets/generated_batches/OEA_batch32_25_separadas/muster-station.png",
    'drill': "assets/generated_batches/OEA_batch32_25_separadas/emergency-drill.png",
    'passenger': 'assets/terms/offshore-passenger.svg',
    'lifebuoy': "assets/generated_batches/OEA_batch32_25_separadas/lifebuoy.png",
    'assembly': "assets/generated_batches/OEA_batch32_25_separadas/emergency-assembly.png",
    'emergency': "assets/generated_batches/OEA_batch32_25_separadas/vessel-emergency.png",
    'remain': "assets/generated_batches/OEA_batch32_25_separadas/remain-in-place.png",
    'proceed to': "assets/generated_batches/OEA_batch32_25_separadas/proceed-to-location.png",
    'keep clear': "assets/generated_batches/OEA_batch32_25_separadas/keep-clear-zone.png",
    'wear': "assets/generated_batches/OEA_batch32_25_separadas/wear-required-ppe.png",
    'listen': "assets/generated_batches/OEA_batch32_25_separadas/listen-carefully.png",
    'attention': "assets/generated_batches/OEA_batch32_25_separadas/attention-signal.png",
    'repeat': 'assets/generated_batches/OEA_batch32_25_separadas/repeat-instruction.png',
    'emergency command post': "assets/generated_batches/OEA_batch32_25_separadas/emergency-command-post.png",
    'damage stability information': "assets/generated_batches/OEA_batch32_25_separadas/damage-stability-information.png",
    'emergency towing arrangement': "assets/generated_batches/OEA_batch32_25_separadas/emergency-towing-arrangement.png",
    'portable gas detector': 'assets/terms/portable-gas-detector.svg',
    'emergency generator': 'assets/approved_terms/emergency-generator.png',
    'emergency bilge suction': "assets/generated_batches/OEA_batch32_25_separadas/emergency-bilge-suction.png",
    'medical chest': "assets/generated_batches/OEA_batch32_25_separadas/ship-medical-chest.png",
    'casualty transfer': "assets/generated_batches/OEA_batch32_25_separadas/casualty-transfer.png",
    'pollution prevention equipment': "assets/generated_batches/OEA_batch33_25_separadas/pollution-prevention-equipment.png",
    'oil record book': "assets/generated_batches/OEA_batch33_25_separadas/oil-record-book.png",
    'emergency shutdown': "assets/generated_batches/OEA_batch33_25_separadas/emergency-shutdown.png",
    'fire control plan': "assets/generated_batches/OEA_batch33_25_separadas/fire-control-plan.png",
    'damage report': "assets/generated_batches/OEA_batch33_25_separadas/vessel-damage-report.png",
    'emergency party': 'assets/terms/emergency-response-party.svg',
    'pollution response plan': 'assets/terms/shipboard-pollution-response-plan.svg',
    'lifting point identification': 'assets/approved_terms/lifting-point-identification.png',
    'rigging arrangement drawing': 'assets/generated_batches/OEA_batch33_25_separadas/rigging-arrangement-drawing.png',
    'lifting gear inspection colour code': "assets/generated_batches/OEA_batch33_25_separadas/lifting-gear-inspection-colour-code.png",
    'load landing area': "assets/generated_batches/OEA_batch33_25_separadas/load-landing-area.png",
    'crane slew limit': 'assets/terms/crane-slew-limit.svg',
    'deck cargo securing manual': "assets/generated_batches/OEA_batch33_25_separadas/deck-cargo-securing-manual.png",
    'container lashing bridge': "assets/generated_batches/OEA_batch33_25_separadas/container-lashing-bridge.png",
    'lifting operation toolbox talk': "assets/generated_batches/OEA_batch33_25_separadas/lifting-operation-toolbox-talk.png",
    'dropped object prevention': "assets/generated_batches/OEA_batch33_25_separadas/dropped-object-prevention.png",
    'crane wire termination': 'assets/generated_batches/OEA_batch33_25_separadas/crane-wire-termination.png',
    'rigging loft': "assets/generated_batches/OEA_batch33_25_separadas/rigging-loft.png",
    'cargo shift': "assets/generated_batches/OEA_batch33_25_separadas/cargo-shift.png",
    'landing signal': "assets/generated_batches/OEA_batch33_25_separadas/load-landing-signal.png",
    'lift exclusion zone': "assets/generated_batches/OEA_batch33_25_separadas/lifting-exclusion-zone.png",
    'chart datum': "assets/generated_batches/OEA_batch33_25_separadas/chart-datum.png",
    'no-go area': "assets/generated_batches/OEA_batch33_25_separadas/no-go-area.png",
    'position fixing method': "assets/generated_batches/OEA_batch33_25_separadas/position-fixing-method.png",
    'visual bearing': "assets/generated_batches/OEA_batch34_25_separadas/visual-bearing.png",
    'clearing bearing': "assets/generated_batches/OEA_batch34_25_separadas/clearing-bearing.png",
    'wheel-over calculation': "assets/generated_batches/OEA_batch34_25_separadas/wheel-over-calculation.png",
    'tidal stream atlas': "assets/generated_batches/OEA_batch34_25_separadas/tidal-stream-atlas.png",
    'route monitoring alarm': "assets/generated_batches/OEA_batch34_25_separadas/route-monitoring-alarm.png",
    'pilot card': 'assets/terms/pilot-card.svg',
    'navigation light configuration': 'assets/approved_terms/navigation-light-configuration.png',
    'bridge watch handover checklist': 'assets/terms/bridge-watch-handover-checklist.svg',
    'position sensor integrity': 'assets/approved_terms/position-sensor-integrity.png',
    'echo-sounder alarm setting': 'assets/approved_terms/echo-sounder-alarm-setting.png',
    'route validation': 'assets/generated_batches/OEA_batch34_25_separadas/route-validation.png',
    'navigational equipment status': 'assets/generated_batches/OEA_batch34_25_separadas/navigational-equipment-status.png',
    'vessel particulars': 'assets/terms/vessel-particulars.svg',
    'company safety management system': "assets/generated_batches/OEA_batch34_25_separadas/company-safety-management-system.png",
    'emergency command structure': "assets/generated_batches/OEA_batch34_25_separadas/emergency-command-structure.png",
    'crew retention': "assets/generated_batches/OEA_batch34_25_separadas/crew-retention.png",
    'operational risk profile': "assets/generated_batches/OEA_batch34_25_separadas/operational-risk-profile.png",
    'command handover': "assets/generated_batches/OEA_batch34_25_separadas/command-handover.png",
    'performance evidence': "assets/generated_batches/OEA_batch34_25_separadas/performance-evidence.png",
    'training matrix': "assets/generated_batches/OEA_batch34_25_separadas/training-matrix.png",
    'management responsibility': "assets/generated_batches/OEA_batch34_25_separadas/management-responsibility.png",
    'strategic decision': "assets/generated_batches/OEA_batch34_25_separadas/strategic-decision.png",
    'distress call': 'assets/approved_terms/distress-call.png',
    'safety message': 'assets/approved_terms/safety-message.png',
    'MAYDAY signal': 'assets/generated_batches/OEA_batch35_25_separadas/mayday-signal.png',
    'PAN-PAN signal': 'assets/generated_batches/OEA_batch35_25_separadas/pan-pan-signal.png',
    'SECURITE message': 'assets/generated_batches/OEA_batch35_25_separadas/securite-message.png',
    'signal strength': "assets/generated_batches/OEA_batch35_25_separadas/signal-strength.png",
    'phonetic alphabet': 'assets/generated_batches/recovered-batches-35-38/35-phonetic-alphabet.jpg',
    'repeat request': 'assets/generated_batches/recovered-batches-35-38/35-repeat-request.jpg',
    'message correction': 'assets/generated_batches/recovered-batches-35-38/35-message-correction.jpg',
    'loss of communications': "assets/generated_batches/OEA_batch35_25_separadas/loss-of-communications.png",
    'standby instruction': "assets/generated_batches/OEA_batch35_25_separadas/standby-instruction.png",
    'general broadcast': "assets/generated_batches/OEA_batch35_25_separadas/general-broadcast.png",
    'radio silence': "assets/generated_batches/OEA_batch35_25_separadas/radio-silence.png",
    'position report': 'assets/generated_batches/recovered-batches-35-38/35-position-report.jpg',
    'urgency priority': 'assets/generated_batches/recovered-batches-35-38/35-urgency-priority.jpg',
    'incident timeline': 'assets/generated_batches/recovered-batches-35-38/35-incident-timeline.jpg',
    'command decision': "assets/generated_batches/OEA_batch35_25_separadas/command-decision.png",
    'escalation report': "assets/generated_batches/OEA_batch35_25_separadas/escalation-report.png",
    'final status update': "assets/generated_batches/OEA_batch35_25_separadas/final-status-update.png",
    'conflicting instruction': 'assets/generated_batches/recovered-batches-35-38/35-conflicting-instruction.jpg',
    'communication breakdown': "assets/generated_batches/OEA_batch35_25_separadas/communication-breakdown.png",
    'escalation trigger': "assets/generated_batches/OEA_batch35_25_separadas/escalation-trigger.png",
    'assertive challenge': "assets/generated_batches/OEA_batch35_25_separadas/assertive-challenge.png",
    'acknowledgement protocol': 'assets/generated_batches/recovered-batches-35-38/35-acknowledgement-protocol.jpg',
    'decision threshold': "assets/generated_batches/OEA_batch35_25_separadas/decision-threshold.png",
    'contingency option': "assets/generated_batches/OEA_batch35_25_separadas/contingency-option.png",
    'risk trade-off': "assets/generated_batches/OEA_batch35_25_separadas/risk-trade-off.png",
    'command intent': 'assets/generated_batches/recovered-batches-35-38/36-command-intent.jpg',
    'decision log entry': "assets/generated_batches/OEA_batch36_25_separadas/decision-log-entry.png",
    'multi-agency coordination': "assets/generated_batches/OEA_batch36_25_separadas/multi-agency-coordination.png",
    'communication fallback': 'assets/generated_batches/recovered-batches-35-38/36-communication-fallback.jpg',
    'contingency command': 'assets/generated_batches/recovered-batches-35-38/36-contingency-command.jpg',
    'operational pause': "assets/generated_batches/OEA_batch36_25_separadas/operational-pause.png",
    'closed-loop communication': 'assets/generated_batches/recovered-batches-35-38/36-closed-loop-communication.jpg',
    'message priority': "assets/generated_batches/OEA_batch36_25_separadas/message-priority.png",
    'read-back error': "assets/generated_batches/OEA_batch36_25_separadas/read-back-error.png",
    'bridge emergency checklist': 'assets/generated_batches/recovered-batches-35-38/36-bridge-emergency-checklist.jpg',
    'critical message format': 'assets/terms/critical-message-format.svg',
    'communications hierarchy': 'assets/generated_batches/recovered-batches-35-38/36-communications-hierarchy.jpg',
    'emergency call sign': 'assets/terms/emergency-call-sign.svg',
    'message acknowledgement time': 'assets/generated_batches/OEA_batch36_25_separadas/message-acknowledgement-time.png',
    'distress relay': "assets/generated_batches/OEA_batch36_25_separadas/distress-relay.png",
    'urgency traffic': "assets/generated_batches/OEA_batch36_25_separadas/urgency-traffic.png",
    'radio watch': "assets/generated_batches/OEA_batch36_25_separadas/radio-watch.png",
    'communication log': 'assets/generated_batches/recovered-batches-35-38/36-communication-log.jpg',
    'emergency contact list': 'assets/terms/emergency-contact-list.svg',
    'message authentication': 'assets/generated_batches/OEA_batch36_25_separadas/message-authentication.png',
    'readiness declaration': 'assets/terms/readiness-declaration.svg',
    'incident command transfer': "assets/generated_batches/OEA_batch36_25_separadas/incident-command-transfer.png",
    'communication channel failure': 'assets/generated_batches/recovered-batches-35-38/36-communication-channel-failure.jpg',
    'operational picture': "assets/generated_batches/OEA_batch37_25_separadas/operational-picture.png",
    'emergency debrief': "assets/generated_batches/OEA_batch37_25_separadas/emergency-debrief.png",
    'fog signal': "assets/generated_batches/OEA_batch37_25_separadas/fog-signal.png",
    'echo-sounder trace': "assets/generated_batches/OEA_batch37_25_separadas/echo-sounder-trace.png",
    'gyro error': "assets/generated_batches/OEA_batch37_25_separadas/gyro-error.png",
    'compass deviation card': 'assets/generated_batches/recovered-batches-35-38/37-compass-deviation-card.jpg',
    'parallel index line': "assets/generated_batches/OEA_batch37_25_separadas/parallel-index-line.png",
    'station-keeping margin': 'assets/approved_terms/station-keeping-margin.jpg',
    'weathervaning mode': 'assets/approved_terms/weathervaning-mode.jpg',
    'position excursion': 'assets/approved_terms/position-excursion.jpg',
    'environmental force imbalance': "assets/generated_batches/OEA_batch37_25_separadas/environmental-force-imbalance.png",
    'motor current spike': "assets/generated_batches/OEA_batch37_25_separadas/motor-current-spike.png",
    'propeller pitch demand': 'assets/approved_terms/propeller-pitch-demand.jpg',
    'thrust loss': 'assets/generated_batches/recovered-batches-35-38/37-thrust-loss.jpg',
    'thruster unavailable alarm': "assets/generated_batches/OEA_batch37_25_separadas/thruster-unavailable-alarm.png",
    'offset limit': "assets/generated_batches/OEA_batch37_25_separadas/offset-limit.png",
    'drive-off alert': 'assets/generated_batches/recovered-batches-35-38/37-drive-off-alert.jpg',
    'drift-off warning': "assets/generated_batches/OEA_batch37_25_separadas/drift-off-warning.png",
    'reference rejection': "assets/generated_batches/OEA_batch37_25_separadas/reference-rejection.png",
    'consequence analysis': 'assets/generated_batches/recovered-batches-35-38/37-consequence-analysis.jpg',
    'redundancy group': "assets/generated_batches/OEA_batch37_25_separadas/redundancy-group.png",
    'blackout recovery': 'assets/generated_batches/recovered-batches-35-38/37-blackout-recovery.jpg',
    'bus-tie breaker': 'assets/generated_batches/recovered-batches-35-38/37-bus-tie-breaker.jpg',
    'thruster allocation': "assets/generated_batches/OEA_batch37_25_separadas/thruster-allocation.png",
    'motion reference unit': "assets/generated_batches/OEA_batch37_25_separadas/motion-reference-unit.png",
    'gyrocompass input': "assets/generated_batches/OEA_batch38_18_separadas/gyrocompass-input.png",
    'laser reference': "assets/generated_batches/OEA_batch38_18_separadas/laser-reference.png",
    'taut-wire reference': "assets/generated_batches/OEA_batch38_18_separadas/taut-wire-reference.png",
    'GNSS input': 'assets/generated_batches/OEA_batch38_18_separadas/gnss-input.png',
    'position-reference system': 'assets/generated_batches/recovered-batches-35-38/38-position-reference-system.jpg',
    'DP console': 'assets/generated_batches/OEA_batch38_18_separadas/dp-console.png',
    'lifting beam': 'assets/generated_batches/recovered-batches-35-38/38-lifting-beam.jpg',
    'bow shackle': "assets/generated_batches/OEA_batch38_18_separadas/bow-shackle.png",
    'master link': "assets/generated_batches/OEA_batch38_18_separadas/master-link.png",
    'wire-rope sling': "assets/generated_batches/OEA_batch38_18_separadas/wire-rope-sling.png",
    'simultaneous operations matrix': 'assets/generated_batches/recovered-batches-35-38/38-simultaneous-operations-matrix.jpg',
    'isolation certificate': 'assets/generated_batches/recovered-batches-35-38/38-isolation-certificate.jpg',
    'permit validity period': 'assets/generated_batches/recovered-batches-35-38/38-permit-validity-period.jpg',
    'lifting permit': 'assets/generated_batches/recovered-batches-35-38/38-lifting-permit.jpg',
    'work-at-height permit': 'assets/generated_batches/recovered-batches-35-38/38-work-at-height-permit.jpg',
    'lashing plan': "assets/generated_batches/OEA_batch38_18_separadas/lashing-plan.png",
    'friction mat': "assets/generated_batches/OEA_batch38_18_separadas/friction-mat.png",
    'securing point': 'assets/generated_batches/recovered-batches-35-38/38-securing-point.jpg',
    "i didn't catch the last part": "assets/generated_batches/OEA_batch27_25_separadas/i-didnt-catch-the-last-part.png",
    "that's a good point": "assets/generated_batches/OEA_batch27_25_separadas/thats-a-good-point.png",
    // Approved visual candidates from batches 15–22; cached on first successful online request.

    "epirb battery": "assets/generated_batches/OEA_batch24_25_separadas/epirb-battery.png",
    "sart battery": "assets/generated_batches/OEA_batch24_25_separadas/sart-battery.png",
    "could you speak more slowly?": "assets/generated_batches/OEA_batch27_25_separadas/could-you-speak-more-slowly.png",
    "what do you mean by...?": "assets/generated_batches/OEA_batch27_25_separadas/what-do-you-mean-by.png",
    "as far as i know...": "assets/generated_batches/OEA_batch28_25_separadas/as-far-as-i-know.png",
    "could you do me a favour?": "assets/generated_batches/OEA_batch28_25_separadas/could-you-do-me-a-favour.png",
    "have a safe watch.": "assets/generated_batches/OEA_batch28_25_separadas/have-a-safe-watch.png",
    "how was your watch?": "assets/generated_batches/OEA_batch28_25_separadas/how-was-your-watch.png",
    "i appreciate your help.": "assets/generated_batches/OEA_batch28_25_separadas/i-appreciate-your-help.png",
    "i see what you mean.": "assets/generated_batches/OEA_batch28_25_separadas/i-see-what-you-mean.png",
    "i'll be back shortly.": "assets/generated_batches/OEA_batch28_25_separadas/ill-be-back-shortly.png",
    "i'll take care of it.": "assets/generated_batches/OEA_batch28_25_separadas/ill-take-care-of-it.png",
    "i'm just heading to the mess.": "assets/generated_batches/OEA_batch28_25_separadas/im-just-heading-to-the-mess.png",
    "i'm not sure i follow.": "assets/generated_batches/OEA_batch28_25_separadas/im-not-sure-i-follow.png",
    "let me get back to you.": "assets/generated_batches/OEA_batch28_25_separadas/let-me-get-back-to-you.png",
    "no rush.": "assets/generated_batches/OEA_batch28_25_separadas/no-rush.png",
    "that works for me.": "assets/generated_batches/OEA_batch28_25_separadas/that-works-for-me.png",
    "would you mind...?": "assets/generated_batches/OEA_batch28_25_separadas/would-you-mind.png",
    "vhf": "assets/generated_batches/OEA_batch30_25_separadas/vhf-radio.png",
    "eta": "assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-arrival.png",
    "etd": "assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-departure.png",
    "gnss input": "assets/generated_batches/OEA_batch38_18_separadas/gnss-input.png",
    "dp console": "assets/generated_batches/OEA_batch38_18_separadas/dp-console.png",
    "mayday signal": "assets/generated_batches/OEA_batch35_25_separadas/mayday-signal.png",
    "pan-pan signal": "assets/generated_batches/OEA_batch35_25_separadas/pan-pan-signal.png",
    "securite message": "assets/generated_batches/OEA_batch35_25_separadas/securite-message.png",
    "shore-based operations office": "assets/generated_batches/OEA_batch31_25_separadas/shore-based-operations-office.png",
    "crane load chart": "assets/generated_batches/OEA_batch33_25_separadas/crane-load-chart.png",
    "client representative": "assets/generated_batches/OEA_batch21_25_separadas/client-representative.png",
    "abandon-ship signal": "assets/approved_terms/abandon-ship-signal.png",
    "alarm panel": "assets/approved_terms/alarm-panel.png",
    "all-stations call": "assets/approved_terms/all-stations-call.png",
    "announcement script": "assets/approved_terms/announcement-script.png",
    "assembly count": "assets/approved_terms/assembly-count.png",
    "assembly station": "assets/approved_terms/assembly-station.png",
    "crew accountability": "assets/approved_terms/crew-accountability.png",
    "deck loudspeaker": "assets/approved_terms/deck-loudspeaker.png",
    "emergency announcement": "assets/approved_terms/emergency-announcement.png",
    "evacuation route": "assets/approved_terms/evacuation-route.png",
    "general emergency alarm": "assets/approved_terms/general-emergency-alarm.png",
    "muster list": "assets/approved_terms/muster-list.png",
    "muster point": "assets/approved_terms/muster-point.png",
    "PA system": "assets/approved_terms/pa-system.png",
    "passenger briefing": "assets/approved_terms/passenger-briefing.png",
    "public-address circuit": "assets/approved_terms/public-address-circuit.png",
    "restricted deck access": "assets/approved_terms/restricted-deck-access.png",
    "roll-call sheet": "assets/approved_terms/roll-call-sheet.png",
    "safety announcement": "assets/approved_terms/safety-announcement.png",
    "shelter area": "assets/approved_terms/shelter-area.png",
    "station bill": "assets/approved_terms/station-bill.png",
    "technical submittal": "assets/approved_terms/technical-submittal.png",
    "announcement log": "assets/approved_terms/announcement-log.png",
    "branch-pipe nozzle": "assets/approved_terms/branch-pipe-nozzle.png",
    "designated assembly point": "assets/approved_terms/designated-assembly-point.png",
    "emergency broadcast": "assets/approved_terms/emergency-broadcast.png",
    "emergency escape route": "assets/approved_terms/emergency-escape-route.png",
    "emergency team leader": "assets/approved_terms/emergency-team-leader.png",
    "handrail": "assets/approved_terms/handrail.png",
    "lifebuoy self-igniting light": "assets/approved_terms/lifebuoy-self-igniting-light.png",
    "lifebuoy smoke signal": "assets/approved_terms/lifebuoy-smoke-signal.png",
    "lookout bearing": "assets/approved_terms/lookout-bearing.png",
    "man-overboard alert": "assets/approved_terms/man-overboard-alert.png",
    "man-overboard marker": "assets/approved_terms/man-overboard-marker.png",
    "mobility assistance": "assets/approved_terms/mobility-assistance.png",
    "muster report": "assets/approved_terms/muster-report.png",
    "PA amplifier": "assets/approved_terms/pa-amplifier.png",
    "PA override switch": "assets/approved_terms/pa-override-switch.png",
    "public-address repetition": "assets/approved_terms/public-address-repetition.png",
    "restricted passageway": "assets/approved_terms/restricted-passageway.png",
    "smoke-affected space": "assets/approved_terms/smoke-affected-space.png",
    "collision bulkhead": "assets/approved_terms/collision-bulkhead.png",
    "casualty status": "assets/approved_terms/casualty-status.png",
    "initial incident report": "assets/approved_terms/initial-incident-report.png",
    "azimuth thruster unit": "assets/approved_terms/azimuth-thruster-unit.png",
    "container twistlock": "assets/approved_terms/container-twistlock.png",
    "uncommanded thrust": "assets/approved_terms/uncommanded-thrust.png",
    "course over ground": "assets/approved_terms/course-over-ground.png",
    "cross-track error": "assets/approved_terms/cross-track-error.png",
    "wheel-over position": "assets/approved_terms/wheel-over-position.png",
    "engine readiness status": "assets/approved_terms/engine-readiness-status.png",
    "fog lookout sector": "assets/approved_terms/fog-lookout-sector.png",
    "pilot boarding speed": "assets/approved_terms/pilot-boarding-speed.png",
    "position cross-check": "assets/approved_terms/position-cross-check.png",
    "backload acceptance": "assets/approved_terms/backload-acceptance.png",
    "backload inspection": "assets/approved_terms/backload-inspection.png",
    "cargo quantity record": "assets/approved_terms/cargo-quantity-record.png",
    "return manifest": "assets/approved_terms/return-manifest.png",
    "returned equipment list": "assets/approved_terms/returned-equipment-list.png",
    "client acceptance signature": "assets/approved_terms/client-acceptance-signature.png",
    "operational performance report": "assets/approved_terms/operational-performance-report.png",
    "service request reference": "assets/approved_terms/service-request-reference.png",
    "passenger accountability": "assets/approved_terms/passenger-accountability.png",
    "passenger assistance request": "assets/approved_terms/passenger-assistance-request.png",
    "transfer suspension signal": "assets/approved_terms/transfer-suspension-signal.png",
    "inspection finding": "assets/approved_terms/inspection-finding.png",
    "defect register": "assets/approved_terms/defect-register.png",
    "work order number": "assets/approved_terms/work-order-number.png",
    "cabin assignment": "assets/approved_terms/cabin-assignment.png",
    "off-duty period": "assets/approved_terms/off-duty-period.png",
    "weekly roster": "assets/approved_terms/weekly-roster.png",
    "cabin inspection": "assets/approved_terms/cabin-inspection.png",
    "cabin key": "assets/approved_terms/cabin-key.png",
    "leave pass": "assets/approved_terms/leave-pass.png",
    "Let me check I understood.": "assets/approved_terms/let-me-check-i-understood.png",
    "overtime record": "assets/approved_terms/overtime-record.png",
    "personal appointment": "assets/approved_terms/personal-appointment.png",
    "rest hours": "assets/approved_terms/rest-hours.png",
    "shore-pass request": "assets/approved_terms/shore-pass-request.png",
    "short-staffed": "assets/approved_terms/short-staffed.png",
    "audit finding": "assets/approved_terms/audit-finding.png",
    "certificate of competency": "assets/approved_terms/certificate-of-competency.png",
    "command experience": "assets/approved_terms/command-experience.png",
    "DP certificate": "assets/approved_terms/dp-certificate.png",
    "mess-room duty rota": "assets/approved_terms/mess-room-duty-rota.png",
    "rest-hour exception report": "assets/approved_terms/rest-hour-exception-report.png",
    "sea-service letter": "assets/approved_terms/sea-service-letter.png",
    "STCW endorsement": "assets/approved_terms/stcw-endorsement.png",
    "accountability": "assets/approved_terms/accountability.png",
    "crew development plan": "assets/approved_terms/crew-development-plan.png",
    "management of change": "assets/approved_terms/management-of-change.png",
    "near-miss report": "assets/approved_terms/near-miss-report.png",
    // Final approved overrides: prevent legacy duplicate keys below from masking approved PNG masters.
    'competency matrix': 'assets/approved_terms/competency-matrix.png',
    'distress call': 'assets/approved_terms/distress-call.png',
    'echo sounder alarm setting': 'assets/approved_terms/echo-sounder-alarm-setting.png',
    'emergency generator': 'assets/approved_terms/emergency-generator.png',
    'lifting point identification': 'assets/approved_terms/lifting-point-identification.png',
    'navigation light configuration': 'assets/approved_terms/navigation-light-configuration.png',
    'position sensor integrity': 'assets/approved_terms/position-sensor-integrity.png',
    'safety message': 'assets/approved_terms/safety-message.png',
    'thruster response time': 'assets/approved_terms/thruster-response-time.png',

    // Normalized course-term aliases for approved PNGs whose spelling differs by hyphenation.
    'competency matrix': 'assets/approved_terms/competency-matrix.png',
    'distress call': 'assets/approved_terms/distress-call.png',
    'safety message': 'assets/approved_terms/safety-message.png',



  // All 417 approved batch visuals are illustrative vocabulary aids, not operational reference data.
  // Vessel manuals, SMS, FMEA, certificates and unit-specific procedures always take precedence.
  const APPROVED_VISUAL_TERMS = new Set(["absorbent pad","bilge alarm","casualty assessment","casualty report","collision alarm response","contact damage","damage-control team","drain cover","first-aid kit","flooding rate","impact assessment","medical evacuation","medical locker","medical log entry","oil containment barrier","pollution report","portable submersible pump","recovery sling","spill response kit","stretcher party","stretcher securing strap","telemedical advice","watertight door","watertight integrity","assistance request","boom angle","cargo basket","cargo net","crane radius","deck strength","dunnage block","exclusion barrier","hook latch","initial notification","lashing rod","lift supervisor","lifting frame","lifting plan","load distribution","safe working load","shackle pin","shore notification","situation update","sling certificate","suspended load","tag-line handling","turnbuckle","control command mismatch","cooling-water flow","crane operator cab","dp capability plot","dynamic load","footprint plot","heading excursion","hoisting speed","hydroacoustic reference","independent joystick","joystick input fault","lifting accessory register","load cell","motor winding temperature","pitch feedback","position reference weighting","power-management system","reference offset trend","securing arrangement","thrust allocation error","thruster overload","weather criterion","ais target","arpa vector","cpa limit","dp annual trials","dp operating mode","generator load sharing","parallel indexing","position keeping capability","power reserve margin","radar overlay","safety contour","set and drift","speed over ground","tcpa limit","apparent wind","backload list","barometric tendency","blind pilotage","bridge resource allocation","challenge-response protocol","deck cargo manifest","fairway speed","master-pilot exchange","navigational warning update","radar range scale","shallow contour","swell direction","traffic separation zone","under-keel clearance","visibility range","vts reporting point","weather routing advice","wheel order","base-oil tank","brine supply","bulk hose coupling","bulk transfer","cargo rail","cargo rejection notice","cargo securing plan","cement discharge","damaged cargo report","deck cargo sequence","deck-load arrangement","dry bulk","hose watch","liquid mud","loading rate","offloading rate","offshore container","potable-water transfer","pumping capacity","tank sounding","bulk tank valve","bulk transfer checklist","cargo hose pressure rating","cargo sample bottle","cargo transfer log","cargo watchkeeper","hose pressure certificate","service completion notice","suspended transfer","tank vent head","transfer rate limitation","abort point","boarding arrangement","boarding platform","coxswain","crew-transfer manifest","disembarkation point","embarkation brief","embarkation ladder","handhold position","lifejacket inspection","passenger count","passenger manifest","safe transfer zone","seat-belt check","significant wave height","speed restriction","step-over point","transfer basket","transfer coordinator","transfer limit","transfer weather window","arrival notification","boarding sequence","bow approach angle","crew-transfer log","departure confirmation","embarkation gate","landing-site assessment","non-slip step","passenger briefing card","passenger restraint","passenger safety announcement","passenger transfer certificate","personnel handover","receiving vessel","relative heading","relative vessel movement","transfer approach briefing","transfer fender","boarding assistance team","breathing-air cylinder","crew boat fendering","emergency lighting","epirb battery","escape-route marking","extinguisher pressure indicator","fire-door seal","hydrostatic release unit","hydrostatic test","lifeboat engine","liferaft painter","muster-station sign","release hook","rescue boat","sart battery","transfer station keeping","additional safeguard","breathing-apparatus facepiece","close-out evidence","corrective action owner","emergency-light battery","fire damper test","fire-extinguisher seal","lesson learned bulletin","maintenance history","overdue task","planned maintenance system","replacement record","safety committee minutes","safety observation card","statutory survey","corrective maintenance","crew accommodation","crew change","day room","equipment familiarisation","laundry room","manufacturer's maintenance instruction","meal schedule","mess-room notice","preventive inspection","safety critical equipment","shore leave","watch rotation","catch up on sleep","could you speak more slowly?","i didn't catch the last part","meal break","meal service","missed meal","off-duty activities","personal effects","recreation facilities","recreation room","shore leave arrangement","sick bay","that's a good point","watch relief","well-rested","what do you mean by...?","as far as i know...","could you do me a favour?","have a safe watch.","how was your watch?","i appreciate your help.","i see what you mean.","i'll be back shortly.","i'll take care of it.","i'm just heading to the mess.","i'm not sure i follow.","laundry token","let me get back to you.","no rush.","safety leadership","that works for me.","would you mind...?","bridge resource management","command assessment","competency interview","conflicting priorities","corrective-action plan","corrective measure","crew motivation","decision-making","delegation","emergency leadership","immediate action","incident investigation","lessons learned","near-miss investigation","operational decision","performance review","professional setback","root-cause analysis","situational awareness","unsafe condition","backload","call sign","manifold","defect","fault","hose","interview panel","technician","operational judgement","performance gap","professional development","sea state","completed","disconnect","vhf","weather window","eta","etd","leak","pressure transducer","hydraulic","pump","workshop","logistics","spare part","stock availability","quotation","pressure","request","repair","test","valve","delivery","attention","casualty transfer","damage stability information","assembly","emergency bilge suction","emergency command post","drill","emergency towing arrangement","keep clear","lifebuoy","listen","muster station","proceed to","remain","medical chest","announcement","urgent","emergency","wear","cargo shift","chart datum","container lashing bridge","deck cargo securing manual","dropped object prevention","emergency shutdown","fire control plan","lift exclusion zone","lifting gear inspection colour code","lifting operation toolbox talk","load landing area","landing signal","no-go area","oil record book","pollution prevention equipment","position fixing method","rigging loft","damage report","clearing bearing","command handover","company safety management system","crew retention","emergency command structure","management responsibility","operational risk profile","performance evidence","route monitoring alarm","strategic decision","tidal stream atlas","training matrix","visual bearing","wheel-over calculation","command intent","decision log entry","multi-agency coordination","communication fallback","contingency command","operational pause","closed-loop communication","message priority","read-back error","bridge emergency checklist","communications hierarchy","distress relay","urgency traffic","radio watch","communication log","incident command transfer","communication channel failure","operational picture","emergency debrief","fog signal","echo-sounder trace","gyro error","parallel index line","environmental force imbalance","motor current spike","thruster unavailable alarm","offset limit","drift-off warning","reference rejection","redundancy group","thruster allocation","motion reference unit","gyrocompass input","laser reference","taut-wire reference","gnss input","dp console","bow shackle","master link","wire-rope sling","lashing plan","friction mat","mayday signal","pan-pan signal","securite message","signal strength","loss of communications","standby instruction","general broadcast","radio silence","command decision","escalation report","final status update","communication breakdown","escalation trigger","assertive challenge","decision threshold","contingency option","risk trade-off","shore-based operations office","crane load chart","client representative","navigation light configuration","echo sounder alarm setting","lifting point identification","distress call","safety message","position sensor integrity","competency matrix","thruster response time","emergency generator"]);

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  }
  // Normalize mapping keys once so hyphens, apostrophes, capitalization and punctuation
  // in vocabulary terms resolve to the same stable, term-specific image path.
  const NORMALIZED_TERM_IMAGES = Object.freeze(Object.fromEntries(
    Object.entries(TERM_IMAGES).map(([term, path]) => [normalize(term), path])
  ));

  function sceneFor(value) {
    const text = normalize(value);
    // Specific shipboard locations take priority over broad terms such as "operation" or "communication".
    if (/chart table|chartroom|nautical chart|passage plan|chart correction|bearing|route planning|navigation|bridge watch|watchkeeping/.test(text)) return 'assets/01_mesa_de_cartas.jpg';
    if (/bow control|forecastle control|foredeck station|bow station|anchor handling|windlass|forward mooring|bow thruster control/.test(text)) return 'assets/02_controles_de_proa.jpg';
    if (/dynamic positioning|\\bdp\\b|dp console|thruster allocation|position reference|consequence analysis|joystick|station keeping/.test(text)) return 'assets/03_consola_dp.jpg';
    if (/socaire|mooring station|mooring operation|mooring line|bollard|fairlead|capstan|winch|heaving line|tugger/.test(text)) return 'assets/04_socaire.jpg';
    if (/deck operation|deck inspection|cargo|loading|discharg|crane|lifting|hose handling|lashing|rigging|worksite|permit to work/.test(text)) return 'assets/05_cubierta.jpg';
    if (/engine|machinery|pump|generator|valve|maintenance|hydraulic|electrical|pressure|actuator|shaft|compressor|fuel|lubricat|cooling/.test(text)) return 'assets/06_departamento_de_maquinas.jpg';
    if (/galley|kitchen|cook|catering|food hygiene|food preparation|cold room|provision|meal service/.test(text)) return 'assets/07_cocina.jpg';
    if (/general communication|general instruction|general briefing|course objective|learning objective|grammar|vocabulary|pronunciation|interview|leadership|crew communication/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    if (/platform|offshore|rig|installation|personnel transfer|wellhead|subsea|weather|wind|wave|current|sea state|swell|visibility/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    if (/radio|vhf|gmdss|communication|call sign|pa system|public address|announcement/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    if (/safety|fire|emergency|muster|lifeboat|risk|hazard|medical|injury|spill|evacuation|man overboard/.test(text)) return 'assets/05_cubierta.jpg';
    if (/crew|personnel|team|officer|department|rank|supervisor|meeting|handover|document|report|checklist|permit|certificate|manifest|invoice|record|email|quotation|purchase order/.test(text)) return 'assets/08_instruccion_general_monitor.jpg';
    return 'assets/08_instruccion_general_monitor.jpg';
  }
  function termImage(value) {
    const key = normalize(value);
    return NORMALIZED_TERM_IMAGES[key] || '';
  }
  function activeContext(button, spoken) {
    const isTerm = !!button.closest('.term-audio');
    if (isTerm) {
      const lessonArea = (document.getElementById('lessonTitle')?.textContent || '') + ' ' + (document.getElementById('lessonObjective')?.textContent || '');
      return { kind:'term', term:spoken, src:termImage(spoken) };
    }
    const grammar = !!button.closest('#c-grammar');
    const instruction = grammar || /^(instruction|in this grammar|grammar focus|remember:)/i.test(spoken.trim());
    const lessonArea = (document.getElementById('lessonTitle')?.textContent || '') + ' ' + (document.getElementById('lessonObjective')?.textContent || '');
    const sceneSrc = sceneFor(spoken) || sceneFor(lessonArea) || 'assets/bridge-navigation.jpg';
    return instruction ? { kind:'instructor', sceneSrc } : { kind:'scene', sceneSrc };
  }

  document.addEventListener('click', event => {
    const word = event.target.closest('[data-word]');
    if (word) window.oeaLastMeaningTerm = word.dataset.word || '';
    const button = event.target.closest('[data-speak]');
    if (!button) return;
    let spoken = '';
    try { spoken = decodeURIComponent(button.dataset.speak || ''); } catch (_) { spoken = button.dataset.speak || ''; }
    const context = activeContext(button, spoken);
    window.oeaVisualContext = context;
    window.oeaTermPlayback = context.kind === 'term';
  }, true);

  function addImage(node, term) {
    if (!node) return;
    const src = termImage(term);
    let img = node.querySelector('.oea-term-image');
    if (!src) { if (img) img.remove(); return; }
    if (!img) {
      img = document.createElement('img');
      img.className = 'oea-term-image';
      img.loading = 'lazy';
      img.decoding = 'async';
      img.onerror = () => { img.remove(); };
      img.style.cssText = 'display:block;width:100%;max-width:360px;max-height:180px;object-fit:contain;object-position:left center;margin:8px 0 2px;border-radius:8px;background:#e7eef1;';
      node.appendChild(img);
    }
    if (img.dataset.term !== normalize(term) || img.getAttribute('src') !== src) {
      img.dataset.term = normalize(term);
      img.alt = 'Maritime vocabulary: ' + term;
      img.src = src;
    }
  }
  const meaningObserver = new MutationObserver(() => {
    const mainMeaning = document.getElementById('wordMeaning');
    const mainTerm = mainMeaning?.dataset?.term || window.oeaLastMeaningTerm || '';
    if (mainMeaning && !mainMeaning.classList.contains('hidden')) addImage(mainMeaning, mainTerm);
    document.querySelectorAll('.module-word-meaning').forEach(node => {
      const term = node.dataset.term || node.closest('.word')?.querySelector('[data-word]')?.dataset.word || '';
      addImage(node, term);
    });
  });
  meaningObserver.observe(document.documentElement, { childList:true, subtree:true, characterData:true });
  // A tapped vocabulary meaning is a temporary preview, not a sticky panel.
  // Close it automatically after the translation and matching image have been visible.
  let meaningHideTimer = 0;
  let activeMeaningBox = null;
  document.addEventListener('click', event => {
    const word = event.target.closest('[data-word]');
    if (!word) return;
    window.clearTimeout(meaningHideTimer);
    window.setTimeout(() => {
      const moduleCard = word.closest('#moduleVocab .word');
      const box = moduleCard?.querySelector('.module-word-meaning') || document.getElementById('wordMeaning');
      if (!box) return;
      if (activeMeaningBox && activeMeaningBox !== box) {
        activeMeaningBox.classList.add('hidden');
        activeMeaningBox.querySelectorAll('.oea-term-image').forEach(image => image.remove());
      }
      activeMeaningBox = box;
      meaningHideTimer = window.setTimeout(() => {
        box.classList.add('hidden');
        box.querySelectorAll('.oea-term-image').forEach(image => image.remove());
        if (activeMeaningBox === box) activeMeaningBox = null;
      }, 5500);
    }, 0);
  }, true);


  // Inline teaching illustrations: show the relevant visual inside the lesson content,
  // not only in the audio overlay. Exact term artwork wins; otherwise use the lesson area.
  (() => {
    const STYLE_ID = 'oea-inline-illustration-style';
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        .oea-inline-illustration{display:block;width:100%;max-width:430px;margin:10px 0 12px;padding:8px;background:#e8f0f4;border:1px solid #c7d6df;border-radius:10px}
        .oea-inline-illustration img{display:block;width:100%;max-height:210px;object-fit:contain;object-position:center;background:#fff;border-radius:7px}
        .oea-inline-illustration figcaption{margin-top:5px;color:#526879;font-size:11px;line-height:1.35}
        #lesson .dialogue .oea-inline-illustration,#lesson .exam-question .oea-inline-illustration{max-width:300px}
        @media(max-width:520px){.oea-inline-illustration{max-width:100%}.oea-inline-illustration img{max-height:190px}}
      `;
      document.head.appendChild(style);
    }

    function candidates() {
      const selectors = [
        '#lesson .content .word',
        '#lesson .content .listen-row',
        '#lesson .content .dialogue',
        '#lesson .content .exam-question',
        '#lesson .content > .notice',
        '#lesson .content > .mastery-note',
        '#lesson .content > p',
        '#moduleVocab .word'
      ];
      return [...document.querySelectorAll(selectors.join(','))].filter(node => {
        if (node.closest('.oea-inline-illustration')) return false;
        if (node.querySelector('.oea-inline-illustration')) return false;
        const textValue = (node.innerText || node.textContent || '').trim();
        return textValue.length >= 28;
      });
    }

    function lessonContext() {
      return [
        document.getElementById('lessonModule')?.textContent || '',
        document.getElementById('lessonTitle')?.textContent || '',
        document.getElementById('lessonObjective')?.textContent || ''
      ].join(' ');
    }

    function addInlineIllustration(node) {
      if (!node || node.querySelector(':scope > .oea-inline-illustration')) return;
      const textValue = (node.innerText || node.textContent || '').trim();
      const termNode = node.querySelector('[data-word]');
      const term = termNode?.dataset?.word || '';
      const exact = term ? termImage(term) : '';
      const src = exact || sceneFor(textValue + ' ' + lessonContext());
      if (!src) return;

      const figure = document.createElement('figure');
      figure.className = 'oea-inline-illustration';
      figure.dataset.oeaIllustration = '1';
      const img = document.createElement('img');
      img.loading = 'lazy';
      img.decoding = 'async';
      img.alt = exact ? ('Illustration of maritime term: ' + term) : 'Illustration of the shipboard area related to this lesson information';
      img.src = src;
      img.onerror = () => { figure.remove(); };
      const caption = document.createElement('figcaption');
      caption.textContent = exact ? (APPROVED_VISUAL_TERMS.has(normalize(term)) ? ('Illustrative training visual · verify against approved vessel documentation: ' + term) : ('Technical term: ' + term)) : 'Shipboard visual context';
      figure.append(img, caption);
      node.appendChild(figure);
    }

    function refreshInlineIllustrations() {
      if (document.getElementById('lesson')?.classList.contains('hidden')) return;
      candidates().forEach(addInlineIllustration);
    }

    const inlineObserver = new MutationObserver(() => {
      if (inlineObserver._queued) return;
      inlineObserver._queued = true;
      requestAnimationFrame(() => {
        inlineObserver._queued = false;
        refreshInlineIllustrations();
      });
    });
    inlineObserver.observe(document.getElementById('lesson') || document.body, { childList:true, subtree:true });
    document.addEventListener('click', event => {
      if (event.target.closest('[data-l],[data-m],[data-tab]')) setTimeout(refreshInlineIllustrations, 80);
    });
    window.addEventListener('pageshow', refreshInlineIllustrations);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', refreshInlineIllustrations, {once:true});
    else refreshInlineIllustrations();
  })();

  window.oeaTermImageFor = termImage;
})();