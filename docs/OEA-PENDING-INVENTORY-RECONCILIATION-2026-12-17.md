# OEA — conciliación operativa de pendientes del inventario visual
Fecha: 2026-12-17
Rama: `image-inventory-audit-2026-12-15`

## Resultado comprobado en los archivos actuales
- Inventario QA: 643 imágenes.
- Registro maestro aprobado: 451 filas de recursos.
- Diferencia aritmética pendiente: **192 imágenes**.
- Tandas 35–38: 30 archivos nuevos verificados en `recovered-batches-35-38/`, con 30 referencias actualizadas en el mapa visual y 30 filas añadidas al registro maestro. Las cuatro recuperaciones de tanda 37 ya estaban aprobadas previamente. Por tanto, no se deben volver a sumar como pendientes.
- Tandas 13–14: 50 pendientes documentadas (41 REWORK + 9 NEEDS SUBJECT-MATTER CHECK). Las nueve imágenes de revisión técnica ya están incluidas dentro de esas 50; no son una cola adicional.
- Tandas 15–34: las colas de corrección y los informes por tanda enumeran 143 casos pendientes (incluida la tanda 34).

## Desglose operativo provisional
| Grupo | Pendientes documentadas | Disposición |
|---|---:|---|
| Tandas 13–14 | 50 | 41 rehacer/corregir; 9 revisión de materia/SME |
| Tandas 15–34 | 143 | Corrección visual, rediseño, contenido o validación específica |
| Tandas 35–38 | 0 | Las 30 imágenes del paquete ya están integradas; las cuatro recuperaciones previas ya estaban aprobadas |
| **Suma de colas documentadas** | **193** | |

## Discrepancia que no debe ocultarse
La suma de las colas detalladas (193) excede por una imagen el saldo aritmético del registro (192). Los documentos de tanda 19, 25, 26, 28 y 29 ya señalaban discrepancias de enumeración/solapamiento. La documentación actual no permite identificar con evidencia cuál es el registro duplicado o la fila que debe excluirse. No se elimina ni se aprueba ningún archivo por inferencia.

Por tanto, el número de pendientes del inventario queda fijado provisionalmente en **192 por diferencia de registros**, con **193 menciones/casos en las colas** y **una discrepancia de conciliación pendiente de resolver por nombre de archivo**. No es correcto repartir todavía las 192 en cantidades finales de “aprobar”, “retocar” y “rehacer” sin cerrar ese cruce individual.

## Próximo paso requerido
Cruzar por nombre de archivo las colas de tandas 15–34 con el QA register de 643 filas y el registro aprobado de 451 filas; identificar el solapamiento exacto, asignar una única disposición por archivo y publicar el conteo final de:
1. Aprobables sin cambios.
2. Recuperables con retoque.
3. Rehacer/rediseñar.
4. Revisión SME/técnica.

## Protección
- Se conservaron los originales.
- No se modificó `main`.
- Este informe no cambia el mapa visual ni aprueba nuevos recursos.
