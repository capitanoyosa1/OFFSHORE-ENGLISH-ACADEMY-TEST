# OEA — Registro de correcciones derivadas de la auditoría histórica
Fecha: 22 de diciembre de 2026
Rama de trabajo: `historical-audit-corrections-2026-12-22`
Repositorio: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`
Base: `v4-preview-staging-2026-12-12`

## Alcance de esta tanda
Se corrigieron únicamente datos de evaluación en los archivos `course-data1.js` a `course-data16.js`. No se modificó `main`, no se fusionó esta rama y no se publicó una nueva versión.

## Hallazgo 1 — Vocabulario repetido
El control histórico del paquete del 11-12-2026 había registrado 640 entradas, 315 términos únicos y 325 apariciones repetidas adicionales. La comprobación de los 16 archivos actuales de contenido, tanto en el repositorio original `OFFSHORE-ENGLISH-ACADEMY/main` como en la rama de preview del repositorio TEST, encontró:
- 16 módulos y 128 lecciones.
- 640 entradas de vocabulario.
- 640 términos únicos después de normalizar mayúsculas, espacios, acentos y puntuación.
- 0 grupos de términos duplicados.
- 0 ejemplos exactamente repetidos.

Conclusión: el defecto de duplicación ya no está presente en las dos versiones actuales comprobadas. No se sustituyeron términos ni se modificó el vocabulario en esta tanda. La revisión de similitud semántica entre ejemplos queda fuera de esta validación exacta.

## Hallazgo 2 — Quiz principal por lección
La estructura actual tenía tres preguntas en el campo `quiz` de cada una de las 128 lecciones, por debajo del objetivo de cinco preguntas. Se añadieron dos preguntas por lección, usando ejemplos operacionales propios de los términos de esa misma lección.

Resultado en esta rama:
- 128 lecciones con exactamente 5 preguntas de quiz.
- 640 preguntas de quiz en total.
- 3 opciones por pregunta.
- Respuesta correcta y explicación presentes en todos los registros.
- 0 registros inválidos en la validación estructural.
- 0 preguntas duplicadas dentro de una misma lección.
- Distribución de respuestas correctas: índice 0 = 214; índice 1 = 213; índice 2 = 213.

Se preservaron las preguntas originales y se redistribuyeron las opciones para evitar que la respuesta correcta quedara sistemáticamente en la misma posición.

## Validaciones estructurales observadas
En las 128 lecciones actuales:
- Vocabulario: 5 entradas por lección.
- Comprensión lectora: 5 preguntas por lección.
- Quiz principal: 5 preguntas por lección tras la corrección.
- Examen de gramática: 5 preguntas por lección.
- Examen de lectura: 5 preguntas por lección.
- Speaking: 5 actividades por lección.
- No faltan los campos de lectura, gramática o diálogo en el conjunto comprobado.

Estas comprobaciones son estructurales; no equivalen a una evaluación humana de calidad pedagógica, precisión técnica de cada distractor ni prueba funcional de la interfaz.

## Estado de publicación
- Rama de corrección creada desde la rama preview del repositorio TEST.
- 16 archivos de datos actualizados en esta rama.
- No se ha fusionado con la rama preview, con `main` ni con el repositorio original.
- No se ha desplegado ni declarado aprobado el funcionamiento de la aplicación.

## Continuación pendiente
Continuar la auditoría histórica con el Punto 2: validar semántica, calidad y progresión de contenidos; después revisar los puntos 3 a 7, contrastando los hallazgos con el código y pruebas reales. No trasladar cambios a producción sin la verificación integral y la revisión correspondiente.


## Punto 2 — Contenido, estructura y progresión pedagógica: revisión y corrección adicional

Se inspeccionaron los 128 registros de lección de los 16 archivos de datos de esta rama. La validación inicial encontró que 60 objetivos de aprendizaje repetían una misma fórmula genérica (“identify the situation, exchange essential information, confirm responsibilities and agree on the next action”) y que 23 escenarios repetían tres plantillas genéricas de inspección, operación de cubierta o emergencia. Aunque los títulos cambiaban, el objetivo o el escenario no especificaban suficientemente la competencia de la lección.

### Corrección aplicada
Se reescribieron objetivos y escenarios para hacerlos específicos en:
- Módulo 7: 8 lecciones de emergencias marítimas.
- Módulo 8: 8 lecciones de operaciones de cubierta.
- Módulo 9: 8 lecciones de DP.
- Módulo 10: 8 lecciones de navegación y guardia.
- Módulo 11: 8 lecciones de operaciones PSV/offshore.
- Módulo 12: 8 lecciones de fast crew boat y transporte de personal.
- Módulo 13: 8 lecciones de inspecciones y seguridad.
- Módulo 14: 8 lecciones de conversación a bordo.

Los nuevos objetivos identifican acciones observables propias de cada lección. Los escenarios incluyen situaciones marítimas concretas, decisiones, comunicaciones o comprobaciones relacionadas con el tema.

### Verificación posterior
- 128/128 lecciones conservan objetivo, escenario, lectura, escritura, respuesta modelo, nota SMCP y tarea de diálogo.
- 0 objetivos duplicados exactamente.
- 0 escenarios duplicados exactamente.
- 0 lecturas duplicadas exactamente.
- 0 tareas de escritura duplicadas exactamente.
- 0 respuestas modelo duplicadas exactamente.
- 0 tareas de diálogo duplicadas exactamente.
- Ya no aparecen las 60 fórmulas genéricas de objetivos ni las 23 plantillas genéricas de escenarios detectadas en la primera revisión.

La nota SMCP permanece idéntica en las 128 lecciones porque es una instrucción transversal de comunicación marítima (uso de fraseología estándar, repetición de información crítica y procedimientos radiotelefónicos). Se conserva deliberadamente como regla común, no se contabiliza como contenido específico de lección ni se presenta como 128 notas distintas.

### Límite de esta validación
La comprobación demuestra integridad estructural y eliminación de plantillas repetidas identificadas; no certifica por sí sola la exactitud técnica de cada procedimiento, la progresión de dificultad entre los 16 módulos, la naturalidad de cada diálogo ni la calidad pedagógica mediante prueba con alumnos. Esas comprobaciones siguen pendientes dentro del Punto 2.


## Nuevo hallazgo del Punto 2 — Correspondencia entre vocabulario y lección

La inspección conjunta de títulos, vocabulario, lectura y diálogo detectó indicios claros de asignación semántica incorrecta de algunos grupos de vocabulario. No basta con que los 640 términos sean únicos: los cinco términos de cada lección deben corresponder al objetivo y a la situación didáctica.

Ejemplos confirmados en el contenido actual:
- Módulo 7, lección 3 “Abandon ship”: el grupo de vocabulario contiene `bilge alarm`, `watertight door`, `flooding rate` y `damage-control team`, mientras la lectura y el diálogo tratan de abandono del buque y muster.
- Módulo 7, lección 4 “Flooding”: el grupo contiene `medical evacuation`, `first-aid kit` y `stretcher party`, aunque la lectura y el diálogo tratan de inundación.
- Módulo 8, lección 2 “Cargo handling”: términos como `boom angle` y `crane radius` corresponden más directamente a operaciones de grúa que al conjunto de manipulación de carga; en la lección 3 “Crane operations” aparecen términos de trincaje como `lashing rod` y `turnbuckle`.
- Módulo 8, lección 8 “Deck reports”: el vocabulario está formado por componentes de aparejos y elementos de izaje (`wire-rope sling`, `master link`, `bow shackle`, `lifting beam`, `container twistlock`), no por lenguaje de informes de cubierta.

Se han identificado además posibles desajustes en los módulos 9 a 13 que requieren cotejo término por término.

### Decisión de control
No se han movido ni reemplazado estos términos en esta tanda. Reasignarlos sin revisar los 640 registros podría crear nuevos duplicados, dejar lecciones sin vocabulario o romper la correspondencia entre traducción, ejemplo e imagen. El siguiente bloque correctivo debe:
1. construir una matriz de los 640 términos con módulo, lección, título, traducción y ejemplo;
2. clasificar cada término como alineado, dudoso o desalineado con la lectura y el diálogo;
3. reasignar grupos completos cuando exista correspondencia demostrable;
4. crear sustitutos técnicos únicos solo cuando sea imprescindible;
5. volver a verificar 640 términos únicos, 5 por lección y ejemplos naturales.

Por tanto, el Punto 2 permanece abierto. La corrección de objetivos y escenarios está aplicada, pero la alineación semántica de todo el vocabulario aún no está certificada.


## Correcciones semánticas adicionales aplicadas

Después de crear la matriz de 640 términos, se realizaron reasignaciones de grupos completos donde el desajuste era claro y la correspondencia podía corregirse sin duplicar entradas:
- Módulo 7: se sustituyó el vocabulario de “Abandon ship” por cinco términos específicos de abandono y muster; el grupo de inundación se trasladó a “Flooding”.
- Módulo 8: se intercambiaron los grupos de “Cargo handling” y “Crane operations” para alinear los términos de ángulo/radio de grúa con la lección de grúa y los términos de trincaje con manipulación de carga.
- Módulo 9: se intercambiaron los grupos de “DP terminology” y “Reference systems”; también los grupos de “DP alarms” y “Loss of position”, para mejorar la correspondencia con los contenidos y diálogos.
- Módulo 13: se intercambiaron los grupos de “Firefighting equipment” y “LSA inspection” para que los términos EPIRB, SART, motor de bote salvavidas y equipos de rescate queden en la lección de LSA.

### Verificación después de las reasignaciones
- 640 entradas de vocabulario.
- 640 términos únicos normalizados.
- 0 grupos duplicados.
- 5 términos por cada una de las 128 lecciones.
- 640 preguntas de quiz, 5 por lección.
- 0 registros inválidos en las preguntas del quiz.
- Objetivos, escenarios y lecturas presentes en las 128 lecciones.

Se creó `OEA-P2-VOCABULARY-ALIGNMENT-MATRIX-2026-12-22.csv` con las 640 entradas, sus traducciones, ejemplos y estado de revisión pendiente, para continuar la auditoría término por término.

## Desajustes semánticos que siguen pendientes de revisión
La matriz no se debe marcar como aprobada todavía. Permanecen candidatos de desalineación que requieren revisión individual y una decisión sin duplicar ni perder vocabulario. Entre ellos:
- Módulo 10: términos de COLREGs frente a términos de contornos/UKC; y términos de Radar/ECDIS frente a VTS, separación de tráfico y órdenes de timón.
- Módulo 12: vocabulario de “Disembarkation” centrado en límites meteorológicos, y vocabulario de “Arrival reports” que contiene principalmente equipo de transferencia.
- Módulo 13: verificar si los términos de “Safety rounds” y “Inspection reports” corresponden exactamente a las tareas y no solo al ámbito general de seguridad.

Estos elementos quedan pendientes de revisión semántica. No se declara completado el Punto 2 ni se certifica el contenido técnico hasta resolverlos y volver a validar el conjunto.


## Continuación de conciliación semántica — 22-12-2026

Se revisaron los vocabularios y contextos operacionales de los módulos 10, 12 y 13.

Correcciones aplicadas:
- Módulo 10: intercambio de los cinco términos entre L4 “Radar and ECDIS” y L8 “Port approach”. El grupo que contiene VTS reporting point, traffic separation zone, fairway speed, pilot boarding speed y wheel order queda ahora en Port approach; el grupo de eco-sonda, error giroscópico, desviación de compás y líneas de índice paralelo queda en L4 para revisión contextual adicional. Esta reasignación mejora el encaje de aproximación portuaria, pero L4 aún requiere revisión terminológica fina.
- Módulo 12: intercambio de los cinco términos entre L3 “Disembarkation” y L6 “Weather limitations”. Los términos de límites meteorológicos quedan ahora en Weather limitations y no en Disembarkation.

Pendientes detectados:
- M10 L3 “COLREGs” conserva términos de contorno de seguridad, aguas someras, UKC y squat; su ubicación debe revisarse frente a Passage planning y Port approach. No se han reasignado por falta de una correspondencia completa y verificada.
- M12 L8 “Arrival reports” conserva vocabulario de equipos/puntos de transferencia; se requiere definir un grupo específico de informes y cierre de llegada antes de cambiarlo.
- M13 L1 “Safety rounds” y L2 “Firefighting equipment” requieren revisión fina para separar vocabulario de rondas generales, equipos contra incendios y equipos de salvamento. M13 L3 “LSA inspection” sí contiene términos de salvamento, pero no se certifica el resto del módulo como alineado.
- La revisión de alineación semántica de los módulos 10, 12 y 13 no está cerrada; tampoco se declara completo el Punto 2.

Verificación estructural global después de las últimas correcciones:
- 16 módulos, 128 lecciones.
- 640 términos, 640 únicos, 0 duplicados.
- 640 preguntas de quiz; 5 por lección.
- 0 lecciones con cantidad de quiz distinta de cinco.
- Se mantiene pendiente la revisión pedagógica y semántica, que no queda demostrada por estos controles estructurales.


## Nueva revisión semántica — módulos 11 y 14

Se inspeccionaron títulos, vocabulario y fragmentos de lectura y diálogo de las ocho lecciones de cada módulo.

Hallazgos pendientes:
- M11 L8 “Operational reports”: el grupo actual (tank vent head, cargo sample bottle, bulk tank valve, hose pressure certificate, cargo segregation plan) describe equipos y control de carga, no informes operacionales. No se reasignó porque no se identificó todavía un grupo alternativo de cinco términos que encaje íntegramente y sin crear un nuevo desbalance.
- M14 L8 “Speaking naturally”: el grupo actual (leave pass, cabin inspection, laundry token, mess-room duty rota, rest-hour exception report) se concentra en trámites y administración de la vida a bordo, no en recursos lingüísticos para hablar con naturalidad. Se mantiene pendiente hasta definir vocabulario funcional de fluidez y comunicación.
- M11 L7 “Client communication” sí contiene términos de comunicación e informes al cliente; no se intercambió con L8 porque los grupos no forman una correspondencia equivalente de cinco términos.
- M14 L3 “Meetings” tiene vocabulario de turnos, descanso y horas extra, relacionado con asuntos que pueden tratarse en reuniones, pero requiere comprobar que los ejemplos y actividades practiquen efectivamente ese uso.

No se declara completada la alineación semántica de estos módulos. La inspección de fragmentos no sustituye una validación didáctica completa de cada ejemplo, diálogo y actividad.


## Nueva revisión semántica — módulos 15 y 16

Se inspeccionaron los ocho títulos, grupos de vocabulario y comienzos de lectura de cada módulo.

Hallazgos que requieren conciliación:
- M15 L4 “DP experience”: el vocabulario actual (command assessment, competency interview, operational decision, emergency leadership, crew development plan) parece orientado a evaluación/entrevista y no a describir experiencia DP. Se mantiene pendiente; no se intercambió porque no hay un grupo alternativo confirmado.
- M16 L5 “Conflict management”: la lectura disponible trata del primer reporte después de una lesión, mientras que el vocabulario trata de instrucciones conflictivas, fallos de comunicación y desafío asertivo. Es una discrepancia de contenido entre lectura y objetivo de lección, no solo una cuestión de vocabulario.
- M16 L6 “Decision communication”: la lectura disponible trata de una disputa de contratista sobre una instrucción de stop-work; el vocabulario es de umbrales y registro de decisiones. Hay relación parcial, pero falta validar diálogo, speaking y writing.
- M16 L3 “Unexpected problems” y L4 “Rapid reporting” necesitan comprobación cruzada de vocabulario, lectura y actividades: los temas de lectura son problema de maquinaria y aclaración de instrucciones, respectivamente, y no se certifica aún que todo el conjunto didáctico corresponda.
- M16 L7 “Complex scenarios” presenta un escenario de límite meteorológico de transferencia de personal; se debe comprobar que speaking, writing y evaluación practiquen el mismo escenario.
- M15 L8 “Mock interview” tiene vocabulario de entrevista y evaluación que sí parece pertinente al título, pero queda pendiente la revisión completa de coherencia y progresión.

No se modificaron estos módulos en esta pasada porque las discrepancias requieren revisar y armonizar varias secciones de cada lección, no solo intercambiar términos.


## Correcciones de contenido y vocabulario — Módulo 16

Se realizó una revisión de coherencia entre título, objetivo, escenario, vocabulario, lectura, diálogo, escritura, speaking y evaluación.

Cambios aplicados:
- M16 L3 “Unexpected problems”: reemplazado el vocabulario genérico de comunicaciones por términos directamente vinculados al escenario de fuga de agua de refrigeración y estado de maquinaria: cooling-water leak, standby pump, machinery isolation, auxiliary engine cooler y equipment status. Se actualizaron traducciones y ejemplos.
- M16 L4 “Rapid reporting”: reemplazado el vocabulario que se centraba en decisiones e informes genéricos por términos del escenario de instrucción ambigua y aislamiento: unclear instruction, equipment identifier, isolation boundary, verified read-back e instruction correction. Se actualizaron traducciones y ejemplos.
- M16 L5 “Conflict management”: armonizados objetivo, escenario, frases, diálogo, lectura, comprensión, escritura, speaking, tarea, respuesta modelo, examen de diálogo y preguntas de evaluación. El tema ahora es la gestión de instrucciones contradictorias y el desacuerdo operacional; se eliminó la lectura y evaluación de lesión que no correspondían al título ni al vocabulario.
- Se mantuvo el enfoque de comunicación cerrada, desafío asertivo, escalamiento y confirmación de la instrucción final.

Verificación estructural posterior a estas correcciones:
- 16 módulos y 128 lecciones.
- 640 términos y 640 términos únicos; no se detectaron duplicados.
- 640 preguntas de quiz; cinco por lección.
- 0 lecciones con quiz inválido según los controles de cantidad de opciones, índice de respuesta y explicación.

Pendiente:
- La alineación semántica global no está certificada. Permanecen pendientes discrepancias documentadas en módulos 10, 11, 12, 13, 14 y 15, además de la revisión integral de progresión pedagógica y consistencia entre todas las secciones.
- M15 L4 “DP experience” aún requiere reemplazar el vocabulario de entrevista por términos DP específicos y únicos, o demostrar su pertinencia con ejemplos y tareas.
- No se ha ejecutado una prueba funcional de la aplicación ni una validación humana de competencia marítima de cada término.


## Corrección de M15 L4 — vocabulario DP específico

Se sustituyó el grupo genérico orientado a entrevistas por cinco términos propios de operaciones DP, con traducciones y ejemplos:
- ASOG
- CAM
- DP FMEA
- DP capability plot
- position-reference voting

Se actualizaron las dos preguntas de quiz basadas en vocabulario para que coincidan con los nuevos términos. Se mantuvieron objetivo, lectura, escenario y diálogo, que ya describían experiencia DP, revisión de ASOG/CAM y respuesta a degradación de estado.

La terminología se ha usado como vocabulario de formación; su aplicación exacta debe contrastarse con la documentación aprobada y la nomenclatura de cada buque/empresa. No se certifica equivalencia normativa universal de ASOG/CAM.


## Correcciones adicionales — módulos 11 y 14

- M11 L8 “Operational reports”: se sustituyó vocabulario de componentes y equipos de carga por términos de cierre y reporte de operación: cargo completion report, quantity discrepancy record, transfer completion time, cargo receipt confirmation y outstanding work list. Se actualizaron traducciones, ejemplos y preguntas de vocabulario.
- M14 L8 “Speaking naturally”: se sustituyó vocabulario administrativo por expresiones funcionales para mantener una conversación natural: to be honest, as far as I know, what I mean is, let me put it another way e I see your point. Se actualizaron traducciones, ejemplos y preguntas de vocabulario.

Estas correcciones mejoran la correspondencia con los títulos; aún falta una revisión didáctica integral de la progresión y de todos los usos en actividades.


## Correcciones semánticas adicionales — módulos 10, 12 y 13

- M10 L3 “COLREGs”: sustituido el vocabulario de contornos/UKC por risk of collision, stand-on vessel, give-way vessel, safe speed y action to avoid collision.
- M10 L4 “Radar and ECDIS”: sustituido el grupo de aproximación portuaria por chart scale, sensor alignment, ARPA target vector, ECDIS safety contour y radar range scale. M10 L8 conserva el grupo de VTS, separación de tráfico, velocidad de fairway, embarque de práctico y órdenes de timón, que corresponde mejor a Port approach.
- M12 L8 “Arrival reports”: incorporado vocabulario de cierre y reporte de llegada: arrival time confirmation, passenger count reconciliation, disembarkation completion report, lost property record y transfer close-out checklist.
- M13 L1 “Safety rounds”: incorporado vocabulario de obstrucciones, tropiezos, barandillas, housekeeping y lista de ronda.
- M13 L2 “Firefighting equipment”: incorporado vocabulario específico de extintor portátil, conjunto de manguera, salida de hidrante, boquilla y presión de la red contra incendios.

Se actualizaron traducciones, ejemplos y preguntas de vocabulario asociadas a cada grupo. Estas modificaciones mantienen cinco términos por lección; la verificación global posterior se registra por separado.


### Verificación estructural tras la tanda M10–M13

La primera comprobación detectó una colisión de término (“radar range scale”) entre M10 L4 y M10 L5. Se sustituyó en M10 L4 por “radar presentation mode”, con traducción, ejemplo y pregunta de quiz actualizados.

Verificación global repetida sobre los 16 archivos:
- 128 lecciones.
- 640 entradas de vocabulario.
- 640 términos únicos; 0 duplicados.
- 640 preguntas de quiz; cinco por lección.
- 0 quizzes con estructura inválida en los controles ejecutados.
- 0 lecciones con cantidad de vocabulario distinta de cinco.

## 2026-12-23 — Offline precache deduplication (non-vocabulary-image correction)

- Reviewed the service-worker precache manifest in `sw.js` against the complete repository tree on branch `non-image-corrections-2026-12-23`.
- Found that `CORE` and `OPTIONAL_SCENES` repeated scene-image URLs. Passing the concatenated arrays directly to `cache.addAll()` can reject the install batch when duplicate request URLs are present.
- Changed the cache version to `oea-course-v6-offline-cache-deduplicated-20261223` so clients can install the corrected worker as a new cache generation.
- Changed installation to build `requiredResources = [...new Set([...CORE, ...OPTIONAL_SCENES])]` and pass that deduplicated list to `cache.addAll()`.
- Static repository-tree verification: 76 unique precache resource paths checked; 0 missing paths. The source now calls `cache.addAll(requiredResources)` after deduplication.
- Scope: service-worker source and this audit record only. No vocabulary-term image files, mappings, or assignments were modified.
- Validation limitation: this is a source and repository-path check, not a live browser/PWA installation or offline reload test. Runtime offline behaviour remains unverified until tested in a browser after deployment.

## 2026-12-23 — Spanish visibility and module glossary navigation

- Found that the module glossary displayed Spanish meanings immediately and exposed all 15 terms at once, contrary to the agreed five-at-a-time learning pattern and optional Spanish support.
- The module glossary now displays five terms per page with Previous/Next controls. Spanish meanings are hidden initially and can be revealed individually with a translation control.
- Found the same default-visible Spanish meaning in each lesson's vocabulary cards and phrase list. These meanings are now hidden initially and revealed only when the learner taps the corresponding translation control.
- Static source verification confirms the 5-term slice, page controls, hidden translation markup and delegated reveal handlers. The former always-visible Spanish spans in those views are absent.
- No course-data content, vocabulary terms, vocabulary images, image assignments, or asset files were changed.

## 2026-12-23 — Gamification implementation gap reconfirmed

- A source scan of the current application confirms sequential lesson/module unlocking and point awards exist, but no rank progression implementation and no ship-piece/building reward state or interface were found in `index.html`.
- This is an outstanding non-vocabulary-image finding, not a completed correction. The rank ladder and ship-piece reward should be integrated with the approved Saavedra Tide model rather than inventing a substitute vessel representation before the ship design is approved.
- Runtime browser checks, including PWA install/offline reload, remain outstanding. The service-worker change above has only passed static path and source checks.

## 2026-12-23 — Correction to the gamification audit record

The preceding section titled “Gamification implementation gap reconfirmed” is stale and incorrect for the current branch. It must not be treated as the current implementation state.

A direct source inspection of `oea-update.js` on `non-image-corrections-2026-12-23` confirms:
- Ship-piece persistence uses `oea_ship_parts_v1`.
- The piece list is normalized to unique integer indices from 0 through 15.
- There are 16 piece labels and the award routine checks that every lesson in a module is completed before awarding that module's piece.
- Rank progression contains 21 named levels and uses a 200-point threshold per level.
- The rank panel and ship-piece progress are rendered and refreshed by the add-on.

This confirms source-level implementation, not successful browser runtime behaviour. It does not validate the final vessel artwork or its correspondence to the approved Saavedra Tide model. No vessel artwork was changed in this check.

Additional source-level observations:
- Quiz rewards are guarded by both `oea_stats.quizAwards` and `oea_quiz_awarded_v1`; the primary stats write is checked before the secondary marker is attempted.
- Lesson completion writes the 20-point award before writing `oea_done`. If the completion write fails, the UI warns the learner and the award key prevents a duplicate award on retry. This can leave points recorded before completion state is persisted, but the retry path is designed not to award the points twice.
- `refreshOverall()` calls `saveStats(stats())` even when only refreshing the display. This rewrites the existing stats value; no separate defect was established from source inspection alone.

Validation boundary: no browser runtime test was performed. GitHub Actions push-run lookup for commits `315f9149df5f2b5f3c49200a132cd012fdcc232e` and `96e6a4d9acbaf4a55976f29e2f0bb3cdeba42b08` returned no workflow runs. Do not report these changes as CI-tested.

Status: gamification source implementation confirmed; runtime reward/rank behaviour and Saavedra Tide visual integration remain pending.

## 2026-12-23 — Further source audit: reward rendering and persistence boundaries

A further direct inspection of `oea-update.js` confirms:
- The ship progress panel is created on the home screen and the “MY SHIP” quick-access dialog derives its lesson, module, point and piece totals from stored course state.
- The 16 reward shapes are currently a generic inline SVG silhouette assembled from 16 path fragments. It is not the approved Saavedra Tide exterior model and must not be represented as the finished official vessel.
- The module-piece award routine is called during add-on initialization and after the lesson-completion click handler. It checks the completion map and awards a module piece only when all lessons in that module are marked complete and preceding modules are complete.
- The piece store normalizes duplicate and invalid indices, but the current storage format does not itself reconcile a pre-existing piece record against the completion map. A stale or manually altered local storage value could therefore display a piece without independently proving its completion history. No automatic destructive repair was made because this could erase legitimate learner progress.
- The rank display is calculated from the persisted point total. The point thresholds and 21-level ladder are internally consistent at 200 points per level; this is source-level arithmetic validation, not an assessment of whether the rank ladder is pedagogically calibrated.

No reproducible runtime defect was established from source inspection alone. No browser execution, localStorage fault injection, multi-tab test, or offline runtime test was performed. No code or visual asset was changed in this pass.

Status: reward and rank source paths reviewed; generic ship reward silhouette explicitly marked as a placeholder pending the user's approved Saavedra Tide model. Runtime validation remains outstanding.

## 2026-12-23 — Point and completion gate cross-check

Cross-checked the current `index.html`, `assessment-engine.js` and the V29 gate in `oea-update.js`:
- Quiz rewards are one-time per lesson and based on the number of correct answers multiplied by six; zero-score and incomplete attempts do not receive points.
- Lesson completion awards 20 points once per lesson, guarded by `completionAwards`. If the `oea_done` write fails after the points write, the UI warns the learner and a retry is designed not to award the same 20 points twice.
- The section-test engine accepts five or more questions and retains the best percentage score while separately updating the latest mastery history. The page gate requires at least five questions and a score ratio of at least 80%.
- The comprehensive-exam V29 gate validates a 15-question result and requires an exact ratio of at least 85% (13/15 is the first passing whole-question score). It intercepts the lesson-completion click before the original handler if a current passed result is not present.
- Rank thresholds are arithmetically reachable from the implemented award scheme: up to 30 quiz points per five-question lesson plus 20 completion points gives a theoretical 50 points per lesson, 6,400 across 128 lessons; 21 ranks at 200 points each require 4,200 points. This is a theoretical ceiling, not a prediction of learner performance.

No contradictory source condition was found in this cross-check. No browser test, storage-failure injection, multi-tab test or learner usability test was performed. No code or course data was changed in this pass.

## 2026-12-23 — Cross-tab UI synchronization finding (point 6)

Source inspection confirms that `oea-update.js` registers a `storage` listener only for `oea_done`. It does not respond to `oea_stats` or `oea_ship_parts_v1` changes from another browser tab. Since rank rendering reads points from `stats()` and ship rendering reads the saved parts list, an already-open tab can display stale points/rank/ship-component information after another tab changes those keys, until another UI refresh occurs.

Classification: confirmed cross-tab display synchronization gap; not evidence by itself of lost persisted data. No runtime multi-tab test was performed. No code change was made in this pass because a safe listener needs to coordinate refresh behavior and avoid conflicting writes when simultaneous tabs complete modules. Add this to point 6's remaining runtime/robustness work.

## 2026-12-23 — Ship-component persistence and award logic (point 6)

Inspected the exact `getParts`, `setParts`, `allLessonsDone`, `unlocked` and `awardParts` implementations in `oea-update.js`:
- Stored component data is parsed defensively. Only unique integer indices from 0 through 15 are retained, then sorted.
- The award scan checks all 16 modules against the actual completion map. A module's component is eligible only when all its lessons are complete and the module is unlocked; an already-present index is not appended again.
- If the component write fails, the page displays a storage warning. The award scan runs again during page initialization/refresh, so a later successful refresh can retry based on the persisted completion map.
- Malformed JSON is treated as an empty component list; a subsequent award scan can reconstruct components for modules whose completion data is still present.
- Valid but stale component indices are not reconciled against the completion map. The code intentionally avoids deleting possibly legitimate historical progress, but this means component data alone is not proof that every corresponding completion record still exists.
- The storage write is a single localStorage value, so a successful `setItem` replaces the full normalized list. No atomic cross-tab transaction or locking mechanism is implemented; concurrent multi-tab behavior remains untested.

Classification: source-level award eligibility and duplicate filtering are present; stale-state reconciliation and real multi-tab behavior remain limitations. No source change or runtime test was performed in this pass.

## 2026-12-23 — Module and lesson unlock source review (point 6)

Compared the primary navigation functions in `index.html` with the wrappers in `oea-update.js`:
- Primary `moduleUnlocked` rejects invalid indices, allows module 0, and requires every lesson in every preceding module to have a strict boolean completion value `true`.
- Primary `lessonUnlocked` rejects invalid module/lesson indices, requires the containing module to be unlocked, allows lesson index 0, and otherwise requires the immediately preceding lesson's completion value to be strict boolean `true`.
- The primary `modules()` and `lessons()` renderers use those predicates to disable unavailable buttons and display progress.
- The add-on wrappers apply the same sequential prerequisites when module and lesson lists are rendered. The lesson wrapper also blocks entry into a locked module before calling the original renderer.
- Completion state is read from the local `done()` map; truthy non-boolean values do not unlock content.

No conflicting unlock rule was identified in the inspected source. This remains a source-level review only: no browser interaction, altered localStorage state, malformed completion map, or direct function invocation was executed. The review does not prove resistance to manual localStorage editing or script-console manipulation. No code changes were made.

## 2026-12-23 — Points, rank and progress-display consistency (point 6)

Further source cross-check:
- The main `stats()` reader normalizes stored points to a finite, non-negative integer, so rank calculations do not directly consume a string, negative value, NaN or infinity from the saved points field.
- Rank count is `floor(points / 200)`, capped at 21; the current rank, next rank and progress percentage derive from that same count. At 4,200 points all 21 ranks are unlocked and progress is 100%.
- Rank display is refreshed when the points node changes through the installed MutationObserver. The quick-access vessel view recalculates points, rank, lesson and module counts when opened.
- Main vessel progress uses the stored unique component count out of 16. Quick view independently calculates completed lessons and modules from `oea_done`, and displays stored components separately. These indicators can therefore visibly disagree if stale component data exists; this is consistent with the stale-state limitation recorded above, not evidence of a calculation error in either counter.
- From the award rules, a learner can earn at most 30 quiz points per lesson (five correct answers × six) plus 20 completion points, for a theoretical maximum of 6,400 points across 128 lessons. This exceeds the 4,200 required to unlock all 21 ranks. It is a theoretical ceiling only.

No arithmetic inconsistency was found in rank thresholds or progress calculations. No runtime UI test was performed. No code changes were made.

## 2026-12-23 — Session checkpoint, restore and restart review (point 6)

Inspected `captureSession`, `saveCurrentCheckpoint`, `restoreCurrentCheckpoint`, `resumeSavedSession`, `restartSessionScope` and the session controls:
- Checkpoints are keyed by module/lesson and capture fields across the lesson, the active tab, and exam state. Save operations return false and show a failure notice if localStorage writes fail.
- Pause checks the save result before showing the paused overlay. Continue attempts to reopen an unfinished exam and retries restoration for up to 20 × 100 ms; incomplete restoration leaves the saved checkpoint intact and reports the issue.
- Restart writes the revised checkpoint store before clearing visible inputs. If storage fails, the function returns without clearing the visible fields. Earned points, ship parts and completed lessons are not intentionally deleted by the restart scopes.
- Section restart filters saved fields by the active section's field names/IDs. Because this matching is based on names and IDs rather than a stable per-section field identity, it is a potential collision surface if the same name/ID is reused in different sections. The inspected section-test renderer prefixes radio names with its test ID, which reduces collisions for those tests. No concrete cross-section collision was demonstrated in this source-only pass.
- Checkpoint capture records values and checked state but does not version the snapshot against the lesson's generated form structure. If the UI/data schema changes between save and restore, some fields may fail to match; the code reports partial restoration and keeps the checkpoint.
- The `beforeunload` save is best-effort; browser shutdown does not provide an absolute persistence guarantee.

Classification: no confirmed data-loss defect found in the inspected control flow; potential field-identity/schema compatibility limitations remain. No browser runtime, reload, offline, quota-failure or interrupted-exam test was performed. No code changes were made.

## Punto 6 — continuación: controles de sesión y recuperación (23-12-2026)

Se releyó en la rama `non-image-corrections-2026-12-23` el flujo completo de controles de sesión en `oea-update.js` (bloque aproximado de líneas 301–430 del archivo recuperado):

- **SAVE PROGRESS:** captura campos de entrada, selección/checkbox, pestaña activa y estado del examen; persiste el snapshot bajo la clave módulo-lección en `oea_session_checkpoint_v1`. Los fallos de escritura devuelven `false` y muestran aviso.
- **PAUSE:** solo presenta la pantalla de pausa después de confirmar que el checkpoint se guardó. Al continuar, intenta reanudar el checkpoint.
- **CONTINUE:** reabre un examen pendiente y reintenta la restauración hasta 20 veces con intervalo de 100 ms; si no logra restaurarlo, conserva el checkpoint y muestra aviso.
- **RESTART:** separa alcance sección/examen/lección/módulo; persiste la eliminación del checkpoint antes de limpiar los campos visibles. No elimina deliberadamente puntos, piezas ni lecciones completadas.
- **Guardado automático:** escucha eventos `input` y `change` dentro de `#lesson`, además de `beforeunload` como respaldo no garantizado. El checkpoint se guarda durante navegación de lecciones.
- **Salida de examen:** el control adicional guarda antes de pedir confirmación; la salida conserva el borrador para CONTINUE. La salida destructiva del examen integral, en cambio, confirma que la tentativa se descarta.

