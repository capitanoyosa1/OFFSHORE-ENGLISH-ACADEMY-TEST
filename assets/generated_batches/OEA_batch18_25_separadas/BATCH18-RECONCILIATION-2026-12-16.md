# OEA – reconciliación final de la tanda 18

Fecha: 2026-12-16  
Repositorio: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: reconciliación de la revisión visual existente y de la instrucción expresa del usuario de excluir `thruster-response-time.png`.

## Decisión consolidada

La revisión visual del lote 18 registra 14 candidatas para conservar y 11 imágenes con problemas de composición/encuadre. La lista de candidatas del informe contiene por error `thruster-response-time.png`, aunque la misma imagen aparece también en la lista de retrabajo por título cortado y gráfico/eje inferior parcialmente fuera del cuadro. Para eliminar esa contradicción se aplica la instrucción más reciente del usuario: excluir `thruster-response-time.png` de las candidatas y mantenerla en retrabajo.

Resultado reconciliado para los 25 archivos:

- **14 aprobadas visualmente para conservar y avanzar a integración didáctica**, sujetas a las verificaciones técnicas indicadas más abajo.
- **10 para retrabajo de composición/encuadre**.
- **1 excluida de esta aprobación y mantenida en retrabajo**: `thruster-response-time.png`.
- **0 integradas en la interfaz de producción por efecto de esta revisión**.

## 14 aprobadas visualmente

1. `ais-target.png`
2. `arpa-vector.png`
3. `cpa-limit.png`
4. `dp-annual-trials.png`
5. `dp-operating-mode.png`
6. `generator-load-sharing.png`
7. `parallel-indexing.png`
8. `position-keeping-capability.png`
9. `power-reserve-margin.png`
10. `radar-overlay.png`
11. `safety-contour.png`
12. `set-and-drift.png`
13. `speed-over-ground.png`
14. `tcpa-limit.png`

La aprobación es visual/didáctica para conservar los archivos y continuar con el proceso. No certifica valores, límites, configuraciones, simbología ni procedimientos operacionales.

## 10 para retrabajo

1. `course-over-ground.png` — encabezado cortado por el borde derecho.
2. `cross-track-error.png` — título/traducción demasiado cerca del borde derecho.
3. `dp-alert-consequence.png` — encabezado y parte de la traducción cortados.
4. `failure-mode-effect-analysis.png` — título inglés/español cortado.
5. `operational-capability.png` — encabezado cortado y lista inferior parcialmente fuera del cuadro.
6. `position-reference-coverage.png` — encabezado cortado.
7. `reference-disagreement.png` — título inglés/español cortado.
8. `reference-sensor-status.png` — título cortado y contenido inferior incompleto.
9. `thruster-feedback-signal.png` — título cortado.
10. `wheel-over-position.png` — título/traducción cortados.

## Excluida por instrucción del usuario

- `thruster-response-time.png` — no aprobar ni integrar. Se mantiene en retrabajo por título cortado y gráfico/eje inferior parcialmente fuera del cuadro.

## Condiciones técnicas antes de uso formativo

- AIS/ARPA/radar: comprobar simbología, orientación y lectura contra referencias de navegación aprobadas.
- CPA/TCPA: no presentar límites numéricos como universales; dependen de evaluación de riesgo y procedimientos de la unidad.
- Navegación (COG/SOG, set and drift, parallel indexing): revisar vectores, unidades y nomenclatura contra material aprobado.
- DP: verificar modos, consecuencias, pruebas, capacidad y referencias de posición contra estándares aplicables, FMEA y documentación específica de la unidad.
- Generación/propulsión: validar valores, unidades y lógica contra manuales del fabricante y sistemas PMS/DP de la unidad.
- Safety contour: usar únicamente como ilustración; no como carta ni dato de navegación real.

## Estado de integración

- Los 25 PNG están presentes en la carpeta de trabajo de esta rama bajo `assets/generated_batches/OEA_batch18_25_separadas/`.
- Este registro no copia las imágenes a rutas de producción, no las asigna a lecciones, no conecta el visor y no afirma que aparezcan en pantalla.
- Pendiente: registro autorizado de assets aprobados, mapeo exacto término/imagen, conexión del visor y pruebas reales en navegador y Android.
- No se modifica `main`.

## Trazabilidad

Este archivo reconcilia el documento `VISUAL-REVIEW-BATCH18-2026-12-16.md`, el `mapping.csv` del lote y la instrucción del usuario de excluir `thruster-response-time.png`. La QA CSV del 2026-12-15 se conserva como registro preliminar histórico y no se sobrescribe con esta reconciliación.


## Publicación de vista previa — seguimiento

- El flujo de GitHub Actions fue ajustado para evitar el bloqueo del entorno protegido en la rama de staging.
- Se agregó permiso `actions: read` para que `actions/deploy-pages` pueda consultar los metadatos del artefacto `github-pages`.
- La sintaxis JavaScript y la carga del artefacto se validaron en una ejecución; la publicación aún debe confirmarse en una ejecución posterior.
