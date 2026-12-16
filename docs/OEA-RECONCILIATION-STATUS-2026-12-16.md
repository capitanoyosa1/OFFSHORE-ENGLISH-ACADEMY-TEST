# OEA — conciliación del inventario y estado de aprobación
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Decisión aplicada
Se aplica la instrucción del usuario: aprobar únicamente las candidatas que pueden conservarse y avanzar; cualquier archivo que necesite corrección, rediseño o revisión técnica queda pendiente por ahora. No se hacen cambios a los PNG originales.

## Total reconciliado
El inventario comprende 643 imágenes:
- Tandas 13–37: 25 imágenes por tanda = 625.
- Tanda 38: 18 imágenes.
- Total: 643.

La suma reconciliada de candidatas aprobadas en los informes visuales de las tandas 15–38 es 417. Estas quedan aprobadas para conservar y avanzar a integración didáctica, con las observaciones técnicas particulares aún vigentes.
El complemento aritmético es 226 imágenes que no deben pasar a integración todavía:
- Tandas 13–14: 50 pendientes; el QA individual inicial clasifica 41 como REWORK y 9 como NEEDS SUBJECT-MATTER CHECK.
- Tandas 15–38: 176 pendientes por diferencia entre el inventario del grupo (593) y las 417 candidatas aprobadas.

## Importante: alcance de la reconciliación
El CSV inicial `OEA-IMAGE-QA-INDIVIDUAL-643-2026-12-15.csv` contiene 643 filas y decisiones iniciales: 488 REWORK y 155 NEEDS SUBJECT-MATTER CHECK. Su alcance declarado es revisión por contact sheet y validación técnica a resolución completa pendiente. Es un registro de QA inicial, no un registro de aprobación final. Los informes visuales posteriores de las tandas 15–38 reclasifican candidatas para conservar; por eso no se deben sumar los 488/155 del CSV inicial a los contadores posteriores ni interpretar ese CSV como si invalidara las aprobaciones posteriores.

## Reconciliación por tanda

| Tanda | Total | Candidatas aprobadas | Pendientes por diferencia | Nota |
|---|---:|---:|---:|---|
| 13 | 25 | 0 | 25 | 22 rework, 3 SME |
| 14 | 25 | 0 | 25 | 19 rework, 6 SME |
| 15 | 25 | 24 | 1 | 1 pendiente de comprobación técnica |
| 16 | 25 | 23 | 2 | 2 rework |
| 17 | 25 | 22 | 3 | 3 rework |
| 18 | 25 | 14 | 11 | 11 rework |
| 19 | 25 | 19 | 6 | Informe dice 5 entradas de revisión/corrección; queda 1 sin clasificar en el conteo |
| 20 | 25 | 20 | 5 | 5 rework |
| 21 | 25 | 12 | 13 | 13 rework; client-representative.png se aprobó como candidata |
| 22 | 25 | 21 | 4 | 4 rework |
| 23 | 25 | 18 | 7 | 7 rework |
| 24 | 25 | 17 | 8 | 8 rework |
| 25 | 25 | 15 | 10 | 8 visuales + 2 aclaraciones de contenido señaladas; confirmar solapamiento antes de cerrar |
| 26 | 25 | 13 | 12 | Informe enumera 10 reworks y 2 asuntos documentales; mantener ambos fuera de integración |
| 27 | 25 | 16 | 9 | 9 ajustes |
| 28 | 25 | 16 | 9 | Informe declara 9; solo enumera 8 nombres, falta identificar el noveno |
| 29 | 25 | 21 | 4 | Informe declara 4, pero enumera 5 nombres; near-miss-report aparece tanto como candidata como rework |
| 30 | 25 | 17 | 8 | 8 rework |
| 31 | 25 | 18 | 7 | 7 rework |
| 32 | 25 | 19 | 6 | 6 rework |
| 33 | 25 | 19 | 6 | 6 rework/redibujo |
| 34 | 25 | 14 | 11 | 11 rework |
| 35 | 25 | 17 | 8 | 11 rework |
| 36 | 25 | 17 | 8 | 8 rework |
| 37 | 25 | 15 | 10 | 10 rework |
| 38 | 18 | 10 | 8 | 8 rework/SME |