**Resultado de esta tanda:** no se ha demostrado un defecto adicional que justifique modificar el código. Persisten límites ya registrados: `beforeunload` es best-effort; la restauración depende de que los identificadores/nombres de campos sigan siendo compatibles; y no se han ejecutado pruebas reales de navegador, almacenamiento lleno, recarga durante examen, ni múltiples pestañas. Por tanto, esta revisión es de código estático, no certifica el comportamiento runtime.

**Estado:** punto 6 continúa abierto. No se inicia el punto 7 ni la auditoría visual de vocabulario. No se modificó código funcional en esta tanda.

## Punto 6 — defecto de renderizado de la primera lección (23-12-2026)

Se contrastó el código de renderizado de lecciones contra los 16 archivos `course-data1.js` a `course-data16.js` de la rama `non-image-corrections-2026-12-23`. El análisis estructural confirmó 16 módulos y 128 lecciones; los 16 glosarios de módulo contienen 15 términos y no se detectaron campos obligatorios ausentes en los demás arreglos revisados. Se encontró una excepción concreta: **Módulo 1, Lección 1** no define `content.grammar.cumulative`, pero el renderizador leía `.length` directamente al construir el encabezado de gramática. Aunque el listado inferior ya usaba un fallback `|| []`, el acceso previo podía lanzar un error y detener la construcción del contenido de la lección.

