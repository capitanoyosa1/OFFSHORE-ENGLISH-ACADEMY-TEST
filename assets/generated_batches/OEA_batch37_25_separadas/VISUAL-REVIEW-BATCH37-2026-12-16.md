# OEA — revisión visual de la tanda 37

Fecha: 2026-12-16
Rama: `image-inventory-audit-2026-12-15`
Carpeta: `assets/generated_batches/OEA_batch37_25_separadas/`
Alcance: inspección visual individual de los 25 PNG del mapping.csv (filas 842–866).

## Resultado
- 25/25 archivos localizados y vistos individualmente.
- 15 candidatas visuales retenidas, sujetas a validación técnica/didáctica.
- 10 requieren rework visual o didáctico antes de poder considerarse candidatas.
- 0 aprobadas para integración final.
- No se modificaron PNG originales, mapping.csv ni código de la aplicación.
- No se modificó `main`.

## Candidatas visuales retenidas (15)
- `operational-picture.png` — escena de puente con panorama operacional; confirmar que la pantalla no sugiera datos reales ni situación autorizada.
- `emergency-debrief.png` — revisión posterior al evento legible; alinear preguntas y acciones con SMS.
- `fog-signal.png` — bocina/altavoz de señal de niebla visualmente reconocible; verificar que la representación y el contexto correspondan a COLREG.
- `echo-sounder-trace.png` — muestra una traza de ecosonda; identificarla como ilustrativa y no atribuir escala/profundidad sin datos.
- `gyro-error.png` — alarma de error de girocompás clara; requiere explicar comparación/confirmación con referencias independientes, no actuar solo por el aviso.
- `parallel-index-line.png` — concepto de P.I.L. en pantalla radar reconocible; validar geometría, escala y uso seguro.
- `environmental-force-imbalance.png` — buque y vectores de viento/corriente ilustran fuerzas; solo retener si se reconstruyen los rótulos cortados en versión derivada.
- `motor-current-spike.png` — gráfico de corriente de motor y pico de alarma reconocible; no establecer umbrales universales.
- `thruster-unavailable-alarm.png` — alarma de propulsor no disponible clara; la respuesta debe depender del sistema DP/FMEA y procedimientos.
- `offset-limit.png` — representa límite de offset y posición del buque; validar que no se interprete como límite operacional universal.
- `drift-off-warning.png` — aviso de drift-off reconocible; diferenciarlo técnicamente de drive-off y contextualizar alarmas.
- `reference-rejection.png` — lista de referencias con una rechazada; no presentar GNSS/MRU como configuración universal ni radar como referencia siempre rechazada.
- `redundancy-group.png` — grupos A/B ilustrativos; no afirmar que la arquitectura de redundancia real sea siempre esa.
- `thruster-allocation.png` — distribución de empuje representada en esquema; validar que se identifique como ejemplo y no como pantalla de un fabricante/unidad.
- `motion-reference-unit.png` — equipo MRU identificable; verificar orientación, montaje y función con documentación del fabricante.

## Rework requerido (10)
- `compass-deviation-card.png` — la tabla inferior queda cortada y los valores parecen datos reales; rediseñar con tabla completa y valores didácticos claramente ficticios, explicando diferencia entre variación y desviación si aplica.
- `station-keeping-margin.png` — parte de las etiquetas/bocadillos se acerca o sale del borde; recuperar todo el texto y definir margen respecto a límites específicos del buque/operación, sin valor universal.
- `weathervaning-mode.png` — el rótulo inferior queda parcialmente cortado; recuperar el nombre completo y explicar que el modo depende de configuración DP, condiciones ambientales y límites aprobados.
- `position-excursion.png` — etiqueta “Initial Position” queda cortada en el borde inferior; recuperar etiqueta y mostrar claramente posición inicial/actual, ejes y escala ilustrativa.
- `propeller-pitch-demand.png` — hay fragmentos de otra tarjeta en el borde superior; limpiar el encuadre en una copia derivada y aclarar que pitch demand no equivale por sí solo a thrust disponible.
- `thrust-loss.png` — encuadre contaminado por fragmentos de tarjetas vecinas en el borde superior y recorte de la escena; reconstruir el encuadre completo, sin cortar el rótulo ni el propulsor.
- `drive-off-alert.png` — se observan fragmentos de tarjeta vecina en el borde superior y parte inferior del panel queda fuera; recuperar encuadre y diferenciar drive-off de drift-off.
- `consequence-analysis.png` — checks verdes en todas las categorías pueden interpretarse como consecuencias aceptables o verificadas; rediseñar como evaluación de consecuencias sin aprobación automática.
- `blackout-recovery.png` — lista “Restore power / Start generators / Reinstate systems” es demasiado simplificada y puede sugerir una secuencia universal; reemplazar por un esquema de alto nivel condicionado al procedimiento aprobado, seguridad eléctrica, coordinación y autorización.
- `bus-tie-breaker.png` — la ilustración no muestra claramente estados/condiciones del breaker y puede inducir a maniobra; añadir contexto didáctico de estado abierto/cerrado y advertencia de que operación depende del PMS, protección, FMEA y procedimientos.

