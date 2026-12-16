# OEA – revisión visual de la tanda 19

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 19.

## Criterio
No eliminar encabezados ni numeración. No recortar texto útil. Distinguir presentación visual de validez operacional. Las cifras de navegación, meteorología, UKC, señales y límites no se validan por apariencia.

## Resultado visual
25/25 archivos abiertos e inspeccionados. La tanda cubre meteorología, pilotaje, navegación en visibilidad reducida, VTS, UKC/squat, señales acústicas, tráfico, intercambio práctico con práctico y recursos del puente.

### Candidatas visuales para conservar, sujetas a revisión técnica
- apparent-wind.png
- backload-list.png
- barometric-tendency.png
- blind-pilotage.png
- bridge-resource-allocation.png
- challenge-response-protocol.png
- deck-cargo-manifest.png
- fairway-speed.png
- master-pilot-exchange.png
- navigational-warning-update.png
- radar-range-scale.png
- shallow-contour.png
- swell-direction.png
- traffic-separation-zone.png
- under-keel-clearance.png
- visibility-range.png
- vts-reporting-point.png
- weather-routing-advice.png
- wheel-order.png

### Rework / corrección visual
- engine-readiness-status.png — la lista de estados queda cortada por el borde inferior; reencuadrar para que se vean todos los estados y no se confunda el estado seleccionado.
- fog-lookout-sector.png — representación de sectores simétricos requiere aclarar si 060° es amplitud de cada sector o marcación; revisar diseño/rotulado para evitar ambigüedad.
- pilot-boarding-speed.png — el embarque se muestra con escala de práctico entre embarcación y buque; comprobar que el conjunto de escala/transferencia se vea completo y seguro antes de conservar.
- position-cross-check.png — muestra dos posiciones separadas y aun así declara “CONSISTENT”; revisar cálculo/valores y corregir la lógica didáctica antes de conservar.
- pilot-boarding-speed.png se mantiene en rework técnico/visual hasta que la transferencia sea inequívocamente segura.

### Validación técnica obligatoria antes de aprobación formativa
- apparent-wind.png: confirmar diferencia entre viento aparente/verdadero, convención de dirección y unidades.
- barometric-tendency.png y weather-routing-advice.png: validar tendencia, simbología y lectura meteorológica; no usar valores genéricos como pronóstico operativo.
- blind-pilotage.png, fog-lookout-sector.png, visibility-range.png, radar-range-scale.png: validar vigilancia, sectores, alcance y procedimientos de visibilidad restringida.
- challenge-response-protocol.png, wheel-order.png, master-pilot-exchange.png, bridge-resource-allocation.png: verificar frases SMCP/órdenes al timón, closed-loop communication y contenido del intercambio Master-Pilot.
- deck-cargo-manifest.png y backload-list.png: revisar coherencia de cantidades, descripciones y manifiesto.
- fairway-speed.png, shallow-contour.png, squat-effect.png, under-keel-clearance.png: valores y conceptos dependen de buque, canal, velocidad, densidad, calado, marea y procedimiento; no convertirlos en límites universales.
- sound-signal-interval.png: el valor fijo “2 min” no debe enseñarse como regla universal; intervalos y señales dependen de COLREG, tipo/estado del buque y circunstancias.
- traffic-separation-zone.png, vts-reporting-point.png, navigational-warning-update.png: comprobar simbología cartográfica y que cualquier ruta/punto sea claramente ilustrativo, no una carta real.
- position-cross-check.png: discrepancia de coordenadas frente a la etiqueta “CONSISTENT” requiere recalcular y corregir; no usar hasta resolver.
- engine-readiness-status.png: validar estados y secuencia con el procedimiento real de planta propulsora.

## Estado
- 25/25 inspeccionadas individualmente.
- 19 candidatas visuales sujetas a validación técnica.
- 5 entradas requieren revisión/corrección señalada (engine-readiness-status, fog-lookout-sector, pilot-boarding-speed, position-cross-check; pilot-boarding-speed también requiere validación de seguridad). No hay aprobación final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario —“Todas las que son candidatas hay que aprobarlas”— quedan **APROBADAS las 19 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

Esta aprobación aplica únicamente a los archivos incluidos en la lista “Candidatas visuales” de este informe. No aprueba las imágenes señaladas para rework/corrección, ni elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. No significa que estos archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.


## Addendum — conciliación de las 25 imágenes pendientes (16 Dec 2026)

La comparación del informe con los 25 PNG reales de la carpeta identificó dos archivos que no estaban incluidos ni en la lista de candidatas ni en la lista de rework. Se inspeccionaron directamente los originales a resolución completa:

| Archivo | Hallazgo | Disposición |
|---|---|---|
| sound-signal-interval.png | Muestra un intervalo fijo de “2 min”. No debe enseñarse como regla universal; el contexto depende de COLREG, tipo/estado del buque y circunstancias. | REWORK: retirar el valor fijo o contextualizarlo inequívocamente como ejemplo no normativo y verificar el contenido. |
| squat-effect.png | La ilustración comunica visualmente el concepto, pero muestra el nombre “SAAVEDRA TIDE”, lo que puede atribuir la representación genérica a un buque concreto sin referencia auténtica. | HOLD / REWORK: eliminar el nombre identificable o marcarlo claramente como ilustración genérica antes de aprobar. |

La revisión visual directa confirma seis pendientes en total: engine-readiness-status.png, fog-lookout-sector.png, pilot-boarding-speed.png, position-cross-check.png, sound-signal-interval.png y squat-effect.png. Los cuatro primeros mantienen los defectos ya descritos en el informe: contenido cortado, ambigüedad de sectores, transferencia de práctico que requiere comprobación de seguridad y posiciones incompatibles etiquetadas como “CONSISTENT”.

**Resultado conciliado de la tanda 19: 19 candidatas aprobadas para conservación + 6 pendientes identificados = 25 PNG.** No se añade ninguna aprobación nueva. Los seis originales se conservan y no se integran como material final hasta resolver sus observaciones.