**Corrección aplicada:** `index.html` ahora calcula el contador con `(c.grammar.cumulative || []).length`, manteniendo el arreglo vacío como comportamiento válido para la primera lección. Commit de código: `e93f0e5ccabb34ae53642ca2979942650a5d556b`.

**Verificación posterior:** el archivo fue recuperado de GitHub y se confirmó la presencia de la expresión corregida y la ausencia de la expresión insegura anterior. No se ejecutó todavía la lección en un navegador; la corrección queda verificada a nivel de fuente, no de runtime.

## Punto 6 — integridad de pruebas por sección y examen integral (23-12-2026)

Se revisó la generación de los cinco tests en `assessment-engine.js` y se contrastó con los 128 registros de lección de los 16 archivos de datos.

- Vocabulary: 5 preguntas por lección en las 128.
- Listening: 5 preguntas por lección en las 128.
- Dialogue: 5 preguntas en 125 lecciones y 6 preguntas en Módulo 1, lecciones 4–6.
- Reading: 5 preguntas en las 128.
- Grammar: 5 preguntas en las 128.
- No se detectaron generadores con menos de cinco preguntas en el barrido estático.
- El examen integral genera 5 preguntas de vocabulario desde `content.vocabulary`, 5 de gramática y 5 de lectura; total objetivo: 15. Incluye además seis turnos de diálogo, un informe oral final y cinco respuestas escritas, según los datos de cada lección.
- El guardado de la puntuación integral valida un total de 15 y la puerta de finalización exige al menos 85%; las pruebas de sección exigen al menos 80% y que no queden puntos débiles pendientes de mastery.