## Discrepancias que quedan abiertas (no se corrigen por inferencia)
1. Tanda 19: el informe enumera 19 candidatas y 5 entradas para revisión, suma 24; se mantiene 1 pendiente sin archivo identificado hasta contrastar el directorio.
2. Tanda 25: 8 reworks visuales y 2 aclaraciones de contenido; comprobar si las dos aclaraciones están incluidas entre las 15 candidatas o deben mantenerse como dos archivos adicionales pendientes. Para el balance conservador se retienen 10 pendientes.
3. Tanda 26: 10 reworks visuales más 2 asuntos de documentos de muestra; mantener 12 pendientes en el balance conservador.
4. Tanda 28: se identificó command-experience.png como el noveno pendiente; la imagen muestra vigilancia con binoculares y no representa experiencia de mando.
5. Tanda 29: `near-miss-report.png` aparece tanto en candidatas como en rework; mientras no se corrija su marca de ejemplo, se considera pendiente y se debe retirar del listado de candidatas. El informe dice 4 reworks pero enumera 5 nombres.
6. El inventario 417 + 226 = 643 es un balance de estado conservador por diferencia. No significa que los 226 estén todos visualmente inspeccionados a resolución completa ni que todos requieran la misma corrección.

## Estado de trabajo
- **417 candidatas aprobadas** para conservar y avanzar a integración didáctica.
- **226 pendientes**; no integrarlas todavía.
- Dentro de pendientes hay corrección visual/textual, rediseño técnico, validación SME y discrepancias de inventario.
- Se deja todo lo que requiere edición o comprobación especializada pendiente para una fase posterior.
- Se conservan los originales y no se modifica `main`.
- No se afirma que las 417 ya estén asignadas a módulos/lecciones ni visibles en la PWA.

## Próxima conciliación
Para cerrar los seis puntos abiertos, comparar los nombres de archivo de los informes con los directorios de las tandas 19, 25, 26, 28 y 29; actualizar los informes individuales y el CSV maestro solo con evidencia del archivo real. No rellenar huecos por suposición.


## Auditoría complementaria de conciliación — tandas 30–34 (16 Dec 2026)

Se contrastaron los PNG reales con las listas de candidatas y rework, y se corrigieron los informes individuales:

- Tanda 30: 25/25 clasificadas, 17 candidatas y 8 pendientes. `sea-time-calculation.png` permanece candidata visual; sus días de servicio son solo un ejemplo y requieren verificación didáctica, no son cómputo oficial.
- Tanda 31: 25/25 clasificadas, 16 candidatas y 9 pendientes. `shore-based-operations-office.png` se incorporó como candidata no listada. `supplier-quotation.png` y `system-pressure-gauge.png` quedan en rework por contenido incompleto/ambiguo. El registro QA de contacto marca los PNG como referencias de baja resolución, no masters finales; no se debe confundir `KEEP AS LOW-RES REFERENCE` con aprobación final.
- Tanda 32: 25/25 clasificadas, 19 candidatas y 6 pendientes.
- Tanda 33: 25/25 clasificadas, 18 candidatas y 7 pendientes. `crane-load-chart.png` queda en rework por mostrar una tabla vacía; se eliminó la repetición de `emergency-response-party.png`.
- Tanda 34: 25/25 clasificadas, 14 candidatas y 11 pendientes. Se resolvió el solapamiento de `vessel-particulars.png` y se asignó `route-validation.png` a rework.

Los originales no se sobrescribieron. Estas correcciones son de clasificación documental y no equivalen a crear los nuevos diseños ni a aprobarlos para procedimientos operacionales.


## Revisión de rescate individual — tandas 35–38 (16 Dec 2026)

