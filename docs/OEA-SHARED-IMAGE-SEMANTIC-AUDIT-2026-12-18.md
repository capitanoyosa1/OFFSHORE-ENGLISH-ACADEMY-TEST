# OEA — Revisión de las 81 imágenes compartidas entre términos

Fecha: 2026-12-18  
Repositorio: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Rama: `image-inventory-audit-2026-12-15`

## Resultado

Se revisaron semánticamente los 81 grupos de rutas de imagen que se reutilizan entre dos o más términos del inventario actual del curso (731 términos). La revisión identifica:

- **20 grupos**: reutilización razonable; conservar provisionalmente.
- **33 grupos**: relación padre/específico o contexto cercano; conservar solo como apoyo contextual, no como definición exacta. Conviene comprobar la imagen visual antes de cerrar.
- **28 grupos**: conceptos distintos; necesitan imágenes separadas para no enseñar una asociación incorrecta.

Esto es una auditoría semántica de los términos y rutas, no una certificación visual de cada archivo. No se modificó el mapa ni se retiraron imágenes porque aún no existen sustitutos aprobados para todos los términos afectados.

## Impacto

Los 28 grupos marcados SPLIT_REQUIRED afectan a términos que no deben depender de una misma ilustración como definición. Deben separarse con recursos nuevos o con imágenes aprobadas existentes que representen exactamente cada concepto. Hasta integrar los sustitutos, se mantienen las rutas actuales para no dejar términos sin imagen ni romper la aplicación.

Los grupos CONTEXTUAL_REVIEW no se cuentan como sinónimos: la misma escena puede servir como ejemplo, pero no debe presentarse como equivalencia terminológica exacta.

## Criterios

- SHARE_ACCEPTABLE: sinónimos, paráfrasis directas o término general/específico que comparten claramente el mismo referente visible.
- CONTEXTUAL_REVIEW: conceptos relacionados, pero no intercambiables; el uso compartido requiere que la imagen muestre el contexto específico.
- SPLIT_REQUIRED: objetos, acciones, estados, documentos, autorizaciones o decisiones diferentes que requieren referencias visuales propias.

## Revisión grupo por grupo

### 1. assets/approved_terms/operational-readiness.png
- Términos: readiness report; transfer readiness; operational readiness
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Report is evidence/document; transfer readiness is operation-specific; general readiness is broader. One scene may support them only if it clearly depicts readiness reporting, not all meanings.

### 2. assets/generated_batches/OEA_batch21_25_separadas/service-completion-notice.png
- Términos: work completion; work completion certificate; service completion notice
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: All describe completion/close-out evidence; a single completed service notice can reasonably cue the shared completion concept.

### 3. assets/generated_batches/OEA_batch19_25_separadas/under-keel-clearance.png
- Términos: clearance request; manoeuvring clearance; under-keel clearance
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: General clearance request and manoeuvring clearance are not identical to the UKC measurement/concept. Shared only if the image explicitly shows clearance being checked/requested in a manoeuvring context.

### 4. assets/generated_batches/OEA_batch19_25_separadas/wheel-order.png
- Términos: helm order; order execution; wheel order
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Wheel/helm orders and carrying them out are a single bridge-command interaction; one visual can support the phrase family.

### 5. assets/generated_batches/recovered-batches-35-38/35-acknowledgement-protocol.jpg
- Términos: alarm acknowledgement; acknowledgement of receipt; acknowledgement protocol
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: The first is alarm-specific, the second receipt confirmation, and the third the procedure. A general closed-loop acknowledgement scene may support all, but must be visually explicit.

### 6. assets/generated_batches/OEA_batch23_25_separadas/personnel-handover.png
- Términos: personnel directory; worksite handover; personnel handover
- Decisión: **SPLIT_REQUIRED**
- Motivo: A personnel directory is a roster/reference; handover is a transfer of responsibility/information. Directory needs a distinct visual.

### 7. assets/generated_batches/OEA_batch23_25_separadas/transfer-approach-briefing.png
- Términos: task briefing; approach corridor; approach briefing
- Decisión: **SPLIT_REQUIRED**
- Motivo: Briefing is a communication event; approach corridor is a geographic/operational route zone. Corridor needs a distinct visual.

### 8. assets/generated_batches/recovered-batches-35-38/38-lifting-permit.jpg
- Términos: permit conditions; platform access permit; lifting permit
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Permit conditions are generic; platform access and lifting permits have different scopes. Keep shared only as a generic permit example, not as an exact definition.

