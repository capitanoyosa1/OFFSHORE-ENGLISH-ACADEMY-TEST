# OEA — revisión y cola de correcciones visuales: tandas 25–26
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resumen
- Tanda 25: 15 candidatas visuales aprobadas para conservar/avanzar a integración didáctica; 8 archivos requieren corrección de integridad/encuadre. Otros contenidos de ejemplo y criterios de riesgo quedan sujetos a validación técnica/didáctica.
- Tanda 26: 13 candidatas visuales aprobadas; 10 archivos requieren corrección visual/campos incompletos. Certificados e informes de muestra requieren además tratamiento claramente ficticio.
- Total: 28 candidatas aprobadas; 18 archivos en corrección visual. Aprobación visual no equivale a certificación operacional ni confirma integración en la PWA.

## Reinspección de los 18 archivos señalados

### Tanda 25 — 8 archivos
1. `defect-register.png`: la tabla inferior queda fuera del marco; faltan filas/estados. Recuperar tabla completa.
2. `lifeboat-inventory-sheet.png`: lista inferior parcialmente fuera del lienzo. Mostrar todos los elementos y checks.
3. `likelihood-rating.png`: la última categoría “Rare” queda pegada/cortada por el borde inferior; recuperar margen.
4. `operational-readiness.png`: la última fila de la lista de equipos/estados queda parcialmente cortada. Mostrar la tarjeta completa y evitar sugerir que los checks autorizan automáticamente la operación.
5. `risk-matrix.png`: la etiqueta inferior del eje de severidad queda cortada; completar el eje y sus categorías.
6. `risk-tolerance.png`: parte inferior del gráfico y región aceptable fuera del marco; reencuadrar sin perder la curva ni las etiquetas.
7. `severity-rating.png`: última categoría de severidad parcialmente cortada; recuperar margen inferior.
8. `work-order-number.png`: parte inferior del formulario, incluido el estado, queda fuera del lienzo; mostrar todos los campos.

Observaciones adicionales de contenido:
- `class-recommendation.png`: “Maintain class” debe aparecer como recomendación ficticia condicionada a hallazgos, nunca como resultado automático.
- `service-due-date.png`: fecha visible 15 DEC 2026 debe rotularse como ejemplo histórico/ficticio, no como fecha de vigencia.
- `close-out-evidence.png`: imágenes antes/después no prueban por sí solas el cierre; asociar a verificación y aprobación.
- `risk-matrix.png`, `likelihood-rating.png`, `severity-rating.png`, `risk-tolerance.png`: escala, colores y criterio ALARP deben corresponder al sistema de gestión de la compañía, no a una matriz universal.
- `operational-readiness.png`: checks visuales no sustituyen verificación ni autorización del responsable.

### Tanda 26 — 10 archivos
1. `cabin-assignment.png`: filas inferiores de la tabla de camarotes fuera del marco; recuperar filas y margen.
2. `deficiency-notice.png`: campo “Action Required” y su contenido cortados; ampliar el formulario.
3. `equipment-certificate.png`: zona inferior del certificado/estado parcialmente cortada; recuperar campos y marcar el documento como ejemplo ficticio, no certificado real.
4. `inspection-checklist-revision.png`: checklist y número de revisión inferiores cortados; mostrar lista y revisión completas.
5. `inspection-due-list.png`: filas inferiores fuera del marco; recuperar la tabla completa.
6. `maintenance-deferral.png`: autorización/estado inferior parcialmente fuera del lienzo; mostrar aprobación y condiciones completas.
7. `off-duty-period.png`: traducción española cortada a la derecha; recuperar el margen sin eliminar palabras.
8. `safety-equipment-inventory.png`: lista inferior del inventario cortada; mostrar todos los equipos y checks.
9. `service-provider-report.png`: título inglés/español cortado a la derecha; recuperar margen.
10. `weekly-roster.png`: filas inferiores de la tabla semanal fuera del marco; mostrar todos los rangos y turnos.

Observaciones adicionales de contenido:
- `equipment-certificate.png` y `service-provider-report.png`: nombres, números, sellos, firmas y datos deben ser ficticios y no imitar documentos auténticos de terceros.
- `maintenance-deferral.png`: el aplazamiento debe depender de autorización competente y condiciones documentadas; no presentarlo como permiso automático.
- `rest-hour-record.png`, `off-duty-period.png`, `watch-rotation.png`, `weekly-roster.png`: ejemplos de descanso/guardias deben contrastarse con requisitos aplicables y no normalizar jornadas incompatibles.

## Instrucciones de corrección
- No recortar simplemente el borde inferior o derecho: ampliar el lienzo o reorganizar los elementos para conservar todas las filas, campos, ejes y traducciones.
- No ocultar datos con manos, bordes, sellos o elementos decorativos.
- Identificar claramente como ficticios los certificados, números, nombres, fechas, intervalos y registros de muestra.
- Las matrices de riesgo, ALARP, listas de disponibilidad y checks no sustituyen el SMS, la evaluación dinámica ni la autorización responsable.
- Guardar versiones corregidas con nombres nuevos; conservar intactos los PNG originales.
- Abrir cada resultado a resolución completa antes de cambiar su clasificación.

## Precauciones técnicas
Contrastar equipo de salvamento, SCBA, baterías, luces, fire dampers, certificados, PMS, inspecciones, deficiencias y aplazamientos con manuales del fabricante, certificados, bandera/clase y procedimientos aprobados de la unidad. Los inventarios deben coincidir con el equipo/certificado real; las listas genéricas no son evidencia de cumplimiento. Los ejemplos de descanso y rotación deben ser compatibles con requisitos laborales y de seguridad aplicables.

## Estado de ejecución
- Se recuperaron y abrieron individualmente los 18 PNG señalados para corrección.
- Se confirman los defectos descritos.
- No se editaron ni sobrescribieron los originales; todavía no se han generado versiones corregidas.
- No se copiaron recursos a producción ni se modificó `main`.