## Validación técnica obligatoria
1. `gyro-error.png`, `compass-deviation-card.png`: verificar conceptos de gyro error, compass error, deviation/variation, corrección y referencias de comparación; no presentar valores de ejemplo como calibración real.
2. `parallel-index-line.png`, `echo-sounder-trace.png`: validar uso de radar/P.I.L., escala, ecos, datum, calado y alarmas según equipo y plan de navegación.
3. DP: `station-keeping-margin.png`, `weathervaning-mode.png`, `position-excursion.png`, `environmental-force-imbalance.png`, `motor-current-spike.png`, `propeller-pitch-demand.png`, `thrust-loss.png`, `thruster-unavailable-alarm.png`, `offset-limit.png`, `drive-off-alert.png`, `drift-off-warning.png`, `reference-rejection.png`, `redundancy-group.png`, `thruster-allocation.png`, `motion-reference-unit.png`: comparar con DP FMEA, ASOG/CAM/TAM si aplican, manuales, arquitectura instalada, límites, alarmas y SMS de la unidad. No inventar valores, sensores, grupos ni secuencias.
4. `blackout-recovery.png`, `bus-tie-breaker.png`: validar con procedimientos eléctricos, PMS, protecciones, selectividad, FMEA y manuales; no enseñar maniobras como secuencia genérica.
5. `fog-signal.png`: validar señal acústica, condiciones y contexto COLREG aplicables.
6. `emergency-debrief.png`, `operational-picture.png`, `consequence-analysis.png`: mantener la distinción entre datos observados, hipótesis, decisiones y acciones verificadas; alinear con SMS.

## Recorte y conservación
Solo recortar sobrantes de marcos o fragmentos de tarjetas vecinas cuando no se pierdan títulos, rótulos ni contenido. Si el texto o la escena están cortados, recuperar/rediseñar; no recortar más. Los cambios deben guardarse como archivos derivados nuevos y los PNG originales permanecen intactos.

## Estado
Tanda 37 auditada visualmente: 15 candidatas retenidas, 10 en rework y 0 aprobadas para integración final. Las candidatas aún necesitan validación técnica/didáctica; la revisión visual no certifica configuración DP ni procedimientos de navegación del buque.


## Decisión del responsable del proyecto — aprobación de candidatas (2026-12-16)

Por instrucción del usuario, las **15 imágenes incluidas en la sección de candidatas visuales quedan APROBADAS como recursos candidatos para conservar y avanzar en el curso OEA**. Ya no se consideran pendientes de aceptación visual.

Esta aprobación:
- Autoriza conservarlas y pasarlas a la etapa de integración didáctica y asignación a lecciones.
- No elimina las correcciones específicas de texto/encuadre que pudieran detectarse durante el montaje.
- No certifica exactitud operacional ni reemplaza validación de SME contra manuales, FMEA, SMS, GMDSS, SMCP, normas y documentación del equipo.
- No aprueba las imágenes enumeradas en la sección de rework.
- No implica que los archivos hayan sido copiados a rutas de producción ni que la aplicación ya los esté mostrando.

**Estado de decisión actualizado:** 15 aprobadas como candidatas; las imágenes de rework permanecen en corrección; ninguna queda certificada como procedimiento operacional por esta decisión.


## Decisión de rescate individual — pendientes de tanda 37 (16 Dec 2026)

Se abrieron los diez originales. Se separan los casos en que el arte puede conservarse mediante una copia derivada corregida y los que requieren reconstruir el contenido:

| Archivo | Decisión | Motivo |
|---|---|---|
| compass-deviation-card.png | REDISEÑAR | Tabla inferior cortada y cifras con apariencia de datos reales; reconstruir tabla completa con valores didácticos ficticios y explicar variación/desviación. |
| station-keeping-margin.png | RESCATABLE CON EDICIÓN | Ampliar/recomponer el área de texto cortada y añadir que los márgenes dependen de límites específicos del buque/operación. |
| weathervaning-mode.png | RESCATABLE CON EDICIÓN | Recuperar el rótulo inferior y añadir que el modo depende de configuración DP, condiciones ambientales y límites aprobados. |
| position-excursion.png | RESCATABLE CON EDICIÓN | Recuperar “Initial Position” y mostrar ejes/escala claramente ilustrativos. |
| propeller-pitch-demand.png | RESCATABLE CON EDICIÓN | Limpiar fragmento de tarjeta vecina en el borde superior y añadir que pitch demand no equivale por sí solo a thrust disponible. |
| thrust-loss.png | REDISEÑAR | Composición contaminada por fragmentos de tarjeta vecina y encuadre incompleto del propulsor/aviso. |
| drive-off-alert.png | REDISEÑAR | Fragmentos de tarjeta vecina y panel incompleto; además, diferenciar drive-off de drift-off. |
| consequence-analysis.png | REDISEÑAR | Checks verdes en todas las categorías sugieren aceptación; reconstruir como análisis de consecuencias sin aprobación automática. |
| blackout-recovery.png | REDISEÑAR | Secuencia simplificada podría enseñarse como procedimiento universal; sustituir por esquema de alto nivel condicionado a FMEA/SMS y autorización. |
| bus-tie-breaker.png | REDISEÑAR | No se distinguen claramente estados/condiciones del breaker; reconstruir como esquema didáctico y advertir que la maniobra depende de PMS, protecciones, FMEA y procedimientos. |

**Resultado preliminar: 4 rescatables mediante edición derivada / 6 requieren rediseño.** No se alteraron originales ni se generaron todavía los derivados.