### 9. assets/generated_batches/OEA_batch36_25_separadas/operational-pause.png
- Términos: stop-work authority; operational delay; operational pause
- Decisión: **SPLIT_REQUIRED**
- Motivo: Authority to stop work, a delay, and a pause are different: right/power, time loss, and temporary halt.

### 10. assets/approved_terms/lift-supervisor.png
- Términos: supervisor check; lifting supervisor; lift supervisor
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Lifting supervisor and lift supervisor are synonyms; supervisor check is an action that may be shown in the same lifting-supervision scene.

### 11. assets/generated_batches/OEA_batch31_25_separadas/spare-part-component.png
- Términos: spare-parts request; manufacturer's part number; critical spare
- Decisión: **SPLIT_REQUIRED**
- Motivo: A request document, an identifying part number, and a critical spare item are three different concepts.

### 12. assets/approved_terms/technical-submittal.png
- Términos: technical datasheet; technical specification; technical submittal
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: A datasheet/specification can be part of a technical submittal, but the submittal is a transmittal/package rather than just the data sheet.

### 13. assets/generated_batches/OEA_batch31_25_separadas/shore-office-approval.png
- Términos: return-to-service approval; budget approval; requisition approval
- Decisión: **SPLIT_REQUIRED**
- Motivo: These approvals authorize different things: equipment return to service, expenditure, and procurement request.

### 14. assets/approved_terms/cabin-assignment.png
- Términos: department assignment; cabin assignment
- Decisión: **SPLIT_REQUIRED**
- Motivo: Assigning a person to a department differs from allocating a cabin/berth.

### 15. assets/approved_terms/crew-accountability.png
- Términos: crew complement; crew accountability
- Decisión: **SPLIT_REQUIRED**
- Motivo: Crew complement is the number/composition of crew; accountability is confirming each person's status/location.

### 16. assets/generated_batches/OEA_batch34_25_separadas/command-handover.png
- Términos: relieving officer; handover point
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: The officer taking over and the location/point of transfer are related but not identical; a bridge handover scene may be a contextual cue.

### 17. assets/approved_terms/coxswains-standing-order.png
- Términos: standing orders; night order book
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Standing orders are instructions; the night order book is a record medium containing orders. Same scene is contextual, not an exact object definition.

### 18. assets/approved_terms/engine-readiness-status.png
- Términos: operational status; engine readiness status
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: General operational status is broader than engine readiness. One status board can support both only if the engine-specific status is clear.

### 19. assets/approved_terms/alarm-panel.png
- Términos: steering gear alarm; alarm panel
- Decisión: **SPLIT_REQUIRED**
- Motivo: An alarm event/condition differs from the physical alarm panel/instrument.

### 20. assets/approved_terms/joystick-input-fault.png
- Términos: intermittent fault; joystick input fault
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: An intermittent fault is a fault pattern; joystick input fault is a specific system fault. Specific joystick scene may illustrate the broader pattern but not define all intermittent faults.

### 21. assets/generated_batches/OEA_batch36_25_separadas/read-back-error.png
- Términos: read-back; read-back error
- Decisión: **SPLIT_REQUIRED**
- Motivo: Correct read-back/confirmation and an incorrect read-back are opposite outcomes; need separate positive and error visuals.

### 22. assets/generated_batches/OEA_batch19_25_separadas/fairway-speed.png
- Términos: speed reduction request; fairway speed
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: A speed reduction request is a communication/action; fairway speed is a speed condition/limit. A bridge speed-order scene is only contextual.

### 23. assets/approved_terms/crew-development-plan.png
- Términos: crew familiarization; crew development plan
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Familiarization is an onboarding activity; development plan is a longer-term training document. One training scene is a broad cue, not exact for both.

### 24. assets/generated_batches/OEA_batch22_25_separadas/crew-transfer-manifest.png
- Términos: sign-on record; crew-transfer manifest
- Decisión: **SPLIT_REQUIRED**
- Motivo: A sign-on record registers joining personnel; a transfer manifest documents a transfer/transport. Distinct documents/processes.

### 25. assets/generated_batches/OEA_batch19_25_separadas/navigational-warning-update.png
- Términos: navigation warning; navigational warning update
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: The update is the communication of a navigation warning; same warning notice/chart context is suitable.

### 26. assets/approved_terms/transfer-risk-assessment.png
- Términos: risk assessment; job safety analysis
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Closely related risk-control processes but not interchangeable in every company system. One toolbox/JSA scene may be an acceptable visual cue.

### 27. assets/generated_batches/OEA_batch33_25_separadas/lifting-exclusion-zone.png
- Términos: exclusion zone; environmental exclusion zone
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: General exclusion zone versus environmental restriction zone; image can be shared only if the zone boundary is visually clear and term is contextual.

