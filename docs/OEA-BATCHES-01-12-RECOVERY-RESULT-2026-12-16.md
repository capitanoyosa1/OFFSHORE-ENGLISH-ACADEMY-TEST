# OEA — recuperación de tandas 1–12: resultado de búsqueda
Fecha: 2026-12-16
Rama de auditoría: image-inventory-audit-2026-12-15

## Resultado de la comprobación

Se revisó el árbol completo de la rama de auditoría y la rama preview, el registro histórico de imágenes y el registro de investigación V4. También se buscó en los archivos de la Biblioteca de ChatGPT por las fuentes originales, collages y ZIP de respaldo.

### Tandas 1–6
El único registro recuperable en el repositorio es `IMAGE-BATCH-REGISTER-2026-12-14.md`. Describe seis collages originales y 27 paneles visuales preliminares:
- Tanda 1: cinco paneles.
- Tanda 2: cinco paneles.
- Tanda 3: dos paneles.
- Tanda 4: cinco paneles.
- Tanda 5: cinco paneles.
- Tanda 6: cinco paneles.

El registro identifica cuatro grupos de repetición: VHF/bridge officer, lifeboat, mooring line/bollard y portable fire extinguisher. También aclara que los collages no fueron separados en recursos individuales instalados en `assets/terms/`, y que no se añadieron mapeos en `js/oea-visual-map.js`.

Los seis archivos fuente/collages no aparecen en el árbol actual de la rama de auditoría ni en la rama preview. El propio registro histórico indica que los originales se conservaron en un ZIP externo de respaldo compartido en una conversación anterior. Ese ZIP no apareció en los archivos disponibles de la conversación actual ni en los resultados de búsqueda de Biblioteca. Por tanto, no se puede abrir ni evaluar visualmente cada panel con el material actualmente accesible.

### Tandas 7–12
No se encontraron carpetas, archivos individuales, collages, informes de revisión ni registros identificables para las tandas 7, 8, 9, 10, 11 o 12 en los árboles completos de ambas ramas consultadas ni en los resultados de búsqueda de Biblioteca.

No se asigna un número de imágenes, clasificación, aprobación o rework a estas tandas por inferencia.

## Decisión de auditoría
- Tandas 1–6: inventario textual preliminar de 27 paneles recuperado; **no aprobadas visualmente** porque los originales no están disponibles para inspección individual. Se mantienen como pendientes de recuperación.
- Tandas 7–12: **sin evidencia recuperada**; pendientes de localizar fuentes originales o registros.
- No se inventaron archivos ni se recrearon recortes a partir de descripciones.
- No se modificaron imágenes, mapeos de la aplicación ni la rama principal.

## Requisito para continuar
Para completar esta auditoría se necesita que el ZIP de respaldo anterior o las imágenes originales de las tandas 1–12 estén disponibles en esta conversación o en la Biblioteca. Una vez disponibles, se podrán separar/abrir los paneles, detectar duplicados, revisar recortes y aplicar la regla del usuario: aprobar todas las candidatas reales, dejando en corrección solo las que presenten defectos concretos.

## Addendum — material recuperado de Biblioteca (18 dic 2026)

La búsqueda posterior en Biblioteca localizó archivos que no aparecían en la búsqueda anterior:

1. `OEA_6_tandas_27_paneles_2026-12-14.zip`: contiene 27 JPG separados y `panels/MANIFEST.json`. El manifiesto identifica seis collages de origen para T01–T06. Los paneles se inspeccionaron en mosaico: hay escenas marítimas reconocibles, pero también recortes parciales, composiciones partidas y escenas repetidas. Permanecen `UNREVIEWED`; no se aprueban ni se mapean en bloque.
2. `OEA-IMAGE-AUDIT-PACKAGE-2026-12-17.zip`: contiene cuatro mosaicos (`oea_batch_1.jpg` a `oea_batch_4.jpg`), un contacto indexado, CSV de inventario y una lista de 45 REWORK. El README declara 158 PNG en total y advierte que el paquete no es de aprobación ni integración.
3. `OEA_batch01_20_panels.zip` y `OEA_batch05_20_panels.zip`: contienen 20 paneles cada uno. Se recuperaron como material de referencia, sin inferir que sean las tandas históricas completas ni asignar términos automáticamente.

### Estado actualizado
- Tandas 1–6: ahora hay evidencia de 27 paneles separados vinculados por manifiesto a seis collages fuente; siguen pendientes de revisión individual y asignación inequívoca. Los originales de collage completos no se han recuperado todos en forma verificable.
- Tandas 7–12: siguen sin una colección individualizada y autoritativa recuperada. No se inventan filas ni se les asigna cantidad.
- Los archivos de cuatro collages de la auditoría de 158 PNG son otro paquete de candidatos; no se confunden con las seis fuentes T01–T06.
- No se cambió el mapa visual, no se agregaron imágenes a CORE y no se aprobaron automáticamente paneles.

## Superseding global reconciliation — 18 Dec 2026
The early-batch recovery count remains 67 exact-hash-unique source panels across the 27-panel T01–T06 archive plus the separate 20-panel batch01 and 20-panel batch05 archives. These are unreviewed candidates, not 67 approved course images.

The current active course image demand is now verified directly from all 16 course data files: 640 unique vocabulary terms plus 128 lesson images = 768 slots. Of these, 144 term slots have unique approved image routes; 496 term slots and all 128 lesson image slots remain unresolved (624 total).

The 643-image batches 13–38 are a separate candidate archive (488 REWORK, 155 subject-matter checks, zero production integration in their QA ledger). Do not add 643 + 67 + 33 + other ZIP counts as a total image target.

See `docs/OEA-MASTER-IMAGE-RECONCILIATION-2026-12-18.md` for the single reconciled three-audit result and `docs/OEA-COURSE-IMAGE-GAPS-624-2026-12-18.csv` for all remaining course slots.
