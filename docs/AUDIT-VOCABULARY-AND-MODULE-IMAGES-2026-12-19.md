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


## Primera inspección visual real — Módulo 1, lecciones 1 y 2 (19-12-2026)

Se abrieron e inspeccionaron los archivos de imagen del repositorio, no solo sus nombres. Hallazgos confirmados:

### Lección 1
- `department-assignment.png`: la ilustración muestra a un tripulante frente a un tablero con los departamentos Deck, Engine y Catering. La semántica corresponde a “department assignment”. Tiene estilo ilustrado/anime y texto inglés legible. **Candidato visualmente válido**, pendiente de verificar fecha/lote frente a cualquier sustituto y de probar el despliegue en la app.
- `reporting-line.png`: el contenido representa una jerarquía de mando (Master, Chief Officer, 2nd Officer y DP Operator). Corresponde a “reporting line” en contexto marítimo. **Candidato visualmente válido**, pendiente de prueba funcional y trazabilidad de lote.
- `vessel-call-sign.png`: muestra una radio/consola con “CALL SIGN” y un identificador alfanumérico. **Correspondencia semántica válida** para “vessel call sign”; pendiente de prueba funcional y trazabilidad de lote.
- `crew-complement.jpg`: muestra cinco personas de diferentes funciones/uniformes bajo el rótulo “Crew Complement”. El concepto general es compatible, pero mezcla perfiles de cubierta, ingeniería y catering; requiere revisión del término exacto que enseña el curso y de la coherencia visual merchant marine antes de aprobarse. Se mantiene sin aprobación.

### Lección 2
- `bridge-logbook.png`: muestra un “Communication log”, no un bridge logbook identificable como diario/cuaderno de navegación del puente. **No aprobar para “bridge logbook”** con la evidencia actual.
- `night-order-book.png`: tiene exactamente el mismo contenido binario que `bridge-logbook.png` (mismo SHA de Git: `6f823ba761ac2e43fae7a1a283f2b282c5c4d1d7`). Por tanto, ambas asignaciones no pueden considerarse imágenes distintas. **No aprobar para “night order book”**.
- `outgoing-officer.png`: ilustra “Watch Rotation / Watch Handover”, no identifica claramente al outgoing officer. **No aprobar todavía** para el término exacto.
- `relieving-officer.png`: ilustra “Watch relief” y el relevo entre oficiales en el puente. Es conceptualmente cercano a “relieving officer”, pero el texto se refiere al proceso de relevo, no inequívocamente al oficial. **Mantener como candidato, no aprobado**, hasta verificar el contenido pedagógico exacto.

### Resultado de esta muestra
- 7 archivos inspeccionados visualmente.
- 3 correspondencias semánticas válidas como candidatas: department assignment, reporting line y vessel call sign.
- 2 imágenes no aprobadas por discrepancia/duplicación: bridge logbook y night order book.
- 2 pendientes de confirmación semántica: crew complement y relieving officer; outgoing officer también queda sin aprobación.
- No se modificaron asignaciones del curso ni se borraron archivos. No se ha probado aún el evento Listen en navegador. Esta muestra no representa una aprobación global de los 880 términos.

**Criterio de aprobación:** correspondencia visual explícita, estilo profesional de marina mercante/offshore, encuadre completo, legibilidad y calidad suficiente, ausencia de duplicación indebida y trazabilidad de fecha/lote. Una ruta existente o un nombre de archivo coincidente no basta.


## Continuación de inspección visual — Módulo 1, lecciones 3 a 8 (19-12-2026)

Se inspeccionaron visualmente los archivos de imagen que actualmente aparecen en los registros de estas lecciones. También se consultó el historial de Git de tres archivos de la muestra (lecciones 3, 4 y 5): sus primeras incorporaciones visibles en la rama corresponden al 18-12-2026. Esa fecha reciente de commit no elimina la necesidad de evaluar si el diseño se ve actual ni demuestra por sí sola la fecha de creación original.

