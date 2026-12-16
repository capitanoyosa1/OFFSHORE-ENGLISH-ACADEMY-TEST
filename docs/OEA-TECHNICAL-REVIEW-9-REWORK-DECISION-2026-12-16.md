# OEA — decisión de revisión técnica de las 9 imágenes pendientes
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resultado
- Imágenes inspeccionadas directamente desde los PNG originales: 9.
- Aprobadas para uso final: **0**.
- Enviadas a rehacer/rediseñar: **9**.
- Originales conservados sin modificación.
- Ninguna se integra todavía en la PWA.

La decisión se basa en que los nueve archivos contienen rótulos/títulos grandes incrustados, traducciones dentro de la ilustración y composición tipo ficha/cómic. Esto no cumple el estándar visual acordado: escena marítima semirrealista anime, entorno mercante/offshore, limpia y útil para acompañar vocabulario o instrucciones sin duplicar texto de la interfaz.

## Disposición individual

| Tanda | Archivo | Concepto que debe conservar el rediseño | Disposición |
|---|---|---|---|
| 13 | heavy-weather-precautions.png | Oficial de guardia evaluando mar/tiempo adverso desde el puente; no representar una lista universal de precauciones | REWORK |
| 13 | lifeboat-station.png | Estación de bote salvavidas en buque mercante; disposición y acceso coherentes con el buque de referencia | REWORK |
| 13 | weather-warning.png | Oficial consultando información meteorológica en el puente; evitar mapas/alertas con datos inventados | REWORK |
| 14 | emergency-fire-pump.png | Bomba contra incendios de emergencia y su entorno; validar configuración, accionamiento y componentes con manual/SMS del buque | REWORK |
| 14 | fire-boundary.png | Puerta/límite resistente al fuego; validar tipo de puerta, clasificación, cierre y señalización aplicable | REWORK |
| 14 | fire-hose-coupling.png | Acople de manguera contra incendios; validar estándar/tipo de acople, piezas y orientación con equipo real | REWORK |
| 14 | fire-main-photo.png | Tubería principal contra incendios; validar identificación, recorrido y accesorios con referencia del buque | REWORK |
| 14 | hydrant-valve.png | Válvula de hidrante contra incendios; validar tipo, conexiones y representación del volante/vástago | REWORK |
| 14 | weather-related-cancellation.png | Comunicación de cancelación/retraso por condiciones meteorológicas; usar embarcación mercante y escena sin texto incrustado ni nombres identificables | REWORK |

## Requisitos para las nuevas versiones
1. Crear una escena nueva, no limitarse a recortar los rótulos del PNG.
2. Estilo anime semirrealista coherente con marina mercante/offshore; evitar estética de marina militar.
3. Sin títulos, subtítulos, traducciones, números de panel ni texto generado dentro de la imagen. El texto didáctico irá en la interfaz.
4. Mantener un único concepto visual principal, composición limpia y elementos completos, sin recortes de equipo relevante.
5. Para los cinco conceptos de protección contra incendios (bomba, fire boundary, acople, fire main e hidrante), validar el equipo contra manuales/fotografías fiables, SMS y configuración del buque antes de aprobar.
6. Para bote salvavidas y condiciones meteorológicas, contrastar con referencias SOLAS/LSA, procedimientos del buque y fuentes meteorológicas/operacionales aplicables, según el uso didáctico previsto.
7. Guardar derivados en rutas nuevas; no sobrescribir PNG originales.
8. Inspeccionar cada derivado a resolución completa y registrar fuente/criterio de validación antes de cambiarlo a APPROVED.

## Límite de esta revisión
La inspección visual confirma el incumplimiento del estándar gráfico, no certifica ni descarta por sí sola la exactitud operacional de cada equipo. No se declara que una configuración genérica sea válida para todos los buques. Los cinco conceptos de protección contra incendios y los conceptos de salvamento/meteorología necesitan referencias técnicas específicas antes de usarse para enseñar procedimientos.

## Balance de las 9
**0 aprobadas / 9 REWORK.** Los nueve conceptos permanecen en la cola de rediseño; no se incrementa el registro maestro de aprobaciones.
