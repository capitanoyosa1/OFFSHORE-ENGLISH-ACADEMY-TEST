# Reconciliación efectiva de rutas visuales OEA — 17 dic 2026

Rama: `image-inventory-audit-2026-12-15`. Fuente: 640 términos del curso, mapa `js/oea-visual-map.js` y árbol Git de la rama. Se aplicó la misma normalización de términos que el código de runtime (minúsculas, puntuación y espacios) y la semántica de `Object.fromEntries`: la última clave normalizada prevalece.

## Resultado sobre 640 términos

- **EXISTING_NON_APPROVED_OR_SOURCE_PATH: 237**
- **MAPPED_FILE_MISSING: 206**
- **APPROVED_TERMS_PATH_EXISTS: 197**

- Entradas de mapa literales analizadas: 1022.
- Claves efectivas normalizadas: 886.
- Términos de curso reconciliados: 640.
- El archivo CSV adjunto conserva ruta anterior y añade la ruta efectiva usada por el mapa actual.

## Interpretación

- `APPROVED_TERMS_PATH_EXISTS` significa que el archivo actualmente mapeado está en `assets/approved_terms/` y existe en Git. No certifica por sí solo inspección visual ni runtime offline.
- `EXISTING_NON_APPROVED_OR_SOURCE_PATH` significa que la ruta efectiva existe, pero está en otra carpeta. No equivale a aprobación.
- `MAPPED_FILE_MISSING` significa que hay una ruta en el mapa pero el archivo no está en el árbol de esta rama.
- `NO_EXACT_TERM_MAP_KEY` significa que el término no tiene clave exacta en el mapa; no se le asignó una imagen aproximada.

No se modificaron rutas de producción ni se promocionaron HOLD/REWORK. Esta conciliación sustituye el conteo previo que se basaba en rutas históricas y no resolvía correctamente la normalización de claves.