Se abrieron los 34 PNG pendientes de las tandas 35–38 a tamaño completo y se registró una decisión por archivo:

- Tanda 35: 8/8 requieren rediseño del contenido; 0 se recuperan con simple recorte. Problemas de fraseología SMCP, contenido incompleto, jerarquía de prioridades y respuestas inseguras.
- Tanda 36: 8/8 requieren corrección/rediseño de contenido; 0 se recuperan con simple recorte. Se eliminarán identificadores, posiciones, teléfonos, timestamps y declaraciones de readiness que parezcan datos/estados reales.
- Tanda 37: 4/10 son rescatables mediante edición derivada (station-keeping-margin, weathervaning-mode, position-excursion, propeller-pitch-demand); 6/10 requieren rediseño (compass-deviation-card, thrust-loss, drive-off-alert, consequence-analysis, blackout-recovery, bus-tie-breaker).
- Tanda 38: 8/8 requieren rediseño o reconstrucción de contenido; 0 se recuperan con simple recorte. Los temas incluyen referencias DP, izaje, SIMOPS, aislamiento, permisos y puntos de sujeción.

**Balance de rescate de tandas 35–38: 4 recuperables mediante edición derivada y 30 que requieren rediseño/reconstrucción.** Los 34 originales permanecen intactos. No se han generado todavía las imágenes derivadas ni se han integrado como aprobadas.

La fase de rescate debe producir copias nuevas en carpetas de revisión, conservar los originales, validar terminología/seguridad y someter los resultados a aprobación antes de sustituir referencias en el curso.


## Addendum — verificación de integración contra los archivos actuales (16 Dec 2026)

Se volvió a comprobar el contenido real de la rama y no solo los resúmenes anteriores:

- El registro maestro `assets/generated_batches/APPROVED-ASSET-REGISTER-ALL-2026-12-16.csv` contiene **417 filas de recursos aprobados**, con 417 rutas únicas bajo `assets/approved_terms/`.
- Las 417 rutas del registro aparecen en `js/oea-visual-map.js`; no se encontró ninguna ruta aprobada ausente del mapa.
- `index.html` carga `js/oea-visual-map.js`.
- `sw.js` incluye el mapa visual y declara que las imágenes aprobadas de tandas 15–38 se almacenan en caché al primer acceso online satisfactorio (no se precargan todas durante la instalación).
- El nombre de caché actual es `oea-course-v4-approved-visuals-batches15-38-417-r3-20261216`.

**Estado verificado en esta rama:** 417 aprobadas e integradas en el mapa visual; 226 siguen pendientes (643 del inventario menos 417 del registro aprobado). Por tanto, el recuento anterior de 414 queda sustituido por el registro actual de 417. Esto acredita integración en el mapa/código de la rama TEST, no prueba de visualización en cada lección ni prueba offline en Android.

### Revisión de las pendientes para aprobación adicional

Se contrastaron las colas individuales y la evidencia visual disponible. Las candidatas de tanda 34 (14) ya están en el registro aprobado y sus rutas ya están en el mapa; no deben contarse otra vez. Para tandas 35–38, las decisiones documentadas mantienen 34 imágenes pendientes: 4 de tanda 37 son recuperables mediante edición derivada y 30 requieren reconstrucción/rediseño. Las cuatro recuperables se inspeccionaron visualmente en sus originales: sus tarjetas presentan elementos de encuadre/contenido que deben corregirse; no son aprobables sin cambios. Las restantes listas de rework también mantienen defectos concretos de contenido, texto, tablas o seguridad.

No se añadió ninguna aprobación nueva en esta pasada, porque no se encontró una imagen pendiente que pudiera pasar a aprobación final sin corregirla o sin validación técnica. Tampoco se integró ningún duplicado. La siguiente acción válida es crear versiones derivadas corregidas de las cuatro recuperables y reconstruir los reworks por prioridad; después se inspecciona cada derivado y solo entonces se actualizan el registro y el mapa.

Los PNG originales permanecen intactos. No se modificó `main`.
