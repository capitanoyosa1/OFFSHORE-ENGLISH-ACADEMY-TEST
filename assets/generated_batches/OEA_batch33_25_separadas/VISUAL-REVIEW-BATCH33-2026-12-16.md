# OEA – revisión visual de la tanda 33

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 33.

## Criterio aplicado
No recortar títulos ni diagramas informativos. Corregir texto truncado, errores tipográficos, elementos parcialmente fuera de marco y rótulos que puedan inducir a prácticas inseguras. Las imágenes de izaje, aparejos, estabilidad, contaminación y navegación requieren validación técnica contra documentación aprobada y no constituyen procedimientos.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. Temas: cambio y sujeción de carga, datum cartográfico, grúas y límites de giro, cables y terminaciones, prevención de objetos caídos, parada de emergencia, plan de control de incendios, zonas de exclusión, inspección de aparejos, señales de izaje, Oil Record Book, equipos anticontaminación, posicionamiento y reportes de daños.

### Candidatas visuales para conservar, sujetas a validación técnica/didáctica
- cargo-shift.png
- crane-load-chart.png
- chart-datum.png
- container-lashing-bridge.png
- deck-cargo-securing-manual.png
- dropped-object-prevention.png
- emergency-shutdown.png
- fire-control-plan.png
- lifting-exclusion-zone.png
- lifting-gear-inspection-colour-code.png
- lifting-operation-toolbox-talk.png
- load-landing-area.png
- load-landing-signal.png
- no-go-area.png
- oil-record-book.png
- pollution-prevention-equipment.png
- position-fixing-method.png
- rigging-loft.png
- vessel-damage-report.png

### Rework visual / errores de texto, encuadre o integridad
- crane-slew-limit.png — el letrero dice “CRANG SLEW LIMIT” en vez de “CRANE SLEW LIMIT”; corregir el error tipográfico.
- crane-load-chart.png — la tabla de capacidad aparece vacía/sin valores y no enseña cómo leer una curva o tabla de carga; reconstruir como ejemplo didáctico claramente ficticio, legible y condicionado a radio, configuración, pluma y manual del fabricante.
- crane-wire-termination.png — la ilustración de terminación con clips requiere comprobar orientación, número, separación y montaje; no aprobar como guía de instalación sin redibujo técnico.
- emergency-response-party.png — título “Emergency Response Party” queda truncado a la derecha; reencuadrar sin perder la palabra completa.
- lifting-point-identification.png — el letrero inferior “LIFTING POINT” queda cortado por el borde inferior; recuperar el rótulo completo.
- rigging-arrangement-drawing.png — el dibujo de la carga/aparejo queda cortado por el borde inferior; recuperar toda la disposición y los puntos de conexión.
- shipboard-pollution-response-plan.png — título dentro del documento queda truncado (“PLAN” incompleto) y la parte inferior de la hoja no aparece; reencuadrar y mostrar portada completa.
- emergency-response-party.png, crane-slew-limit.png y shipboard-pollution-response-plan.png requieren además revisar la legibilidad de los rótulos, no solo el encuadre.

## Validación técnica obligatoria antes de aprobación formativa
- cargo-shift.png, container-lashing-bridge.png, deck-cargo-securing-manual.png: verificar distribución, aceleraciones, securing points, MSL, tensores, inspección y cálculo con Cargo Securing Manual aprobado; la imagen no permite validar capacidad ni configuración.
- crane-load-chart.png: la tabla debe ser ilustrativa y legible; capacidad depende de radio, configuración, pluma, reeving, viento y condiciones del fabricante. No usar celdas genéricas como límites reales.
- crane-slew-limit.png: corregir el texto “CRANG”; comprobar zona de giro, límites físicos, alarmas y exclusión con manual/procedimiento del equipo.
- crane-wire-termination.png: los clips, guardacabo, orientación y número/espaciado deben coincidir con fabricante y estándar aplicable; no enseñar la ilustración actual como instrucción de montaje.
- dropped-object-prevention.png, lifting-exclusion-zone.png, no-go-area.png: validar retención secundaria, inspección de herramientas, barreras y control de acceso; la señalización por sí sola no elimina el riesgo.
- emergency-response-party.png, emergency-shutdown.png, fire-control-plan.png: validar roles, ubicación y alcance del ESD, símbolos y plano con los planes vigentes del buque/instalación. No accionar ESD ni representar el plan como universal.
- lifting-gear-inspection-colour-code.png: los colores de inspección no son universales; deben corresponder al sistema de la compañía/sitio y a identificación, certificados, SWL y trazabilidad del aparejo.
- lifting-operation-toolbox-talk.png, lifting-point-identification.png, load-landing-area.png, load-landing-signal.png, rigging-arrangement-drawing.png, rigging-loft.png: comprobar competencia de señalero/rigger, SWL, ángulos, centro de gravedad, puntos certificados, radios, comunicación y zona de aterrizaje; dibujos genéricos no son planes de izaje.
- chart-datum.png, position-fixing-method.png: explicar datum, referencia de carta, GNSS/ECDIS y método de posición con exactitud; no presentar el dibujo como carta de navegación utilizable.
- oil-record-book.png: explicar que los registros deben ser exactos, contemporáneos y conformes a requisitos MARPOL/flag/company; no inventar entradas ni usar una ilustración como registro real.
- pollution-prevention-equipment.png, shipboard-pollution-response-plan.png: validar equipo, ubicación, inventario, notificación y respuesta con SOPEP/SMPEP y plan aprobado aplicable; no improvisar uso de absorbentes o bombas.
- vessel-damage-report.png: usar datos ficticios y mostrar reporte, evidencia, notificación y seguimiento; el formulario no sustituye evaluación estructural ni reporte formal.

## Estado
- 25/25 inspeccionadas individualmente.
- 19 candidatas visuales sujetas a validación técnica/didáctica.
- 7 requieren corrección visual, tipográfica o redibujo/validación adicional.
- 0 aprobadas para uso formativo final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario, quedan **APROBADAS las 19 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

La aprobación no incluye imágenes señaladas para rework/corrección y no elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. Tampoco significa que los archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.


## Addendum — conciliación de crane-load-chart.png (16 Dec 2026)

La comparación con los 25 PNG encontró crane-load-chart.png fuera de las listas de candidatas y rework. Se inspeccionó el original: el título está completo, el diagrama de grúa y la cuadrícula vacía son legibles y no se muestran capacidades, radios ni valores operativos concretos. Se incorpora como candidata visual aprobada para conservación, con la condición de que cualquier versión didáctica lleve una indicación visible de “ILLUSTRATIVE ONLY” y nunca se use como tabla de carga real. La capacidad depende de la configuración, radio, pluma, reeving, condiciones y tabla del fabricante.

**Balance corregido: 19 candidatas aprobadas + 6 pendientes visuales = 25 PNG.** Los originales permanecen intactos.


## Addendum — conciliación de archivos (16 Dec 2026)

Se eliminó la repetición de emergency-response-party.png en la lista de rework. crane-load-chart.png no estaba clasificada: el PNG original muestra una tabla sin valores ni leyenda de lectura, por lo que se añade a REWORK y no se aprueba como recurso explicativo. Balance final: 18 candidatas + 7 pendientes = 25 PNG.
