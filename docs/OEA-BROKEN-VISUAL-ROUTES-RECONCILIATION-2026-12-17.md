# OEA — Reconciliación de rutas visuales rotas fuera del bloque de 640 términos
Fecha: 2026-12-17
Rama: image-inventory-audit-2026-12-15

## Verificación de rama
- `main` permanece en `103629cea538a0774491a5d7d0bad8f95b439310`.
- La rama de auditoría se inspeccionó en `4c7548c67cf2b507568f32777aa9ebe14d6ff8ff`.
- No se modificó `main`, el mapa visual ni archivos de imágenes en esta revisión.

## Resultado técnico
Se volvió a leer `js/oea-visual-map.js`, se interpretó el objeto `TERM_IMAGES` con semántica de última clave repetida (como `Object.fromEntries`) y se compararon sus rutas efectivas contra el árbol real del repositorio en la misma rama.

- Declaraciones literales examinadas: 839.
- Claves efectivas después de resolver duplicados: 716.
- Rutas efectivas cuyo archivo no existe: **108**.
- Esta cifra sustituye el recuento preliminar de 111: tres diferencias se explican por la evaluación correcta de claves repetidas.
- La búsqueda literal de los nombres en los 16 archivos `course-data1.js` a `course-data16.js` muestra que muchas claves aparecen en el material del curso; por tanto, no es seguro borrar masivamente esas asignaciones como si fueran código muerto. La frecuencia literal no prueba por sí sola que el mapper solicite cada clave en ejecución.

## HOLD de la tanda 36
Se verificaron los ocho casos registrados en `docs/OEA-BATCH36-8-MISSING-MAP-PATHS-HOLD-2026-12-17.csv`. Los ocho destinos SVG no existen. Sus PNG fuente existen en la tanda 36, pero el registro QA los clasifica como referencias de baja resolución, no como masters aprobados:

- `correction-procedure.png`
- `critical-message-format.png`
- `emergency-call-sign.png`
- `emergency-contact-list.png`
- `message-acknowledgement-time.png`
- `message-authentication.png`
- `readiness-declaration.png`
- `status-update-interval.png`

En particular, `correction-procedure.png` y `status-update-interval.png` no se deben confundir con aprobaciones: ambos figuran como `KEEP AS LOW-RES REFERENCE; do not delete; not approved as high-resolution master`. Se conservan en HOLD, sin promoverlos ni mandarlos automáticamente a REWORK.

## Decisión
1. No se borraron las 108 rutas: varias corresponden a vocabulario utilizado y eliminar sus claves sin inspeccionar el flujo de resolución podría quitar imágenes del curso.
2. No se reasignaron automáticamente los ocho PNG de la tanda 36: el registro los mantiene como referencias de baja resolución.
3. No se declaró resuelta la cobertura visual. Las 108 rutas requieren reconciliación individual: encontrar un master ya aprobado con asociación exacta, o mantener HOLD/REWORK según el registro; solo después se cambia el mapa.
4. La revisión de los PNG fuente a tamaño completo y la prueba de renderizado/offline en navegador siguen pendientes.

## Fuentes internas contrastadas
- `js/oea-visual-map.js` (mapa efectivo).
- Árbol Git recursivo de la rama de auditoría.
- `course-data1.js` … `course-data16.js`.
- `docs/OEA-BATCH36-8-MISSING-MAP-PATHS-HOLD-2026-12-17.csv`.
- `docs/OEA-IMAGE-QA-REGISTER-643-2026-12-15.csv`.
- `assets/generated_batches/OEA_batch36_25_separadas/README.txt` y `mapping.csv`.
