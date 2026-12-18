# OEA — 880-image completeness audit (baseline)
Date: 2026-12-17
Branch: `image-inventory-audit-2026-12-15`
Scope: repository-wide image inventory, all 640 course vocabulary routes, approved/pending batch registers, and service-worker paths.

## Executive result
**The 880-image set is not complete or fully integrated.** The audit found missing source batches, broken image routes, and a mismatch between the stated target count and the historical manifest. Do not publish a “complete” status yet.

## Repository image inventory
- Image files present in the branch tree: **797**.
- Unique binary image contents by Git blob SHA: **726**.
- Exact duplicate file copies: **71**. Most are the same approved PNG copied into `assets/approved_terms/` while the original remains in its generated-batch folder; they are duplicate storage paths, not 71 additional illustrations.
- Individual PNG crops in batches 13–38: **643** (25 each in batches 13–37; 18 in batch 38).
- Approved register: **449** unique file rows; all 449 source paths exist.
- Pending disposition ledger: **194** unique file rows.
- Approved and pending rows have **zero path overlap** and reconcile exactly to the 643 batch PNGs: 449 + 194 = 643.

The 797 image-file count includes the 643 batch PNGs plus supporting app/scene images, the recovered JPG set and approved copies. It is not equivalent to 797 unique vocabulary illustrations.

## Target-count discrepancy
The user is tracking **880 images**. Historical repository documentation also describes a target of **874 approved, unique maritime illustrations**. No single 880-row authoritative manifest was recovered in this branch. These target definitions must be reconciled before a final 880/880 claim.

For reference only:
- Against 880 file paths, 797 present means a numerical gap of **83 paths**.
- Against 880 unique binary images, 726 unique means a numerical gap of **154 unique images**.
- Against the historical 874-unique-illustration target, 726 unique means a numerical gap of **148 unique images**.

These are inventory comparisons, not a verified list of exactly which 83/148/154 images are missing. Supporting images and duplicate copies mean they cannot be treated as approved vocabulary coverage.

## Missing early source batches
The current branch contains no individual image folders for batches 1–12.
- Batches 1–6: only a text register describing **27 panels** across six original collages is available. The original collages are not present in the branch.
- Batches 7–12: no source files or reliable itemized register were recovered.
- The historical recovery report says the backup ZIP was kept outside the repository. A search of the available Library did not locate that ZIP or the six original collage files.

Therefore batches 1–12 cannot be visually audited or integrated from the currently accessible source material. Do not invent their filenames or count them as approved.

## Course vocabulary route audit
The 16 course-data files contain **640 unique vocabulary entries**. The effective (last-declaration-wins) image map was compared with the actual repository tree:

| Route status | Terms | Meaning |
|---|---:|---|
| Mapped path exists | **412** | The effective visual-map path resolves to a real repository file. |
| Broken map, exact-name asset exists | **35** | The term has a same-slug image in a batch folder, but the effective map still points to a missing path. These require a controlled path correction after disposition checks. |
| No existing exact-name asset | **193** | No exact filename asset was found; locate a semantically correct existing image or create/review a new one. |
| **Total** | **640** | |

Thus **228/640 course terms still have an unresolved route**. A matching filename alone is not visual approval, and a technical HOLD or REWORK item must not be exposed in the course merely to make the route count look complete.

The visual map contains 888 effective term keys and 887 distinct image target paths; **337 distinct target paths do not exist** in the repository. Some are legacy aliases outside the 640 current course terms, so they need a separate key-by-key reconciliation rather than bulk creation of empty placeholder files.

## Service worker and offline findings
- The service-worker CORE list previously contained nonexistent asset URLs that could cause `cache.addAll()` to reject installation.
- Those nonexistent CORE entries were removed and the cache name was advanced.
- The current CORE and OPTIONAL_SCENES lists contain **152 distinct image paths**, all of which exist in the branch tree (0 missing paths).
- Service-worker JavaScript syntax check: **PASS**.
- The service worker also caches successful image fetches dynamically. Images outside the 152-item initial cache are not guaranteed offline until they have been requested while online.
- This only verifies the path list and syntax. It does not prove a deployed browser has installed the worker, downloaded every mapped image, or reopened the app offline.