### 28. assets/approved_terms/tag-line-handling.png
- Términos: manual handling; tag-line handling
- Decisión: **SPLIT_REQUIRED**
- Motivo: Manual handling concerns lifting/carrying loads by hand; tag-line handling uses a line to control a suspended load.

### 29. assets/generated_batches/OEA_batch23_25_separadas/boarding-sequence.png
- Términos: task sequence; boarding sequence
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Boarding is one type of task sequence. The specific sequence can illustrate the general sequence concept, but not all task sequences.

### 30. assets/generated_batches/OEA_batch29_25_separadas/corrective-measure.png
- Términos: corrective instruction; corrective measure
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Instruction is the communication; measure is the action/control itself. Related but not exact synonyms.

### 31. assets/generated_batches/recovered-batches-35-38/38-simultaneous-operations-matrix.jpg
- Términos: simultaneous operations; simultaneous operations matrix
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: The matrix is the planning/control representation of simultaneous operations; one matrix scene is an appropriate visual cue for the concept family.

### 32. assets/approved_terms/emergency-team-leader.png
- Términos: designated work leader; emergency team leader
- Decisión: **SPLIT_REQUIRED**
- Motivo: A designated work leader may lead any work party; an emergency team leader has a specific emergency-response role.

### 33. assets/approved_terms/passenger-briefing.png
- Términos: pre-job briefing; passenger briefing
- Decisión: **SPLIT_REQUIRED**
- Motivo: A pre-job briefing is for workers before a task; passenger briefing gives passengers safety/transfer instructions.

### 34. assets/generated_batches/OEA_batch29_25_separadas/unsafe-condition.png
- Términos: unguarded machinery; unsafe condition
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Unguarded machinery is one example of an unsafe condition, not a synonym. A specific machinery image can cue the broader category contextually.

### 35. assets/approved_terms/oil-containment-barrier.png
- Términos: oil-contaminated deck; oil containment barrier
- Decisión: **SPLIT_REQUIRED**
- Motivo: An oil-contaminated deck is the hazard/spill; a containment barrier is response equipment used to control it.

### 36. assets/approved_terms/restricted-deck-access.png
- Términos: restricted access; restricted deck access
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: The second is the deck-specific form of the first; a restricted-deck sign/barrier reasonably supports both.

### 37. assets/generated_batches/OEA_batch19_25_separadas/bridge-resource-allocation.png
- Términos: task allocation; bridge resource allocation
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Bridge resource allocation is a specific instance of task allocation; valid contextual reuse if crew/task assignment is visible.

### 38. assets/approved_terms/loading-sequence-revision.png
- Términos: work sequence; deck cargo sequence
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Deck cargo sequence is a specific work sequence. Suitable as a contextual example, but not a universal depiction of work sequence.

### 39. assets/generated_batches/OEA_batch36_25_separadas/radio-watch.png
- Términos: radio check; radio check protocol
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: A radio check exchange is the practical enactment of the radio-check protocol.

### 40. assets/approved_terms/position-cross-check.png
- Términos: cross-check; position cross-check
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Position cross-check is one type of cross-check; it can illustrate the broad verification action in a navigation context.

### 41. assets/approved_terms/exclusion-barrier.png
- Términos: worksite barricade; exclusion barrier
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Both refer to a physical barrier that restricts access to a hazardous/excluded work area.

### 42. assets/approved_terms/lifting-accessory-register.png
- Términos: lifting accessory; lifting accessory register
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: One is the physical lifting gear; the other is its register. Image may show the gear with its register, otherwise split.

### 43. assets/generated_batches/OEA_batch22_25_separadas/safe-transfer-zone.png
- Términos: 500-metre zone; safe transfer zone
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: The 500-metre zone is a defined distance/boundary; safe transfer zone is a broader operational area. Share only if boundary/distance is visible.

### 44. assets/approved_terms/weather-standby-threshold.png
- Términos: standby area; weather standby threshold
- Decisión: **SPLIT_REQUIRED**
- Motivo: A standby area is a place/zone; a weather standby threshold is a limiting weather criterion.

### 45. assets/generated_batches/OEA_batch30_25_separadas/general-transfer-hose.png
- Términos: hose string; transfer hose
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: A hose string is an assembled length/series; transfer hose is the equipment category. A hose string image may cue it contextually.

### 46. assets/generated_batches/OEA_batch30_25_separadas/cargo-manifold-assembly.png
- Términos: manifold connection; manifold block
- Decisión: **SPLIT_REQUIRED**
- Motivo: A connection/joint interface differs from the manifold block/assembly itself.

