# OEA — segunda revisión visual de tandas 32–33

Fecha: 2026-12-18
Rama: `image-inventory-audit-2026-12-15`
Alcance: ocho fuentes PNG marcadas en el ledger de 194 registros como REWORK_PENDING.

## Criterio
Se revisó cada PNG individualmente a resolución disponible. El objetivo es una asociación rápida del vocabulario, con contexto marítimo/offshore y coherencia visual OEA. No se certifica contenido operacional. Los originales se conservan; una fuente defectuosa no se aprueba porque exista otra versión derivada.

## Tanda 32

| Fuente PNG | Decisión | Hallazgo |
|---|---|---|
| emergency-generator.png | SUPERSEDED_BY_APPROVED_DERIVATIVE | El PNG original tiene el título cortado a la derecha. Sin embargo, existe un derivado distinto, de alta resolución, en `assets/approved_terms/emergency-generator.png`; se inspeccionó y representa claramente el generador de emergencia, con personal marítimo y escena de sala de máquinas. El derivado está en el registro maestro, mapa exacto y precache CORE. El original queda archivado como fuente no aprobada. |
| message-acknowledgement.png | REWORK_PENDING | El título queda cortado a la derecha y el sujeto es una escena genérica de radio; necesita una versión completa y una asociación más clara con el acuse/confirmación del mensaje. No confundir con `message-acknowledgement-time` de tanda 36, que es otro término. |
| offshore-passenger.png | REWORK_PENDING | El título queda cortado a la derecha; la persona con chaleco y el buque sí sugieren pasajero offshore, pero debe corregirse el encuadre y evitar texto truncado. |
| portable-gas-detector.png | REWORK_PENDING | El título queda cortado a la derecha. El detector es reconocible, pero se requiere una versión con título y encuadre completos. |

## Tanda 33

| Fuente PNG | Decisión | Hallazgo |
|---|---|---|
| crane-slew-limit.png | REWORK_PENDING | El rótulo visible contiene el error “CRANG SLEW LIMIT” y el título debe revisarse; el límite de giro se entiende visualmente, pero el error de texto impide aprobarla. |
| emergency-response-party.png | REWORK_PENDING | El título queda cortado a la derecha (“Party” incompleto). La escena de equipo de respuesta es reconocible, pero requiere encuadre completo. |
| lifting-point-identification.png | SUPERSEDED_BY_APPROVED_DERIVATIVE | El PNG original tiene el rótulo inferior cortado. Existe un derivado distinto, de alta resolución, en `assets/approved_terms/lifting-point-identification.png`; se inspeccionó y muestra con claridad al Chief Officer señalando el punto de izado, con título y panel auxiliar completos. El derivado está en el registro maestro, mapa exacto y precache CORE. El original queda archivado como fuente no aprobada. |
| shipboard-pollution-response-plan.png | REWORK_PENDING | El texto inferior del cuaderno queda cortado y la escena contiene un nombre de buque que puede parecer dato real. Rediseñar con datos ficticios claramente marcados o sin identificación de buque. |

## Conciliación de estado

- 8 fuentes originales inspeccionadas.
- 6 permanecen como REWORK_PENDING.
- 2 fuentes originales pasan a `SUPERSEDED_BY_APPROVED_DERIVATIVE`; esto **no aprueba los PNG originales**. El concepto ya cuenta con un derivado separado aprobado e integrado.
- Los dos derivados aprobados se verificaron por ruta, registro, mapa visual y precache. Sus Git blob SHAs son distintos de los PNG fuente de las tandas.
- El ledger `docs/OEA-PENDING-194-NORMALIZED-DISPOSITION-2026-12-17.csv` se actualizó para reflejar la diferencia entre una fuente rework archivada y una brecha de cobertura real.
- No se alteraron ni borraron los PNG originales. No se cambió `main`.

## Próximo paso
Corregir las seis fuentes activas restantes o localizar derivados aprobados exactos. Mantener los dos originales superseded fuera del conteo de imágenes que todavía faltan para cubrir términos del curso.
