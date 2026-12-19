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


## Ampliación de auditoría: módulos 7 a 10 (19-12-2026)

Se revisaron los 32 registros de lecciones de los módulos 7, 8, 9 y 10 y se cotejaron sus términos con los arreglos de vocabulario de cada lección en los archivos de curso. Los términos observados coinciden con los listados de `course-data7.js` a `course-data10.js`, cinco por lección y en el mismo orden.

- Módulos 7 y 8: los registros contienen rutas para 79 imágenes en total. No se detectaron rutas ausentes en la revisión de existencia del árbol del repositorio. Los estados se distribuyen entre asignaciones y candidatos; el estado `CANDIDATE_FILENAME` no equivale a aprobación visual.
- Módulos 9 y 10: los registros también contienen rutas de imagen en las 32 lecciones, con combinación de `ASSIGNED_MAP` y `CANDIDATE_FILENAME`. Hay términos cuyo nombre técnico exige especial atención visual (por ejemplo, referencias DP, límites de CPA/TCPA y conceptos de navegación); no se puede aprobar solo por coincidencia del nombre del archivo.
- En el módulo 10, “apparent wind” continúa sin ruta y marcado `HOLD_AMBIGUOUS`.

**Alcance acumulado:** cotejo textual realizado hasta el módulo 10 (80 de 128 registros de lección). Aún faltan los módulos 11 a 16. La existencia de una ruta no certifica que la ilustración sea correcta, única, legible o conforme al estilo merchant marine/offshore; esa inspección visual permanece pendiente.


## Cierre del cotejo textual de los 128 registros (19-12-2026)

Se completó el cotejo de los módulos 11 a 16 contra `course-data11.js` a `course-data16.js`. Los 48 registros de esas lecciones contienen cinco términos cada uno y coinciden con el vocabulario del código, manteniendo el orden. Con los cotejos anteriores, el control textual cubre los 16 módulos y las 128 lecciones (640 términos).

Comprobaciones de rutas realizadas en esta ampliación:
- Módulos 11–12: 80 rutas no vacías comprobadas; ninguna apunta a un archivo ausente.
- Módulos 13–14: 78 rutas no vacías comprobadas; ninguna apunta a un archivo ausente.
- Módulos 15–16: 77 rutas no vacías comprobadas; ninguna apunta a un archivo ausente.

Estados detectados en los registros 11–16:
- Módulos 11–12: 16 `ASSIGNED_MAP` y 64 `CANDIDATE_FILENAME`.
- Módulos 13–14: 31 `ASSIGNED_MAP` y 47 `CANDIDATE_FILENAME`; dos frases de la lección 7 del módulo 14 están `MISSING`.
- Módulos 15–16: 29 `ASSIGNED_MAP` y 48 `CANDIDATE_FILENAME`; “career progression” y “command endorsement” del módulo 15, y “status update interval” del módulo 16, permanecen `HOLD_AMBIGUOUS`.

**Importante:** este cierre es del cotejo textual, no de la auditoría visual. Los estados `ASSIGNED_MAP` y `CANDIDATE_FILENAME` no certifican que la imagen represente correctamente el término, que sea distinta de las demás, que respete el estilo de marina mercante/offshore o que tenga encuadre y calidad aceptables. También falta una verificación exhaustiva de existencia de rutas para los módulos 5, 6, 9 y 10, y la inspección visual individual de todas las imágenes.


## Verificación final de existencia de rutas: módulos 5, 6, 9 y 10 (19-12-2026)

Se revisaron los 32 registros de lecciones que faltaban para completar la comprobación de existencia de rutas de imagen en los 128 registros. Resultado:
- Módulos 5–6: 47 rutas no vacías comprobadas; cero archivos ausentes.
- Módulos 9–10: 79 rutas no vacías comprobadas; cero archivos ausentes.

Con las comprobaciones documentadas anteriormente para los módulos 7–8 y 11–16, todas las rutas no vacías que se han comprobado en esos grupos existen en el árbol GitHub. La conclusión de este control es únicamente que no se detectaron rutas rotas en los conjuntos comprobados; no certifica el contenido visual ni descarta imágenes repetidas entre archivos distintos.

**Estado global:** cotejo textual de 128 registros completado; control de existencia de rutas completado para los módulos 5–16 en esta ampliación y para módulos 7–8 y 11–16 según comprobaciones previas. La auditoría visual, el análisis integral de duplicados y la verificación del comportamiento de despliegue en la aplicación siguen pendientes.