**Resultado:** no se encontró otro defecto estructural en los conteos revisados. Se confirmó que las tres lecciones con seis preguntas de diálogo están contempladas por el motor y por el umbral flexible de cinco o más preguntas. No se modificó código en esta tanda.

**Límite:** la comprobación fue estática sobre archivos recuperados de la rama; no ejecuta los cuestionarios, no comprueba la calidad pedagógica de cada distractor y no sustituye pruebas de navegador ni de persistencia real. El punto 6 sigue abierto.

## Punto 6 — validación ampliada de estructura didáctica y campos de evaluación (23-12-2026)

Se ejecutó un segundo barrido de los 16 archivos de datos con los nombres de campo reales del esquema (el primer chequeo exploratorio usó supuestos incorrectos sobre la forma de `reading` y `grammar`; esos falsos positivos se descartaron tras inspeccionar el esquema real).

**Resultado del barrido corregido:**
- 16 módulos y 128 lecciones.
- Cada lección contiene 5 términos de vocabulario con campos inglés/español no vacíos.
- Cada lección contiene pasaje de lectura en texto no vacío.
- Cada lección contiene gramática con título, explicación y ejemplos.
- Cada lección contiene 5 preguntas de comprensión y 5 preguntas de gramática del examen integral.
- Cada lección contiene 5 preguntas de lectura del examen integral.
- Cada lección contiene 6 turnos de diálogo para la parte oral del examen y 5 consignas escritas.
- Los índices de respuesta correcta de las preguntas revisadas son enteros y están dentro de los límites de las opciones; las preguntas tienen enunciado y al menos dos opciones.
- No se detectaron campos ausentes, preguntas con estructura inválida ni consignas vacías en los conjuntos examinados.

