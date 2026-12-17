# OEA — ledger normalizado de pendientes por archivo (2026-12-17)

Rama: `image-inventory-audit-2026-12-15`  
Fuente: QA register de 643 archivos, registro aprobado de 449 recursos y colas/ledgers de las tandas 13–34.

## Resultado
- Pendientes únicos normalizados: **194**.
- `REWORK_PENDING`: **187**.
- `HOLD_UNRESOLVED`: **7**.
- Archivos originales preservados; ninguna fila HOLD se envía a rehacer.
- Las 9 imágenes SME de tandas 13–14 se clasifican como REWORK tras la decisión técnica explícita del 16/12.

## Pendientes por tanda
- Tanda 13: 25
- Tanda 14: 25
- Tanda 15: 1
- Tanda 16: 2
- Tanda 17: 3
- Tanda 18: 11
- Tanda 19: 6
- Tanda 20: 5
- Tanda 21: 13
- Tanda 22: 4
- Tanda 23: 7
- Tanda 24: 8
- Tanda 25: 10
- Tanda 26: 12
- Tanda 27: 9
- Tanda 28: 9
- Tanda 29: 5
- Tanda 30: 9
- Tanda 31: 7
- Tanda 32: 6
- Tanda 33: 6
- Tanda 34: 11

## HOLD protegidos
- Tanda 19: `sound-signal-interval.png` — Keep unchanged pending explicit decision; do not rework by assumption.
- Tanda 19: `squat-effect.png` — Keep unchanged pending explicit decision; do not rework by assumption.
- Tanda 25: `class-recommendation.png` — Keep unchanged pending explicit decision; do not rework by assumption.
- Tanda 25: `service-due-date.png` — Keep unchanged pending explicit decision; do not rework by assumption.
- Tanda 26: `inspection-close-out.png` — Keep unchanged pending explicit decision; do not rework by assumption.
- Tanda 26: `rest-hour-record.png` — Keep unchanged pending explicit decision; do not rework by assumption.
- Tanda 30: `sea-time-calculation.png` — Candidate remains unregistered; hold for disposition, not automatic rework.

## Regla de conteo
El saldo de 194 conserva la conciliación documental de 643 registros QA frente a 449 recursos del registro aprobado. Durante la verificación del mapa se detectó una discrepancia adicional: ocho PNG de la tanda 36 (`correction-procedure.png`, `critical-message-format.png`, `emergency-call-sign.png`, `emergency-contact-list.png`, `message-acknowledgement-time.png`, `message-authentication.png`, `readiness-declaration.png`, `status-update-interval.png`) tienen destinos `.svg` declarados en `js/oea-visual-map.js`, pero esos ocho archivos SVG no existen en el árbol actual del repositorio. No se consideran REWORK: quedan en una cola separada `HOLD_PATH_MISSING`, fuera del conteo 194 hasta resolver si se corrige la ruta o se asigna un recurso válido. Por tanto, el control ampliado detecta **194 pendientes de disposición + 8 incidencias de mapeo HOLD = 202 elementos por resolver**. Los JPG de las tandas 35–38 ya integrados no se vuelven a contar como pendientes.

El ledger no declara integrados los archivos en REWORK/HOLD ni modifica `main`. La aprobación didáctica no equivale a certificación operacional.
