# OEA — revisión y cola de correcciones visuales: tandas 19–20
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resumen de clasificación existente
- Tanda 19: 19 candidatas visuales aprobadas para conservar/avanzar a integración didáctica; 4 archivos distintos requieren corrección o revisión específica.
- Tanda 20: 20 candidatas visuales aprobadas para conservar/avanzar a integración didáctica; 5 archivos requieren corrección de encuadre.
- Total: 39 candidatas aprobadas y 9 archivos en cola de revisión/corrección.
- La aprobación no equivale a certificación técnica ni a integración en la PWA. Se mantienen los originales y la rama principal intactos.

## Reinspección de archivos señalados

### Tanda 19
1. `engine-readiness-status.png`: la lista de estados queda cortada por el borde inferior; no se ve el panel completo. Rehacer el encuadre/lienzo para incluir todos los estados y evitar que el estado iluminado se interprete fuera de contexto.
2. `fog-lookout-sector.png`: los dos sectores están rotulados “060°”, pero la imagen no aclara si el valor es amplitud de cada sector, marcación o apertura total. Añadir una convención inequívoca y validar contra el procedimiento de vigilancia aplicable.
3. `pilot-boarding-speed.png`: la transferencia se muestra entre una embarcación de práctico y el costado del buque, pero el conjunto de escala, puntos de acceso y protección no queda suficientemente visible para juzgar su seguridad. Rehacer/validar la escena con referencia aprobada de pilot transfer; mantener en revisión técnica y no usar para instrucción de transferencia segura.
4. `position-cross-check.png`: la tarjeta presenta dos posiciones distintas y las marca como “CONSISTENT”, sin indicar tolerancia ni criterio de aceptación. Corregir la lógica/ejemplo: incluir tolerancia y resultado calculado, o marcarlo como discrepancia. No enseñar “consistent” sin criterio.

También se abrieron `squat-effect.png` y `sound-signal-interval.png` porque el informe los menciona en la validación técnica. No son defectos de encuadre señalados en la lista de rework, pero sí requieren cautela: el efecto squat es ilustrativo y debe explicarse con sus variables; el intervalo fijo “2 min” no debe presentarse como regla universal. No cambiar su estado visual por esta comprobación.

### Tanda 20
1. `backload-acceptance.png`: encabezado superior muy pegado/cortado; recuperar margen superior sin eliminar el término ni la escena de aceptación.
2. `backload-inspection.png`: título parcialmente cortado por el borde superior; remaquetar con margen.
3. `cargo-quantity-record.png`: encabezado y numeración superiores quedan pegados/cortados; recuperar espacio superior manteniendo tabla y unidades.
4. `return-manifest.png`: encabezado superior parcialmente cortado; reubicar tarjeta y recuperar margen.
5. `returned-equipment-list.png`: encabezado superior parcialmente cortado; recuperar margen sin recortar filas ni columna de estado.

## Instrucciones de corrección
- No hacer recorte automático de la parte superior: puede eliminar letras, numeración o parte del título.
- Reubicar el contenido dentro de un lienzo con margen suficiente; mantener toda la información didáctica.
- Para `position-cross-check.png`, revisar los valores y el criterio de consistencia, no solo el diseño.
- Para `fog-lookout-sector.png` y `pilot-boarding-speed.png`, resolver la ambigüedad/seguridad con referencias técnicas aprobadas antes de generar versión final.
- Guardar resultados corregidos como archivos nuevos; no sobrescribir los originales.
- Abrir cada versión nueva a resolución completa antes de cambiar su estado.

## Precauciones técnicas
Contrastar los temas de navegación, practicaje, vigilancia en visibilidad restringida, UKC/squat, señales acústicas, carga y backload con COLREG, cartas/procedimientos aplicables, SMS del buque, manuales y procedimientos de terminal. Los valores de ejemplo, checks verdes y etiquetas de estado no deben presentarse como límites ni criterios universales.

## Estado de ejecución
- Se recuperaron y abrieron los 9 PNG señalados para rework/revisión.
- Se confirma visualmente la necesidad de los ajustes descritos.
- Se revisaron adicionalmente dos imágenes citadas por observaciones técnicas (`squat-effect.png` y `sound-signal-interval.png`).
- No se editaron ni sobrescribieron imágenes originales; todavía no se han generado las versiones corregidas.
- No se copiaron recursos a producción ni se modificó `main`.