### Hallazgos
- **L3 — defect notification / `defect-notification.png`:** muestra un formulario “Deficiency Notice” con aviso de daño en pasamanos. La idea se relaciona con notificación de deficiencia, pero el texto principal usa “Deficiency Notice”, no “Defect Notification”. Además, el diseño lleva marco de ficha numerada y rótulos bilingües tipo lámina didáctica que no cumplen el estándar visual moderno requerido. **No aprobar por ahora.**
- **L4 — standby position / `standby-position.png`:** la imagen dice “Transfer Station Keeping” y “DP Position Keeping”. No representa inequívocamente la instrucción o ubicación de “standby position”; confunde el término con station keeping. **No aprobar.** También utiliza el marco gráfico numerado antiguo.
- **L5 — steering gear alarm / `steering-gear-alarm.png`:** pantalla moderna de alarma que muestra “STEERING GEAR ALARM” y un ángulo de timón. La correspondencia semántica es directa y el diseño es más actual que las fichas ilustradas anteriores. **Candidata fuerte**, pero falta comprobar su procedencia/lote y probarla en la interfaz antes de aprobarla.
- **L6 — defective repeater / `defective-repeater.png`:** la imagen muestra un aviso genérico “Equipment Fault”, no un repetidor defectuoso. **No aprobar**; además, vuelve a usar la plantilla antigua con número y banda superior.
- **L7 — read-back / `read-back.png`:** muestra a un oficial comunicándose con otro en el puente, con gesto de confirmación. La escena representa razonablemente la repetición/confirmación de una orden, sin texto superpuesto y con estilo anime semirrealista profesional. **Candidata fuerte**, pendiente de prueba funcional y trazabilidad de origen/lote.
- **L8 — personnel directory / `personnel-directory.png`:** muestra a una tripulante consultando un directorio de personal. Correspondencia visual adecuada; texto pequeño no legible, pero no es esencial para identificar el concepto. **Candidata**, pendiente de comprobar que la escena corresponda al contexto de directorio de tripulación y no de personal de oficina genérico.
- **L8 — sign-on record / `sign-on-record.png`:** muestra una hoja titulada “CREW LIST”, con nombre, rango, fecha de incorporación y firma. Es compatible con un registro de incorporación/embarque, aunque el título visible es “Crew List”. **Candidata**, pendiente de validar la definición pedagógica exacta y el lote.

### Resultado acumulado de esta continuación
- Se inspeccionaron 7 archivos de las lecciones 3–8.
- Candidatas con correspondencia visual prometedora: steering gear alarm, read-back, personnel directory y sign-on record (4; ninguna aprobada todavía).
- No aprobadas: defect notification, standby position y defective repeater (3).
- Los diseños con cabecera numerada, bandas azules, traducciones incrustadas y composición de tarjeta repetida se consideran visualmente anticuados para el estándar solicitado, aunque su commit sea reciente. No se aceptan por el mero hecho de haber sido incorporados a Git en diciembre de 2026.
- No se modificaron asignaciones, no se borraron imágenes y no se ejecutó todavía una prueba de Listen en navegador.

**Regla reforzada:** fecha reciente de incorporación al repositorio y apariencia moderna son dos controles distintos. Para aprobar una imagen deben cumplirse ambos, además de la correspondencia semántica y la calidad técnica. Si no se puede demostrar su lote/antigüedad original, queda pendiente.


## Inspección visual — Módulo 2, lecciones 1 a 6 (19-12-2026)

Se abrieron los ocho archivos que tienen ruta en los registros de las lecciones 1–6 y se evaluaron por contenido, correspondencia, estilo y actualidad visual. La mayoría de estos archivos pertenece a una estética anime semirrealista offshore más moderna, pero eso no convierte automáticamente su correspondencia en correcta.

- **L1 — task briefing:** escena de un supervisor explicando una tarea a un grupo de tripulantes en cubierta. Correspondencia clara. **Candidata fuerte**, falta trazabilidad del lote y prueba funcional.
- **L3 — stop-work authority:** tripulante con mano levantada para detener una operación de izado. Correspondencia clara y contexto offshore. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **L3 — manual handling:** dos tripulantes levantando una caja con EPP. Correspondencia directa. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **L4 — worksite handover:** dos trabajadores offshore intercambiando documentación en el área de trabajo. Correspondencia adecuada. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **L5 — designated work leader:** muestra a un supervisor frente a un grupo, pero la cabecera incrustada dice “DP Console” y el contexto no deja claro que sea un líder designado de trabajo. **No aprobar**: rótulo incorrecto y ambigüedad semántica.
- **L5 — pre-job briefing:** supervisor presenta una hoja de seguridad a un grupo antes del trabajo. Correspondencia adecuada. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **L6 — oil-contaminated deck:** muestra claramente una mancha de aceite en cubierta con personal inspeccionándola y conos de seguridad. Correspondencia directa. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **L6 — deficient lighting:** la imagen dice “Emergency Lighting” y muestra luminarias de emergencia encendidas. No representa iluminación deficiente; es prácticamente el concepto opuesto. **No aprobar**.

