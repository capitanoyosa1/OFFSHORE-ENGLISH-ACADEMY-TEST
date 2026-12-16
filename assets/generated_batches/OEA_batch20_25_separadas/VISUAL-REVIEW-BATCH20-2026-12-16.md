# OEA – revisión visual de la tanda 20

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 20.

## Criterio aplicado
Los encabezados bilingües son contenido didáctico y no deben recortarse. No eliminar numeración. Corregir solo el marco exterior cuando el texto queda cortado. Los diagramas, cantidades, conexiones y equipos requieren validación técnica antes de usarse para instrucción operacional.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. La tanda cubre backload/retorno, fluidos a granel, mangueras, manifiestos, sujeción de carga, descarga de cemento, contenedores offshore, bombeo y sondaje de tanques. La estética general es coherente con escenas offshore/mercantes.

### Candidatas visuales para conservar (sujetas a validación técnica)
- base-oil-tank.png
- brine-supply.png
- bulk-hose-coupling.png
- bulk-transfer.png
- cargo-rail.png
- cargo-rejection-notice.png
- cargo-securing-plan.png
- cement-discharge.png
- damaged-cargo-report.png
- deck-cargo-sequence.png
- deck-load-arrangement.png
- dry-bulk.png
- hose-watch.png
- liquid-mud.png
- loading-rate.png
- offloading-rate.png
- offshore-container.png
- potable-water-transfer.png
- pumping-capacity.png
- tank-sounding.png

### Rework visual / encuadre y texto
- backload-acceptance.png — encabezado superior queda demasiado pegado/cortado en el borde; reencuadrar sin perder el título.
- backload-inspection.png — título superior parcialmente cortado; corregir margen superior.
- cargo-quantity-record.png — título y numeración superiores quedan recortados/pegados al borde; reencuadrar.
- return-manifest.png — título superior parcialmente cortado; recuperar margen.
- returned-equipment-list.png — encabezado superior parcialmente cortado; recuperar margen.

## Validación técnica obligatoria antes de aprobación formativa
- base-oil-tank.png, brine-supply.png, liquid-mud.png, potable-water-transfer.png: confirmar identificación del fluido, segregación, rotulación, compatibilidad de líneas y prevención de contaminación; especialmente potable water.
- bulk-hose-coupling.png, bulk-transfer.png, hose-watch.png: verificar tipo de acople, compatibilidad, presión nominal, conexión/desconexión, bonding/earthing cuando aplique, comunicación y vigilancia conforme a procedimiento del buque/terminal.
- cement-discharge.png, dry-bulk.png, pumping-capacity.png, loading-rate.png, offloading-rate.png: unidades, equipos, presiones/caudales y sentido de flujo deben coincidir con sistema real; las gráficas no representan límites universales.
- cargo-rail.png: comprobar identificación y disposición de conexiones de cada producto; evitar riesgo de conexión cruzada.
- cargo-securing-plan.png, deck-cargo-sequence.png, deck-load-arrangement.png, offshore-container.png: verificar sujeción, distribución, secuencia, puntos de amarre, CSC/certificación y límites de cubierta.
- backload-acceptance.png, backload-inspection.png, cargo-rejection-notice.png, damaged-cargo-report.png, cargo-quantity-record.png, return-manifest.png, returned-equipment-list.png: validar criterios, campos, unidades y trazabilidad documental; los checks verdes son ejemplos, no aceptación automática.
- tank-sounding.png: verificar técnica segura de medición, equipo apropiado, atmósfera/precauciones y lectura; no usar como procedimiento completo por sí sola.

## Estado
- 25/25 inspeccionadas individualmente.
- 20 candidatas visuales sujetas a validación técnica.
- 5 requieren corrección de encuadre/margen superior.
- 0 aprobadas para uso operacional/formativo final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario —“Todas las que son candidatas hay que aprobarlas”— quedan **APROBADAS las 20 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

Esta aprobación aplica únicamente a los archivos incluidos en la lista “Candidatas visuales” de este informe. No aprueba las imágenes señaladas para rework/corrección, ni elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. No significa que estos archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.