### 47. assets/generated_batches/OEA_batch22_25_separadas/transfer-weather-window.png
- Términos: weather operating window; transfer weather window
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Both refer to an allowable weather window for transfer operations; same weather-window graphic is appropriate.

### 48. assets/approved_terms/maximum-operating-sea-state.png
- Términos: sea-state limit; maximum operating sea state
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: These are near-synonymous limits/maximum allowable sea state.

### 49. assets/approved_terms/offshore-supply-manifest.png
- Términos: deck cargo list; deck cargo manifest
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: A cargo list and manifest are equivalent visual document concepts in this context.

### 50. assets/approved_terms/cargo-quantity-record.png
- Términos: cargo tally; cargo quantity record
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Both refer to recording/counting cargo quantities.

### 51. assets/approved_terms/hydroacoustic-reference.png
- Términos: platform reference point; hydroacoustic reference
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: A hydroacoustic reference is a specific reference point/system; a platform reference point may be visualized differently depending on DP context.

### 52. assets/generated_batches/OEA_batch31_25_separadas/estimated-time-of-arrival.png
- Términos: revised arrival time; revised ETA
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Direct paraphrases for a revised estimated time of arrival.

### 53. assets/approved_terms/transfer-cancellation-criterion.png
- Términos: transfer postponement; transfer cancellation criterion
- Decisión: **SPLIT_REQUIRED**
- Motivo: Postponement delays a transfer; a cancellation criterion defines when it must be cancelled. Different decisions.

### 54. assets/generated_batches/OEA_batch19_25_separadas/apparent-wind.png
- Términos: wind gust; apparent wind
- Decisión: **SPLIT_REQUIRED**
- Motivo: A gust is a short-lived increase in wind speed; apparent wind is relative wind experienced by a moving vessel.

### 55. assets/generated_batches/OEA_batch19_25_separadas/visibility-range.png
- Términos: visibility restriction; visibility range
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Visibility range is a measured distance; restriction is the operational limitation imposed by reduced visibility.

### 56. assets/approved_terms/weather-criterion.png
- Términos: weather observation; weather criterion
- Decisión: **SPLIT_REQUIRED**
- Motivo: An observation is measured/observed conditions; a criterion is a threshold/rule used to decide operations.

### 57. assets/approved_terms/transfer-suspension-signal.png
- Términos: approach suspension; transfer suspension signal
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: A signal communicates the suspension; approach suspension is the operational state/action. Same scene may be contextual.

### 58. assets/generated_batches/OEA_batch37_25_separadas/drift-off-warning.png
- Términos: stand-off distance; drift-off warning
- Decisión: **SPLIT_REQUIRED**
- Motivo: Stand-off distance is a separation measurement; drift-off warning is an alert about loss of position.

### 59. assets/generated_batches/OEA_batch21_25_separadas/hose-pressure-certificate.png
- Términos: hose pressure test; hose pressure certificate
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: The test is the activity; certificate is the record proving the result. One scene can show test plus record but is not identical.

### 60. assets/approved_terms/cargo-delivery-discrepancy.png
- Términos: cargo manifest discrepancy; delivery discrepancy
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Manifest discrepancy is a specific type of delivery discrepancy; shared image is contextual if it shows quantity/document mismatch.

### 61. assets/approved_terms/deck-cargo-securing-inspection.png
- Términos: cargo securing arrangement; cargo securing plan
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Arrangement and plan describe the same securing configuration in this vocabulary context.

### 62. assets/generated_batches/OEA_batch31_25_separadas/hydraulic-system.png
- Términos: hydraulic power pack; hydraulic accumulator
- Decisión: **SPLIT_REQUIRED**
- Motivo: A power pack and accumulator are distinct hydraulic components with different functions and appearance.

### 63. assets/generated_batches/OEA_batch20_25_separadas/bulk-hose-coupling.png
- Términos: hose coupling; bulk hose coupling
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Bulk hose coupling is a specific coupling type; one close-up coupling visual supports both.

### 64. assets/generated_batches/OEA_batch24_25_separadas/hydrostatic-test.png
- Términos: pressure test; hydrostatic test
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Hydrostatic test is one kind of pressure test; contextual reuse is reasonable if the test medium/method is recognizable.

### 65. assets/generated_batches/recovered-batches-35-38/38-isolation-certificate.jpg
- Términos: isolation tag; isolation certificate
- Decisión: **SPLIT_REQUIRED**
- Motivo: An isolation tag is a physical warning/lockout label; a certificate is the formal authorization/record.

