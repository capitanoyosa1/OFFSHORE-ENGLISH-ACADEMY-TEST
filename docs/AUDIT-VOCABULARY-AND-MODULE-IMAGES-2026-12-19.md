# OEA — Inventario de vocabulario y auditoría de imágenes de módulos
Fecha de auditoría: 2026-12-19
Rama: image-inventory-audit-2026-12-15

## Cantidades confirmadas en course-data1.js … course-data16.js
- 16 módulos.
- 8 lecciones por módulo: 128 lecciones.
- 5 términos por lección: 640 términos de vocabulario de lección.
- 15 términos en vocabulary por módulo: 240 términos de vocabulario principal.

## Corrección de inventarios de vocabulario principal
Se reconstruyeron los 16 archivos:
assets/Términos/Modulo-XX/Vocabulary-principal/IMAGE-REGISTER.csv

Cada archivo contiene exactamente los 15 términos, en el mismo orden y con la misma grafía que el arreglo vocabulary del course-data correspondiente. Los 240 renglones están marcados MISSING porque no se verificó una imagen asignada y semánticamente exacta para esos términos. No se deben interpretar como 240 imágenes integradas.

## Inventarios de lección
El árbol del repositorio contiene 128 archivos IMAGE-REGISTER.csv de lecciones. La revisión de las 8 lecciones del Módulo 1 y las 8 del Módulo 2 encontró 5 renglones por archivo y ninguna ruta de imagen rota en esos 16 registros. Los términos de esos inventarios corresponden a los términos de lección inspeccionados. Esto no constituye todavía una auditoría de contenido de los otros 112 archivos.

## Imágenes de portada de módulos
assets/modulos/Modulo-01 … Modulo-16 siguen conteniendo las 16 imágenes anteriores. La inspección de manifiestos y registros aprobados encontró ilustraciones aprobadas para vocabulario marítimo, pero no un conjunto de 16 nuevas portadas de módulo identificadas como tales. No se sustituyeron portadas con imágenes de términos ni con candidatos sin correspondencia confirmada.

## Pendientes explícitos
1. Auditar términos, rutas, estado y correspondencia visual de los otros 112 inventarios de lección.
2. Localizar los archivos originales de las ilustraciones recreadas aprobadas y confirmar cuáles son ilustraciones de portada, no de vocabulario.
3. Solo entonces sustituir las portadas antiguas, actualizar MODULE_PHOTOS en index.html y MODULE_IMAGES en sw.js, y probar carga online/offline.


## Ampliación de auditoría de inventarios de lecciones (19-12-2026)

Se cotejaron los 40 registros de las lecciones de los módulos 1 a 6 con sus respectivos arreglos `lessons[].content.vocabulary[].en` en `course-data1.js` a `course-data6.js`. En los registros inspeccionados de los módulos 3 a 6, los cinco términos por lección coinciden exactamente con el orden del código fuente; no se detectaron términos desplazados ni inventarios con términos antiguos.

Hallazgos adicionales:
- Módulos 3 y 4: las rutas de imagen no vacías de los registros examinados existen en el árbol GitHub de esta rama. Esto valida existencia de archivo, no correspondencia visual.
- Módulo 5: los registros contienen 40 filas; la mayoría siguen en `MISSING`. Hay algunas rutas candidatas o asignadas que requieren inspección visual antes de aprobarse.
- Módulo 6: los 40 términos de lecciones aparecen como `ASSIGNED_MAP` con rutas. No se debe interpretar esto como aprobación visual: todavía hace falta abrir cada archivo y comprobar que la ilustración representa el término, que no está duplicada y que cumple el estilo del proyecto.
- No se hicieron cambios automáticos a las asignaciones de imágenes porque el cotejo textual no demuestra que una imagen sea semánticamente correcta.

**Alcance pendiente:** completar el cotejo de los módulos 7 a 16, verificar en el árbol la existencia de todas las rutas de imagen, detectar reutilización/duplicados y realizar la inspección visual de cada ilustración antes de modificar asignaciones.