The service worker currently caches images on successful online fetch as well as the initial CORE set. Many valid mapped paths are not part of the initial CORE list; they are only available offline after being requested while online. A full offline test must exercise the complete course image set or an explicit module-download flow.

## Detailed machine-readable inventories
- `docs/OEA-FULL-IMAGE-FILE-INVENTORY-797-2026-12-17.csv` — every image file path, blob SHA, duplicate group, approval/pending status, map references and CORE-cache membership.
- `docs/OEA-640-COURSE-TERM-IMAGE-ROUTE-AUDIT-2026-12-17.csv` — one row per course vocabulary term with the effective map path, existence check, and exact-filename fallback.

## Required closure sequence
1. Recover the original backup ZIP/collages or the original itemized register for batches 1–12; inspect those sources before assigning dispositions.
2. Resolve the 35 exact-name broken routes, respecting each image's approval/HOLD/REWORK state.
3. Resolve the other 193 course terms by finding a semantically correct existing image or producing a new one; do not use generic scene substitutions as exact vocabulary art.
4. Reconcile all 887 effective visual-map target paths, including non-course aliases, and remove or replace every nonexistent reference.
5. Reconcile the 880 target against the historical 874 unique illustration manifest and create one authoritative 880-row inventory with stable IDs and one disposition per image.
6. Run browser, Android/iOS, first-install, module-download and offline-reopen checks before marking any item fully integrated.

## Protection and status
- All work remains on `image-inventory-audit-2026-12-15`.
- `main` was not modified.
- This report is a baseline audit, not an approval of the remaining items and not a declaration that 880 images are integrated.


## Addendum — inventario físico y corrección de rutas (17 dic 2026)

Se repitió la inspección del árbol Git recursivo después de los cambios de rutas.

### Archivos físicos presentes
- **959 archivos de imagen**: 876 PNG y 83 JPG.
- **739 contenidos binarios únicos** por SHA de Git.
- **220 copias exactas adicionales** entre rutas. Se conservan; muchas corresponden a copias en `assets/approved_terms/` mientras el original permanece en su carpeta de tanda.
- Distribución: 673 archivos bajo `assets/generated_batches/` (643 originales de tandas 13–38 y 30 derivados recuperados de 35–38), 235 bajo `assets/approved_terms/`, 14 bajo `assets/terms/` y 37 recursos de apoyo/escena.
- Inventario físico nominal creado: `docs/OEA-PHYSICAL-ASSET-INVENTORY-959-2026-12-17.csv`. Incluye ruta, SHA, tamaño, grupo, cantidad de referencias del mapa y marca de duplicado binario exacto.

Este recuento de 959 rutas no significa 959 ilustraciones únicas de vocabulario ni demuestra que el objetivo de 880 esté completo.

### Reparación de referencias
Se corrigieron **113 declaraciones literales** del mapa que apuntaban a SVG inexistentes en `assets/terms/` cuando había un PNG de igual nombre en `assets/approved_terms/`. No se crearon imágenes falsas ni se reasignaron archivos fuente sin aprobación. Se avanzó el nombre de caché del service worker a `oea-course-v4-full-image-audit-r10-20261217`.

### Cobertura efectiva de los 640 términos
Se relevaron los 16 archivos de datos del curso y el mapa con la normalización que usa la aplicación:

| Estado | Términos |
|---|---:|
| Ruta existente en `assets/approved_terms/` | **203** |
| Ruta existente fuera de `approved_terms/` (fuente u otro recurso; no equivale a aprobación) | **237** |
| Sin clave exacta en el mapa | **200** |
| Clave con ruta rota | **0** |
| **Total** | **640** |

Los 200 términos sin clave exacta todavía necesitan una asociación didáctica exacta o una ilustración nueva. Los 237 recursos existentes fuera de `approved_terms/` no se consideran aprobados automáticamente.