### 66. assets/generated_batches/OEA_batch31_25_separadas/spare-stock-availability.png
- Términos: minimum stock quantity; stock level
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Minimum stock quantity is a threshold; stock level is the current amount. Same inventory graphic can show both only if threshold is distinguished.

### 67. assets/approved_terms/work-order-number.png
- Términos: purchase order; work order number
- Decisión: **SPLIT_REQUIRED**
- Motivo: A purchase order authorizes procurement; a work order authorizes/records maintenance work.

### 68. assets/approved_terms/backload-inspection.png
- Términos: goods receipt inspection; backload inspection
- Decisión: **SPLIT_REQUIRED**
- Motivo: Receiving inspection and offshore backload inspection occur in different directions/contexts and involve different cargo flows.

### 69. assets/approved_terms/securing-arrangement.png
- Términos: transport arrangement; securing arrangement
- Decisión: **SPLIT_REQUIRED**
- Motivo: Transport arrangement is broader logistics/transport planning; securing arrangement is how cargo is physically restrained.

### 70. assets/generated_batches/OEA_batch25_25_separadas/corrective-action-owner.png
- Términos: action owner; corrective action owner
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Directly overlapping responsibility concepts; corrective action owner is a specific action owner.

### 71. assets/generated_batches/OEA_batch25_25_separadas/safety-committee-minutes.png
- Términos: minutes of meeting; safety committee minutes
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: The second is a specific example of the first; a safety committee minutes document supports both.

### 72. assets/generated_batches/OEA_batch36_25_separadas/decision-log-entry.png
- Términos: decision log; decision log entry
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: A log entry is a constituent part/example of a decision log.

### 73. assets/generated_batches/OEA_batch29_25_separadas/performance-review.png
- Términos: supplier performance review; performance review
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Supplier review is a specific performance review; acceptable contextually if supplier performance is explicit.

### 74. assets/generated_batches/OEA_batch24_25_separadas/emergency-lighting.png
- Términos: emergency lighting circuit; emergency lighting
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: The circuit is the system component providing emergency lighting; one circuit/light scene reasonably cues both.

### 75. assets/generated_batches/OEA_batch22_25_separadas/passenger-count.png
- Términos: passenger count discrepancy; passenger count
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: A discrepancy is an error/mismatch; a passenger count is the count itself. Same tally scene can show both only if mismatch is visible.

### 76. assets/generated_batches/OEA_batch24_25_separadas/escape-route-marking.png
- Términos: escape route signage; escape-route marking
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: Signage is the marking system; the terms describe the same visible route-identification feature.

### 77. assets/approved_terms/command-experience.png
- Términos: command experience; command endorsement
- Decisión: **SPLIT_REQUIRED**
- Motivo: Experience is accumulated service/time; endorsement is formal authorization/qualification.

### 78. assets/approved_terms/competency-matrix.png
- Términos: career progression; competency matrix
- Decisión: **SPLIT_REQUIRED**
- Motivo: Career progression is a pathway through roles/ranks; a competency matrix is a structured skills assessment grid.

### 79. assets/generated_batches/OEA_batch36_25_separadas/message-priority.png
- Términos: urgency message; message priority
- Decisión: **CONTEXTUAL_REVIEW**
- Motivo: Priority is a classification; an urgency message is a specific message category. Same communication scene only if urgency marking is explicit.

### 80. assets/generated_batches/recovered-batches-35-38/35-message-correction.jpg
- Términos: message correction; correction procedure
- Decisión: **SHARE_ACCEPTABLE**
- Motivo: The correction procedure is the process used to correct a message; a correction exchange illustrates both.

### 81. assets/generated_batches/OEA_batch35_25_separadas/final-status-update.png
- Términos: final status update; status update interval
- Decisión: **SPLIT_REQUIRED**
- Motivo: A final update is a particular report; an update interval is the time/frequency between reports.

## Siguiente paso

Priorizar la separación de los grupos SPLIT_REQUIRED, empezando por los conceptos operacionales y de seguridad (stop-work authority/operational delay/operational pause; alarm panel/steering gear alarm; wind gust/apparent wind; hydraulic power pack/accumulator; isolation tag/certificate; purchase order/work order). Después revisar visualmente los CONTEXTUAL_REVIEW. No declarar 880/880 ni exclusividad de imagen hasta reconciliar el manifiesto original y verificar cada ruta en la aplicación.

## Protección

Trabajo limitado a la rama de auditoría TEST. No se modificó `main`, no se borraron imágenes y no se cambiaron rutas de curso en esta revisión.
