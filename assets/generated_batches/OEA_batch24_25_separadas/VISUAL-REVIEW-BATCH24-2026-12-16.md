# OEA – revisión visual de la tanda 24

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 24.

## Criterio aplicado
Los encabezados bilingües no se recortan. Se identifican bordes con texto/filas incompletas y franjas residuales de otras tarjetas. La apariencia no demuestra que un equipo de seguridad esté certificado, vigente o correctamente mantenido.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. Temas: equipos de salvamento, dispositivos de localización, extintores, iluminación, rutas de escape, inspecciones, registros, instalaciones de desembarque y transferencia de personal.

### Candidatas visuales para conservar, sujetas a validación técnica
- boarding-assistance-team.png
- breathing-air-cylinder.png
- crew-boat-fendering.png
- emergency-lighting.png
- epirb-battery.png
- escape-route-marking.png
- extinguisher-pressure-indicator.png
- fire-door-seal.png
- hydrostatic-release-unit.png
- hydrostatic-test.png
- lifeboat-engine.png
- liferaft-painter.png
- muster-station-sign.png
- release-hook.png
- rescue-boat.png
- sart-battery.png
- transfer-station-keeping.png

### Rework visual / encuadre y contenido incompleto
- equipment-service-interval.png — título inglés cortado a la derecha; tabla con fechas futuras de ejemplo, deben quedar claramente marcadas como datos ficticios.
- extinguisher-service-tag.png — se ve franja residual superior y etiqueta de servicio con fechas de ejemplo; limpiar borde y rotular los datos como ejemplo.
- inspection-finding.png — tabla inferior/derecha queda parcialmente tapada/cortada; recuperar todas las filas y estados.
- landing-facility-status.png — tabla de estado inferior queda cortada; mostrar todas las filas o reducir el contenido.
- passenger-accommodation-limit.png — el número “50 PERSONS” parece un límite real; indicar claramente “example only” o reemplazar por valor no prescriptivo.
- passenger-transfer-manifest.png — título inglés/traducción cortados a la derecha; reencuadrar.
- personnel-transfer-record.png — título en inglés cortado a la derecha; además contiene nombres, compañía, fecha y hora ficticios que deben rotularse como ejemplo y no como registro real.
- transfer-risk-assessment.png — título y filas inferiores cortadas; completar tabla y aclarar que la matriz es un ejemplo no operacional.

## Validación técnica obligatoria antes de aprobación formativa
- breathing-air-cylinder.png: la presión indicada (300 bar) solo puede mantenerse si corresponde al cilindro/servicio mostrado; validar gas, presión de trabajo, marcado, inspección y compatibilidad del equipo respiratorio.
- epirb-battery.png y sart-battery.png: validar química, tensión, batería aprobada, fecha de caducidad, sustitución y compatibilidad exacta del modelo. No enseñar valores genéricos como especificación universal.
- extinguisher-pressure-indicator.png: zonas/lectura del manómetro deben corresponder al tipo de extintor y fabricante; no inferir que cualquier aguja en verde demuestra aptitud completa.
- extinguisher-service-tag.png y equipment-service-interval.png: frecuencias/fechas de servicio dependen del equipo, fabricante, bandera, clase y plan de mantenimiento; datos de ejemplo deben identificarse como ficticios.
- fire-door-seal.png, emergency-lighting.png, escape-route-marking.png, muster-station-sign.png: validar señalización, estado de puertas, autonomía/iluminancia y rutas conforme al plan aprobado del buque.
- hydrostatic-release-unit.png, hydrostatic-test.png, liferaft-painter.png, release-hook.png, lifeboat-engine.png, rescue-boat.png: validar identificación, instalación, liberación, pruebas, mantenimiento y configuración con manuales y certificados del equipo.
- passenger-accommodation-limit.png, passenger-transfer-manifest.png, personnel-transfer-record.png: límites y registros deben proceder del certificado, capacidad aprobada y procedimiento real; datos personales del ejemplo deben ser ficticios y claramente marcados.
- landing-facility-status.png, transfer-station-keeping.png, crew-boat-fendering.png, boarding-assistance-team.png: comprobar acceso, defensas, posicionamiento, evaluación de riesgos y método de transferencia aprobado.
- transfer-risk-assessment.png: la matriz genérica no sustituye evaluación dinámica específica de sitio, clima, embarcación, equipo y personas.

## Estado
- 25/25 inspeccionadas individualmente.
- 17 candidatas visuales sujetas a validación técnica.
- 8 requieren corrección de encuadre, integridad de tabla o aclaración de datos de ejemplo.
- 0 aprobadas para uso operacional/formativo final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario —“Todas las que son candidatas hay que aprobarlas”— quedan **APROBADAS las 17 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

Esta aprobación aplica únicamente a los archivos incluidos en la lista “Candidatas visuales” de este informe. No aprueba las imágenes señaladas para rework/corrección, ni elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. No significa que estos archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.