### Estado de la muestra
- 8 archivos inspeccionados visualmente.
- 6 candidatas fuertes por contenido: task briefing, stop-work authority, manual handling, worksite handover, pre-job briefing y oil-contaminated deck.
- 2 no aprobadas: designated work leader (rótulo/semántica incorrectos) y deficient lighting (concepto contrario).
- No se aprobaron formalmente ni se modificaron registros, porque falta acreditar la fecha/lote de origen y comprobar el comportamiento de Listen.

### Control de antigüedad
Los commits de incorporación observados para parte del inventario de módulos 1–8 datan del 18-12-2026. Esto acredita cuándo se añadió el archivo a esa rama, no necesariamente cuándo se creó la ilustración. Por ello, se mantiene el requisito de verificar manifiesto/lote de origen. Las imágenes con marco numerado, encabezados tipo ficha o traducciones incrustadas no se aceptan como modernas solo por tener un commit reciente.


## Continuación visual — Módulo 2, lecciones 7–8 y módulo 3, lecciones 1–4 (19-12-2026)

### Módulo 2, lecciones 7–8
Los dos registros contienen diez términos y no tienen rutas de imagen asignadas. Por tanto, no hay archivos enlazados que se puedan aprobar visualmente en estas lecciones. Se mantienen los diez términos como pendientes de búsqueda entre los activos existentes del proyecto; no se crearán ni se asignarán imágenes por suposición.

### Módulo 3, lecciones 1–2: cinco archivos inspeccionados
- **installation manager:** el archivo muestra “Management Responsibility” y una escena de gestión, no identifica a un installation manager. **No aprobar** por discrepancia semántica y cabecera incorrecta.
- **approach corridor:** vista desde la proa de un buque hacia una instalación offshore, con corredor de aproximación delimitado. **Candidata fuerte** por correspondencia visual y contexto offshore; pendiente de trazabilidad del lote y prueba funcional.
- **standby area:** buque de suministro esperando cerca de una instalación offshore y una boya. **Candidata fuerte**; pendiente de validar que la zona de espera esté representada de forma inequívoca y de comprobar lote/prueba funcional.
- **platform radio identifier:** la imagen muestra “Urgency traffic / PAN-PAN” en un equipo GMDSS, no el identificador de radio de una plataforma. **No aprobar**.
- **manifold connection:** dos tripulantes conectan una línea a un manifold con bridas y tuberías visibles. **Candidata fuerte**; pendiente de trazabilidad y prueba funcional.

### Módulo 3, lecciones 3–4
Los registros de estas lecciones contienen diez términos y ninguna ruta de imagen. No se ha encontrado una asignación visual que pueda inspeccionarse desde estos registros. Se mantienen como pendientes, sin inferir que una imagen con nombre parecido sea correcta.

### Balance de esta continuación
- 5 archivos inspeccionados visualmente en M3 L1–L2.
- 3 candidatas fuertes: approach corridor, standby area y manifold connection.
- 2 no aprobadas: installation manager y platform radio identifier.
- 20 términos sin ruta en M2 L7–L8 y M3 L3–L4.
- No se modificaron asignaciones ni se borraron activos. Ninguna candidata se convierte en aprobada hasta verificar fecha/lote original y funcionamiento en Listen.


## Inspección visual — Módulo 3, lecciones 5–8 y módulo 4, lecciones 1–2 (19-12-2026)

### Módulo 3, lecciones 5–7: cinco archivos inspeccionados
- **operational delay:** pantalla moderna con “OPERATION DELAYED”, ETA y estado waiting. Correspondencia directa. **Candidata fuerte**, pendiente trazabilidad del lote y prueba Listen.
- **transfer postponement:** oficial comunica por radio mientras una pizarra indica “Transfer / Postponed”. Correspondencia directa y contexto de puente. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **wave period:** la imagen lleva el rótulo “Sea State” y muestra olas, sin representar ni medir el periodo entre crestas. **No aprobar** para “wave period”.
- **weather observation:** oficial registra viento, visibilidad, estado de mar y nubes. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **stand-off distance:** pantalla de navegación muestra buque, instalación y distancia de 1.5 nm. **Candidata fuerte**, pendiente de verificar que la distancia represente el concepto requerido y de probarla en app.

### Módulo 3, lecciones 7–8 y módulo 4, lección 2
- M3 L8: los cinco términos no tienen ruta de imagen asignada.
- M4 L2: los cinco términos no tienen ruta de imagen asignada.
- M3 L7: el registro solo tiene una ruta (stand-off distance), inspeccionada arriba; los otros cuatro términos carecen de imagen.
- No se asignan imágenes por semejanza del nombre ni se inventan rutas para los términos faltantes.