### Rutas efectivas heredadas fuera del bloque actual de 640 términos
Al aplicar la normalización y resolver claves duplicadas, quedan **68 destinos efectivos ausentes**:
- **35** tienen un archivo con el mismo nombre en otra ubicación, pero siguen en HOLD hasta comprobar su disposición.
- **33** no tienen un archivo con el mismo nombre en el árbol.
- Registro nominal: `docs/OEA-EFFECTIVE-MAP-68-UNRESOLVED-ROUTES-2026-12-17.csv`.

Estas 68 rutas heredadas no se suman a las 880 imágenes ni se confunden con los 200 términos actuales sin clave exacta.

### Estado de la meta de 880
La rama no contiene los originales de las tandas 1–12: de 1–6 solo existe el registro textual de 27 paneles de collage; 7–12 no tienen fuentes recuperadas. El manifiesto histórico disponible contiene 876 IDs, no 880. Los 643 PNG fuente de las tandas 13–38, 30 derivados recuperados y copias de integración no permiten completar por inferencia los IDs faltantes. **La meta 880/880 sigue abierta y no certificada.**

### Protección y pruebas
- Todo permanece en `image-inventory-audit-2026-12-15`; `main` no se modificó.
- No se borraron originales ni se promovieron HOLD/REWORK por inferencia.
- La verificación es estática sobre el árbol Git y el código. No se ejecutó una prueba real de renderizado, instalación inicial, Android/iOS ni reapertura offline; por ello no se declara runtime verificado.


## Addendum — conciliación del registro de aprobación y las rutas (17 dic 2026)

El registro `assets/generated_batches/APPROVED-ASSET-REGISTER-ALL-2026-12-16.csv` contiene **598 rutas aprobadas únicas**; las 598 rutas existen físicamente en el árbol Git. Su distribución actual es:
- **222** rutas dentro de `assets/approved_terms/`.
- **376** rutas que siguen en sus carpetas `assets/generated_batches/`.

De esas 598 rutas aprobadas, **584** aparecen referenciadas en el mapa visual y **163** aparecen como rutas literales en el service worker. La aplicación también almacena recursos dinámicamente después de una descarga en línea; por ello, no aparecer en el texto del service worker no significa que el archivo no pueda descargarse, pero sí significa que no se puede garantizar su disponibilidad offline antes de haberlo solicitado. Las 598 rutas aprobadas existen; esto no equivale a 598 pruebas de renderizado/offline.

El inventario físico CSV fue ampliado con cuatro controles adicionales por archivo: pertenencia al registro aprobado, número de referencias del mapa, referencias literales del service worker y grupo de duplicado binario. Así se puede distinguir una copia aprobada de un original de tanda y de un recurso que solo se descarga dinámicamente.


## Corrección del registro aprobado — 17 dic 2026

Al contrastar el registro maestro con el ledger de integración se encontraron **13 PNG ya presentes en `assets/approved_terms/`, con ruta exacta en el mapa y referencia en el service worker, pero ausentes del CSV maestro de aprobaciones**. Se añadieron al registro maestro y al inventario físico:

- Tandas 18–19, 25–26, 30, 32–34.
- Archivos: `thruster-response-time`, `squat-effect`, `service-due-date`, `rest-hour-record`, `competency-matrix`, `professional-reference`, `emergency-generator`, `lifting-point-identification`, `distress-call`, `echo-sounder-alarm-setting`, `navigation-light-configuration`, `position-sensor-integrity` y `safety-message`.

El registro aprobado queda ahora en **611 rutas únicas**, todas existentes: **235** en `assets/approved_terms/` y **376** en carpetas de tanda. De las 611, 584 aparecen en el mapa visual y 176 aparecen literalmente en el service worker. El inventario físico se actualizó para marcar esas 13 rutas como incluidas en el registro aprobado.

La aprobación es didáctica. El estado de ejecución sigue siendo `INTEGRATED_IN_CODE_PRECACHE_RUNTIME_PENDING` para las 13; no se declara prueba real de renderizado ni de reapertura offline.


## Addendum — recuperación de ruta heredada “shore office” (17 dic 2026)

