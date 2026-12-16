# OEA — cola de correcciones visuales: tandas 15–16
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Estado previo confirmado
- Tanda 15: 24 candidatas aprobadas; 1 imagen pendiente de comprobación técnica: `collision-bulkhead.png`.
- Tanda 16: 23 candidatas aprobadas; 2 imágenes con defectos de composición/texto: `casualty-status.png` y `initial-incident-report.png`.
- Las aprobaciones se limitan a candidatas visuales; no son certificación técnica ni indican integración en producción.

## Reinspección de los tres archivos señalados
Se recuperaron los PNG originales desde la rama de auditoría y se abrieron a resolución completa.

### Tanda 15 — collision-bulkhead.png
- La imagen presenta un mamparo metálico con refuerzos/estructura y rótulo “COLLISION BULKHEAD”; el texto principal del encabezado se ve dentro del marco.
- No se observa en esta inspección un defecto de recorte comparable al de las dos imágenes de la tanda 16.
- Sigue pendiente la comprobación de que el elemento representado corresponda correctamente a un mamparo de colisión y de su contexto/ubicación en un buque. No aprobar como referencia técnica hasta contrastarlo con planos o documentación naval fiable.
- Disposición: **SME CHECK**, no retocar ni recortar el original por ahora.

### Tanda 16 — casualty-status.png
- Se confirma una franja residual de otra tarjeta en el borde izquierdo.
- El título principal “Casualty status” está presente; la traducción aparece cortada en el borde derecho y queda parcialmente fuera del cuadro.
- La tabla también llega al borde derecho; no debe corregirse con un simple recorte porque se perdería información.
- Texto sugerido para el encabezado: “Estado de las personas”.
- Corrección requerida: remaquetar la tarjeta completa en el lienzo, retirar la franja vecina, reducir/ajustar el encabezado y mantener visibles todas las columnas y filas. No borrar ni sobrescribir el PNG original.

### Tanda 16 — initial-incident-report.png
- Se confirma que el encabezado inglés y español queda cortado por el borde derecho.
- El formulario ilustrado continúa hacia el borde inferior; un recorte simple quitaría contenido útil.
- Corrección requerida: ampliar el área de diseño o reducir/ajustar la tipografía y reubicar el formulario para que encabezados, campos y mano/escritura queden dentro del marco. Mantener el título completo “Initial incident report / Reporte inicial del incidente”. No sobrescribir el original.

## Acciones pendientes
1. Conseguir/recrear una versión corregida de las dos tarjetas de la tanda 16 en archivos nuevos; conservar los PNG originales.
2. Verificar la corrección a resolución completa y comprobar que no se hayan perdido títulos, traducciones ni datos.
3. Someter `collision-bulkhead.png` a contraste técnico marítimo; no tratarla como aprobada solo por apariencia.
4. Actualizar los informes de tanda y el registro maestro solo después de verificar los nuevos archivos.

## Restricción
Esta cola documenta defectos observados y especificaciones de corrección. No afirma que las imágenes hayan sido editadas, que las correcciones estén generadas ni que se hayan integrado a la PWA. No se modificó `main`.
