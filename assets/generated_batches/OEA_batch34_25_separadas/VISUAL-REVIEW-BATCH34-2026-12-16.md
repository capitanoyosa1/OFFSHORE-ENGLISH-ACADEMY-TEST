# OEA – revisión visual de la tanda 34

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 34.

## Criterio aplicado
No recortar títulos, datos ni listas. Se identifican partes de tarjetas vecinas, listas cortadas y rótulos que puedan inducir a errores de navegación o de comunicaciones GMDSS. Los valores de alarmas, luces, sensores y rutas deben ser específicos de la unidad y no presentarse como configuración universal.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. Temas: relevo de guardia, marcaciones, transferencia de mando, SMS, llamadas GMDSS, alarmas de sonda, estructura de mando, luces de navegación, estado de equipos, riesgos operacionales, evidencia de desempeño, pilot card, integridad de sensores DP, seguimiento y validación de ruta, mensajes de seguridad/urgencia, corrientes de marea, formación y wheel-over.

### Candidatas visuales para conservar, sujetas a validación técnica/didáctica
- clearing-bearing.png
- command-handover.png
- company-safety-management-system.png
- crew-retention.png
- emergency-command-structure.png
- management-responsibility.png
- operational-risk-profile.png
- performance-evidence.png
- route-monitoring-alarm.png
- strategic-decision.png
- tidal-stream-atlas.png
- training-matrix.png
- visual-bearing.png
- wheel-over-calculation.png

### Rework visual / texto, listas o encuadre
- route-validation.png — aparece una franja de tarjeta vecina y el rótulo “OK” puede sugerir aprobación universal; rehacer el mensaje didáctico y marcar que la validación depende del plan de viaje y parámetros reales.
- bridge-watch-handover-checklist.png — la parte inferior del checklist queda fuera del marco; recuperar todas las comprobaciones y el cierre de relevo.
- distress-call.png — revisar que la pantalla no presente “MAYDAY” repetido como texto de transmisión completo; debe distinguirse la llamada de socorro formal del ejemplo gráfico.
- echo-sounder-alarm-setting.png — parte inferior del gráfico y escala queda cortada; recuperar unidades, escala y contexto de alarmas.
- navigation-light-configuration.png — la imagen muestra luces en un buque, pero no permite confirmar sectores/arcos ni configuración reglamentaria; redibujar/añadir diagrama de sectores verificable.
- navigational-equipment-status.png — lista inferior cortada; recuperar todos los equipos/estados y evitar que checks genéricos parezcan autorización de navegación.
- pilot-card.png — contenido inferior de la tarjeta queda cortado; recuperar campos de maniobra y datos relevantes.
- position-sensor-integrity.png — filas inferiores de sensores quedan fuera del marco; recuperar la lista y aclarar que “OK” es estado ilustrativo.
- safety-message.png — la secuencia de palabras en varios idiomas debe revisarse contra la fraseología GMDSS estándar y no confundirse con formato de llamada.
- urgency-message.png — PAN-PAN repetido puede ser un recurso gráfico, pero debe mostrarse la estructura correcta de un mensaje de urgencia y diferenciarse de MAYDAY.
- vessel-particulars.png — filas inferiores de características del buque quedan cortadas; recuperar el listado completo.

## Validación técnica y didáctica obligatoria
- distress-call.png, urgency-message.png, safety-message.png: validar formato, prioridad, fraseología, canal/frecuencia y procedimiento GMDSS con normativa y manuales vigentes. Diferenciar DISTRESS/MAYDAY, URGENCY/PAN-PAN y SAFETY/SECURITE; no enseñar las pantallas como guion completo ni transmitir en un canal operativo como ejercicio real.
- bridge-watch-handover-checklist.png, command-handover.png: comprobar que el relevo incluya posición, rumbo, tráfico, meteorología, equipos, órdenes permanentes, riesgos, tareas pendientes y aceptación explícita; adaptar a SMS y standing orders.
- clearing-bearing.png, visual-bearing.png: verificar método de marcación, referencia, plot, límites de seguridad y uso de radar/ECDIS según contexto; no confundir bearing con clearing bearing ni presentar una línea ilustrativa como límite seguro real.
- navigation-light-configuration.png: validar luces, sectores, arcos, alcance, combinaciones y condición de buque según COLREG; la imagen sin diagrama de sectores no basta para enseñar configuración.
- echo-sounder-alarm-setting.png: alarmas shallow/deep y valores deben corresponder a datum, calado, UKC policy, squat, marea, sensor y procedimientos del buque; no usar valores universales.
- emergency-command-structure.png, company-safety-management-system.png, management-responsibility.png: alinear roles, autoridad, equipos y escalamiento con muster list, SMS y planes aprobados; organigrama genérico no reemplaza la estructura del buque.
- operational-risk-profile.png: la matriz/colores y checks deben identificarse como ejemplo y coincidir con la matriz de riesgo de la compañía; no declarar aceptabilidad automática.
- navigational-equipment-status.png, position-sensor-integrity.png: validar equipos instalados, sensores, redundancia, alarmas, pruebas y criterios DP; checks verdes no sustituyen pruebas funcionales ni autorización.
- route-monitoring-alarm.png, route-validation.png, wheel-over-calculation.png: validar ruta, XTD, alarmas, wheel-over, velocidad, giro, UKC, peligros y parámetros del buque con ECDIS/plan de viaje aprobado; los trazos ilustrados no son rutas utilizables.
- pilot-card.png, vessel-particulars.png: datos y capacidades deben coincidir con los documentos vigentes del buque; usar datos ficticios en las imágenes de enseñanza.
- tidal-stream-atlas.png: dirección y velocidad de corriente dependen de área, hora, estado de marea y edición de la publicación; no tratar el dibujo como atlas náutico real.
- training-matrix.png: categorías STCW/DP/HSE y checks deben corresponder a matriz y competencias aprobadas; no mostrar cumplimiento ficticio como certificación real.
- performance-evidence.png, crew-retention.png, strategic-decision.png: criterios de desempeño y gestión de personal deben ser objetivos, verificables y contextualizados, sin prometer resultados automáticos.