Se reconcilió una de las 68 rutas heredadas ausentes: el término **shore office** ya tenía una imagen fuente exacta en `assets/generated_batches/OEA_batch31_25_separadas/shore-based-operations-office.png`, y esa misma ruta constaba en el registro maestro de aprobaciones. Por tanto, no se promovió un HOLD ni se infirió una aprobación: se reutilizó una imagen ya aprobada.

- `js/oea-visual-map.js`: la clave `shore office` ahora apunta a esa ruta aprobada existente.
- `sw.js`: se añadió la misma ruta a `CORE` para precache de instalación y uso offline.
- `docs/OEA-EFFECTIVE-MAP-68-UNRESOLVED-ROUTES-2026-12-17.csv`: la fila quedó como `RESOLVED_APPROVED_REGISTERED_SOURCE`.

Resultado del ledger de rutas: **1 resuelta y 67 todavía abiertas**. De las abiertas, **34** tienen un archivo homónimo en una carpeta de tanda pero siguen HOLD/no aprobadas; **33** no tienen candidato exacto. Los originales se conservaron. El precache fue corregido en código, pero requiere prueba real de instalación y reapertura offline antes de declarar runtime verificado.


## Addendum — revisión visual y conciliación adicional de rutas heredadas (17 dic 2026)

Se revisaron visualmente los seis candidatos de la tanda 36 que no tenían registro individual en el ledger de 194. Dos se consideraron aptos como ayudas de vocabulario, sin certificación operacional:

- `message-acknowledgement-time.png`: la pantalla representa claramente el mensaje recibido, su acuse y el intervalo de reconocimiento. Los valores son ilustrativos, no un plazo normativo.
- `message-authentication.png`: la lista visual asocia correctamente la autenticación con verificación de remitente, distintivo de llamada, clave y contenido. Es una ayuda de vocabulario, no un procedimiento de ciberseguridad certificado.

Ambas rutas se registraron como aprobación visual, se añadieron al mapa exacto, al precache `CORE`, al registro maestro y al inventario físico. No se copiaron ni alteraron los originales.

Los otros cuatro candidatos de tanda 36 permanecen HOLD: `critical-message-format.png` y `readiness-declaration.png` contienen datos/identificadores de buque de ejemplo que podrían confundirse con datos operativos; `emergency-call-sign.png` usa un distintivo ficticio repetido como si fuera una llamada real; `emergency-contact-list.png` presenta números telefónicos de ejemplo que podrían confundirse con contactos reales. Requieren rediseño con datos inequívocamente ficticios o sin datos de contacto/identificación.

### Estado actualizado de rutas heredadas
- **3 resueltas**: `shore office`, `message acknowledgement time` y `message authentication`.
- **65 abiertas**: 32 con archivo homónimo aún no aprobado y 33 sin candidato exacto.
- De las 32 con candidato, **27** siguen explícitamente `REWORK_PENDING` en el ledger de 194; los otros **5** permanecen HOLD fuera de ese ledger.

El registro maestro queda en **613 rutas aprobadas únicas**. Las dos aprobaciones nuevas son didácticas únicamente. Renderizado real y reapertura offline siguen pendientes de prueba en navegador/dispositivo.


## Addendum — cobertura exacta de vocabulario de los 16 módulos (17 dic 2026)

Se volvieron a leer los 16 archivos `course-data1.js` a `course-data16.js` y se contrastaron los 640 términos únicos con las claves explícitas del mapa visual. Con el análisis reproducible de las claves literales del mapa se obtuvieron **438 términos con clave exacta** y **202 términos sin clave exacta**. El conteo anterior de 200 queda supersedido por esta nueva extracción; no se ocultó ni se compensó la diferencia.

Se creó `docs/OEA-COURSE-TERMS-202-NO-EXACT-MAP-REVIEW-2026-12-17.csv`, con módulo, lección, término y la clave existente más parecida solo como pista de revisión. **Ninguna coincidencia aproximada se asignó automáticamente**: términos relacionados como “crew complement” y “crew”, o “vessel call sign” y “emergency call sign”, no son equivalentes exactos para el enrutamiento didáctico.

