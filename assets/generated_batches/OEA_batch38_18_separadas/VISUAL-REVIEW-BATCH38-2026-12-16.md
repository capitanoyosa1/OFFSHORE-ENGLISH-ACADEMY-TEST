# OEA — revisión visual de la tanda 38

Fecha: 2026-12-16
Rama: `image-inventory-audit-2026-12-15`
Carpeta: `assets/generated_batches/OEA_batch38_18_separadas/`
Alcance: inspección individual de los 18 PNG identificados en `mapping.csv` (filas 867–884).

> **Nota de alcance:** esta tanda contiene 18 imágenes, no 25. Se inspeccionaron todos los archivos realmente presentes. No se inventaron siete imágenes faltantes ni se alteró el inventario para completar 25.

## Resultado
- 18/18 archivos localizados e inspeccionados visualmente.
- 10 candidatas visuales retenidas, pendientes de validación técnica/didáctica.
- 8 requieren rework antes de poder considerarse candidatas.
- 0 aprobadas para integración final.
- No se modificaron PNG originales, mapping.csv ni código de la aplicación.
- No se modificó `main`.

## Candidatas visuales retenidas (10)
- `gyrocompass-input.png` — muestra un girocompás conectado a una pantalla de rumbo; verificar que la conexión y lectura sean representativas del sistema real, y que el valor se identifique como ejemplo.
- `laser-reference.png` — representa una referencia láser relativa entre unidad y estructura; comprobar que la escena no implique exposición insegura y que se identifique como sistema de referencia específico, no sensor universal.
- `taut-wire-reference.png` — representa un taut-wire con peso/línea al fondo; verificar geometría, montaje y condiciones de uso con documentación del sistema.
- `gnss-input.png` — antena GNSS y entrada DP reconocibles; no interpretar el check como validación automática de calidad, integridad o aptitud de la referencia.
- `dp-console.png` — estación de trabajo DP plausible en puente offshore; comprobar que las pantallas sean genéricas y no simulen un fabricante/configuración concreta.
- `bow-shackle.png` — forma general reconocible de grillete tipo bow; la imagen no acredita capacidad, certificación ni estado del pasador.
- `master-link.png` — eslabón maestro visualmente reconocible; requiere etiqueta/certificado para uso en formación de inspección y aparejos.
- `wire-rope-sling.png` — eslinga de cable reconocible; revisar terminales, guardacabos, identificación y criterios de descarte antes de usar como referencia de inspección.
- `lashing-plan.png` — plano de sujeción de contenedor reconocible; verificar que el esquema muestre un arreglo aprobado y no se interprete como plan universal.
- `friction-mat.png` — representa una alfombra antideslizante bajo carga; explicar que no sustituye trincaje, cálculo ni evaluación de fricción.

## Rework requerido (8)
- `position-reference-system.png` — la pantalla muestra GNSS, Laser, Taut-wire y Other Ref. todos con checks verdes, lo que sugiere aptitud automática y universal. Rediseñar como ejemplo de fuentes configurables con estados/validación dependientes de FMEA, configuración DP, calidad y criterios ASOG.
- `lifting-beam.png` — solo muestra “SWL” sin valor, identificación, placa ni evidencia de certificación/inspección. No enseña cómo identificar un equipo certificado. Rehacer como ejemplo con campos de placa inequívocamente ficticios y legibles, sin asignar capacidades inventadas que puedan confundirse con reales.
- `simultaneous-operations-matrix.png` — matriz verde/amarillo/rojo sin leyenda, autoridad, condiciones ni mitigaciones. Añadir leyenda explícita y dejar claro que cada combinación SIMOPS requiere evaluación y aprobación del sitio/empresa.
- `isolation-certificate.png` — formulario en blanco más etiqueta “DO NOT OPERATE” no representa por sí solo aislamiento seguro. Incluir límites de aislamiento, identificación de fuentes, verificación de energía cero, candados/etiquetas y autorizaciones conforme al procedimiento; no sugerir que una etiqueta aislada basta.
- `permit-validity-period.png` — fechas/horas específicas se presentan como vigencia real y no aparecen responsables, área, alcance ni condiciones. Convertir en ejemplo ficticio claramente rotulado y completar campos esenciales del permiso.
- `lifting-permit.png` — checks verdes generalizados implican que plan/equipo/personal/área ya están aprobados. Rediseñar como lista de comprobación que requiere evidencia, firmas y autorización; no como permiso automáticamente válido.
- `work-at-height-permit.png` — el trabajador aparece en escalera/estructura con línea de seguridad, pero no se identifica anclaje, sistema anticaídas ni rescate. Rediseñar para mostrar conexión a punto de anclaje adecuado, sistema compatible y controles/rescate conforme al procedimiento.
- `securing-point.png` — muestra un punto de amarre soldado sin capacidad marcada, inspección ni evidencia estructural. No usar como ejemplo de punto certificado. Rehacer con placa/capacidad ficticia claramente no operacional y detalle de inspección/estructura.