### Módulo 4, lección 1: un archivo inspeccionado
- **hydraulic power pack:** imagen de una unidad hidráulica con motor eléctrico, manómetro, depósito y panel de control; el rótulo coincide con el término. **Candidata semántica fuerte**, pero el estilo de ficha con título incrustado y composición tipo catálogo se ve menos actual que el estándar visual preferido. No aprobar todavía; requiere confirmar lote/origen y comparar con alternativas más recientes y modernas existentes.

### Balance de esta continuación
- 6 archivos inspeccionados: 4 candidatas fuertes (operational delay, transfer postponement, weather observation, stand-off distance), 1 no aprobada (wave period) y 1 candidata semántica condicionada (hydraulic power pack).
- 14 términos sin ruta en M3 L7–L8 y M4 L2, más cuatro términos sin ruta en M3 L5–L6; en total 18 términos sin ruta en los registros mencionados.
- Ninguna imagen se ha aprobado formalmente, asignado o borrado en esta fase. La antigüedad original/lote y la prueba real de Listen siguen siendo condiciones de aprobación.


## Inspección visual — Módulo 4, lecciones 3–8 (19-12-2026)

### Lecciones 3–6: cinco archivos inspeccionados
- **test bench:** el archivo muestra un taller marino general (“Marine Workshop”), no un banco de pruebas con equipo bajo ensayo. **No aprobar**.
- **lockout device:** muestra un dispositivo de aislamiento con candado y etiqueta “Do Not Operate”. La correspondencia con lockout device es clara, pero el marco numerado y el título bilingüe incrustado son del formato de tarjetas antiguas. **No aprobar bajo el estándar visual actual**, aunque el objeto sea correcto.
- **technician service report:** muestra a dos personas y un documento de proveedor de servicio; el rótulo es “Service Provider Report”, no un informe técnico de servicio del técnico. **No aprobar** por ambigüedad y plantilla antigua.
- **spare-parts request:** escena de entrega de documentación entre dos personas en una oficina, pero el documento no permite identificar una solicitud de repuestos. **No aprobar** por falta de evidencia visual específica.
- **return-to-service approval:** dos oficiales revisan una lista de comprobación con marcas de aprobación en un entorno de maquinaria. Correspondencia razonable. **Candidata semántica**, pendiente de lote/origen y prueba funcional; no se aprueba todavía.

### Lecciones 5, 7 y 8
Los registros de M4 L5, L7 y L8 no contienen rutas de imagen. M4 L8 incluye “hydraulic accumulator” en estado HOLD_AMBIGUOUS. No se asignan imágenes por inferencia; los 15 términos quedan pendientes de localizar activos existentes que representen cada componente o concepto de forma inequívoca.

### Balance de esta continuación
- 5 archivos inspeccionados.
- 1 candidata semántica condicionada: return-to-service approval.
- 4 no aprobadas: test bench, lockout device, technician service report y spare-parts request.
- 15 términos sin ruta en M4 L5, L7 y L8.
- No se modificaron asignaciones ni se borraron activos. No se han comprobado aún fecha/lote original ni comportamiento en Listen.

**Observación de estilo:** el marco de ficha numerada, banda azul superior y texto bilingüe incrustado sigue apareciendo en activos que tienen commit reciente. Se excluyen del estándar moderno por apariencia, no se consideran aceptables solo por la fecha del commit.


## Inspección visual — Módulo 5, lecciones 1–8 (19-12-2026)

### Archivos inspeccionados
- **L4 — budget approval:** muestra a un ejecutivo sellando un documento “APPROVED”. La acción representa una aprobación presupuestaria de forma general, aunque no se ve claramente un presupuesto ni un contexto marítimo. **Candidata condicionada**, no aprobada; revisar si existe alternativa más específica y moderna.
- **L5 — shore-base inventory:** muestra un inventario de equipos de seguridad (chalecos, extintores, botiquines) con rótulo “Safety Equipment Inventory”. No corresponde al inventario general de la base en tierra. Además, utiliza marco numerado y traducción incrustada. **No aprobar**.
- **L5 — goods receipt inspection:** muestra a una inspectora revisando una pieza recibida en almacén con lista de comprobación. **Candidata fuerte** por correspondencia; pendiente trazabilidad de lote y prueba Listen.
- **L5 — transport arrangement:** muestra coordinación de transporte con ruta, calendario, vehículo y buque de suministro. **Candidata fuerte**, pendiente trazabilidad y prueba funcional.
- **L7 — supporting documentation:** muestra un paquete de documentación de carga (manifest, certificates, reports, approvals). Es un ejemplo específico de documentación de carga, no documentación de soporte genérica. **Candidata condicionada**, requiere verificar el contexto de la lección y buscar alternativa sin plantilla antigua.
- **L8 — delivery discrepancy:** muestra comparación entre lo pedido y lo entregado con discrepancia señalada. **Correspondencia semántica fuerte**, pero el archivo utiliza marco numerado, rótulo bilingüe y plantilla visual antigua. **No aprobar bajo el estándar visual actual**.
- **L8 — technical submittal:** muestra un paquete técnico con dibujos, datasheets, certificados y manuales. **Correspondencia semántica fuerte**, pero también presenta la plantilla antigua numerada y texto bilingüe incrustado. **No aprobar bajo el estándar visual actual**.

