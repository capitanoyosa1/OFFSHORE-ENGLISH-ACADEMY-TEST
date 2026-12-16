# OEA – revisión visual de la tanda 18

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 18.

## Criterio aplicado
No recortar títulos ni traducciones. Los encabezados y datos son parte del material didáctico. Señalar texto cortado y restos de tarjetas vecinas para corregir el encuadre exterior. Las cifras y diagramas de DP/navegación son ilustrativos hasta validación con manuales y procedimientos aprobados.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. La colección cubre AIS/ARPA, CPA/TCPA, COG/SOG, XTE, set and drift, wheel-over, radar overlay, safety contour, referencias de posición, modos DP, alarmas, generadores y propulsores.

### Candidatas visuales para conservar (sujetas a validación técnica)
- ais-target.png
- arpa-vector.png
- cpa-limit.png
- dp-annual-trials.png
- dp-operating-mode.png
- generator-load-sharing.png
- parallel-indexing.png
- position-keeping-capability.png
- power-reserve-margin.png
- radar-overlay.png
- safety-contour.png
- set-and-drift.png
- speed-over-ground.png
- tcpa-limit.png
- thruster-response-time.png

### Rework de composición / texto cortado
- course-over-ground.png — el encabezado queda cortado por el borde derecho.
- cross-track-error.png — el título/traducción queda demasiado pegado al borde derecho; revisar encuadre.
- dp-alert-consequence.png — encabezado y parte de la traducción cortados a la derecha; corregir.
- failure-mode-effect-analysis.png — título inglés/español cortado a la derecha; corregir.
- operational-capability.png — encabezado derecho cortado y lista inferior parcialmente fuera del cuadro; rehacer encuadre.
- position-reference-coverage.png — encabezado cortado a la derecha; corregir.
- reference-disagreement.png — título inglés/español cortado a la derecha; corregir.
- reference-sensor-status.png — título cortado a la derecha y contenido inferior no completamente visible; corregir.
- thruster-feedback-signal.png — título cortado a la derecha; corregir.
- thruster-response-time.png — título cortado a la derecha y gráfico/eje inferior parcialmente fuera de cuadro; corregir.
- wheel-over-position.png — título/traducción cortados a la derecha; corregir.

## Validación técnica obligatoria antes de aprobación formativa
- ais-target.png, arpa-vector.png, radar-overlay.png: confirmar simbología, orientación y lectura radar/ARPA/AIS.
- cpa-limit.png y tcpa-limit.png: no enseñar los límites mostrados como valores universales; dependen de evaluación de riesgo y órdenes/procedimientos.
- course-over-ground.png, speed-over-ground.png, set-and-drift.png, cross-track-error.png, wheel-over-position.png, parallel-indexing.png: revisar vectores, unidades, nomenclatura y representación con material de navegación aprobado.
- dp-operating-mode.png, dp-annual-trials.png, dp-alert-consequence.png, failure-mode-effect-analysis.png, operational-capability.png, position-keeping-capability.png: validar modos, consecuencias, pruebas y criterios conforme a IMCA/IMO y FMEA específica de la unidad.
- position-reference-coverage.png, reference-disagreement.png, reference-sensor-status.png: comprobar independencia, cobertura y lógica de sensores; no inferir que estados verdes o combinaciones genéricas garantizan capacidad DP.
- generator-load-sharing.png, power-reserve-margin.png, thruster-feedback-signal.png, thruster-response-time.png: validar valores, unidades, lógica y límites contra manuales del fabricante y PMS/DP de la unidad.
- safety-contour.png: comprobar que la carta/contorno y la simbología sean adecuados; no usar como carta de navegación real.

## Estado
- 25/25 inspeccionadas individualmente.
- 14 candidatas visuales sujetas a validación técnica.
- 11 requieren corrección de composición/encuadre.
- 0 aprobadas para uso operacional/formativo final.
- 0 imágenes originales modificadas.
- Títulos y traducciones se conservan; no se hace recorte masivo.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario —“Todas las que son candidatas hay que aprobarlas”— quedan **APROBADAS las 14 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

Esta aprobación aplica únicamente a los archivos incluidos en la lista “Candidatas visuales” de este informe. No aprueba las imágenes señaladas para rework/corrección, ni elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. No significa que estos archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.
