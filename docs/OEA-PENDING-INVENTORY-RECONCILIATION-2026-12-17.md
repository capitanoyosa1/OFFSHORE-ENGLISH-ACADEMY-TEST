# OEA — conciliación operativa de pendientes del inventario visual
Fecha: 2026-12-17
Rama: `image-inventory-audit-2026-12-15`

## Resultado comprobado en los archivos actuales
- Inventario QA: 643 imágenes.
- Registro maestro aprobado: 451 filas de recursos.
- Diferencia aritmética pendiente: **192 imágenes**.
- Tandas 35–38: 30 archivos nuevos verificados en `recovered-batches-35-38/`, con 30 referencias actualizadas en el mapa visual y 30 filas añadidas al registro maestro. Las cuatro recuperaciones de tanda 37 ya estaban aprobadas previamente. Por tanto, no se deben volver a sumar como pendientes.
- Tandas 13–14: 50 pendientes documentadas (41 REWORK + 9 NEEDS SUBJECT-MATTER CHECK). Las nueve imágenes de revisión técnica ya están incluidas dentro de esas 50; no son una cola adicional.
- Tandas 15–34: las colas de corrección y los informes por tanda enumeran 143 casos pendientes (incluida la tanda 34).

## Desglose operativo provisional
| Grupo | Pendientes documentadas | Disposición |
|---|---:|---|
| Tandas 13–14 | 50 | 41 rehacer/corregir; 9 revisión de materia/SME |
| Tandas 15–34 | 143 | Corrección visual, rediseño, contenido o validación específica |
| Tandas 35–38 | 0 | Las 30 imágenes del paquete ya están integradas; las cuatro recuperaciones previas ya estaban aprobadas |
| **Suma de colas documentadas** | **193** | |

## Discrepancia que no debe ocultarse
La suma de las colas detalladas (193) excede por una imagen el saldo aritmético del registro (192). Los documentos de tanda 19, 25, 26, 28 y 29 ya señalaban discrepancias de enumeración/solapamiento. La documentación actual no permite identificar con evidencia cuál es el registro duplicado o la fila que debe excluirse. No se elimina ni se aprueba ningún archivo por inferencia.

Por tanto, el número de pendientes del inventario queda fijado provisionalmente en **192 por diferencia de registros**, con **193 menciones/casos en las colas** y **una discrepancia de conciliación pendiente de resolver por nombre de archivo**. No es correcto repartir todavía las 192 en cantidades finales de “aprobar”, “retocar” y “rehacer” sin cerrar ese cruce individual.

## Próximo paso requerido
Cruzar por nombre de archivo las colas de tandas 15–34 con el QA register de 643 filas y el registro aprobado de 451 filas; identificar el solapamiento exacto, asignar una única disposición por archivo y publicar el conteo final de:
1. Aprobables sin cambios.
2. Recuperables con retoque.
3. Rehacer/rediseñar.
4. Revisión SME/técnica.

## Protección
- Se conservaron los originales.
- No se modificó `main`.
- Este informe no cambia el mapa visual ni aprueba nuevos recursos.


## Addendum — cruce nominal contra QA y registro aprobado
Fecha: 2026-12-17

Se extrajeron los nombres de archivo de las colas de revisión y se compararon contra el registro aprobado de 451 recursos y el QA register de 643 entradas.

### Hallazgos confirmados
- Las colas contienen menciones contextuales que no son disposiciones REWORK. Ocho nombres mencionados en notas de cautela aparecen ya en el registro aprobado: `cargo-rejection-notice.png`, `close-out-evidence.png`, `watch-rotation.png`, `watch-relief.png`, `crew-development-plan.png`, `near-miss-report.png`, `supplier-quotation.png` y `system-pressure-gauge.png`. Deben excluirse de cualquier suma automática de pendientes y revisarse solo si existe una decisión explícita posterior que los reabra.
- Hay repeticiones de nombres entre informes por referencias cruzadas, no ocho ni catorce archivos adicionales: `heavy-weather-precautions.png`, `lifeboat-station.png`, `weather-warning.png`, `emergency-fire-pump.png`, `fire-boundary.png`, `fire-hose-coupling.png`, `fire-main-photo.png`, `hydrant-valve.png`, `weather-related-cancellation.png`, `backload-acceptance.png`, `backload-inspection.png`, `cargo-quantity-record.png`, `off-duty-period.png` y `service-provider-report.png`.
- La búsqueda nominal no encuentra nombres de las colas fuera del QA register. Sin embargo, las 30 imágenes JPG de tandas 35–38 reemplazan visualmente 30 originales PNG y deben reconciliarse por correspondencia de concepto, no por coincidencia literal del nombre.

