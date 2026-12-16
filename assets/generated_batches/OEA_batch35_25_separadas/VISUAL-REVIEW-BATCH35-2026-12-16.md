# OEA — revisión visual de la tanda 35

Fecha: 2026-12-16
Rama: `image-inventory-audit-2026-12-15`
Carpeta: `assets/generated_batches/OEA_batch35_25_separadas/`
Alcance: inspección visual individual de los 25 PNG identificados en `mapping.csv` (filas 792–816).

## Criterios
Se revisaron correspondencia entre nombre y escena, legibilidad, integridad del encuadre, texto visible y riesgo de enseñar fraseología/procedimientos incorrectos. Los ejemplos de radiocomunicaciones son material didáctico, no guiones autorizados para transmitir. La validación final debe usar GMDSS, SMCP, normativa vigente y procedimientos aprobados del buque.

## Resultado consolidado
- 25/25 archivos localizados y vistos individualmente.
- 17 candidatas visuales retenidas, sujetas a revisión técnica/didáctica.
- 8 requieren rework antes de poder considerarse candidatas.
- 0 aprobadas para integración final.
- No se modificaron PNG originales ni el mapeo de producción.
- No se modificó `main`.

## Candidatas visuales retenidas (17)
- `mayday-signal.png` — representación visual clara de llamada de socorro; validar que no se use como transmisión completa.
- `pan-pan-signal.png` — distingue visualmente urgencia; verificar explicación del procedimiento y prioridad.
- `securite-message.png` — distingue aviso de seguridad; validar pronunciación/uso y estructura del mensaje.
- `signal-strength.png` — concepto visual reconocible; no asociar barras a cobertura o calidad garantizada.
- `loss-of-communications.png` — representa pérdida de comunicación; añadir contexto de acción/procedimiento aprobado si se usa para enseñar respuesta operativa.
- `standby-instruction.png` — diálogo comprensible; revisar su adecuación al contexto y fraseología objetivo.
- `general-broadcast.png` — representa un anuncio general por megafonía; completar con ejemplo contextual si la lección exige redacción.
- `radio-silence.png` — concepto reconocible; advertir que la imposición/levantamiento de silencio depende de autoridad y procedimiento aplicable.
- `command-decision.png` — escena coherente de toma de decisiones a bordo; validar roles y contexto del buque.
- `escalation-report.png` — escena y documento corresponden al concepto; comprobar que el escalamiento siga SMS y cadena de mando.
- `final-status-update.png` — visual clara; cambiar o contextualizar “COMPLETED” para que no sugiera cierre sin verificación.
- `communication-breakdown.png` — escena representa falta de comprensión; puede servir para practicar aclaración y read-back.
- `escalation-trigger.png` — lista visual pertinente; criterios y autoridad deben alinearse con SMS/plan de emergencia.
- `assertive-challenge.png` — diálogo útil para intervención respetuosa ante riesgo; validar que el ejemplo fomente detener y aclarar una operación insegura.
- `decision-threshold.png` — lista pertinente; no presentarla como umbral universal, sino como factores de decisión según autoridad/procedimiento.
- `contingency-option.png` — opciones visuales legibles; no asumir que “continue/delay/alternative/standby” son opciones autorizadas en toda operación.
- `risk-trade-off.png` — comparación visual clara; no presentar velocidad/resultado como justificación para aceptar mayor riesgo.

## Rework requerido (8)
- `phonetic-alphabet.png` — solo muestra parte del alfabeto (A–F y N–S); rehacer la tabla completa A–Z con grafías y palabras ICAO/IMO correctas, sin letras omitidas.
- `repeat-request.png` — reemplazar “Please repeat the last message” como frase objetivo por la frase SMCP apropiada “Say again”; añadir contexto si se necesita especificar qué parte repetir.
- `message-correction.png` — reconstruir el ejemplo con fraseología y estructura correctas; evitar una burbuja truncada (“The correct message is… repeat…”) que no enseña cómo corregir claramente.
- `position-report.png` — la parte inferior del formulario/lista queda fuera del marco; recuperar todos los campos y evitar presentar un formato genérico como reporte obligatorio universal.
- `urgency-priority.png` — la lista solo marca URGENCY y omite una explicación clara de las prioridades relativas y del tratamiento de DISTRESS, URGENCY, SAFETY y ROUTINE; rediseñar sin inducir a error.
- `incident-timeline.png` — la parte inferior queda cortada, incluyendo el cierre del incidente; recuperar la secuencia completa y distinguir hechos, horas y acciones.
- `conflicting-instruction.png` — muestra dos instrucciones incompatibles y ambas marcadas como “Proceed”; añadir respuesta segura: detener/retener la acción, confirmar con la autoridad competente y resolver el conflicto antes de proceder.
- `acknowledgement-protocol.png` — el diálogo repite “Over” y la secuencia de confirmación puede enseñar un read-back confuso; rehacer con una orden clara, read-back completo y confirmación/corrección apropiada, sin duplicar cierres.