## Estado
- 25/25 inspeccionadas individualmente.
- 15 candidatas visuales sujetas a validación técnica/didáctica.
- 10 requieren corrección visual, recuperación de contenido o revisión de fraseología.
- 0 aprobadas para uso formativo final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Addendum — reconciliación de clasificación e inspección de PNG (2026-12-16)

Se contrastó el informe con los 25 archivos del lote y su `mapping.csv`. Se corrige una inconsistencia de clasificación del informe inicial: `vessel-particulars.png` aparecía tanto en candidatas como en rework, y `route-validation.png` no estaba asignada a ninguna de las dos listas.

### Clasificación corregida (25/25, sin solapamientos)
- **14 candidatas visuales retenidas**, todavía sujetas a validación técnica/didáctica: `clearing-bearing.png`, `command-handover.png`, `company-safety-management-system.png`, `crew-retention.png`, `emergency-command-structure.png`, `management-responsibility.png`, `operational-risk-profile.png`, `performance-evidence.png`, `route-monitoring-alarm.png`, `strategic-decision.png`, `tidal-stream-atlas.png`, `training-matrix.png`, `visual-bearing.png`, `wheel-over-calculation.png`.
- **11 requieren rework**: `bridge-watch-handover-checklist.png`, `distress-call.png`, `echo-sounder-alarm-setting.png`, `navigation-light-configuration.png`, `navigational-equipment-status.png`, `pilot-card.png`, `position-sensor-integrity.png`, `route-validation.png`, `safety-message.png`, `urgency-message.png`, `vessel-particulars.png`.
- **0 aprobadas para integración final**.

### Hallazgos visuales confirmados en la inspección
- `route-validation.png`: aparece una franja de la tarjeta contigua en el borde superior; además, el rótulo verde “OK” puede sugerir aprobación universal de una ruta. No basta con recortar el borde: debe revisarse el mensaje didáctico y dejar claro que la validación depende del plan de viaje y los parámetros reales.
- `vessel-particulars.png`: la lista inferior queda cortada; retirar de la lista de candidatas y mantener en rework hasta recuperar todos los campos.
- `navigational-equipment-status.png`: la lista inferior queda cortada y los checks verdes pueden interpretarse como autorización real; recuperar contenido y marcar los estados como ejemplo.
- `navigation-light-configuration.png`: la escena del buque no muestra sectores/arcos reglamentarios; se necesita un diagrama COLREG verificable.
- `distress-call.png`, `urgency-message.png` y `safety-message.png`: eliminar repeticiones engañosas y reconstruir ejemplos separados que distingan correctamente MAYDAY/DISTRESS, PAN-PAN/URGENCY y SECURITE/SAFETY.
- `bridge-watch-handover-checklist.png`, `echo-sounder-alarm-setting.png`, `pilot-card.png` y `position-sensor-integrity.png`: contenido inferior recortado; no intentar resolverlo recortando más. Hay que recuperar o rediseñar la información faltante.

### Recorte de bordes
En las candidatas retenidas puede recortarse únicamente el sobrante de marcos o fragmentos de tarjetas vecinas cuando no se pierdan títulos, rótulos ni información útil. Esto aplica como limpieza de encuadre, no como aprobación técnica. No modificar los PNG originales; las correcciones deben guardarse como nuevas versiones derivadas.

### Protección y estado
- Se actualiza únicamente este informe en la rama `image-inventory-audit-2026-12-15`.
- No se modificó `main`, no se tocaron los PNG originales y no se creó ningún mapeo de producción.
- La tanda sigue siendo material candidato; las 14 retenidas necesitan revisión técnica/didáctica antes de cualquier aprobación.


## Decisión del responsable del proyecto — aprobación de candidatas (2026-12-16)

Por instrucción del usuario, las **14 imágenes incluidas en la sección de candidatas visuales quedan APROBADAS como recursos candidatos para conservar y avanzar en el curso OEA**. Ya no se consideran pendientes de aceptación visual.

Esta aprobación:
- Autoriza conservarlas y pasarlas a la etapa de integración didáctica y asignación a lecciones.
- No elimina las correcciones específicas de texto/encuadre que pudieran detectarse durante el montaje.
- No certifica exactitud operacional ni reemplaza validación de SME contra manuales, FMEA, SMS, GMDSS, SMCP, normas y documentación del equipo.
- No aprueba las imágenes enumeradas en la sección de rework.
- No implica que los archivos hayan sido copiados a rutas de producción ni que la aplicación ya los esté mostrando.

**Estado de decisión actualizado:** 14 aprobadas como candidatas; las imágenes de rework permanecen en corrección; ninguna queda certificada como procedimiento operacional por esta decisión.