**Nota de esquema:** el diálogo didáctico tiene 6 o 7 líneas; el generador crea 5 o 6 preguntas de continuación tomando pares de líneas consecutivas. Esto es distinto de los seis turnos de respuesta del examen integral.

**Resultado:** no se justifica otra corrección de datos en esta tanda. Verificación estática únicamente; no certifica calidad pedagógica, pertinencia de distractores, accesibilidad ni ejecución en navegador. Punto 6 permanece abierto.

## Punto 6 — revisión del envío del examen integral y pruebas de sección (23-12-2026)

Se inspeccionaron los flujos de `startComprehensiveExam()`, `submitComprehensiveExam()`, `saveBestComprehensiveExam()`, `refreshReviewGate()` y el manejador de `CHECK SECTION TEST`.

**Controles confirmados por lectura de código:**
- El examen integral crea preguntas objetivas de vocabulario, gramática y lectura; comprueba que todas estén respondidas.
- Exige texto en los seis turnos de diálogo, el informe oral final y las cinco respuestas escritas.
- Offline: intenta guardar la puntuación objetiva como pendiente y encola por separado escritura y transcripción oral; si falla alguna persistencia, informa que la lección sigue bloqueada.
- Online: revisa escritura y transcripción oral mediante LanguageTool, registra los resultados y aclara que la revisión oral es de transcripción lingüística, no de pronunciación fonética.
- Si el servicio online falla, intenta encolar ambos textos para revisión posterior.
- El gate final comprueba 15 preguntas objetivas y mínimo 85%, además de los requisitos de sección y revisión de writing/speaking.
- Los tests de sección vuelven a calcular mastery y guardan puntuación; si el guardado falla, informan al alumno y no actualizan el gate.