## Revisión técnica obligatoria
1. `mayday-signal.png`, `pan-pan-signal.png`, `securite-message.png`, `urgency-priority.png`: verificar prioridades y uso correcto de DISTRESS/MAYDAY, URGENCY/PAN-PAN y SAFETY/SECURITÉ. No convertir los rótulos gráficos en transmisiones completas ni usar ejemplos en frecuencias/canales operativos.
2. `phonetic-alphabet.png`: contrastar las 26 palabras con el alfabeto fonético internacional aplicable; comprobar legibilidad y pronunciación.
3. `repeat-request.png`, `message-correction.png`, `standby-instruction.png`, `acknowledgement-protocol.png`: validar fraseología SMCP exacta, contexto, identificación de estación, read-back y cierre.
4. `radio-silence.png`, `loss-of-communications.png`: no enseñar acciones automáticas; la respuesta depende de situación, autoridad, equipo, GMDSS y procedimientos aprobados.
5. `position-report.png`, `incident-timeline.png`, `escalation-report.png`, `final-status-update.png`: distinguir campos/horas de ejemplo y hechos verificados; alinear registros y escalamiento con SMS.
6. `escalation-trigger.png`, `decision-threshold.png`, `contingency-option.png`, `risk-trade-off.png`: no presentar listas o colores genéricos como criterios de aceptación de riesgo ni como autorización operacional.
7. `command-decision.png`, `assertive-challenge.png`, `conflicting-instruction.png`: validar roles, autoridad, comunicación de riesgos y regla de no continuar ante instrucciones contradictorias o condiciones inseguras.

## Encuadre y estilo
Hay fragmentos de marcos o tarjetas vecinas en algunos bordes superior/inferior. Solo se permite recortar sobrantes si no se pierde ningún título, rótulo, palabra, dato ni parte de la escena. Cuando el contenido está cortado (los ocho casos de rework arriba), no se debe “resolver” recortando más: hay que rediseñar o recuperar el contenido. El estilo actual es tipo póster/infografía anime; debe revisarse frente a la dirección visual acordada para la academia y el contexto de marina mercante/offshore.

## Estado y siguiente paso
La tanda queda auditada visualmente, pero ninguna imagen está aprobada para uso formativo final. Las ocho marcadas como rework deben corregirse primero; las otras 17 requieren validación técnica/didáctica y comprobación de mapeo antes de integrarse. Mantener intactos los originales y guardar cada corrección como archivo derivado nuevo.


## Decisión del responsable del proyecto — aprobación de candidatas (2026-12-16)

Por instrucción del usuario, las **14 imágenes incluidas en la sección de candidatas visuales quedan APROBADAS como recursos candidatos para conservar y avanzar en el curso OEA**. Ya no se consideran pendientes de aceptación visual.

Esta aprobación:
- Autoriza conservarlas y pasarlas a la etapa de integración didáctica y asignación a lecciones.
- No elimina las correcciones específicas de texto/encuadre que pudieran detectarse durante el montaje.
- No certifica exactitud operacional ni reemplaza validación de SME contra manuales, FMEA, SMS, GMDSS, SMCP, normas y documentación del equipo.
- No aprueba las imágenes enumeradas en la sección de rework.
- No implica que los archivos hayan sido copiados a rutas de producción ni que la aplicación ya los esté mostrando.

**Estado de decisión actualizado:** 17 aprobadas como candidatas; las imágenes de rework permanecen en corrección; ninguna queda certificada como procedimiento operacional por esta decisión.


## Decisión de rescate individual — pendientes de tanda 35 (16 Dec 2026)

Se abrieron los ocho PNG originales a tamaño completo. Ninguno se puede recuperar con un simple recorte de bordes porque los defectos están en el contenido didáctico, no solo en el margen:

| Archivo | Decisión | Motivo |
|---|---|---|
| phonetic-alphabet.png | REDISEÑAR | Solo incluye A–F y N–S; faltan letras. Crear A–Z completo con palabras ICAO correctas. |
| repeat-request.png | REDISEÑAR | La frase objetivo no es la frase SMCP recomendada; enseñar “Say again” con contexto. |
| message-correction.png | REDISEÑAR | Burbuja de diálogo truncada y no enseña un ejemplo completo de corrección. |
| position-report.png | REDISEÑAR | Campos inferiores cortados; reconstruir un ejemplo completo y rotularlo como plantilla didáctica. |
| urgency-priority.png | REDISEÑAR | La jerarquía omite DISTRESS y no enseña las prioridades completas. |
| incident-timeline.png | REDISEÑAR | El cierre de la línea temporal queda fuera del marco; recuperar secuencia completa y distinguir hechos/acciones. |
| conflicting-instruction.png | REDISEÑAR | Las dos instrucciones contradictorias aparecen marcadas “Proceed”; debe mostrar retener/detener y confirmar antes de actuar. |
| acknowledgement-protocol.png | REDISEÑAR | El diálogo duplica “Over” y enseña read-back confuso; reconstruir orden, read-back y confirmación/corrección. |

**Resultado de rescate visual por recorte: 0 recuperables / 8 requieren rediseño de contenido.** Se conservan los ocho originales; todavía no se ha generado ni sustituido ningún archivo.