### Por qué no se publica todavía un reparto definitivo de 192
El QA register conserva los nombres originales PNG y el registro aprobado mezcla rutas/nombres finales, incluyendo JPG derivados de 35–38. Además, varios informes de tandas 19, 25, 26, 28 y 29 ya documentan conteos y listados que no coinciden exactamente. Una resta por filas o una extracción automática de cualquier mención de `.png` puede contar notas técnicas, referencias cruzadas o archivos ya aprobados como si fueran reworks.

Por tanto, se corrige el criterio de conteo: una imagen solo contará como pendiente si su archivo/concepto no figura aprobado y existe una disposición explícita de corrección o SME. Las menciones de contexto y los originales sustituidos por JPG aprobados no se cuentan como pendientes adicionales.

### Estado después del cruce
- **8 menciones falsas de pendiente identificadas**: ya están en el registro aprobado.
- **14 nombres repetidos identificados** entre informes: requieren una sola fila por concepto.
- **30 derivados JPG de tandas 35–38**: ya integrados y aprobados didácticamente; no se vuelven a contar.
- **Saldo exacto por disposición (aprobar sin cambios / retoque / rehacer / SME)**: todavía no se puede certificar con los CSV actuales porque no existe un identificador estable que relacione cada JPG derivado con su PNG original y algunas colas tienen contradicciones internas. No se asignan categorías por inferencia.

### Corrección del informe anterior
La cifra de 193 se debe leer como suma provisional de menciones/casos de cola, no como 193 archivos únicos pendientes. El saldo aritmético de 192 tampoco es suficiente para repartir categorías hasta normalizar las relaciones entre originales, derivados y decisiones por nombre de archivo. Se conserva la rama TEST y no se toca `main`.


## Addendum — normalización individual de la tanda 34 (2026-12-17)

Se creó `docs/OEA-BATCH34-NORMALIZED-DISPOSITION-2026-12-17.csv` con una fila por cada uno de los 25 archivos del lote, usando la clasificación corregida del informe visual y contrastándola con el registro maestro.

- 14 archivos quedan como `APPROVED_CANDIDATE`; los 14 aparecen en el registro maestro de aprobados.
- 11 archivos quedan como `REWORK_PENDING`: `bridge-watch-handover-checklist.png`, `distress-call.png`, `echo-sounder-alarm-setting.png`, `navigation-light-configuration.png`, `navigational-equipment-status.png`, `pilot-card.png`, `position-sensor-integrity.png`, `route-validation.png`, `safety-message.png`, `urgency-message.png` y `vessel-particulars.png`.
- Se resolvió la clasificación duplicada de `vessel-particulars.png` y se asignó `route-validation.png` a rework. El lote queda 25/25 clasificado sin solapamientos.

## Control de versiones posteriores y saldo

El registro maestro actual contiene 451 recursos aprobados. Incluye 93 filas de las tandas 35–38, no solo los 30 JPG del paquete recuperado más reciente; por ello no se puede usar “30 integrados” como sinónimo de “todas las imágenes de 35–38 resueltas”. Los informes históricos de 35–38 contienen estados distintos (34 pendientes iniciales, luego 29 aceptadas/1 rediseño y finalmente paquete de 30 JPG integrado). La evidencia más reciente confirma 30 JPG nuevos enlazados al mapa y workflow de publicación exitoso, pero no resuelve por sí sola la correspondencia de cada uno de los 34 originales pendientes descritos en el informe anterior. Se evita contar los originales y derivados dos veces.

