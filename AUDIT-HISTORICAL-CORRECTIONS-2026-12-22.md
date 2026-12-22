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