Los 202 términos requieren decisión semántica y visual individual; no se deben rellenar con imágenes genéricas solo para elevar la cobertura. El registro maestro contiene ahora **613 rutas aprobadas únicas**, tras las dos aprobaciones visuales adicionales de la tanda 36.


## Addendum — rescate visual de rutas de tandas 30–34 y recurso offshore (17 dic 2026)

Se revisaron visualmente más candidatos que estaban retenidos por falta de conciliación exacta de recuperación. Bajo el criterio del usuario —asociación visual didáctica, no certificación técnica— se aprobaron **12 imágenes adicionales**:

- Tanda 31: `equipment-isolation.png`, `maintenance-delivery-schedule.png`, `email-attachment.png`, `supplier-follow-up.png` y `shore-office-approval.png`.
- Tanda 32: `vessel-public-address-system.png` y `repeat-instruction.png`.
- Tanda 33: `rigging-arrangement-drawing.png` y `crane-wire-termination.png`.
- Tanda 34: `route-validation.png` y `navigational-equipment-status.png`.
- Recurso legacy: `assets/offshore-platform.jpg`, que representa claramente una plataforma offshore, un buque de apoyo y personal de cubierta.

Las 12 rutas fueron agregadas al registro maestro, mapa exacto, inventario y precache `CORE`. Las 11 imágenes que pertenecen al ledger de 194 cambiaron a aprobación visual didáctica; el recurso offshore legacy no pertenece a ese ledger. Se conservaron los originales.

No se aprobaron los candidatos que muestran recortes que afectan títulos o contenido, texto contradictorio, datos de buque de ejemplo o errores de rotulación. Entre los retenidos están `inspection-due-list.png`, `inspection-close-out.png`, `command-philosophy.png`, `leadership-style.png`, `crew-appraisal.png`, `equipment-service-report.png`, `daily-vessel-report.png`, `portable-gas-detector.png`, `emergency-response-party.png`, `shipboard-pollution-response-plan.png`, `crane-slew-limit.png`, `pilot-card.png` y `bridge-watch-handover-checklist.png`; las causas incluyen recortes de texto, datos identificativos de ejemplo y errores visibles. No se transformaron en aprobaciones automáticas.

### Estado consolidado después del rescate
- Registro maestro: **625 rutas aprobadas únicas**.
- Rutas heredadas: **15 resueltas** y **53 abiertas**.
- De las 53 abiertas, **20** tienen un archivo homónimo aún retenido y **33** no tienen candidato exacto.
- De los 20 candidatos abiertos, **16** siguen `REWORK_PENDING` en el ledger de 194 y **4** siguen HOLD fuera de ese ledger.
- En el ledger normalizado de 194, 11 filas adicionales pasaron de REWORK a aprobación visual; en el estado postintegración quedan 160 aprobadas, 13 integradas con runtime pendiente y 21 REWORK pendientes.

Las aprobaciones son únicamente didácticas. No se ha validado la exactitud operacional de los documentos, datos de ejemplo o configuraciones representadas. La prueba de renderizado real y de reapertura offline continúa pendiente.


## Addendum — verificación cruzada de términos mapeados (17 dic 2026)

La comparación final de los 640 términos únicos con las claves del mapa, aplicando la normalización y el comportamiento de claves repetidas del código, confirma **438 términos con clave exacta** y **202 sin clave exacta**. De los 438 mapeados, las rutas físicas existen para todos: **434 apuntan a rutas incluidas en el registro de aprobaciones** y **4 apuntan a fotografías de apoyo existentes pero aún no incluidas en el registro** (`crew-rank-officers.jpg`, `helm-order-merchant-freighter.jpg`, `rudder-angle-indicator-passenger-ship.jpg`, `engine-telegraph-photo.jpg`). Estas cuatro no se elevaron a aprobación sin revisión visual individual.

Por tanto, no hay rutas físicas rotas entre los 438 términos con clave exacta en esta extracción; el déficit principal de cobertura exacta sigue siendo los 202 términos sin clave, más las cuatro rutas de apoyo pendientes de aprobación formal. El CSV de 202 términos conserva las claves parecidas solo como pistas, sin asignaciones automáticas.