La conciliación general queda así:
- 643 registros del inventario QA.
- 451 recursos en el registro maestro aprobado.
- 192 de diferencia aritmética.
- 193 casos/menciones provisionales en las colas antiguas, no equivalentes a 193 archivos únicos.
- Tanda 34: 14 aprobadas y 11 pendientes, con ledger individual creado.
- La cifra final por disposición de todo el inventario sigue abierta hasta cerrar el cruce de cada fila QA con la decisión final, especialmente tandas 19, 25, 26, 28, 29 y 35–38. No se atribuye aprobación automática a las filas del QA inicial.

## Límite de esta pasada

La normalización de tanda 34 sí quedó escrita y subida a la rama TEST. No se ha creado todavía un ledger integral de 643 filas porque el QA inicial registra screening de contact sheet y no puede convertirse mecánicamente en disposición final sin incorporar decisiones posteriores por tanda. Los originales siguen conservados y `main` permanece intacta.


## Addendum — normalización individual de tandas 19 y 25–29 (2026-12-17)

Se creó `docs/OEA-BATCHES-19-29-NORMALIZED-DISPOSITION-2026-12-17.csv`, con 150 filas, una por archivo, y una sola disposición por imagen:

| Tanda | Aprobadas | Rework | Retenidas sin decisión | Total |
|---|---:|---:|---:|---:|
| 19 | 19 | 4 | 2 | 25 |
| 25 | 15 | 8 | 2 | 25 |
| 26 | 13 | 10 | 2 | 25 |
| 27 | 16 | 9 | 0 | 25 |
| 28 | 16 | 9 | 0 | 25 |
| 29 | 20 | 5 | 0 | 25 |
| **Total** | **99** | **45** | **6** | **150** |

### Discrepancias resueltas

- **Tanda 19:** los cuatro reworks son `engine-readiness-status.png`, `fog-lookout-sector.png`, `pilot-boarding-speed.png` y `position-cross-check.png`. `squat-effect.png` y `sound-signal-interval.png` quedan retenidas como HOLD por las cautelas de contenido del informe; no se cuentan como aprobadas ni como rework visual.
- **Tanda 25:** los ocho reworks están enumerados en la cola. `class-recommendation.png` y `service-due-date.png` quedan HOLD porque requieren aclaración/etiquetado didáctico antes de aprobarse.
- **Tanda 26:** los diez reworks enumerados permanecen pendientes. `inspection-close-out.png` y `rest-hour-record.png` quedan HOLD: existen en el lote pero no tienen una disposición aprobada clara en la cola.
- **Tanda 28:** se identificó el noveno archivo que faltaba en la lista original: `command-experience.png`. La cola se normaliza a nueve reworks y 16 aprobadas.
- **Tanda 29:** el inventario de carpeta confirma cinco reworks, no cuatro. Se incluyen `accountability.png`, `crew-development-plan.png`, `management-of-change.png`, `risk-assessment-matrix.png` y `near-miss-report.png`.

### Corrección del registro aprobado y del mapa

Dos archivos de tanda 29 estaban indebidamente presentes en el registro maestro como aprobados pese a estar expresamente en la cola de rework: `near-miss-report.png` y `crew-development-plan.png` (este último estaba etiquetado como batch 30 aunque su ruta física pertenece a batch 29). Se retiraron del registro de aprobados y sus términos se retiraron del conjunto `APPROVED_VISUAL_TERMS` del mapa. Los originales y las rutas de referencia se conservaron; el código ya no los trata como visuales aprobados. No se modificó `main`.

### Balance actualizado

- QA inicial: 643 registros.
- Registro maestro aprobado después de la corrección: **449 recursos**.
- Diferencia aritmética actual: **194 no aprobados**.
- Ledger de tandas 19 y 25–29: 99 aprobadas, 45 rework y 6 HOLD, en 150 archivos.
- Tanda 34 ya dispone de su ledger independiente de 25 archivos (14 aprobadas y 11 rework).

La cifra anterior de 451 aprobados / 192 pendientes queda sustituida por 449 / 194 tras corregir los dos falsos aprobados de tanda 29. Esto resuelve el conflicto documental de esos dos nombres, pero **no certifica todavía el reparto de los 194 restantes**: falta aplicar el mismo cruce a todas las demás tandas y revisar los estados históricos/derivados de 35–38. Los 6 HOLD no se han forzado a aprobación ni a rework visual.
