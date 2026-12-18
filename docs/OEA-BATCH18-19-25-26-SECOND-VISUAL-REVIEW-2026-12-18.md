# OEA — segunda revisión visual de tandas 18, 19, 25 y 26

Fecha: 2026-12-18
Rama: `image-inventory-audit-2026-12-15`
Alcance: siete conceptos del ledger de 194 registros, incluidos los derivados de alta resolución que ya figuraban en el registro maestro.

## Criterio
La imagen debe enseñar el término en inglés de forma inmediata y respetar la regla del curso: el español solo debe aparecer cuando el alumno solicite ayuda/traducción. No se aceptan valores operativos universales, marcas de estado de auditoría ajenas al vocabulario ni formularios cortados. Los originales se conservan; las correcciones deben ser nuevos derivados.

## Hallazgos y disposición

| Tanda | Archivo/concepto | Disposición | Hallazgo |
|---|---|---|---|
| 18 | thruster-response-time.png (fuente original) | SUPERSEDED_BY_APPROVED_DERIVATIVE | La fuente de tanda permanece archivada. El derivado separado `assets/approved_terms/thruster-response-time.png` fue inspeccionado: ilustración de oficial en consola DP, vector de acción del thruster y cronómetro; título y asociación visual claros, sin español incrustado. Está registrado, mapeado y en precache CORE. Los SHA Git de fuente y derivado son distintos. |
| 19 | sound-signal-interval.png | REWORK_PENDING | El reloj muestra “2 min” como intervalo fijo. Para una ayuda de vocabulario no debe parecer una regla universal; rehacer con intervalo explícitamente variable/definido por señal y procedimiento, o retirar el valor fijo. |
| 19 | squat-effect.png (derivado aprobado anterior) | REWORK_PENDING | El derivado contiene permanentemente “Efecto de squat” y una explicación en español. Esto contradice la regla de español bajo demanda. Debe sustituirse por versión English-only. La ruta fue retirada del mapa visual y del precache CORE. |
| 25 | service-due-date.png (derivado aprobado anterior) | REWORK_PENDING | El derivado muestra permanentemente “Fecha de Servicio”. Contradice la regla de español bajo demanda. Debe sustituirse por versión English-only. La ruta fue retirada del mapa visual y del precache CORE. |
| 26 | inspection-close-out.png | REWORK_PENDING | El encabezado incluye “Cierre de inspección” en español y la parte inferior del formulario queda cortada. Rehacer en inglés y recuperar el formulario sin inventar un formato oficial. |
| 26 | inspection-due-list.png | REWORK_PENDING | El encabezado incluye “Lista de inspecciones por vencer” en español; la tabla queda cortada y los estados “Due” con checks pueden ser confusos. Rehacer en inglés y presentar los datos como ejemplo ficticio. |
| 26 | rest-hour-record.png (derivado aprobado anterior) | REWORK_PENDING | El derivado incluye un sello ajeno al vocabulario: “45/45 Images Reworked Approved”. No es contenido del curso y puede inducir a error. Debe sustituirse por una imagen limpia en inglés. La ruta fue retirada del mapa visual y del precache CORE. |

## Correcciones de repositorio aplicadas

- El registro maestro cambió los estados de `squat-effect.png`, `service-due-date.png` y `rest-hour-record.png` a `REWORK_PENDING`.
- Se retiraron las cuatro rutas retenidas `squat-effect`, `service due date`, `rest hour record` y `professional reference` del mapa exacto y del conjunto de términos visuales aprobados.
- Se retiraron esas cuatro rutas del precache del service worker y se avanzó el caché a `oea-course-v4-full-image-audit-r11-20261218`.
- `professional-reference.png` permanece en `HOLD_OWNER_CONFIRMATION` por el nombre personal incluido en la carta; no está liberada para publicación.
- `thruster-response-time.png` fuente quedó como `SUPERSEDED_BY_APPROVED_DERIVATIVE`; el derivado aprobado continúa como recurso de curso.

## Balance de esta revisión
- 7 conceptos inspeccionados.
- 1 fuente superseded por derivado aprobado.
- 6 conceptos necesitan corrección/reemplazo.
- No se borraron ni sobrescribieron originales.
- Los cambios se limitaron a la rama TEST; `main` no se modificó.

## Próximo paso
Rehacer las seis imágenes activas con texto exclusivamente en inglés y encuadre completo; revisar cada derivado antes de reincorporarlo al registro, mapa y precache. No volver a habilitar las cuatro rutas retiradas hasta que exista una versión corregida y aprobada.
