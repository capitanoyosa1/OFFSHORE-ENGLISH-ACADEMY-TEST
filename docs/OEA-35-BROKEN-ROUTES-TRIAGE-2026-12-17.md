# OEA — triage de las 35 rutas rotas con imagen de nombre exacto disponible
Fecha: 2026-12-17
Rama: image-inventory-audit-2026-12-15
Base: 5e87a305c1493e70ed63da02a78a51dca8cf7e2a

## Resultado
La auditoría de las 640 entradas de vocabulario detectó 35 términos cuyo mapa apunta a un SVG inexistente, aunque existe un PNG con nombre exacto en una tanda. Se cruzaron las 35 filas contra el inventario completo de imágenes y el ledger de disposiciones.

| Disposición de la imagen fuente | Casos | Acción segura |
|---|---:|---|
| HOLD técnico | 21 | No mapear ni precargar hasta validación SME |
| HOLD sin resolución | 5 | Mantener retenida; no aprobar ni rehacer por inferencia |
| REWORK pendiente | 7 | No mapear la imagen defectuosa; esperar derivado corregido |
| Sin disposición registrada | 2 | HOLD de inventario; resolver decisión antes de mapear |
| **Total** | **35** | |

## Decisión de integración
No se modificaron automáticamente las 35 rutas. Aunque el PNG existe y el nombre coincide, ninguno de los 35 recursos figura en el registro aprobado actual. La coincidencia de nombre no autoriza la integración.

En particular:
- Los 21 HOLD técnicos siguen fuera del curso hasta validación del contexto de seguridad, incendios, meteorología, riesgo o DP.
- Los 5 HOLD sin resolución siguen protegidos y no se convierten en REWORK.
- Los 7 REWORK no deben mostrarse al alumno hasta sustituirse por versiones corregidas.
- Los 2 casos sin disposición (status-update-interval.png y correction-procedure.png) permanecen HOLD; además están dentro de la cola separada de ocho rutas faltantes de tanda 36.

## Otras 8 rutas HOLD de tanda 36
Las ocho rutas SVG inexistentes de tanda 36 permanecen en docs/OEA-BATCH36-8-MISSING-MAP-PATHS-HOLD-2026-12-17.csv. No se suman a las 35 como imágenes adicionales ni se mandan a rehacer automáticamente.

## Verificación general de imágenes y offline
La auditoría de completitud vigente registra:
- 797 rutas de archivo de imagen en el árbol.
- 726 contenidos binarios únicos; 71 copias exactas duplicadas.
- 643 PNG fuente de tandas 13–38.
- 449 recursos en el registro aprobado + 194 disposiciones pendientes = 643.
- 412/640 términos con ruta existente; 35 con PNG exacto alternativo pero ruta rota; 193 sin recurso de nombre exacto.
- 152 rutas de imagen únicas en CORE + OPTIONAL_SCENES del Service Worker; todas existen en el árbol actual. Las 16 imágenes de módulos se cuentan aparte.
- La versión actual de caché es oea-course-v4-full-image-audit-r8-20261217.

La comprobación de rutas del Service Worker no demuestra que un navegador haya instalado el worker ni que todos los módulos se hayan descargado y reabierto offline.

## Estado y límites
- No se cambió main.
- No se creó ningún SVG vacío ni imagen placeholder.
- No se reasignó una imagen por similitud débil.
- No se alteraron los originales.
- No se declara cerrada la integración de 880/874 imágenes.

## Próxima acción segura
Resolver por separado los 21 HOLD técnicos, los 5 HOLD sin resolución, los 7 REWORK y los 2 sin disposición. Después actualizar únicamente las rutas cuya imagen fuente haya quedado aprobada y probar la representación en navegador y offline.
