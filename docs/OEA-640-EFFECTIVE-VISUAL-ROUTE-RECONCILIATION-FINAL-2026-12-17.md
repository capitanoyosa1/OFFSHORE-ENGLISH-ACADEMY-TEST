# Reconciliación efectiva de rutas visuales OEA — 17 dic 2026 (versión final de auditoría de mapa)

Rama: `image-inventory-audit-2026-12-15`. Se aplicó la normalización exacta del runtime y la regla de última declaración prevaleciente en `TERM_IMAGES`.

## Resultado de 640 términos

- **EXISTING_NON_APPROVED_OR_SOURCE_PATH: 237**
- **MAPPED_FILE_MISSING: 200**
- **APPROVED_TERMS_PATH_EXISTS: 203**

Total: 640 términos.

## Correcciones aplicadas

- Se añadieron overrides finales para las 13 imágenes aprobadas previamente integradas, porque claves duplicadas posteriores las estaban sobrescribiendo.
- Se añadieron cinco alias exactos de términos de curso con guion/espacio que ya tenían PNG aprobado: squat effect, service due date, competency matrix, distress call y safety message.
- Las 13 rutas principales se comprobaron contra el árbol Git y el precache del service worker.

## Significado de estados

- `APPROVED_TERMS_PATH_EXISTS`: ruta efectiva en `assets/approved_terms/` y archivo presente; aún no implica prueba visual ni offline.
- `EXISTING_NON_APPROVED_OR_SOURCE_PATH`: archivo presente fuera de approved_terms; no se considera aprobado por esta auditoría.
- `MAPPED_FILE_MISSING`: ruta declarada ausente del árbol Git.
- `NO_EXACT_TERM_MAP_KEY`: no hay clave exacta; no se inventó sustituto.

Esta auditoría no valida la cifra de 880 ni certifica el curso completo. La rama `main` permanece sin cambios.