**Hallazgo pendiente — concurrencia del envío del examen:**
El manejador `submitComprehensiveExam()` no establece un bloqueo de envío en curso ni deshabilita el botón antes de sus operaciones asíncronas. Dos clics rápidos pueden iniciar revisiones paralelas, generar identificadores de intento diferentes y competir al guardar resultados y revisiones de escritura/speaking. No se ha demostrado pérdida de datos ni se ha reproducido en navegador; se clasifica como riesgo de concurrencia confirmado por inspección estática, pendiente de corrección y prueba runtime.

**No se modificó código fuente.** La inspección no ejecutó el examen en navegador ni simuló doble clic, desconexión durante la petición o fallos de cuota de almacenamiento. Punto 6 permanece abierto.

## Punto 6 — corrección del borrado de examen descartado (23-12-2026)

Se encontró un defecto en `exitComprehensiveExam()`: aunque el botón indicaba que descartaría el intento, el guardado automático de sesión podía dejar `examDraft` y sus campos en `oea_session_checkpoint_v1`. Al volver a la lección, CONTINUE podía reabrir un examen que el alumno había descartado.

**Corrección aplicada en `index.html`:**
- Antes de cerrar el examen, elimina `examDraft`, `examDraftActive` y `examActive` del checkpoint de la lección.
- Retira del checkpoint los campos cuyo contenedor sea el examen, conservando los campos no relacionados.
- Si no puede persistir la eliminación, mantiene el examen abierto y avisa al usuario; no afirma que se haya descartado.

