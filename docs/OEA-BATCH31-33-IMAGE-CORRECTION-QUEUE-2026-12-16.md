# OEA — revisión y cola de correcciones visuales: tandas 31–33
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resumen
- Tanda 31: 17 candidatas visuales aprobadas; 8 archivos en corrección visual/datos.
- Tanda 32: 19 candidatas visuales aprobadas; 6 archivos en corrección de encuadre.
- Tanda 33: 18 candidatas visuales aprobadas; 6 archivos con corrección de texto/encuadre y 1 con redibujo técnico obligatorio.
- Total: 54 candidatas visuales aprobadas y 21 archivos únicos en corrección/revisión (8 + 6 + 7).
- La aprobación es para conservar y avanzar a integración didáctica; no es certificación técnica ni significa que los archivos ya estén integrados en la PWA.

## Reinspección individual de los archivos señalados

### Tanda 31 — 8 archivos
1. `daily-vessel-report.png`: parte inferior del reporte queda fuera del marco; recuperar todas las filas y campos.
2. `email-attachment.png`: franja residual superior y dirección `supplier@marine.com`; sustituir por dirección reservada `supplier@example.com`.
3. `equipment-isolation.png`: la etiqueta “DO NOT OPERATE / EQUIPMENT ISOLATED” queda parcialmente fuera del marco; mostrar el texto completo.
4. `equipment-service-report.png`: campos inferiores de observaciones/formulario cortados; recuperar hoja completa.
5. `maintenance-delivery-schedule.png`: filas inferiores de la tabla quedan fuera; mostrar actividad, plan y estado completos.
6. `shore-office-approval.png`: “APPROVAL CONFIRMED” puede parecer autorización real; marcar como ejemplo e identificar alcance y autoridad ficticia.
7. `supplier-follow-up.png`: franja residual superior y correo no reservado `supplier@marine.com`; sustituir por `supplier@example.com`.
8. `supplier-quotation.png`: tabla de descripción/precio incompleta; recuperar filas y marcar precios como ficticios.

`system-pressure-gauge.png` se abrió como comprobación técnica adicional: la escala muestra bar, pero no identifica rango ni especificación del equipo. No usar como referencia operativa; rotular como ilustración conceptual o rehacer con escala y especificación ficticias inequívocas.

### Tanda 32 — 6 archivos
1. `emergency-generator.png`: título inglés truncado a la derecha; recuperar palabra completa.
2. `message-acknowledgement.png`: “Acknowledgement” cortado a la derecha; reencuadrar.
3. `offshore-passenger.png`: título “Offshore Passenger” truncado; recuperar texto.
4. `portable-gas-detector.png`: título “Portable Gas Detector” cortado; recuperar texto y conservar pantalla legible.
5. `repeat-instruction.png`: título truncado a la derecha; reencuadrar.
6. `vessel-public-address-system.png`: franja residual de tarjeta vecina en el borde izquierdo y título ajustado; limpiar solo residuo exterior y recuperar margen.

### Tanda 33 — 7 archivos
1. `crane-slew-limit.png`: el letrero dice “CRANG SLEW LIMIT”; corregir a “CRANE SLEW LIMIT”. Conservar el sentido de la zona restringida.
2. `crane-wire-termination.png`: la disposición de clips/guardacabo requiere redibujo técnico. No usar como guía de montaje hasta verificar orientación, número, separación, torque/ajuste y configuración contra fabricante/estándar aplicable.
3. `emergency-response-party.png`: título queda truncado a la derecha; recuperar “Party” completo.
4. `lifting-point-identification.png`: rótulo inferior “LIFTING POINT” cortado; recuperar el rótulo completo.
5. `rigging-arrangement-drawing.png`: parte inferior de la carga/aparejo fuera del marco; recuperar toda la disposición y conexiones.
6. `shipboard-pollution-response-plan.png`: título del documento “PLAN” incompleto y hoja inferior fuera del marco; reencuadrar y mostrar portada completa.
7. Revisión asociada: en `crane-slew-limit.png`, el texto erróneo afecta la exactitud del término; en `shipboard-pollution-response-plan.png`, la legibilidad del título es requisito de identificación.

## Validación técnica y didáctica
- Aislamiento LOTO: verificar todas las fuentes de energía, bloqueo personal, etiquetado, prueba de energía cero y control de llaves conforme al procedimiento de la unidad. Una etiqueta no demuestra aislamiento.
- Sistemas hidráulicos/manómetros: validar fluido, presión, unidades, rango, conexión y límites con manual del fabricante. Una fuga hidráulica puede causar lesión por inyección; nunca sugerir comprobarla con la mano ni intervenir con el sistema presurizado.
- ETA/ETD, entregas, repuestos y cotizaciones: tratar cantidades, precios, disponibilidad y fechas como datos ficticios; asegurar trazabilidad y compatibilidad.
- Comunicaciones: VHF CH 16 se reserva para socorro, seguridad y llamada inicial según reglas/procedimientos; enseñar cambio a canal de trabajo designado y evitar comunicaciones rutinarias en 16.
- Generador de emergencia, gas detector, PA, muster y respuesta a emergencias: validar ubicaciones, operación, pruebas, roles, señales y mensajes con manuales y planes vigentes de la unidad.
- Izaje y aparejos: validar SWL, ángulos, centro de gravedad, puntos certificados, radios, accesorios, señalero/rigger competente, exclusión y zona de aterrizaje. Una ilustración genérica no constituye un plan de izaje.
- Crane wire termination: la ilustración actual no debe usarse como instrucción práctica hasta redibujo técnico validado.
- SOPEP/SMPEP y contaminación: validar equipo, inventario, notificación y respuesta con el plan aprobado aplicable. No improvisar bombeo ni uso de absorbentes.
- Reportes, aprobaciones y correos: usar identidades, dominios y datos ficticios; diferenciar recepción, revisión y autorización formal.

## Instrucciones de corrección
- No recortar simplemente bordes; ampliar lienzo/reubicar elementos para conservar títulos, tablas, etiquetas y campos.
- Sustituir correos por dominios reservados de ejemplo.
- Identificar aprobaciones, precios, cantidades, estados y reportes como ejemplos ficticios.
- Redibujar crane wire termination con referencia técnica antes de cualquier uso formativo.
- Guardar correcciones como archivos nuevos y conservar PNG originales.
- Abrir cada versión nueva a resolución completa antes de cambiar su clasificación.

## Estado de ejecución
- Se recuperaron y abrieron individualmente los 21 PNG señalados.
- Se confirma la necesidad de las correcciones y precauciones indicadas.
- No se editaron ni sobrescribieron originales; todavía no se han generado versiones corregidas.
- No se copiaron recursos a producción ni se modificó `main`.
