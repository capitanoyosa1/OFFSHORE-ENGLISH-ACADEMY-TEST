# OEA — revisión y disposición de tandas 13–14
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15
Fuente: `docs/OEA-IMAGE-QA-INDIVIDUAL-643-2026-12-15.csv` y assets conservados en `assets/generated_batches/`.

## Criterio aplicado
Se respeta el estándar visual acordado para OEA: ilustración de escena marítima semirrealista anime, entorno de marina mercante/offshore, sin apariencia de infografía/cómic con títulos incrustados. Una imagen marcada como `NEEDS SUBJECT-MATTER CHECK` no se aprueba para enseñanza técnica hasta contrastar la representación con referencias marítimas fiables. Una candidata real se aprueba para conservación/uso didáctico preliminar por instrucción del usuario; esto no equivale a certificación operacional ni a integración en producción.

La hoja QA disponible registra revisión por contact sheet, con validación técnica a resolución completa pendiente. Por eso esta disposición no certifica detalle técnico, legibilidad fina ni corrección operacional.

## Tanda 13 — 25 imágenes
Resultado del registro: 22 REWORK, 3 NEEDS SUBJECT-MATTER CHECK, 0 APPROVE.

### REWORK (22)
- abandon-ship-signal.png
- alarm-panel.png
- all-stations-call.png
- announcement-script.png
- assembly-count.png
- assembly-station.png
- crew-accountability.png
- deck-loudspeaker.png
- emergency-announcement.png
- evacuation-route.png
- general-emergency-alarm.png
- muster-list.png
- muster-point.png
- pa-system.png
- passenger-briefing.png
- public-address-circuit.png
- restricted-deck-access.png
- roll-call-sheet.png
- safety-announcement.png
- shelter-area.png
- station-bill.png
- technical-submittal.png

Motivo registrado: diseño tipo infografía/cómic con títulos o texto embebido; no cumple el estilo de escena semirrealista anime solicitado. Acción: recrear/rediseñar, conservando los originales como referencia hasta reemplazo.

### NEEDS SUBJECT-MATTER CHECK (3)
- heavy-weather-precautions.png
- lifeboat-station.png
- weather-warning.png

Motivo registrado: el contenido técnico/operacional necesita contraste con referencias marítimas; además, el estilo actual no cumple el estándar visual y contiene etiquetas. Acción: no aprobar para enseñanza técnica; validar concepto y rediseñar.

**Aprobadas en tanda 13: 0.** No hay archivos en estado candidato/APPROVE en la hoja fuente; por tanto no se fuerza ninguna aprobación.

## Tanda 14 — 25 imágenes
Resultado del registro: 19 REWORK, 6 NEEDS SUBJECT-MATTER CHECK, 0 APPROVE.

### REWORK (19)
- announcement-log.png
- branch-pipe-nozzle.png
- designated-assembly-point.png
- emergency-broadcast.png
- emergency-escape-route.png
- emergency-team-leader.png
- handrail.png
- lifebuoy-self-igniting-light.png
- lifebuoy-smoke-signal.png
- lookout-bearing.png
- man-overboard-alert.png
- man-overboard-marker.png
- mobility-assistance.png
- muster-report.png
- pa-amplifier.png
- pa-override-switch.png
- public-address-repetition.png
- restricted-passageway.png
- smoke-affected-space.png

Motivo registrado: diseño tipo infografía/cómic con títulos o texto embebido; no cumple el estilo de escena semirrealista anime solicitado. Acción: recrear/rediseñar, conservando los originales como referencia hasta reemplazo.

### NEEDS SUBJECT-MATTER CHECK (6)
- emergency-fire-pump.png
- fire-boundary.png
- fire-hose-coupling.png
- fire-main-photo.png
- hydrant-valve.png
- weather-related-cancellation.png

Motivo registrado: el contenido técnico/operacional necesita contraste con referencias marítimas; además, el estilo actual no cumple el estándar visual y contiene etiquetas. Acción: no aprobar para enseñanza técnica; validar concepto y rediseñar.

**Aprobadas en tanda 14: 0.** No hay archivos en estado candidato/APPROVE en la hoja fuente; por tanto no se fuerza ninguna aprobación.

## Resultado conjunto
| Estado | Tanda 13 | Tanda 14 | Total |
|---|---:|---:|---:|
| REWORK | 22 | 19 | 41 |
| NEEDS SUBJECT-MATTER CHECK | 3 | 6 | 9 |
| APPROVE | 0 | 0 | 0 |
| Total | 25 | 25 | 50 |

## Decisión de uso
- No integrar estas 50 imágenes en la app ni mapearlas como recursos finales.
- Mantener los originales en las carpetas `generated_batches` como referencias, sin borrarlos.
- Recrear primero los 41 REWORK con escenas claras y sin texto incrustado.
- Resolver los 9 checks técnicos con referencias oficiales/manuales aplicables y revisión SME antes de diseñar su reemplazo.
- Al terminar el rediseño, revisar legibilidad, resolución, encuadre, correspondencia con el término, ausencia de duplicados y visualización real en Android/iOS.

## Aprobación del usuario
La instrucción “todas las que son candidatas hay que aprobarlas” se aplica a imágenes que realmente estén clasificadas como candidatas. En estas dos tandas, el registro fuente no contiene ninguna candidata aprobable: contiene 41 REWORK y 9 checks técnicos. No se reclasifican artificialmente como aprobadas.
