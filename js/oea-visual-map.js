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
    'wheelhouse': 'assets/terms/watch-merchant-bridge.jpg',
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
    'crew': 'assets/terms/crew.svg',
    'task': 'assets/terms/task.svg',
    'assign': 'assets/terms/assign.svg',
    'supervise': 'assets/terms/supervise.svg',
    'toolbox talk': 'assets/terms/toolbox-talk.svg',
    'hazard': 'assets/terms/hazard-on-deck.svg',
    'ppe': 'assets/terms/personal-protective-equipment.svg',
    'tool': 'assets/terms/hand-tool.svg',
    'worksite': 'assets/terms/worksite.svg',
    'barrier': 'assets/terms/safety-barrier.svg',
    'check': 'assets/terms/worksite-check.svg',
    'understand': 'assets/terms/understand-instruction.svg',
    'team': 'assets/terms/deck-work-team.svg',
    'safe': 'assets/terms/safe-working-condition.svg',
    'stop work': 'assets/terms/stop-work-authority.svg',
    'platform': 'assets/terms/offshore-platform.svg',
    'approach': 'assets/terms/vessel-approach.svg',
    'standby': 'assets/terms/standby-vessel.svg',
    'clearance': 'assets/terms/operational-clearance.svg',
    'cargo transfer': 'assets/terms/offshore-cargo-transfer.svg',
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
    'helm order': 'assets/terms/helm-order-merchant-freighter.jpg',
    'conning officer': 'assets/terms/conning-officer.svg',
    'rudder angle indicator': 'assets/terms/rudder-angle-indicator-passenger-ship.jpg',
    'engine telegraph': 'assets/terms/engine-telegraph-photo.jpg',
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
    'fire main': 'assets/terms/fire-main-photo.jpg',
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
    'radar overlay': 'assets/terms/radar-overlay-bulk-carrier.jpg',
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
    'radar range scale': 'assets/terms/radar-range-scale-merchant-tanker.jpg',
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
    'deck cargo sequence': 'assets/terms/deck-cargo-sequence.svg',
    'hose watch': 'assets/terms/hose-watch.svg',
    'transfer manifold valve': 'assets/terms/transfer-manifold-valve.svg',
    'cargo watchkeeper': 'assets/terms/cargo-watchkeeper.svg',
    'suspended transfer': 'assets/terms/suspended-transfer.svg',
    'client representative': 'assets/terms/client-representative.svg',
    'service completion notice': 'assets/terms/service-completion-notice.svg',
    'operational performance report': 'assets/terms/operational-performance-report.svg',
    'service request reference': 'assets/terms/service-request-reference.svg',
    'client acceptance signature': 'assets/terms/client-acceptance-signature.svg',
    'tank vent head': 'assets/terms/tank-vent-head.svg',
    'cargo sample bottle': 'assets/terms/cargo-sample-bottle.svg',
    'bulk tank valve': 'assets/terms/bulk-tank-valve.svg',
    'hose pressure certificate': 'assets/terms/hose-pressure-certificate.svg',
    'cargo segregation plan': 'assets/terms/cargo-segregation-plan.svg',
    'cargo hose pressure rating': 'assets/terms/cargo-hose-pressure-rating.svg',
    'bulk transfer checklist': 'assets/terms/bulk-transfer-checklist.svg',
    'deck cargo securing inspection': 'assets/terms/deck-cargo-securing-inspection.svg',
    'cargo compatibility chart': 'assets/terms/cargo-compatibility-chart.svg',
    'tank capacity allowance': 'assets/terms/tank-capacity-allowance.svg',
    'loading sequence revision': 'assets/terms/loading-sequence-revision.svg',
    'cargo transfer log': 'assets/terms/cargo-transfer-log.svg',
    'hose drain procedure': 'assets/terms/hose-drain-procedure.svg',
    'backload segregation': 'assets/terms/backload-segregation.svg',
    'offshore supply manifest': 'assets/terms/offshore-supply-manifest.svg',
    'cargo documentation pack': 'assets/terms/cargo-documentation-pack.svg',
    'transfer rate limitation': 'assets/terms/transfer-rate-limitation.svg',
    'cargo delivery discrepancy': 'assets/terms/cargo-delivery-discrepancy.svg',
    'deck cargo lashing inspection': 'assets/terms/deck-cargo-lashing-inspection.svg',
    'offshore service report': 'assets/terms/offshore-service-report.svg',
    'passenger manifest': 'assets/terms/passenger-manifest.svg',
    'boarding arrangement': 'assets/terms/boarding-arrangement.svg',
    'embarkation ladder': 'assets/terms/embarkation-ladder.svg',
    'transfer basket': 'assets/terms/transfer-basket.svg',
    'step-over point': 'assets/terms/step-over-point.svg',
    'handhold position': 'assets/terms/handhold-position.svg',
    'seat-belt check': 'assets/terms/seat-belt-check.svg',
    'lifejacket inspection': 'assets/terms/lifejacket-inspection.svg',
    'passenger count': 'assets/terms/passenger-count.svg',
    'coxswain': 'assets/terms/coxswain.svg',
    'significant wave height': 'assets/terms/significant-wave-height.svg',
    'transfer weather window': 'assets/terms/transfer-weather-window.svg',
    'abort point': 'assets/terms/abort-point.svg',
    'speed restriction': 'assets/terms/speed-restriction.svg',
    'transfer limit': 'assets/terms/transfer-limit.svg',
    'boarding platform': 'assets/terms/boarding-platform.svg',
    'embarkation brief': 'assets/terms/embarkation-brief.svg',
    'disembarkation point': 'assets/terms/disembarkation-point.svg',
    'passenger accountability': 'assets/terms/passenger-accountability.svg',
    'safe transfer zone': 'assets/terms/safe-transfer-zone.svg',
    'crew-transfer manifest': 'assets/terms/crew-transfer-manifest.svg',
    'transfer coordinator': 'assets/terms/transfer-coordinator.svg',
    'receiving vessel': 'assets/terms/receiving-vessel.svg',
    'transfer suspension signal': 'assets/terms/transfer-suspension-signal.svg',
    'personnel handover': 'assets/terms/personnel-handover.svg',
    'maximum operating sea state': 'assets/terms/maximum-operating-sea-state.svg',
    'bow approach angle': 'assets/terms/bow-approach-angle.svg',
    'relative vessel movement': 'assets/terms/relative-vessel-movement.svg',
    'weather standby threshold': 'assets/terms/weather-standby-threshold.svg',
    'transfer cancellation criterion': 'assets/terms/transfer-cancellation-criterion.svg',
    'passenger safety announcement': 'assets/terms/passenger-safety-announcement.svg',
    'boarding sequence': 'assets/terms/boarding-sequence.svg',
    'arrival notification': 'assets/terms/arrival-notification.svg',
    'departure confirmation': 'assets/terms/departure-confirmation.svg',
    'passenger assistance request': 'assets/terms/passenger-assistance-request.svg',
    'transfer fender': 'assets/terms/transfer-fender.svg',
    'embarkation gate': 'assets/terms/embarkation-gate.svg',
    'passenger restraint': 'assets/terms/passenger-restraint.svg',
    'non-slip step': 'assets/terms/non-slip-step.svg',
    'crew-transfer log': 'assets/terms/crew-transfer-log.svg',
    'transfer approach briefing': 'assets/terms/transfer-approach-briefing.svg',
    "coxswain's standing order": 'assets/terms/coxswains-standing-order.svg',
    'passenger transfer certificate': 'assets/terms/passenger-transfer-certificate.svg',
    'landing-site assessment': 'assets/terms/landing-site-assessment.svg',
    'relative heading': 'assets/terms/relative-heading.svg',
    'transfer communication channel': 'assets/terms/transfer-communication-channel.svg',
    'passenger briefing card': 'assets/terms/passenger-briefing-card.svg',
    'crew boat fendering': 'assets/terms/crew-boat-fendering.svg',
    'passenger transfer manifest': 'assets/terms/passenger-transfer-manifest.svg',
    'passenger accommodation limit': 'assets/terms/passenger-accommodation-limit.svg',
    'transfer station keeping': 'assets/terms/transfer-station-keeping.svg',
    'boarding assistance team': 'assets/terms/boarding-assistance-team.svg',
    'landing facility status': 'assets/terms/landing-facility-status.svg',
    'transfer risk assessment': 'assets/terms/transfer-risk-assessment.svg',
    'personnel transfer record': 'assets/terms/personnel-transfer-record.svg',
    'extinguisher service tag': 'assets/terms/extinguisher-service-tag.svg',
    'hydrostatic test': 'assets/terms/hydrostatic-test.svg',
    'liferaft painter': 'assets/terms/liferaft-painter.svg',
    'hydrostatic release unit': 'assets/terms/hydrostatic-release-unit.svg',
    'extinguisher pressure indicator': 'assets/terms/extinguisher-pressure-indicator.svg',
    'EPIRB battery': 'assets/terms/epirb-battery.svg',
    'SART battery': 'assets/terms/sart-battery.svg',
    'lifeboat engine': 'assets/terms/lifeboat-engine.svg',
    'release hook': 'assets/terms/release-hook.svg',
    'rescue boat': 'assets/terms/rescue-boat.svg',
    'emergency lighting': 'assets/terms/emergency-lighting.svg',
    'escape-route marking': 'assets/terms/escape-route-marking.svg',
    'muster-station sign': 'assets/terms/muster-station-sign.svg',
    'breathing-air cylinder': 'assets/terms/breathing-air-cylinder.svg',
    'fire-door seal': 'assets/terms/fire-door-seal.svg',
    'equipment service interval': 'assets/terms/equipment-service-interval.svg',
    'inspection finding': 'assets/terms/inspection-finding.svg',
    'defect register': 'assets/terms/defect-register.svg',
    'replacement record': 'assets/terms/replacement-record.svg',
    'operational readiness': 'assets/terms/operational-readiness.svg',
    'planned maintenance system': 'assets/terms/planned-maintenance-system.svg',
    'work order number': 'assets/terms/work-order-number.svg',
    'overdue task': 'assets/terms/overdue-task.svg',
    'maintenance history': 'assets/terms/maintenance-history.svg',
    'service due date': 'assets/terms/service-due-date.svg',
    'risk matrix': 'assets/terms/risk-matrix.svg',
    'likelihood rating': 'assets/terms/likelihood-rating.svg',
    'severity rating': 'assets/terms/severity-rating.svg',
    'risk tolerance': 'assets/terms/risk-tolerance.svg',
    'additional safeguard': 'assets/terms/additional-safeguard.svg',
    'safety committee minutes': 'assets/terms/safety-committee-minutes.svg',
    'corrective action owner': 'assets/terms/corrective-action-owner.svg',
    'close-out evidence': 'assets/terms/close-out-evidence.svg',
    'lesson learned bulletin': 'assets/terms/lesson-learned-bulletin.svg',
    'safety observation card': 'assets/terms/safety-observation-card.svg',
    'fire-extinguisher seal': 'assets/terms/fire-extinguisher-seal.svg',
    'fire damper test': 'assets/terms/fire-damper-test.svg',
    'lifeboat inventory sheet': 'assets/terms/lifeboat-inventory-sheet.svg',
    'breathing-apparatus facepiece': 'assets/terms/breathing-apparatus-facepiece.svg',
    'emergency-light battery': 'assets/terms/emergency-light-battery.svg',
    'statutory survey': 'assets/terms/statutory-survey.svg',
    'class recommendation': 'assets/terms/class-recommendation.svg',
    'equipment certificate': 'assets/terms/equipment-certificate.svg',
    "manufacturer's maintenance instruction": 'assets/terms/manufacturers-maintenance-instruction.svg',
    'inspection checklist revision': 'assets/terms/inspection-checklist-revision.svg',
    'safety equipment inventory': 'assets/terms/safety-equipment-inventory.svg',
    'deficiency notice': 'assets/terms/deficiency-notice.svg',
    'corrective maintenance': 'assets/terms/corrective-maintenance.svg',
    'preventive inspection': 'assets/terms/preventive-inspection.svg',
    'service provider report': 'assets/terms/service-provider-report.svg',
    'inspection due list': 'assets/terms/inspection-due-list.svg',
    'equipment familiarisation': 'assets/terms/equipment-familiarisation.svg',
    'safety critical equipment': 'assets/terms/safety-critical-equipment.svg',
    'maintenance deferral': 'assets/terms/maintenance-deferral.svg',
    'inspection close-out': 'assets/terms/inspection-close-out.svg',
    'watch rotation': 'assets/terms/watch-rotation.svg',
    'day room': 'assets/terms/day-room.svg',
    'laundry room': 'assets/terms/laundry-room.svg',
    'cabin assignment': 'assets/terms/cabin-assignment.svg',
    'weekly roster': 'assets/terms/weekly-roster.svg',
    'crew accommodation': 'assets/terms/crew-accommodation.svg',
    'mess-room notice': 'assets/terms/mess-room-notice.svg',
    'rest-hour record': 'assets/terms/rest-hour-record.svg',
    'meal schedule': 'assets/terms/meal-schedule.svg',
    'off-duty period': 'assets/terms/off-duty-period.svg',
    'crew change': 'assets/terms/crew-change.svg',
    'shore leave': 'assets/terms/shore-leave.svg',
    'rest hours': 'assets/terms/rest-hours.svg',
    'meal break': 'assets/terms/meal-break.svg',
    'overtime record': 'assets/terms/overtime-record.svg',
    'sick bay': 'assets/terms/sick-bay.svg',
    'cabin key': 'assets/terms/cabin-key.svg',
    'personal effects': 'assets/terms/personal-effects.svg',
    'recreation room': 'assets/terms/recreation-room.svg',
    'shore-pass request': 'assets/terms/shore-pass-request.svg',
    'meal service': 'assets/terms/meal-service.svg',
    'watch relief': 'assets/terms/watch-relief.svg',
    'shore leave arrangement': 'assets/terms/shore-leave-arrangement.svg',
    'recreation facilities': 'assets/terms/recreation-facilities.svg',
    'personal appointment': 'assets/terms/personal-appointment.svg',
    'well-rested': 'assets/terms/well-rested.svg',
    'short-staffed': 'assets/terms/short-staffed.svg',
    'catch up on sleep': 'assets/terms/catch-up-on-sleep.svg',
    'missed meal': 'assets/terms/missed-meal.svg',
    'off-duty activities': 'assets/terms/off-duty-activities.svg',
    'Could you speak more slowly?': 'assets/terms/could-you-speak-more-slowly.svg',
    "I didn't catch the last part.": 'assets/terms/i-didnt-catch-the-last-part.svg',
    'What do you mean by...?': 'assets/terms/what-do-you-mean-by.svg',
    'Let me check I understood.': 'assets/terms/let-me-check-i-understood.svg',
    "That's a good point.": 'assets/terms/thats-a-good-point.svg',
    'leave pass': 'assets/terms/leave-pass.svg',
    'cabin inspection': 'assets/terms/cabin-inspection.svg',
    'laundry token': 'assets/terms/laundry-token.svg',
    'mess-room duty rota': 'assets/terms/mess-room-duty-rota.svg',
    'rest-hour exception report': 'assets/terms/rest-hour-exception-report.svg',
    'How was your watch?': 'assets/terms/how-was-your-watch.svg',
    "I'm just heading to the mess.": 'assets/terms/im-just-heading-to-the-mess.svg',
    "I'll be back shortly.": 'assets/terms/ill-be-back-shortly.svg',
    'No rush.': 'assets/terms/no-rush.svg',
    'Are you on duty today?': 'assets/terms/are-you-on-duty-today.svg',
    'I appreciate your help.': 'assets/terms/i-appreciate-your-help.svg',
    'Could you do me a favour?': 'assets/terms/could-you-do-me-a-favour.svg',
    "I'll take care of it.": 'assets/terms/ill-take-care-of-it.svg',
    'That works for me.': 'assets/terms/that-works-for-me.svg',
    "I'm not sure I follow.": 'assets/terms/im-not-sure-i-follow.svg',
    'Would you mind...?': 'assets/terms/would-you-mind.svg',
    'Let me get back to you.': 'assets/terms/let-me-get-back-to-you.svg',
    'As far as I know...': 'assets/terms/as-far-as-i-know.svg',
    'I see what you mean.': 'assets/terms/i-see-what-you-mean.svg',
    'Have a safe watch.': 'assets/terms/have-a-safe-watch.svg',
    'certificate of competency': 'assets/terms/certificate-of-competency.svg',
    'STCW endorsement': 'assets/terms/stcw-endorsement.svg',
    'sea-service letter': 'assets/terms/sea-service-letter.svg',
    'DP certificate': 'assets/terms/dp-certificate.svg',
    'command experience': 'assets/terms/command-experience.svg',
    'safety leadership': 'assets/terms/safety-leadership.svg',
    'audit finding': 'assets/terms/audit-finding.svg',
    'incident investigation': 'assets/terms/incident-investigation.svg',
    'root-cause analysis': 'assets/terms/root-cause-analysis.svg',
    'near-miss report': 'assets/terms/near-miss-report.svg',
    'corrective-action plan': 'assets/terms/corrective-action-plan.svg',
    'risk assessment matrix': 'assets/terms/risk-assessment-matrix.svg',
    'management of change': 'assets/terms/management-of-change.svg',
    'performance review': 'assets/terms/performance-review.svg',
    'bridge resource management': 'assets/terms/bridge-resource-management.svg',
    'command assessment': 'assets/terms/command-assessment.svg',
    'competency interview': 'assets/terms/competency-interview.svg',
    'operational decision': 'assets/terms/operational-decision.svg',
    'emergency leadership': 'assets/terms/emergency-leadership.svg',
    'crew development plan': 'assets/terms/crew-development-plan.svg',
    'delegation': 'assets/terms/delegation.svg',
    'situational awareness': 'assets/terms/situational-awareness.svg',
    'decision-making': 'assets/terms/decision-making.svg',
    'crew motivation': 'assets/terms/crew-motivation.svg',
    'accountability': 'assets/terms/accountability.svg',
    'unsafe condition': 'assets/terms/unsafe-condition.svg',
    'immediate action': 'assets/terms/immediate-action.svg',
    'near-miss investigation': 'assets/terms/near-miss-investigation.svg',
    'corrective measure': 'assets/terms/corrective-measure.svg',
    'lessons learned': 'assets/terms/lessons-learned.svg',
    'professional setback': 'assets/terms/professional-setback.svg',
    'conflicting priorities': 'assets/terms/conflicting-priorities.svg',
    'performance gap': 'assets/terms/performance-gap.svg',
    'career progression': 'assets/terms/career-progression.svg',
    'professional development': 'assets/terms/professional-development.svg',
    'command endorsement': 'assets/terms/command-endorsement.svg',
    'sea-time calculation': 'assets/terms/sea-time-calculation.svg',
    'appraisal record': 'assets/terms/appraisal-record.svg',
    'competency matrix': 'assets/terms/competency-matrix.svg',
    'interview panel': 'assets/terms/interview-panel.svg',
    'command philosophy': 'assets/terms/command-philosophy.svg',
    'leadership style': 'assets/terms/leadership-style.svg',
    'operational judgement': 'assets/terms/operational-judgement.svg',
    'crew appraisal': 'assets/terms/crew-appraisal.svg',
    'professional reference': 'assets/terms/professional-reference.svg',
    'backload': 'assets/terms/backload.svg',
    'VHF': 'assets/terms/vhf-radio.svg',
    'call sign': 'assets/terms/call-sign.svg',
    'weather window': 'assets/terms/weather-window.svg',
    'sea state': 'assets/terms/sea-state.svg',
    'manifold': 'assets/terms/cargo-manifold-assembly.svg',
    'hose': 'assets/terms/general-transfer-hose.svg',
    'disconnect': 'assets/terms/transfer-hose-disconnection.svg',
    'completed': 'assets/terms/task-completed-status.svg',
    'technician': 'assets/terms/marine-maintenance-technician.svg',
    'defect': 'assets/terms/equipment-defect.svg',
    'fault': 'assets/terms/equipment-fault.svg',
    'hydraulic': 'assets/terms/hydraulic-system.svg',
    'pressure': 'assets/terms/system-pressure-gauge.svg',
    'leak': 'assets/terms/hydraulic-fluid-leak.svg',
    'spare part': 'assets/terms/spare-part-component.svg',
    'repair': 'assets/terms/equipment-repair.svg',
    'test': 'assets/terms/equipment-test.svg',
    'isolate': 'assets/terms/equipment-isolation.svg',
    'valve': 'assets/terms/industrial-isolation-valve.svg',
    'pump': 'assets/terms/marine-service-pump.svg',
    'pressure transducer': 'assets/terms/hydraulic-pressure-transducer.svg',
    'workshop': 'assets/terms/marine-workshop.svg',
    'service report': 'assets/terms/equipment-service-report.svg',
    'shore office': 'assets/terms/shore-based-operations-office.svg',
    'daily report': 'assets/terms/daily-vessel-report.svg',
    'request': 'assets/terms/technical-supply-request.svg',
    'delivery': 'assets/terms/ship-supply-delivery.svg',
    'schedule': 'assets/terms/maintenance-delivery-schedule.svg',
    'quotation': 'assets/terms/supplier-quotation.svg',
    'attachment': 'assets/terms/email-attachment.svg',
    'follow-up': 'assets/terms/supplier-follow-up.svg',
    'logistics': 'assets/terms/offshore-logistics.svg',
    'ETA': 'assets/terms/estimated-time-of-arrival.svg',
    'ETD': 'assets/terms/estimated-time-of-departure.svg',
    'approval': 'assets/terms/shore-office-approval.svg',
    'stock availability': 'assets/terms/spare-stock-availability.svg',
    'urgent': 'assets/terms/urgent-priority.svg',
    'acknowledge': 'assets/terms/message-acknowledgement.svg',
    'public address': 'assets/terms/vessel-public-address-system.svg',
    'announcement': 'assets/terms/shipboard-announcement.svg',
    'muster station': 'assets/terms/muster-station.svg',
    'drill': 'assets/terms/emergency-drill.svg',
    'passenger': 'assets/terms/offshore-passenger.svg',
    'lifebuoy': 'assets/terms/lifebuoy.svg',
    'assembly': 'assets/terms/emergency-assembly.svg',
    'emergency': 'assets/terms/vessel-emergency.svg',
    'remain': 'assets/terms/remain-in-place.svg',
    'proceed to': 'assets/terms/proceed-to-location.svg',
    'keep clear': 'assets/terms/keep-clear-zone.svg',
    'wear': 'assets/terms/wear-required-ppe.svg',
    'listen': 'assets/terms/listen-carefully.svg',
    'attention': 'assets/terms/attention-signal.svg',
    'repeat': 'assets/terms/repeat-instruction.svg',
    'emergency command post': 'assets/terms/emergency-command-post.svg',
    'damage stability information': 'assets/terms/damage-stability-information.svg',
    'emergency towing arrangement': 'assets/terms/emergency-towing-arrangement.svg',
    'portable gas detector': 'assets/terms/portable-gas-detector.svg',
    'emergency generator': 'assets/terms/emergency-generator.svg',
    'emergency bilge suction': 'assets/terms/emergency-bilge-suction.svg',
    'medical chest': 'assets/terms/ship-medical-chest.svg',
    'casualty transfer': 'assets/terms/casualty-transfer.svg',
    'pollution prevention equipment': 'assets/terms/pollution-prevention-equipment.svg',
    'oil record book': 'assets/terms/oil-record-book.svg',
    'emergency shutdown': 'assets/terms/emergency-shutdown.svg',
    'fire control plan': 'assets/terms/fire-control-plan.svg',
    'damage report': 'assets/terms/vessel-damage-report.svg',
    'emergency party': 'assets/terms/emergency-response-party.svg',
    'pollution response plan': 'assets/terms/shipboard-pollution-response-plan.svg',
    'lifting point identification': 'assets/terms/lifting-point-identification.svg',
    'crane load chart': 'assets/terms/crane-load-chart.svg',
    'rigging arrangement drawing': 'assets/terms/rigging-arrangement-drawing.svg',
    'lifting gear inspection colour code': 'assets/terms/lifting-gear-inspection-colour-code.svg',
    'load landing area': 'assets/terms/load-landing-area.svg',
    'crane slew limit': 'assets/terms/crane-slew-limit.svg',
    'deck cargo securing manual': 'assets/terms/deck-cargo-securing-manual.svg',
    'container lashing bridge': 'assets/terms/container-lashing-bridge.svg',
    'lifting operation toolbox talk': 'assets/terms/lifting-operation-toolbox-talk.svg',
    'dropped object prevention': 'assets/terms/dropped-object-prevention.svg',
    'crane wire termination': 'assets/terms/crane-wire-termination.svg',
    'rigging loft': 'assets/terms/rigging-loft.svg',
    'cargo shift': 'assets/terms/cargo-shift.svg',
    'landing signal': 'assets/terms/load-landing-signal.svg',
    'lift exclusion zone': 'assets/terms/lifting-exclusion-zone.svg',
    'chart datum': 'assets/terms/chart-datum.svg',
    'no-go area': 'assets/terms/no-go-area.svg',
    'position fixing method': 'assets/terms/position-fixing-method.svg',
    'visual bearing': 'assets/terms/visual-bearing.svg',
    'clearing bearing': 'assets/terms/clearing-bearing.svg',
    'wheel-over calculation': 'assets/terms/wheel-over-calculation.svg',
    'tidal stream atlas': 'assets/terms/tidal-stream-atlas.svg',
    'route monitoring alarm': 'assets/terms/route-monitoring-alarm.svg',
    'pilot card': 'assets/terms/pilot-card.svg',
    'navigation light configuration': 'assets/terms/navigation-light-configuration.svg',
    'bridge watch handover checklist': 'assets/terms/bridge-watch-handover-checklist.svg',
    'position sensor integrity': 'assets/terms/position-sensor-integrity.svg',
    'echo-sounder alarm setting': 'assets/terms/echo-sounder-alarm-setting.svg',
    'route validation': 'assets/terms/route-validation.svg',
    'navigational equipment status': 'assets/terms/navigational-equipment-status.svg',
    'vessel particulars': 'assets/terms/vessel-particulars.svg',
    'company safety management system': 'assets/terms/company-safety-management-system.svg',
    'emergency command structure': 'assets/terms/emergency-command-structure.svg',
    'crew retention': 'assets/terms/crew-retention.svg',
    'operational risk profile': 'assets/terms/operational-risk-profile.svg',
    'command handover': 'assets/terms/command-handover.svg',
    'performance evidence': 'assets/terms/performance-evidence.svg',
    'training matrix': 'assets/terms/training-matrix.svg',
    'management responsibility': 'assets/terms/management-responsibility.svg',
    'strategic decision': 'assets/terms/strategic-decision.svg',
    'distress call': 'assets/terms/distress-call.svg',
    'urgency message': 'assets/terms/urgency-message.svg',
    'safety message': 'assets/terms/safety-message.svg',
    'MAYDAY signal': 'assets/terms/mayday-signal.svg',
    'PAN-PAN signal': 'assets/terms/pan-pan-signal.svg',
    'SECURITE message': 'assets/terms/securite-message.svg',
    'signal strength': 'assets/terms/signal-strength.svg',
    'phonetic alphabet': 'assets/terms/phonetic-alphabet.svg',
    'repeat request': 'assets/terms/repeat-request.svg',
    'message correction': 'assets/terms/message-correction.svg',
    'loss of communications': 'assets/terms/loss-of-communications.svg',
    'standby instruction': 'assets/terms/standby-instruction.svg',
    'general broadcast': 'assets/terms/general-broadcast.svg',
    'radio silence': 'assets/terms/radio-silence.svg',
    'position report': 'assets/terms/position-report.svg',
    'urgency priority': 'assets/terms/urgency-priority.svg',
    'incident timeline': 'assets/terms/incident-timeline.svg',
    'command decision': 'assets/terms/command-decision.svg',
    'escalation report': 'assets/terms/escalation-report.svg',
    'final status update': 'assets/terms/final-status-update.svg',
    'conflicting instruction': 'assets/terms/conflicting-instruction.svg',
    'communication breakdown': 'assets/terms/communication-breakdown.svg',
    'escalation trigger': 'assets/terms/escalation-trigger.svg',
    'assertive challenge': 'assets/terms/assertive-challenge.svg',
    'acknowledgement protocol': 'assets/terms/acknowledgement-protocol.svg',
    'decision threshold': 'assets/terms/decision-threshold.svg',
    'contingency option': 'assets/terms/contingency-option.svg',
    'risk trade-off': 'assets/terms/risk-trade-off.svg',
    'command intent': 'assets/terms/command-intent.svg',
    'decision log entry': 'assets/terms/decision-log-entry.svg',
    'multi-agency coordination': 'assets/terms/multi-agency-coordination.svg',
    'communication fallback': 'assets/terms/communication-fallback.svg',
    'status update interval': 'assets/terms/status-update-interval.svg',
    'contingency command': 'assets/terms/contingency-command.svg',
    'operational pause': 'assets/terms/operational-pause.svg',
    'closed-loop communication': 'assets/terms/closed-loop-communication.svg',
    'message priority': 'assets/terms/message-priority.svg',
    'read-back error': 'assets/terms/read-back-error.svg',
    'correction procedure': 'assets/terms/correction-procedure.svg',
    'bridge emergency checklist': 'assets/terms/bridge-emergency-checklist.svg',
    'critical message format': 'assets/terms/critical-message-format.svg',
    'communications hierarchy': 'assets/terms/communications-hierarchy.svg',
    'emergency call sign': 'assets/terms/emergency-call-sign.svg',
    'message acknowledgement time': 'assets/terms/message-acknowledgement-time.svg',
    'distress relay': 'assets/terms/distress-relay.svg',
    'urgency traffic': 'assets/terms/urgency-traffic.svg',
    'radio watch': 'assets/terms/radio-watch.svg',
    'communication log': 'assets/terms/communication-log.svg',
    'emergency contact list': 'assets/terms/emergency-contact-list.svg',
    'message authentication': 'assets/terms/message-authentication.svg',
    'readiness declaration': 'assets/terms/readiness-declaration.svg',
    'incident command transfer': 'assets/terms/incident-command-transfer.svg',
    'communication channel failure': 'assets/terms/communication-channel-failure.svg',
    'operational picture': 'assets/terms/operational-picture.svg',
    'emergency debrief': 'assets/terms/emergency-debrief.svg',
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
    "manufacturer's part number": 'assets/terms/manufacturers-part-number.svg',
    "i didn't catch the last part": 'assets/terms/i-didnt-catch-the-last-part.svg',
    "that's a good point": 'assets/terms/thats-a-good-point.svg',
  });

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
  const VERIFIED_LOCAL_TERM_IMAGES = new Set([
    
  ]);
  function generatedTermVisual(term) {
    const t = String(term || 'Maritime term');
    const s = t.toLowerCase();
    const kind = /radar|chart|compass|gyro|navigation|bearing|course|position|route|ecdis/.test(s) ? 'navigation'
      : /radio|vhf|call sign|message|communication|announcement|read back|signal|channel|distress|urgency/.test(s) ? 'radio'
      : /engine|pump|valve|hydraulic|shaft|motor|generator|pressure|filter|bearing|machinery|compressor/.test(s) ? 'machinery'
      : /fire|safety|hazard|risk|emergency|alarm|injury|lifeboat|rescue|ppe|harness|helmet|glove/.test(s) ? 'safety'
      : /cargo|deck|lifting|sling|shackle|lashing|crane|hose|mooring|bollard|anchor|winch/.test(s) ? 'deck'
      : /crew|officer|captain|master|rank|personnel|team|supervisor|department|handover|briefing/.test(s) ? 'crew'
      : /weather|wind|wave|current|visibility|sea state|swell|forecast/.test(s) ? 'weather' : 'document';
    const art = {
      navigation:'<circle cx="320" cy="178" r="86" fill="none" stroke="#e6b85c" stroke-width="9"/><path d="M320 94 L344 178 L320 160 L296 178 Z" fill="#e6b85c"/><path d="M320 262 L296 178 L320 196 L344 178 Z" fill="#f4f7fa"/>',
      radio:'<rect x="260" y="95" width="120" height="150" rx="16" fill="#d8e7ef" stroke="#e6b85c" stroke-width="8"/><path d="M285 130 H355 M285 155 H355" stroke="#183d56" stroke-width="9"/><circle cx="320" cy="205" r="17" fill="#e6b85c"/><path d="M320 95 V65 M300 65 H340" stroke="#e6b85c" stroke-width="7"/>',
      machinery:'<circle cx="320" cy="175" r="72" fill="#d8e7ef" stroke="#e6b85c" stroke-width="10"/><circle cx="320" cy="175" r="27" fill="#183d56"/><path d="M320 82 V108 M320 242 V268 M227 175 H253 M387 175 H413 M254 109 L274 129 M366 221 L386 241 M386 109 L366 129 M274 221 L254 241" stroke="#e6b85c" stroke-width="18" stroke-linecap="round"/>',
      safety:'<path d="M320 82 L410 116 V182 Q400 242 320 274 Q240 242 230 182 V116 Z" fill="#e6b85c"/><path d="M320 112 V215 M320 240 V244" stroke="#183d56" stroke-width="17" stroke-linecap="round"/>',
      deck:'<path d="M205 200 H435 L405 245 H245 Z" fill="#e6b85c"/><path d="M270 200 V130 H365 V200 M290 130 V105 H345 V130" fill="none" stroke="#d8e7ef" stroke-width="12"/><path d="M320 105 V65" stroke="#e6b85c" stroke-width="8"/>',
      crew:'<circle cx="320" cy="125" r="42" fill="#e6b85c"/><path d="M235 260 Q245 178 320 178 Q395 178 405 260 Z" fill="#d8e7ef"/><path d="M280 84 H360" stroke="#183d56" stroke-width="12"/>',
      weather:'<path d="M235 190 Q235 145 280 145 Q295 95 350 112 Q385 120 390 155 Q430 155 430 195 Q430 220 400 220 H260 Q235 220 235 190Z" fill="#d8e7ef"/><path d="M265 250 Q290 230 315 250 T365 250 T415 250" fill="none" stroke="#e6b85c" stroke-width="10"/>',
      document:'<path d="M260 80 H355 L395 120 V270 H260 Z" fill="#d8e7ef" stroke="#e6b85c" stroke-width="9"/><path d="M355 80 V120 H395 M285 155 H365 M285 185 H365 M285 215 H345" fill="none" stroke="#183d56" stroke-width="9" stroke-linecap="round"/>'
    }[kind];
    const label = t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').slice(0,54);
    const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 400"><rect width="640" height="400" rx="24" fill="#102d43"/><path d="M24 24 H616 V376 H24 Z" fill="none" stroke="#e6b85c" stroke-width="5" rx="20"/><text x="320" y="48" fill="#e6b85c" font-family="Arial,sans-serif" font-size="18" font-weight="700" text-anchor="middle">OFFSHORE ENGLISH ACADEMY</text>'+art+'<path d="M60 294 H580" stroke="#55758a" stroke-width="2"/><text x="320" y="335" fill="#fff" font-family="Arial,sans-serif" font-size="25" font-weight="700" text-anchor="middle">'+label+'</text><text x="320" y="360" fill="#b9cfdb" font-family="Arial,sans-serif" font-size="12" text-anchor="middle">LOCAL OFFLINE VOCABULARY VISUAL · '+kind.toUpperCase()+'</text></svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }
  function termImage(value) {
    const key = normalize(value);
    const mapped = NORMALIZED_TERM_IMAGES[key] || '';
    return mapped && VERIFIED_LOCAL_TERM_IMAGES.has(mapped) ? mapped : generatedTermVisual(value);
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
      caption.textContent = exact ? ('Technical term: ' + term) : 'Shipboard visual context';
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