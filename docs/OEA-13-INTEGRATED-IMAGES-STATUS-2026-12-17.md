# OEA — 13 imágenes integradas: estado de verificación

Fecha: 2026-12-17
Rama: `image-inventory-audit-2026-12-15`

Este anexo separa la integración en código de la verificación real de ejecución. No modifica el ledger histórico de 194 filas.

## Alcance comprobado

Las 13 imágenes listadas tienen archivos PNG bajo `assets/approved_terms/`, ruta explícita en el mapa visual y entrada en el precache CORE del service worker, según la auditoría de código de esta rama. La versión de caché reportada para esa integración es r9.

**Estado correcto:** `INTEGRATED_IN_CODE_PRECACHE_RUNTIME_PENDING`.

No se declaran plenamente integradas porque en esta revisión no se ejecutó una prueba real de navegador, renderizado por término ni apertura offline. Tampoco se certifica que los PNG sean únicos respecto a todos los demás archivos ni que correspondan visualmente a cada término: eso requiere inspección visual individual.

## Archivos

| Archivo | Ruta | Mapa | Precache | Runtime |
|---|---|---|---|---|
| competency-matrix.png | `assets/approved_terms/competency-matrix.png` | Sí | Sí | Pendiente |
| distress-call.png | `assets/approved_terms/distress-call.png` | Sí | Sí | Pendiente |
| echo-sounder-alarm-setting.png | `assets/approved_terms/echo-sounder-alarm-setting.png` | Sí | Sí | Pendiente |
| emergency-generator.png | `assets/approved_terms/emergency-generator.png` | Sí | Sí | Pendiente |
| lifting-point-identification.png | `assets/approved_terms/lifting-point-identification.png` | Sí | Sí | Pendiente |
| navigation-light-configuration.png | `assets/approved_terms/navigation-light-configuration.png` | Sí | Sí | Pendiente |
| position-sensor-integrity.png | `assets/approved_terms/position-sensor-integrity.png` | Sí | Sí | Pendiente |
| professional-reference.png | `assets/approved_terms/professional-reference.png` | Sí | Sí | Pendiente |
| rest-hour-record.png | `assets/approved_terms/rest-hour-record.png` | Sí | Sí | Pendiente |
| safety-message.png | `assets/approved_terms/safety-message.png` | Sí | Sí | Pendiente |
| service-due-date.png | `assets/approved_terms/service-due-date.png` | Sí | Sí | Pendiente |
| squat-effect.png | `assets/approved_terms/squat-effect.png` | Sí | Sí | Pendiente |
| thruster-response-time.png | `assets/approved_terms/thruster-response-time.png` | Sí | Sí | Pendiente |

## CSV operativo

El archivo CSV adjunto registra la misma disposición por imagen. El ledger histórico `OEA-PENDING-194-NORMALIZED-DISPOSITION-2026-12-17.csv` se conserva sin sobrescritura; sus estados históricos no se reescriben silenciosamente.

## Criterio de cierre

Para pasar a `INTEGRATED_VERIFIED` deben completarse: (1) existencia y carga HTTP/local del PNG, (2) asociación del término correcto al archivo, (3) renderizado en módulo y lección, (4) precache instalado y recuperación offline, (5) revisión visual de no-placeholder/no-duplicado. La rama `main` permanece intacta.
