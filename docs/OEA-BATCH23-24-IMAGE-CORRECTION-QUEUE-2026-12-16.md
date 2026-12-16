# OEA — revisión y cola de correcciones visuales: tandas 23–24
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resumen
- Tanda 23: 18 candidatas visuales aprobadas para conservar/avanzar a integración didáctica; 7 archivos requieren corrección.
- Tanda 24: 17 candidatas visuales aprobadas para conservar/avanzar a integración didáctica; 8 archivos requieren corrección.
- Total: 35 candidatas aprobadas y 15 archivos en corrección.
- Las aprobaciones son visuales/preliminares; no certifican límites operacionales ni sustituyen SMS, manuales o procedimientos aprobados.

## Reinspección de los 15 archivos señalados

### Tanda 23 — 7 archivos
1. `coxswains-standing-order.png`: la lista de órdenes continúa fuera del borde inferior. Ampliar el lienzo o reducir el contenido para mostrar todas las instrucciones.
2. `maximum-operating-sea-state.png`: el título inglés está cortado a la derecha. Recuperar margen sin perder el término.
3. `passenger-assistance-request.png`: título inglés/español cortado a la derecha. Reencuadrar; además, validar que la asistencia ilustrada no sugiera una manipulación insegura de la persona.
4. `transfer-cancellation-criterion.png`: título/traducción truncados y parte inferior de la lista queda fuera del marco. Completar encabezado y todos los criterios.
5. `transfer-communication-channel.png`: encabezado bilingüe truncado. El panel muestra VHF CH 08; dejar claro que es un ejemplo y no un canal universal.
6. `transfer-suspension-signal.png`: título inglés/español truncado a la derecha. Reencuadrar conservando señal STOP y gesto.
7. `weather-standby-threshold.png`: título bilingüe cortado a la derecha. Recuperar margen; no introducir umbrales meteorológicos universales.

### Tanda 24 — 8 archivos
1. `equipment-service-interval.png`: título inglés cortado a la derecha; la tabla contiene fechas de ejemplo (2027/2028). Marcar claramente “EXAMPLE ONLY / SOLO EJEMPLO” y no sugerir intervalos universales.
2. `extinguisher-service-tag.png`: franja residual superior y fechas de ejemplo en etiqueta. Limpiar solo el borde residual, conservar el equipo y marcar fechas/datos como ficticios.
3. `inspection-finding.png`: la fila inferior/área derecha está parcialmente cortada o tapada; completar tabla y estados sin ocultar el contenido.
4. `landing-facility-status.png`: tabla inferior cortada; ampliar lienzo o reorganizar filas para mostrar estado completo.
5. `passenger-accommodation-limit.png`: “50 PERSONS” aparece como límite real. Sustituir por texto inequívoco “EXAMPLE ONLY” o eliminar el número prescriptivo hasta vincularlo a un certificado real.
6. `passenger-transfer-manifest.png`: encabezado inglés/español cortado a la derecha. Reencuadrar sin perder tabla.
7. `personnel-transfer-record.png`: título inglés cortado; contiene nombres/compañía/fecha/hora de ejemplo. Rotular todos los datos como ficticios y evitar que parezcan registros reales de personas.
8. `transfer-risk-assessment.png`: encabezado y filas inferiores cortados; completar la tabla y marcar la matriz como ejemplo no operacional.

## Instrucciones de corrección
- No resolver los defectos de encabezado con un recorte simple: reubicar el contenido o ampliar el lienzo para conservar títulos, traducciones y tablas.
- Mostrar todas las filas y columnas de tablas; no tapar información con manos, iconos o bordes.
- Identificar claramente como ficticios los datos, nombres, compañías, fechas, horas, intervalos y límites de ejemplo.
- No publicar límites de capacidad, criterios meteorológicos, intervalos de servicio o evaluaciones de riesgo como universales.
- Guardar versiones corregidas con nombres nuevos; conservar intactos los PNG originales.
- Verificar cada corrección a resolución completa antes de cambiar su clasificación.

## Precauciones técnicas
- Transferencia de pasajeros: límites, estado de mar, velocidad, ángulos, aproximación, señales de suspensión, autoridad para abortar y comunicaciones deben provenir del plan/procedimiento aprobado de la unidad y del sitio.
- Salvamento y seguridad: cilindros de aire, EPIRB, SART, HRU, ganchos, botes, balsas, extintores, señalización e iluminación deben cotejarse con fabricante, certificados y plan aprobado del buque.
- Capacidad de pasajeros: usar certificado/capacidad aprobada de la embarcación; no inferirla de un número ilustrativo.
- Registros y manifiestos: usar datos de prueba inequívocamente ficticios; proteger datos personales y validar trazabilidad.
- Matrices genéricas de riesgo y checks verdes no sustituyen evaluación dinámica, inspección real ni procedimientos del SMS.

## Estado de ejecución
- Se recuperaron y abrieron individualmente los 15 PNG señalados.
- Se confirman los defectos de composición y las ambigüedades de datos descritas.
- No se editaron ni sobrescribieron los originales; no se han generado aún las versiones corregidas.
- No se copiaron recursos a producción ni se modificó `main`.
