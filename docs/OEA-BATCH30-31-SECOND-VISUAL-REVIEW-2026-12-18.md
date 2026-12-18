# OEA — segunda revisión visual de tandas 30–31

Fecha: 2026-12-18
Rama: `image-inventory-audit-2026-12-15`
Alcance: ocho fuentes originales que permanecían en la cola de disposición de las tandas 30 y 31, más la verificación de derivados aprobados.

## Criterio
Asociación rápida del término, contexto marítimo reconocible, estilo OEA y encuadre/texto legible. No se exige que una ilustración sea un formulario operacional válido. Los originales se conservan; los derivados deben revisarse por separado. Los documentos que parezcan certificados reales o incluyan datos personales requieren una comprobación adicional antes de publicarse.

## Tanda 30

| Fuente PNG | Decisión | Hallazgo |
|---|---|---|
| appraisal-record.png | REWORK_PENDING | La lista inferior del formulario queda cortada; recuperar el contenido sin eliminar criterios. |
| career-progression.png | REWORK_PENDING | La categoría inicial A/B queda parcialmente fuera del marco y la progresión visual no diferencia claramente todos los rangos. No se encontró en esta rama un derivado aprobado de este archivo; usar como referencia de estilo la ilustración de Career Progression previamente corregida, no esta fuente incompleta. |
| command-endorsement.png | REWORK_PENDING | El documento y sello parecen una credencial/endoso oficial. Rediseñar como recurso ficticio marcado SAMPLE / NOT VALID, sin imitar una certificación real. |
| command-philosophy.png | REWORK_PENDING | La última línea de la lista (“Operational Excellence”) queda cortada. |
| competency-matrix.png | SUPERSEDED_BY_APPROVED_DERIVATIVE | El PNG de tanda está recortado, pero existe un derivado distinto y de alta resolución en `assets/approved_terms/competency-matrix.png`. Se inspeccionó: escena de oficiales mercantes en puente, matriz legible y asociación clara. Está en el registro maestro, mapa exacto y precache CORE. El original se conserva como fuente no aprobada. |
| crew-appraisal.png | REWORK_PENDING | La lista inferior del formulario queda cortada; recuperar todos los criterios. |
| leadership-style.png | REWORK_PENDING | El tablero muestra algunos atributos marcados y otros sin marcar sin explicar si es una evaluación o una lista de ejemplo; aclarar el sentido y completar el encuadre. |
| professional-reference.png | HOLD_OWNER_CONFIRMATION | Existe un derivado de alta resolución en `assets/approved_terms/professional-reference.png`, pero la carta de referencia contiene un nombre personal dentro del texto. Se puso en HOLD para publicación pública hasta que el propietario confirme que desea incluirlo o autorice reemplazarlo por un marcador ficticio. No repetir ni divulgar ese dato en materiales de curso. |

## Tanda 31

| Fuente PNG | Decisión | Hallazgo |
|---|---|---|
| daily-vessel-report.png | REWORK_PENDING | Las filas inferiores del reporte quedan cortadas. La imagen incluye un nombre de buque; en el derivado debe usarse una identificación ficticia claramente marcada como ejemplo, salvo autorización expresa para usar una unidad real. |
| equipment-service-report.png | REWORK_PENDING | Los campos inferiores del formulario quedan cortados y hay una franja residual de otra tarjeta en el borde superior. Recuperar el formulario completo y limpiar el borde sin recortar campos. |

## Conciliación

- Fuentes originales inspeccionadas: 10.
- 6 fuentes permanecen en REWORK_PENDING.
- 1 fuente (competency-matrix.png) queda SUPERSEDED_BY_APPROVED_DERIVATIVE; el PNG original no se aprueba, pero el concepto tiene un derivado aprobado e integrado.
- 1 fuente (professional-reference.png) queda HOLD_OWNER_CONFIRMATION; no está liberada para publicación pública.
- 2 fuentes de tanda 31 permanecen REWORK_PENDING.
- Se confirmó que los derivados de competency matrix y professional reference tienen SHA de Git distintos de sus originales.
- El ledger de 194 se actualizó para separar la fuente archivada, el derivado aprobado y el HOLD por nombre personal. El registro maestro también marca professional reference como HOLD.
- No se eliminó ni sobrescribió ningún PNG original. No se modificó `main`.

## Próximo paso
Rehacer las seis imágenes activas de REWORK con el estilo de las ilustraciones aprobadas e inspeccionarlas una por una. Resolver el HOLD de professional reference con autorización del propietario antes de cualquier publicación. Mantener la rama TEST aislada de producción.