**Verificación:** el archivo se volvió a leer desde GitHub y se confirmó que la función contiene la eliminación del borrador, el filtrado de campos y la protección ante fallo de almacenamiento. No se ha ejecutado todavía una prueba real de navegador que guarde, descarte y pulse CONTINUE; la corrección está confirmada en el source, no en runtime.

Commit de código: `d617db327c3cb92987f65d92e2030d677f112389`.

## Punto 6 — protección contra envíos concurrentes del examen (23-12-2026)

Se corrigió el riesgo documentado en la tanda anterior. `submitComprehensiveExam()` ahora:
- Comprueba una bandera global `oeaComprehensiveSubmitRunning` y rechaza un segundo envío mientras el primero está en curso.
- Deshabilita el botón de envío antes de iniciar la revisión asíncrona.
- Restablece la bandera y vuelve a habilitar el botón en un bloque `finally`, tanto en la ruta de éxito como en la de error o validación temprana.

Se releyó el archivo desde GitHub y se verificó la presencia del guard, la desactivación del botón y el restablecimiento en `finally`. La comprobación de llaves de la función extraída quedó equilibrada. No equivale a ejecución de JavaScript en navegador ni a prueba de doble clic real.

Commit final de código: `52c08364fb2cd01b5f1b8ebfd6abe9282812aa19`. El commit intermedio de edición fue seguido por una corrección inmediata de la secuencia de cierre; el contenido actual de la rama se verificó después de esa corrección.

## Punto 6 — reinicio del examen y limpieza de campos persistidos (23-12-2026)

Se detectó otro defecto en `restartSessionScope()`, opción `exam`: borraba `examDraft` y sus indicadores, pero conservaba en `snap.fields` los campos que tenían `container === 'exam'`. Si posteriormente se reabría un examen, `restoreCurrentCheckpoint()` podía restaurar esos valores antiguos aunque el borrador figurase como reiniciado.

**Corrección aplicada en `oea-update.js`:** al reiniciar el examen, además de eliminar el borrador y desactivar sus flags, se filtran del checkpoint los campos cuyo contenedor sea `exam`. Los demás campos de sesión permanecen intactos.

**Verificación:** archivo releído desde GitHub; se confirmó la eliminación de `examDraft` y el filtro de campos de examen. No se ha realizado una prueba runtime de reiniciar, cerrar y volver a abrir el examen.

Commit de código: `488dbd122af76bbc8bbccf46404d1580746e7cb9`.

## Punto 6 — revisión estática de checkpoints, pausa y reanudación (23-12-2026)

Se revisaron `captureSession()`, `saveCurrentCheckpoint()`, `restoreSessionField()`, `restoreCurrentCheckpoint()`, `resumeSavedSession()`, `restartSessionScope()` y sus manejadores de pausa, entrada, cambio y salida.

**Comportamientos confirmados por lectura:**
- El checkpoint guarda pestaña activa y valores/estados de inputs, textareas y selects.
- La pausa solo muestra el estado pausado cuando `saveCurrentCheckpoint(false)` devuelve éxito.
- La reanudación de examen intenta reconstruir el examen y restaurar el borrador con hasta 20 reintentos separados por 100 ms.
- Si no logra restaurar todos los campos, conserva el checkpoint y comunica que se puede intentar CONTINUE otra vez.
- Los cambios de entrada y selección disparan guardado; `beforeunload` también intenta guardar, pero es best-effort y no garantiza escritura ante cierre abrupto del navegador.
- La restauración prioriza ID; para controles con name usa coincidencia de valor en radios y como alternativa índice dentro de controles con el mismo name.