### Cobertura observada del módulo 5
- L1–L3: 15 términos, todos sin ruta de imagen.
- L4: 1 ruta (budget approval), inspeccionada arriba; otros 4 términos sin ruta.
- L5: 3 rutas inspeccionadas; 2 términos sin ruta.
- L6: 5 términos sin ruta.
- L7: 1 ruta inspeccionada; 4 términos sin ruta.
- L8: 2 rutas inspeccionadas; 3 términos sin ruta.

### Resultado de esta fase
- 7 archivos inspeccionados visualmente.
- Candidatas fuertes: goods receipt inspection y transport arrangement.
- Candidatas condicionadas: budget approval y supporting documentation.
- No aprobadas: shore-base inventory, delivery discrepancy y technical submittal, debido a discrepancia de alcance o incumplimiento del estándar visual moderno.
- No se cambiaron asignaciones ni se eliminaron archivos. La fecha del commit de incorporación no acredita por sí sola la fecha original de creación. Todas las candidatas siguen pendientes de trazabilidad de lote y prueba funcional en Listen.


## Inspección visual completa — Módulo 6, lecciones 1–8 (19-12-2026)

Se abrieron los 40 archivos referenciados en los ocho registros del módulo 6. Los 40 existen y representan en general el concepto nombrado con distintos grados de precisión; sin embargo, todos comparten una plantilla visual repetida: banda superior azul, número grande de ficha, término y traducción española incrustados, y encuadres de lámina didáctica. Esta estética es precisamente la presentación antigua que el usuario pidió retirar. La fecha de incorporación reciente a Git no corrige ese incumplimiento visual.

### Observaciones semánticas destacadas
- Correspondencia clara: PA system, deck loudspeaker, general emergency alarm, muster list, assembly station, evacuation route, roll-call sheet, station bill, passenger briefing, all-stations call, emergency announcement, abandon-ship signal, lifeboat station, muster point, safety announcement, public-address circuit, alarm panel, announcement script, crew accountability, assembly count, weather warning, restricted deck access, heavy-weather precautions, shelter area, weather-related cancellation, fire boundary, smoke-affected space, man-overboard alert, emergency team leader, emergency escape route, designated assembly point, handrail, restricted passageway, mobility assistance, public-address repetition, announcement log, PA amplifier, PA override switch, muster report y emergency broadcast.
- No se observó en esta muestra una discrepancia conceptual evidente tan grave como las de módulos anteriores. Aun así, “fire boundary” se representa como una puerta cortafuego, una interpretación plausible pero que debe contrastarse con el uso pedagógico exacto del término.
- El problema transversal de los 40 archivos es el mismo: diseño de tarjeta numerada repetido, traducción embebida y dependencia de rótulos, que no cumple el estilo moderno requerido. Algunos encuadres también están muy ajustados a la banda superior y pueden verse cortados en miniatura.

### Dictamen de M6
- 40/40 imágenes abiertas e inspeccionadas.
- 40/40 no se aprueban para la versión visual moderna actual por incumplimiento de la plantilla/estética solicitada, aunque muchas tengan contenido semántico correcto.
- No se borran ni sustituyen todavía: antes hay que localizar en los activos existentes del proyecto imágenes más recientes, modernas y semánticamente equivalentes, y verificar que cada sustitución sea posterior a la actual.
- No se modificaron los registros de asignación ni el código de la aplicación. La prueba de despliegue al tocar Listen sigue pendiente.

**Conclusión:** el estado ASSIGNED_MAP de M6 no equivale a aprobación de calidad. Las 40 asignaciones deben considerarse visualmente rechazadas para la renovación moderna hasta que se encuentre un reemplazo válido más reciente. No se reutilizará una imagen anterior para sustituirlas.
