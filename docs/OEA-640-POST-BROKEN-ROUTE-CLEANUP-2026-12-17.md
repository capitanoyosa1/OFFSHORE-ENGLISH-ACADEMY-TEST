# Estado posterior a limpieza de las 200 rutas rotas — 17 dic 2026

Rama: `image-inventory-audit-2026-12-15`. La limpieza eliminó las declaraciones de rutas que apuntaban a archivos inexistentes; no borró ningún PNG/JPG ni inventó imágenes sustitutas.

## Estado de los 640 términos

- **EXISTING_NON_APPROVED_OR_SOURCE_PATH: 237**
- **NO_APPROVED_EXACT_ROUTE: 200**
- **APPROVED_TERMS_PATH_EXISTS: 203**

## Candidatos no aprobados

Se encontraron siete PNG con nombre coincidente en carpetas de tandas. Cinco están en `REWORK_PENDING` y permanecen bloqueados. Dos (`status update interval`, `correction procedure`) no están en el ledger de 194 y requieren clasificación separada. Ninguno fue activado.

`NO_APPROVED_EXACT_ROUTE` significa que el término se queda sin ilustración exacta hasta que exista una imagen aprobada. No se usa una escena genérica como sustituto.

La rama `main` permanece intacta. Esta es una limpieza de rutas rotas, no una afirmación de que los 200 términos ya tengan ilustración.
