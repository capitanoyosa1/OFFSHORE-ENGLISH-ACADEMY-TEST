# OEA – revisión visual de la tanda 31

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 31.

## Criterio aplicado
No recortar títulos ni contenido didáctico. Señalar texto o formularios cortados, franjas residuales y datos de contacto/identificadores que puedan parecer reales. Las imágenes de aislamiento, presión, hidráulica y transferencia no sustituyen procedimientos, manuales ni permisos de trabajo.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. Temas: reportes diarios, correo y cotizaciones, aislamiento de equipos, reparación y pruebas, ETA/ETD, hidráulica, válvulas, planificación de mantenimiento, logística offshore, repuestos y solicitudes técnicas.

### Candidatas visuales para conservar, sujetas a validación técnica/didáctica
- estimated-time-of-arrival.png
- estimated-time-of-departure.png
- hydraulic-fluid-leak.png
- hydraulic-pressure-transducer.png
- hydraulic-system.png
- marine-service-pump.png
- marine-workshop.png
- offshore-logistics.png
- spare-part-component.png
- spare-stock-availability.png
- technical-supply-request.png
- shore-based-operations-office.png
- equipment-repair.png
- equipment-test.png
- industrial-isolation-valve.png
- ship-supply-delivery.png

### Rework visual / texto, encuadre o datos
- supplier-quotation.png — tabla inferior de descripción/precio incompleta; ampliar el formulario y rotular precios como ficticios.
- system-pressure-gauge.png — escala y aguja no permiten inferir rango de operación; añadir especificación de ejemplo/unidades y evitar usar como valor de referencia universal.
- daily-vessel-report.png — parte inferior del reporte queda cortada; recuperar todas las filas/campos.
- email-attachment.png — franja residual de otra tarjeta en el borde superior; la dirección supplier@marine.com parece un correo real, sustituir por dirección reservada de ejemplo (supplier@example.com).
- equipment-isolation.png — la etiqueta “DO NOT OPERATE / EQUIPMENT ISOLATED” queda parcialmente fuera del marco; mostrar el texto completo.
- equipment-service-report.png — parte inferior del formulario y campos de observaciones quedan cortados; recuperar la hoja completa.
- maintenance-delivery-schedule.png — filas inferiores de la tabla quedan fuera del marco; recuperar actividad, plan y estado completos.
- shore-office-approval.png — el globo “APPROVAL CONFIRMED” puede sugerir autorización efectiva; rotular como ejemplo y mostrar claramente quién autoriza/qué se aprueba.
- supplier-follow-up.png — franja residual superior y dirección supplier@marine.com no reservada para ejemplos; sustituir por supplier@example.com.

## Validación técnica y didáctica obligatoria
- equipment-isolation.png, industrial-isolation-valve.png: comprobar aislamiento de todas las fuentes de energía, identificación, bloqueo personal, etiquetado, verificación de energía cero y control de llaves conforme al procedimiento LOTO de la unidad. Una etiqueta por sí sola no demuestra aislamiento.
- hydraulic-fluid-leak.png, hydraulic-system.png, hydraulic-pressure-transducer.png, system-pressure-gauge.png, marine-service-pump.png: validar presión, unidades, fluido, rango del sensor/manómetro, conexión y límites con manual del fabricante. Una fuga hidráulica puede implicar riesgo de inyección; no sugerir inspección manual con la mano ni intervención presurizada.
- equipment-repair.png, equipment-test.png, equipment-service-report.png: confirmar competencia, permiso, aislamiento, pruebas, restitución y aceptación autorizada. No declarar equipo apto solo por “test” visual.
- daily-vessel-report.png: los checks y el nombre del buque deben ser ficticios; revisar que las categorías correspondan al formato de reporte real.
- estimated-time-of-arrival.png, estimated-time-of-departure.png: ETA/ETD son estimaciones sujetas a actualización; no presentar el icono como dato confirmado.
- maintenance-delivery-schedule.png, offshore-logistics.png, ship-supply-delivery.png, spare-stock-availability.png, spare-part-component.png, technical-supply-request.png: verificar códigos, cantidades, compatibilidad, trazabilidad y logística; disponibilidad “in stock” es dato de ejemplo.
- supplier-quotation.png, supplier-follow-up.png, email-attachment.png: usar solo dominios reservados de ejemplo, precios ficticios y adjuntos no reales; no dejar destinatarios o datos de proveedores que puedan ser confundidos con reales.
- shore-office-approval.png: distinguir recepción, revisión y aprobación formal; la confirmación debe tener alcance, responsable y referencia de autorización.
- marine-workshop.png: mantener prácticas seguras de taller, orden, herramientas y EPI adecuados.

## Estado
- 25/25 inspeccionadas individualmente.
- 18 candidatas visuales sujetas a validación técnica/didáctica.
- 7 requieren corrección visual, de datos o aclaración.
- 0 aprobadas para uso formativo final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario, quedan **APROBADAS las 18 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

La aprobación no incluye imágenes señaladas para rework/corrección y no elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. Tampoco significa que los archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.


## Addendum — conciliación de las 25 imágenes (16 Dec 2026)

La comparación con el directorio encontró shore-based-operations-office.png fuera de ambas listas. Se abrió el PNG original: muestra una oficina de operaciones en tierra, con personal y pantallas de coordinación, sin defectos visuales relevantes ni datos de contacto/identidad aparentes. Se incorpora como candidata visual aprobada para conservación.

supplier-quotation.png y system-pressure-gauge.png ya estaban en la lista de candidatas aprobadas. Se mantiene esa aprobación para conservación, pero sus observaciones de la sección técnica siguen vigentes: completar la tabla de cotización con datos ficticios y definir el manómetro solo contra una especificación de ejemplo verificable antes de enseñar valores/rangos. No se cuentan como dos reworks adicionales.

**Balance corregido: 18 candidatas aprobadas + 7 pendientes visuales = 25 PNG.** Los originales permanecen intactos.


## Addendum — conciliación de archivos y duplicidades (16 Dec 2026)

El directorio contiene 25 PNG. shore-based-operations-office.png no estaba clasificada; se inspeccionó y se añade como candidata visual para conservar, sujeta a validación didáctica. supplier-quotation.png y system-pressure-gauge.png aparecían a la vez como candidatas y rework: se retiran de candidatas y permanecen en REWORK porque la tabla de cotización está incompleta y el manómetro no permite establecer rango/unidades de referencia. Balance final: 16 candidatas + 9 pendientes = 25 PNG.