**Riesgos / límites pendientes:**
- El fallback por índice puede ser frágil si cambia dinámicamente el orden o la cantidad de controles con el mismo name. No se demostró pérdida concreta; requiere prueba con controles repetidos y regeneración de DOM.
- El checkpoint no está versionado. Cambios futuros en estructura, IDs, names o pestañas pueden dejar campos sin correspondencia.
- La persistencia depende de localStorage; no hay garantía de guardado cuando el navegador termina el proceso de forma abrupta.
- No se han ejecutado pruebas runtime de pausa, recarga, modo offline, cuota agotada, restauración de examen ni cambios de estructura.

No se hizo modificación de código en esta revisión. Punto 6 continúa abierto.

## Punto 6 — progresión de rangos y piezas del barco (23-12-2026)

Se inspeccionaron `rankLevels`, `rankState()`, `updateRank()`, `getParts()`, `setParts()`, `awardParts()`, `updateShip()`, `renderShipQuickView()`, `installModuleLocks()` e `installLessonLock()`.

**Reglas confirmadas por lectura:**
- Hay 21 rangos y cada rango requiere 200 puntos; el umbral total teórico es 4.200 puntos.
- El rango se calcula a partir de `oea_stats.points`; los puntos no dependen del número de piezas del barco.
- Se conceden hasta 16 piezas, una por módulo, cuando las ocho lecciones de ese módulo figuran completadas.
- La concesión se puede reintentar al volver a ejecutar `awardParts()` si la escritura de piezas falla.
- El desbloqueo de módulos/lecciones se basa en `oea_done`; los rangos y piezas son recompensas separadas.
- La vista rápida calcula lecciones y módulos completados directamente desde `oea_done`, pero muestra las piezas desde `oea_ship_parts_v1`.

**Riesgo pendiente:** `getParts()` normaliza índices válidos y elimina duplicados, pero no reconcilia una lista válida aunque esté desactualizada con las lecciones realmente completadas. Por ello, una lista de piezas incompleta o inconsistente puede hacer que la vista de barco no refleje el estado de `oea_done` hasta que se ejecute una reconciliación mediante `awardParts()`. Además, el texto de siguiente pieza usa `parts.length` como índice, lo que presupone una secuencia sin huecos. Es un riesgo de representación ante datos inconsistentes, no una pérdida demostrada.

No se modificó código en esta revisión. No se han ejecutado pruebas de manipulación de localStorage ni pruebas de interfaz. Punto 6 continúa abierto.

## Punto 6 — coherencia entre navegación, desbloqueos y recompensas (23-12-2026)

Se contrastaron las reglas del archivo principal `index.html` con los wrappers de `oea-update.js` y el flujo delegado de navegación:

- `moduleUnlocked()` valida el índice y abre el primer módulo; los módulos posteriores requieren que todas las lecciones de los módulos anteriores estén completadas con valor booleano `true` en `oea_done`.
- `lessonUnlocked()` valida módulo y lección, exige que el módulo esté abierto y, salvo la primera lección, exige la finalización de la lección inmediatamente anterior.
- El manejador principal de clics vuelve a comprobar `moduleUnlocked()` y `lessonUnlocked()` antes de cambiar de módulo o renderizar una lección; por tanto, el bloqueo no se limita al atributo visual `disabled`.
- Los wrappers de `oea-update.js` reconstruyen la lista de módulos y vuelven a aplicar el bloqueo de lecciones. Sus reglas de prerequisitos observadas coinciden con las del archivo principal.
- `awardParts()` concede una pieza únicamente cuando el módulo está desbloqueado y todas sus lecciones constan completadas. No se encontró una ruta de concesión que contradiga la secuencia de desbloqueo.

**Resultado:** no se identificó una contradicción nueva entre navegación, desbloqueos y recompensas en la fuente inspeccionada. Los índices inválidos son rechazados por las funciones principales y el manejador de navegación. Los wrappers auxiliares se invocan con índices internos procedentes de la navegación validada; no se encontró una ruta de usuario ordinaria que les entregue un índice inválido.

**Límites pendientes:** no se ejecutaron pruebas de navegador, manipulación manual de `oea_done`, DOM alterado, clics programáticos, concurrencia entre pestañas ni escenarios de almacenamiento inconsistente. Se mantienen los riesgos previamente registrados sobre piezas válidas pero desactualizadas y la actualización cross-tab incompleta. No se modificó código funcional. Punto 6 permanece abierto.

## Punto 6 — normalización de estado de finalización de lección (23-12-2026)

En el manejador de `#done` se encontró una comprobación inconsistente: `if(!d[k])` trataba cualquier valor truthy como completado, mientras que `completedLessonCount()`, `moduleUnlocked()` y `lessonUnlocked()` exigen `d[k] === true`. Un valor persistido como la cadena `"true"` podía evitar la escritura del booleano y dejar la interfaz en un estado que no contase para el progreso ni para los desbloqueos.

**Corrección aplicada:** se cambió la condición a `if(d[k]!==true)`. El flujo existente de `completionAwards` sigue evitando volver a conceder los 20 puntos si el premio ya quedó registrado; después, el estado de la lección se normaliza a booleano `true` y se intenta guardar.

**Verificación posterior:** se recuperó de GitHub el `index.html` actualizado y se confirmó que contiene la condición estricta y que ya no contiene la condición anterior. No se ejecutó una prueba runtime con localStorage manipulado ni con fallo de escritura.

Commit de código: `8a4236543359d78091b0e2ac53697437f74ae200`. Punto 6 permanece abierto.

## Punto 6 — actualización cross-tab de puntos y rango (23-12-2026)

Se había identificado que `oea-update.js` solo escuchaba cambios de `oea_done`; cuando otra pestaña modificaba `oea_stats`, el contador de puntos del encabezado y el panel de rango podían permanecer obsoletos hasta refrescar la página.

**Corrección aplicada:** el listener de `storage` ahora trata también `oea_stats`: vuelve a leer los puntos mediante `stats()`, actualiza el nodo `#points` y llama a `updateRank()`. Se mantuvo intacto el tratamiento existente de `oea_done`. No se alteró la lógica ni la representación de piezas del barco.

**Verificación posterior:** archivo recuperado de GitHub y presencia exacta del nuevo branch `else if(e.key==='oea_stats')` confirmada. No se ha ejecutado prueba runtime con dos pestañas reales; el evento `storage` y el refresco visual quedan pendientes de validación en navegador.

Commit de código: `e98b1697af45a27179390ce6e4e01b3644125094`. Punto 6 permanece abierto.
