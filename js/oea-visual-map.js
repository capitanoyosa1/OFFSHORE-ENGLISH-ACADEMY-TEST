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
    'watch': 'assets/terms/watch.svg',
    'handover': 'assets/terms/handover.svg',
    'logbook': 'assets/terms/logbook.svg',
    'briefing': 'assets/terms/briefing.svg',
    'update': 'assets/terms/update.svg',
    'permission': 'assets/terms/permission.svg',
    'instruction': 'assets/terms/instruction.svg',
    'report': 'assets/terms/report.svg',
    'status': 'assets/terms/status.svg',
    'delay': 'assets/terms/delay.svg',
    'condition': 'assets/terms/condition.svg',
    'confirm': 'assets/terms/confirm.svg',
    'available': 'assets/terms/available.svg',
    'proceed': 'assets/terms/proceed.svg',
    'underway': 'assets/terms/underway-fast-giant.jpg',
    'offshore supply vessel': 'assets/terms/offshore-supply-vessel-harvey-condor.jpg',
    'dynamic positioning': 'assets/terms/dp-vessel-hos-black-rock.jpg',
    'maneuvering': 'assets/terms/maneuvering-c-rambler.jpg',
    'entering port': 'assets/terms/entering-port-avery-island.jpg',
    'alongside': 'assets/terms/alongside-fast-hauler-fast-tiger.jpg',
    'crew rank': 'assets/terms/crew-rank-officers.jpg',
    'department assignment': 'assets/terms/department-assignment.svg',
    'crew complement': 'assets/terms/crew-complement.svg',
    'vessel call sign': 'assets/terms/vessel-call-sign.svg',
    'reporting line': 'assets/terms/reporting-line.svg',
    'outgoing officer': 'assets/terms/outgoing-officer.svg',
    'relieving officer': 'assets/terms/relieving-officer.svg',
    'standing orders': 'assets/terms/standing-orders.svg',
    'night order book': 'assets/terms/night-order-book.svg',
    'bridge logbook': 'assets/terms/bridge-logbook.svg',
    'operational status': 'assets/terms/operational-status.svg',
    'outstanding item': 'assets/terms/outstanding-item.svg',
    'readiness report': 'assets/terms/readiness-report.svg',
    'work completion': 'assets/terms/work-completion.svg',
    'defect notification': 'assets/terms/defect-notification.svg',
    'clearance request': 'assets/terms/clearance-request.svg',
    'authorization status': 'assets/terms/authorization-status.svg',
    'permission to proceed': 'assets/terms/permission-to-proceed.svg',
    'standby position': 'assets/terms/standby-position.svg',
    'operational limit': 'assets/terms/operational-limit.svg',
    'helm order': 'assets/terms/helm-order.svg',
    'conning officer': 'assets/terms/conning-officer.svg',
    'rudder angle indicator': 'assets/terms/rudder-angle-indicator.svg',
    'engine telegraph': 'assets/terms/engine-telegraph.svg',
    'steering gear alarm': 'assets/terms/steering-gear-alarm.svg',
    'intermittent fault': 'assets/terms/intermittent-fault.svg',
    'alarm acknowledgement': 'assets/terms/alarm-acknowledgement.svg',
    'defective repeater': 'assets/terms/defective-repeater.svg',
    'signal loss': 'assets/terms/signal-loss.svg',
    'backup circuit': 'assets/terms/backup-circuit.svg',
    'read-back': 'assets/terms/read-back.svg',
    'closed-loop response': 'assets/terms/closed-loop-response.svg',
    'course alteration': 'assets/terms/course-alteration.svg',
    'speed reduction request': 'assets/terms/speed-reduction-request.svg',
    'order execution': 'assets/terms/order-execution.svg',
    'crew familiarization': 'assets/terms/crew-familiarization.svg',
    'rank insignia': 'assets/terms/rank-insignia.svg',
    'personnel directory': 'assets/terms/personnel-directory.svg',
    'chain of command': 'assets/terms/chain-of-command.svg',
    'sign-on record': 'assets/terms/sign-on-record.svg',
    'work party': 'assets/terms/work-party.svg',
    'task briefing': 'assets/terms/task-briefing.svg',
    'risk assessment': 'assets/terms/risk-assessment.svg',
    'permit conditions': 'assets/terms/permit-conditions.svg',
    'safe work method': 'assets/terms/safe-work-method.svg',
    'safety harness': 'assets/terms/safety-harness.svg',
    'hard hat': 'assets/terms/hard-hat.svg',
    'protective gloves': 'assets/terms/protective-gloves.svg',
    'safety footwear': 'assets/terms/safety-footwear.svg',
    'eye protection': 'assets/terms/eye-protection.svg',
    'exclusion zone': 'assets/terms/exclusion-zone.svg',
    'stop-work authority': 'assets/terms/stop-work-authority.svg',
    'line of fire': 'assets/terms/line-of-fire.svg',
    'dropped-object risk': 'assets/terms/dropped-object-risk.svg',
    'manual handling': 'assets/terms/manual-handling.svg',
    'task sequence': 'assets/terms/task-sequence.svg',
    'toolbox record': 'assets/terms/toolbox-record.svg',
    'supervisor check': 'assets/terms/supervisor-check.svg',
    'worksite handover': 'assets/terms/worksite-handover.svg',
    'corrective instruction': 'assets/terms/corrective-instruction.svg',
    'job safety analysis': 'assets/terms/job-safety-analysis.svg',
    'simultaneous operations': 'assets/terms/simultaneous-operations.svg',
    'lifting supervisor': 'assets/terms/lifting-supervisor.svg',
    'designated work leader': 'assets/terms/designated-work-leader.svg',
    'pre-job briefing': 'assets/terms/pre-job-briefing.svg',
    'unguarded machinery': 'assets/terms/unguarded-machinery.svg',
    'damaged insulation': 'assets/terms/damaged-insulation.svg',
    'oil-contaminated deck': 'assets/terms/oil-contaminated-deck.svg',
    'restricted access': 'assets/terms/restricted-access.svg',
    'deficient lighting': 'assets/terms/deficient-lighting.svg',
    'task allocation': 'assets/terms/task-allocation.svg',
    'work sequence': 'assets/terms/work-sequence.svg',
    'radio check': 'assets/terms/radio-check.svg',
    'handover point': 'assets/terms/handover-point.svg',
    'cross-check': 'assets/terms/cross-check.svg',
    'banksman': 'assets/terms/banksman.svg',
    'hand signal': 'assets/terms/hand-signal.svg',
    'tool tether': 'assets/terms/tool-tether.svg',
    'pinch point': 'assets/terms/pinch-point.svg',
    'worksite barricade': 'assets/terms/worksite-barricade.svg',
    'platform control': 'assets/terms/platform-control.svg',
    'installation manager': 'assets/terms/installation-manager.svg',
    '500-metre zone': 'assets/terms/500-metre-zone.svg',
    'approach corridor': 'assets/terms/approach-corridor.svg',
    'standby area': 'assets/terms/standby-area.svg',
    'vhf working channel': 'assets/terms/vhf-working-channel.svg',
    'platform radio identifier': 'assets/terms/platform-radio-identifier.svg',
    'cargo clearance': 'assets/terms/cargo-clearance.svg',
    'hose string': 'assets/terms/hose-string.svg',
    'manifold connection': 'assets/terms/manifold-connection.svg',
    'transfer hose': 'assets/terms/transfer-hose.svg',
    'weather operating window': 'assets/terms/weather-operating-window.svg',
    'sea-state limit': 'assets/terms/sea-state-limit.svg',
    'backload manifest': 'assets/terms/backload-manifest.svg',
    'offloading sequence': 'assets/terms/offloading-sequence.svg',
    'supply base': 'assets/terms/supply-base.svg',
    'deck cargo list': 'assets/terms/deck-cargo-list.svg',
    'personnel transfer': 'assets/terms/personnel-transfer.svg',
    'cargo tally': 'assets/terms/cargo-tally.svg',
    'platform reference point': 'assets/terms/platform-reference-point.svg',
    'revised arrival time': 'assets/terms/revised-arrival-time.svg',
    'operational delay': 'assets/terms/operational-delay.svg',
    'cargo readiness': 'assets/terms/cargo-readiness.svg',
    'transfer postponement': 'assets/terms/transfer-postponement.svg',
    'estimated waiting period': 'assets/terms/estimated-waiting-period.svg',
    'wind gust': 'assets/terms/wind-gust.svg',
    'wave period': 'assets/terms/wave-period.svg',
    'current direction': 'assets/terms/current-direction.svg',
    'visibility restriction': 'assets/terms/visibility-restriction.svg',
    'weather observation': 'assets/terms/weather-observation.svg',
    'holding position': 'assets/terms/holding-position.svg',
    'approach suspension': 'assets/terms/approach-suspension.svg',
    'stand-off distance': 'assets/terms/stand-off-distance.svg',
    'manoeuvring clearance': 'assets/terms/manoeuvring-clearance.svg',
    'transfer readiness': 'assets/terms/transfer-readiness.svg',
    'platform access permit': 'assets/terms/platform-access-permit.svg',
    'radio check protocol': 'assets/terms/radio-check-protocol.svg',
    'hose pressure test': 'assets/terms/hose-pressure-test.svg',
    'transfer checklist': 'assets/terms/transfer-checklist.svg',
    'cargo receipt': 'assets/terms/cargo-receipt.svg',
    'hydraulic power pack': 'assets/terms/hydraulic-power-pack.svg',
    'pressure gauge': 'assets/terms/pressure-gauge.svg',
    'relief valve': 'assets/terms/relief-valve.svg',
    'solenoid valve': 'assets/terms/solenoid-valve.svg',
    'linear actuator': 'assets/terms/linear-actuator.svg',
    'seal kit': 'assets/terms/seal-kit.svg',
    'flange gasket': 'assets/terms/flange-gasket.svg',
    'hose coupling': 'assets/terms/hose-coupling.svg',
    'filter element': 'assets/terms/filter-element.svg',
    'bearing housing': 'assets/terms/bearing-housing.svg',
    'drive shaft': 'assets/terms/drive-shaft.svg',
    'pump casing': 'assets/terms/pump-casing.svg',
    'test bench': 'assets/terms/test-bench.svg',
    'calibration certificate': 'assets/terms/calibration-certificate.svg',
    'pressure test': 'assets/terms/pressure-test.svg',
    'isolation tag': 'assets/terms/isolation-tag.svg',
    'lockout device': 'assets/terms/lockout-device.svg',
    'technician service report': 'assets/terms/technician-service-report.svg',
    'function test': 'assets/terms/function-test.svg',
    'spare-parts request': 'assets/terms/spare-parts-request.svg',
    "manufacturer's part number": 'assets/terms/manufacturers-part-number.svg',
    'minimum stock quantity': 'assets/terms/minimum-stock-quantity.svg',
    'critical spare': 'assets/terms/critical-spare.svg',
    'delivery lead time': 'assets/terms/delivery-lead-time.svg',
    'technical datasheet': 'assets/terms/technical-datasheet.svg',
    'repair scope': 'assets/terms/repair-scope.svg',
    'work completion certificate': 'assets/terms/work-completion-certificate.svg',
    'component traceability': 'assets/terms/component-traceability.svg',
    'post-repair inspection': 'assets/terms/post-repair-inspection.svg',
    'return-to-service approval': 'assets/terms/return-to-service-approval.svg',
    'pressure decay test': 'assets/terms/pressure-decay-test.svg',
    'actuator stroke test': 'assets/terms/actuator-stroke-test.svg',
    'relief pressure setting': 'assets/terms/relief-pressure-setting.svg',
    'vibration reading': 'assets/terms/vibration-reading.svg',
    'test instrument calibration': 'assets/terms/test-instrument-calibration.svg',
    'piston rod': 'assets/terms/piston-rod.svg',
    'hydraulic accumulator': 'assets/terms/hydraulic-accumulator.svg',
    'shaft seal': 'assets/terms/shaft-seal.svg',
    'manifold block': 'assets/terms/manifold-block.svg',
    'burst-protection sleeve': 'assets/terms/burst-protection-sleeve.svg',
    'purchase order': 'assets/terms/purchase-order.svg',
    'material requisition': 'assets/terms/material-requisition.svg',
    'delivery note': 'assets/terms/delivery-note.svg',
    'packing list': 'assets/terms/packing-list.svg',
    'supplier invoice': 'assets/terms/supplier-invoice.svg',
    'port agent': 'assets/terms/port-agent.svg',
    'procurement officer': 'assets/terms/procurement-officer.svg',
    'lead time': 'assets/terms/lead-time.svg',
    'stock level': 'assets/terms/stock-level.svg',
    'shipment reference': 'assets/terms/shipment-reference.svg',
    'customs clearance': 'assets/terms/customs-clearance.svg',
    'dispatch advice': 'assets/terms/dispatch-advice.svg',
    'consignment note': 'assets/terms/consignment-note.svg',
    'goods received note (grn)': 'assets/terms/goods-received-note-grn.svg',
    'delivery schedule': 'assets/terms/delivery-schedule.svg',
    'service quotation': 'assets/terms/service-quotation.svg',
    'technical specification': 'assets/terms/technical-specification.svg',
    'budget approval': 'assets/terms/budget-approval.svg',
    'overdue shipment': 'assets/terms/overdue-shipment.svg',
    'revised eta': 'assets/terms/revised-eta.svg',
    'warehouse release note': 'assets/terms/warehouse-release-note.svg',
    'vessel delivery window': 'assets/terms/vessel-delivery-window.svg',
    'shore-base inventory': 'assets/terms/shore-base-inventory.svg',
    'goods receipt inspection': 'assets/terms/goods-receipt-inspection.svg',
    'transport arrangement': 'assets/terms/transport-arrangement.svg',
    'meeting agenda': 'assets/terms/meeting-agenda.svg',
    'action owner': 'assets/terms/action-owner.svg',
    'minutes of meeting': 'assets/terms/minutes-of-meeting.svg',
    'decision log': 'assets/terms/decision-log.svg',
    'follow-up deadline': 'assets/terms/follow-up-deadline.svg',
    'formal salutation': 'assets/terms/formal-salutation.svg',
    'email subject line': 'assets/terms/email-subject-line.svg',
    'carbon copy recipient': 'assets/terms/carbon-copy-recipient.svg',
    'acknowledgement of receipt': 'assets/terms/acknowledgement-of-receipt.svg',
    'supporting documentation': 'assets/terms/supporting-documentation.svg',
    'freight forwarder': 'assets/terms/freight-forwarder.svg',
    'delivery discrepancy': 'assets/terms/delivery-discrepancy.svg',
    'consignment tracking': 'assets/terms/consignment-tracking.svg',
    'vendor lead time': 'assets/terms/vendor-lead-time.svg',
    'technical submittal': 'assets/terms/technical-submittal.svg',
    'pa system': 'assets/terms/pa-system.svg',
    'deck loudspeaker': 'assets/terms/deck-loudspeaker.svg',
    'general emergency alarm': 'assets/terms/general-emergency-alarm.svg',
    'muster list': 'assets/terms/muster-list.svg',
    'assembly station': 'assets/terms/assembly-station.svg',
    'evacuation route': 'assets/terms/evacuation-route.svg',
    'roll-call sheet': 'assets/terms/roll-call-sheet.svg',
    'station bill': 'assets/terms/station-bill.svg',
    'passenger briefing': 'assets/terms/passenger-briefing.svg',
    'all-stations call': 'assets/terms/all-stations-call.svg',
    'emergency announcement': 'assets/terms/emergency-announcement.svg',
    'abandon-ship signal': 'assets/terms/abandon-ship-signal.svg',
    'lifeboat station': 'assets/terms/lifeboat-station.svg',
    'muster point': 'assets/terms/muster-point.svg',
    'safety announcement': 'assets/terms/safety-announcement.svg',
    'public-address circuit': 'assets/terms/public-address-circuit.svg',
    'alarm panel': 'assets/terms/alarm-panel.svg',
    'announcement script': 'assets/terms/announcement-script.svg',
    'crew accountability': 'assets/terms/crew-accountability.svg',
    'assembly count': 'assets/terms/assembly-count.svg',
    'weather warning': 'assets/terms/weather-warning.svg',
    'restricted deck access': 'assets/terms/restricted-deck-access.svg',
    'heavy-weather precautions': 'assets/terms/heavy-weather-precautions.svg',
    'shelter area': 'assets/terms/shelter-area.svg',
    'weather-related cancellation': 'assets/terms/weather-related-cancellation.svg',
    'fire boundary': 'assets/terms/fire-boundary.svg',
    'smoke-affected space': 'assets/terms/smoke-affected-space.svg',
    'man-overboard alert': 'assets/terms/man-overboard-alert.svg',
    'emergency team leader': 'assets/terms/emergency-team-leader.svg',
    'emergency escape route': 'assets/terms/emergency-escape-route.svg',
    'designated assembly point': 'assets/terms/designated-assembly-point.svg',
    'handrail': 'assets/terms/handrail.svg',
    'restricted passageway': 'assets/terms/restricted-passageway.svg',
    'mobility assistance': 'assets/terms/mobility-assistance.svg',
    'public-address repetition': 'assets/terms/public-address-repetition.svg',
    'announcement log': 'assets/terms/announcement-log.svg',
    'pa amplifier': 'assets/terms/pa-amplifier.svg',
    'pa override switch': 'assets/terms/pa-override-switch.svg',
    'muster report': 'assets/terms/muster-report.svg',
    'emergency broadcast': 'assets/terms/emergency-broadcast.svg',
    'fire main': 'assets/terms/fire-main.svg',
    'hydrant valve': 'assets/terms/hydrant-valve.svg',
    'emergency fire pump': 'assets/terms/emergency-fire-pump.svg',
    'fire hose coupling': 'assets/terms/fire-hose-coupling.svg',
    'branch-pipe nozzle': 'assets/terms/branch-pipe-nozzle.svg',
    'man-overboard marker': 'assets/terms/man-overboard-marker.svg',
    'lifebuoy self-igniting light': 'assets/terms/lifebuoy-self-igniting-light.svg',
    'lifebuoy smoke signal': 'assets/terms/lifebuoy-smoke-signal.svg',
    'lookout bearing': 'assets/terms/lookout-bearing.svg',
    'recovery sling': 'assets/terms/recovery-sling.svg',
    'bilge alarm': 'assets/terms/bilge-alarm.svg',
    'watertight door': 'assets/terms/watertight-door.svg',
    'flooding rate': 'assets/terms/flooding-rate.svg',
    'damage-control team': 'assets/terms/damage-control-team.svg',
    'casualty report': 'assets/terms/casualty-report.svg',
    'medical evacuation': 'assets/terms/medical-evacuation.svg',
    'first-aid kit': 'assets/terms/first-aid-kit.svg',
    'stretcher party': 'assets/terms/stretcher-party.svg',
    'portable submersible pump': 'assets/terms/portable-submersible-pump.svg',
    'absorbent pad': 'assets/terms/absorbent-pad.svg',
    'collision bulkhead': 'assets/terms/collision-bulkhead.svg',
    'contact damage': 'assets/terms/contact-damage.svg',
    'watertight integrity': 'assets/terms/watertight-integrity.svg',
    'impact assessment': 'assets/terms/impact-assessment.svg',
    'collision alarm response': 'assets/terms/collision-alarm-response.svg',
    'casualty assessment': 'assets/terms/casualty-assessment.svg',
    'medical locker': 'assets/terms/medical-locker.svg',
    'telemedical advice': 'assets/terms/telemedical-advice.svg',
    'stretcher securing strap': 'assets/terms/stretcher-securing-strap.svg',
    'medical log entry': 'assets/terms/medical-log-entry.svg',
    'oil containment barrier': 'assets/terms/oil-containment-barrier.svg',
    'spill response kit': 'assets/terms/spill-response-kit.svg',
    'pollution report': 'assets/terms/pollution-report.svg',
    'drain cover': 'assets/terms/drain-cover.svg',
    'shore notification': 'assets/terms/shore-notification.svg',
    'initial incident report': 'assets/terms/initial-incident-report.svg',
    'casualty status': 'assets/terms/casualty-status.svg',
    'initial notification': 'assets/terms/initial-notification.svg',
    'situation update': 'assets/terms/situation-update.svg',
    'assistance request': 'assets/terms/assistance-request.svg',
    'safe working load': 'assets/terms/safe-working-load.svg',
    'lifting plan': 'assets/terms/lifting-plan.svg',
    'sling certificate': 'assets/terms/sling-certificate.svg',
    'shackle pin': 'assets/terms/shackle-pin.svg',
    'hook latch': 'assets/terms/hook-latch.svg',
    'boom angle': 'assets/terms/boom-angle.svg',
    'crane radius': 'assets/terms/crane-radius.svg',
    'tag-line handling': 'assets/terms/tag-line-handling.svg',
    'cargo basket': 'assets/terms/cargo-basket.svg',
    'lifting frame': 'assets/terms/lifting-frame.svg',
    'lashing rod': 'assets/terms/lashing-rod.svg',
    'turnbuckle': 'assets/terms/turnbuckle.svg',
    'dunnage block': 'assets/terms/dunnage-block.svg',
    'cargo net': 'assets/terms/cargo-net.svg',
    'deck strength': 'assets/terms/deck-strength.svg',
    'suspended load': 'assets/terms/suspended-load.svg',
    'exclusion barrier': 'assets/terms/exclusion-barrier.svg',
    'lift supervisor': 'assets/terms/lift-supervisor.svg',
    'load distribution': 'assets/terms/load-distribution.svg',
    'securing arrangement': 'assets/terms/securing-arrangement.svg',
    'dynamic load': 'assets/terms/dynamic-load.svg',
    'load cell': 'assets/terms/load-cell.svg',
    'hoisting speed': 'assets/terms/hoisting-speed.svg',
    'crane operator cab': 'assets/terms/crane-operator-cab.svg',
    'lifting accessory register': 'assets/terms/lifting-accessory-register.svg',
    'container twistlock': 'assets/terms/container-twistlock.svg',
    'hydroacoustic reference': 'assets/terms/hydroacoustic-reference.svg',
    'power-management system': 'assets/terms/power-management-system.svg',
    'footprint plot': 'assets/terms/footprint-plot.svg',
    'weather criterion': 'assets/terms/weather-criterion.svg',
    'thrust allocation error': 'assets/terms/thrust-allocation-error.svg',
    'reference offset trend': 'assets/terms/reference-offset-trend.svg',
    'uncommanded thrust': 'assets/terms/uncommanded-thrust.svg',
    'joystick input fault': 'assets/terms/joystick-input-fault.svg',
    'heading excursion': 'assets/terms/heading-excursion.svg',
    'control command mismatch': 'assets/terms/control-command-mismatch.svg',
    'independent joystick': 'assets/terms/independent-joystick.svg',
    'azimuth thruster unit': 'assets/terms/azimuth-thruster-unit.svg',
    'pitch feedback': 'assets/terms/pitch-feedback.svg',
    'thruster overload': 'assets/terms/thruster-overload.svg',
    'motor winding temperature': 'assets/terms/motor-winding-temperature.svg',
    'cooling-water flow': 'assets/terms/cooling-water-flow.svg',
    'dp capability plot': 'assets/terms/dp-capability-plot.svg',
    'position reference weighting': 'assets/terms/position-reference-weighting.svg',
    'reference disagreement': 'assets/terms/reference-disagreement.svg',
    'dp alert consequence': 'assets/terms/dp-alert-consequence.svg',
    'thruster response time': 'assets/terms/thruster-response-time.svg',
    'power reserve margin': 'assets/terms/power-reserve-margin.svg',
    'dp operating mode': 'assets/terms/dp-operating-mode.svg',
    'position keeping capability': 'assets/terms/position-keeping-capability.svg',
    'reference sensor status': 'assets/terms/reference-sensor-status.svg',
    'failure mode effect analysis': 'assets/terms/failure-mode-effect-analysis.svg',
    'thruster feedback signal': 'assets/terms/thruster-feedback-signal.svg',
    'generator load sharing': 'assets/terms/generator-load-sharing.svg',
    'dp annual trials': 'assets/terms/dp-annual-trials.svg',
    'operational capability': 'assets/terms/operational-capability.svg',
    'position reference coverage': 'assets/terms/position-reference-coverage.svg',
    'course over ground': 'assets/terms/course-over-ground.svg',
    'speed over ground': 'assets/terms/speed-over-ground.svg',
    'set and drift': 'assets/terms/set-and-drift.svg',
    'cross-track error': 'assets/terms/cross-track-error.svg',
    'wheel-over position': 'assets/terms/wheel-over-position.svg',
    'parallel indexing': 'assets/terms/parallel-indexing.svg',
    'radar overlay': 'assets/terms/radar-overlay.svg',
    'ais target': 'assets/terms/ais-target.svg',
    'arpa vector': 'assets/terms/arpa-vector.svg',
    'cpa limit': 'assets/terms/cpa-limit.svg',
    'tcpa limit': 'assets/terms/tcpa-limit.svg',
    'safety contour': 'assets/terms/safety-contour.svg',
    'shallow contour': 'assets/terms/shallow-contour.svg',
    'under-keel clearance': 'assets/terms/under-keel-clearance.svg',
    'squat effect': 'assets/terms/squat-effect.svg',
    'vts reporting point': 'assets/terms/vts-reporting-point.svg',
    'traffic separation zone': 'assets/terms/traffic-separation-zone.svg',
    'fairway speed': 'assets/terms/fairway-speed.svg',
    'pilot boarding speed': 'assets/terms/pilot-boarding-speed.svg',
    'wheel order': 'assets/terms/wheel-order.svg',
    'sound signal interval': 'assets/terms/sound-signal-interval.svg',
    'fog lookout sector': 'assets/terms/fog-lookout-sector.svg',
    'radar range scale': 'assets/terms/radar-range-scale.svg',
    'blind pilotage': 'assets/terms/blind-pilotage.svg',
    'engine readiness status': 'assets/terms/engine-readiness-status.svg',
    'barometric tendency': 'assets/terms/barometric-tendency.svg',
    'apparent wind': 'assets/terms/apparent-wind.svg',
    'swell direction': 'assets/terms/swell-direction.svg',
    'visibility range': 'assets/terms/visibility-range.svg',
    'weather routing advice': 'assets/terms/weather-routing-advice.svg',
    'master-pilot exchange': 'assets/terms/master-pilot-exchange.svg',
    'bridge resource allocation': 'assets/terms/bridge-resource-allocation.svg',
    'challenge-response protocol': 'assets/terms/challenge-response-protocol.svg',
    'navigational warning update': 'assets/terms/navigational-warning-update.svg',
    'position cross-check': 'assets/terms/position-cross-check.svg',
    'deck cargo manifest': 'assets/terms/deck-cargo-manifest.svg',
    'backload list': 'assets/terms/backload-list.svg',
    'bulk transfer': 'assets/terms/bulk-transfer.svg',
    'dry bulk': 'assets/terms/dry-bulk.svg',
    'liquid mud': 'assets/terms/liquid-mud.svg',
    'brine supply': 'assets/terms/brine-supply.svg',
    'potable-water transfer': 'assets/terms/potable-water-transfer.svg',
    'base-oil tank': 'assets/terms/base-oil-tank.svg',
    'cement discharge': 'assets/terms/cement-discharge.svg',
    'bulk hose coupling': 'assets/terms/bulk-hose-coupling.svg',
    'pumping capacity': 'assets/terms/pumping-capacity.svg',
    'cargo rail': 'assets/terms/cargo-rail.svg',
    'offshore container': 'assets/terms/offshore-container.svg',
    'deck-load arrangement': 'assets/terms/deck-load-arrangement.svg',
    'cargo securing plan': 'assets/terms/cargo-securing-plan.svg',
    'loading rate': 'assets/terms/loading-rate.svg',
    'offloading rate': 'assets/terms/offloading-rate.svg',
    'tank sounding': 'assets/terms/tank-sounding.svg',
    'cargo quantity record': 'assets/terms/cargo-quantity-record.svg',
    'backload inspection': 'assets/terms/backload-inspection.svg',
    'returned equipment list': 'assets/terms/returned-equipment-list.svg',
    'backload acceptance': 'assets/terms/backload-acceptance.svg',
    'damaged cargo report': 'assets/terms/damaged-cargo-report.svg',
    'return manifest': 'assets/terms/return-manifest.svg',
    'cargo rejection notice': 'assets/terms/cargo-rejection-notice.svg',
    'fog signal': 'assets/terms/fog-signal.svg',
    'echo-sounder trace': 'assets/terms/echo-sounder-trace.svg',
    'gyro error': 'assets/terms/gyro-error.svg',
    'compass deviation card': 'assets/terms/compass-deviation-card.svg',
    'parallel index line': 'assets/terms/parallel-index-line.svg',
    'station-keeping margin': 'assets/terms/station-keeping-margin.svg',
    'weathervaning mode': 'assets/terms/weathervaning-mode.svg',
    'position excursion': 'assets/terms/position-excursion.svg',
    'environmental force imbalance': 'assets/terms/environmental-force-imbalance.svg',
    'motor current spike': 'assets/terms/motor-current-spike.svg',
    'propeller pitch demand': 'assets/terms/propeller-pitch-demand.svg',
    'thrust loss': 'assets/terms/thrust-loss.svg',
    'thruster unavailable alarm': 'assets/terms/thruster-unavailable-alarm.svg',
    'offset limit': 'assets/terms/offset-limit.svg',
    'drive-off alert': 'assets/terms/drive-off-alert.svg',
    'drift-off warning': 'assets/terms/drift-off-warning.svg',
    'reference rejection': 'assets/terms/reference-rejection.svg',
    'consequence analysis': 'assets/terms/consequence-analysis.svg',
    'redundancy group': 'assets/terms/redundancy-group.svg',
    'blackout recovery': 'assets/terms/blackout-recovery.svg',
    'bus-tie breaker': 'assets/terms/bus-tie-breaker.svg',
    'thruster allocation': 'assets/terms/thruster-allocation.svg',
    'motion reference unit': 'assets/terms/motion-reference-unit.svg',
    'gyrocompass input': 'assets/terms/gyrocompass-input.svg',
    'laser reference': 'assets/terms/laser-reference.svg',
    'taut-wire reference': 'assets/terms/taut-wire-reference.svg',
    'GNSS input': 'assets/terms/gnss-input.svg',
    'position-reference system': 'assets/terms/position-reference-system.svg',
    'DP console': 'assets/terms/dp-console.svg',
    'lifting beam': 'assets/terms/lifting-beam.svg',
    'bow shackle': 'assets/terms/bow-shackle.svg',
    'master link': 'assets/terms/master-link.svg',
    'wire-rope sling': 'assets/terms/wire-rope-sling.svg',
    'simultaneous operations matrix': 'assets/terms/simultaneous-operations-matrix.svg',
    'isolation certificate': 'assets/terms/isolation-certificate.svg',
    'permit validity period': 'assets/terms/permit-validity-period.svg',
    'lifting permit': 'assets/terms/lifting-permit.svg',
    'work-at-height permit': 'assets/terms/work-at-height-permit.svg',
    'lashing plan': 'assets/terms/lashing-plan.svg',
    'friction mat': 'assets/terms/friction-mat.svg',
    'securing point': 'assets/terms/securing-point.svg',
    'tensioning lever': 'assets/terms/tensioning-lever.svg',
    'chain lashing': 'assets/terms/chain-lashing.svg',
  });

  function normalize(value) {
    return String(value || '').toLowerCase().replace(/[’']/g,"'").replace(/[^a-z0-9]+/g,' ').trim().replace(/\s+/g,' ');
  }
  function sceneFor(value) {
    const text = normalize(value);
    if (/engine|machinery|pump|generator|valve|maintenance|hydraulic|electrical|pressure|actuator|shaft|compressor/.test(text)) return 'assets/engine-room.jpg';
    if (/platform|offshore|rig|installation|personnel transfer|wellhead|subsea|weather|wind|wave|current|sea state|swell|visibility/.test(text)) return 'assets/offshore-platform.jpg';
    if (/deck|cargo|crane|mooring|inspection|lifting|secur|hose|bollard|anchor|winch|lashing/.test(text)) return 'assets/deck-cargo.jpg';
    if (/radio|vhf|gmdss|communication|call sign|pa system|public address|announcement/.test(text)) return 'assets/radio-vhf.jpg';
    if (/radar|navigation|bridge|watch|passage plan|heading|collision|compass|ecdis|ais|pilotage/.test(text)) return 'assets/bridge-navigation.jpg';
    if (/safety|fire|emergency|muster|lifeboat|risk|hazard|medical|injury|spill|evacuation|man overboard/.test(text)) return 'assets/safety-emergency.jpg';
    if (/dynamic positioning|\bdp\b|thruster|joystick|reference|station keeping/.test(text)) return 'assets/dp-operations.jpg';
    if (/crew|personnel|team|officer|department|rank|supervisor|meeting|handover/.test(text)) return 'assets/module-photos/13_team-leadership.jpg';
    if (/document|report|checklist|permit|certificate|manifest|invoice|record|email|quotation|purchase order/.test(text)) return 'assets/terms/document.svg';
    return '';
  }
  function termImage(value) {
    const key = normalize(value);
    return TERM_IMAGES[key] || '';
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

  window.oeaTermImageFor = termImage;
})();