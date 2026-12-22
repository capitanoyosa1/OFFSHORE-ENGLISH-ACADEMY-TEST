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