## Hallazgos técnicos y didácticos
1. **DP references:** `gyrocompass-input.png`, `laser-reference.png`, `taut-wire-reference.png`, `gnss-input.png` y `position-reference-system.png` deben cotejarse con la arquitectura DP, FMEA, manuales, configuración instalada, estado/calidad de sensores y criterios de operación de la unidad. Ninguna marca verde genérica certifica una referencia.
2. **Lifting gear:** `lifting-beam.png`, `bow-shackle.png`, `master-link.png` y `wire-rope-sling.png` deben mostrar terminología correcta, identificación, WLL/SWL según equipo/norma, certificados, inspección y criterios de retirada. No inferir capacidad a partir de apariencia o color.
3. **SIMOPS / permits / isolations:** `simultaneous-operations-matrix.png`, `isolation-certificate.png`, `permit-validity-period.png`, `lifting-permit.png` y `work-at-height-permit.png` deben ajustarse al SMS y al sistema de permisos de la compañía/unidad, con roles, alcance, validez, riesgos, controles, autorizaciones y cierre.
4. **Cargo securing:** `lashing-plan.png`, `friction-mat.png` y `securing-point.png` requieren validación de carga, puntos certificados, ángulos, tensiones, fricción, aceleraciones y plan de sujeción aplicable. Una alfombra de fricción no reemplaza los amarres.
5. **Identidad y datos:** todos los valores de pantalla, fechas y capacidades deben ser ficticios y claramente etiquetados como ejemplos; no representar datos del Saavedra Tide ni valores reales de DP o equipos.

## Encuadre, duplicados y conservación
- Los 18 archivos son crops individuales de una hoja 5x4. En esta inspección no se detectó duplicación exacta evidente dentro de la tanda; no se ha realizado comparación criptográfica/píxel contra todos los lotes.
- Los marcos y títulos se ven generalmente completos; cualquier fragmento residual de hoja vecina deberá limpiarse solo en una copia derivada, sin cortar texto o equipo.
- No recortar para ocultar defectos técnicos ni para resolver contenido faltante.
- Mantener los originales intactos y guardar toda corrección como archivo derivado nuevo.

## Estado
Tanda 38 auditada visualmente: 10 candidatas retenidas, 8 en rework y 0 aprobadas para integración final. Las candidatas aún requieren validación técnica/didáctica; esta inspección visual no certifica equipos de izaje, permisos, puntos de amarre ni configuración DP.


## Decisión del responsable del proyecto — aprobación de candidatas (2026-12-16)

Por instrucción del usuario, las **10 imágenes incluidas en la sección de candidatas visuales quedan APROBADAS como recursos candidatos para conservar y avanzar en el curso OEA**. Ya no se consideran pendientes de aceptación visual.

Esta aprobación:
- Autoriza conservarlas y pasarlas a la etapa de integración didáctica y asignación a lecciones.
- No elimina las correcciones específicas de texto/encuadre que pudieran detectarse durante el montaje.
- No certifica exactitud operacional ni reemplaza validación de SME contra manuales, FMEA, SMS, GMDSS, SMCP, normas y documentación del equipo.
- No aprueba las imágenes enumeradas en la sección de rework.
- No implica que los archivos hayan sido copiados a rutas de producción ni que la aplicación ya los esté mostrando.

**Estado de decisión actualizado:** 10 aprobadas como candidatas; las imágenes de rework permanecen en corrección; ninguna queda certificada como procedimiento operacional por esta decisión.


## Decisión de rescate individual — pendientes de tanda 38 (16 Dec 2026)

Se inspeccionaron los ocho PNG originales. Todos requieren cambios de contenido/seguridad, no un simple recorte de bordes:

| Archivo | Decisión | Motivo |
|---|---|---|
| position-reference-system.png | REDISEÑAR | Todos los sensores aparecen con checks verdes; mostrar selección/configuración y validación dependiente de FMEA, calidad y ASOG, no aptitud automática. |
| lifting-beam.png | REDISEÑAR | Solo muestra “SWL” sin placa, identificación ni evidencia de certificación; crear ejemplo didáctico con campos ficticios inequívocos, sin capacidad inventada. |
| simultaneous-operations-matrix.png | REDISEÑAR | Matriz de colores sin leyenda, autoridad ni mitigaciones; añadir contexto de evaluación y aprobación específica del sitio. |
| isolation-certificate.png | REDISEÑAR | El certificado vacío más una etiqueta no demuestra aislamiento; incluir identificación de fuentes, límites, energía cero, candados, verificación y autorización según LOTO. |
| permit-validity-period.png | REWORK DE CONTENIDO | Fechas/horas concretas parecen vigencia real y faltan alcance, área, responsables y condiciones; convertir en ejemplo ficticio completo. |
| lifting-permit.png | REDISEÑAR | Checks verdes sugieren aprobación automática; exigir evidencias, firmas y autorización explícita. |
| work-at-height-permit.png | REDISEÑAR | No identifica anclaje/sistema anticaídas compatible ni plan de rescate; reconstruir con controles verificables. |
| securing-point.png | REDISEÑAR | Punto de amarre sin capacidad, identificación ni evidencia estructural; no puede presentarse como punto certificado. |

**Resultado: 0 recuperables mediante simple recorte / 8 requieren rediseño o reconstrucción de contenido.** Se preservan los originales; no se han generado ni sustituido derivados.
