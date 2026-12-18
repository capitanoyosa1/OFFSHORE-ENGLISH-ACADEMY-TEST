# OEA — segunda comprobación visual de la tanda 34

Fecha: 2026-12-18
Rama: `image-inventory-audit-2026-12-15`
Fuente: PNG originales de `assets/generated_batches/OEA_batch34_25_separadas/`
Alcance: reinspección visual individual de los 11 archivos que el ledger del 17 dic mantiene como `REWORK_PENDING`.

## Criterio
Ayuda visual de vocabulario para marinos: asociación inmediata con el término, contexto mercante/offshore reconocible, estilo coherente con OEA, texto legible y ausencia de defectos que confundan. No se exige que la imagen sea un procedimiento operacional certificado. Los títulos incrustados pueden conservarse si son correctos; no se recortan listas, títulos ni datos útiles. Los PNG originales no se modifican.

## Resultado de la reinspección

| Archivo | Resultado | Defecto confirmado |
|---|---|---|
| bridge-watch-handover-checklist.png | REWORK | La lista de comprobación queda cortada en el borde inferior; no se ve el contenido completo del relevo. |
| distress-call.png | REWORK | La pantalla repite MAYDAY como si fuera el mensaje completo; debe rehacerse como asociación visual clara de llamada de socorro, sin enseñar una transmisión incompleta/engañosa. |
| echo-sounder-alarm-setting.png | REWORK | El gráfico y la escala quedan cortados; falta contexto suficiente para distinguir el ajuste de alarmas sin aparentar valores universales. |
| navigation-light-configuration.png | REWORK | La escena muestra luces de un buque, pero no permite asociar sectores/arcos de visibilidad a la configuración; rehacer como ayuda visual del concepto sin afirmar una configuración COLREG completa. |
| navigational-equipment-status.png | REWORK | La lista de equipos queda cortada y los checks verdes pueden parecer una autorización general de navegación. |
| pilot-card.png | REWORK | La tarjeta pierde campos inferiores; no se aprecia el conjunto de datos de maniobra que debe representar el concepto. |
| position-sensor-integrity.png | REWORK | La lista de referencias/sensores queda incompleta en el borde inferior; conservar la idea DP, pero mostrar la asociación completa sin sugerir que checks ilustrativos certifican integridad. |
| route-validation.png | REWORK | Hay fragmento de tarjeta vecina en el borde superior y un “OK” que puede interpretarse como aprobación universal de ruta. El defecto no se resuelve con un simple recorte. |
| safety-message.png | REWORK | La secuencia SECURITE repetida requiere una presentación didáctica más clara para distinguir el mensaje de seguridad de una llamada completa. |
| urgency-message.png | REWORK | La repetición de PAN-PAN en pantalla no muestra por sí sola la estructura de un mensaje de urgencia; rediseñar para que sea una asociación visual clara y no una plantilla incompleta. |
| vessel-particulars.png | REWORK | La lista de características del buque queda cortada en el borde inferior; recuperar los campos principales. |

## Conciliación con el ledger
- Los 11 archivos anteriores continúan como `REWORK_PENDING`.
- Las otras 14 imágenes de la tanda 34 continúan como `APPROVED_CANDIDATE`, conforme al registro existente.
- No se promovió ningún REWORK a aprobado.
- No se cambió el mapa visual, el service worker, el registro maestro ni las rutas de producción.
- No se modificaron ni borraron los PNG originales.

## Próximo paso
Crear derivados corregidos para estos 11 conceptos, uno por uno, manteniendo los originales como referencia. Después de la corrección, revisar cada derivado visualmente y solo entonces actualizar el ledger, el registro maestro, el mapa exacto y el precache cuando corresponda.

## Protección
Todo el trabajo permanece en `image-inventory-audit-2026-12-15`. La rama `main` no se modificó. Esta reinspección no certifica precisión operacional ni pruebas de renderizado/offline.
