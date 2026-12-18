# Reconciliación efectiva de rutas visuales OEA — 17 dic 2026 (post-fix)

Rama: `image-inventory-audit-2026-12-15`. Mapa actualizado en commit `17167fce319ea8eb5e55a982284f1e56eed5fc03`.

Se corrigieron 13 sobrescrituras por claves duplicadas: se añadieron overrides finales dentro de `TERM_IMAGES`, antes de construir `NORMALIZED_TERM_IMAGES`. Se validó que cada una de las 13 rutas efectivas coincide con el PNG aprobado, que el archivo existe en el árbol Git y que aparece en el service-worker precache.

## Estado de los 640 términos tras la corrección

- **EXISTING_NON_APPROVED_OR_SOURCE_PATH: 237**
- **MAPPED_FILE_MISSING: 200**
- **APPROVED_TERMS_PATH_EXISTS: 203**

Total: 640 términos. El CSV adjunto muestra ruta histórica y ruta efectiva posterior al arreglo.

**Definiciones:**
- `APPROVED_TERMS_PATH_EXISTS`: ruta efectiva en `assets/approved_terms/` y archivo presente. Aún requiere verificación visual y runtime.
- `EXISTING_NON_APPROVED_OR_SOURCE_PATH`: ruta efectiva existente fuera de approved_terms; no se declara aprobada.
- `MAPPED_FILE_MISSING`: el mapa apunta a una ruta ausente del árbol.
- `NO_EXACT_TERM_MAP_KEY`: no existe clave exacta; no se asigna sustituto genérico.

No se tocó `main`. No se promocionaron HOLD ni REWORK.
