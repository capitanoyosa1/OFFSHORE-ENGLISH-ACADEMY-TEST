# OEA — revisión visual de la tanda 36

Fecha: 2026-12-16
Rama: `image-inventory-audit-2026-12-15`
Carpeta: `assets/generated_batches/OEA_batch36_25_separadas/`
Alcance: inspección visual individual de los 25 PNG del mapping.csv (filas 817–841).

## Resultado
- 25/25 archivos localizados y vistos individualmente.
- 17 candidatas visuales retenidas, sujetas a validación técnica/didáctica.
- 8 requieren rework antes de poder considerarse candidatas.
- 0 aprobadas para integración final.
- No se modificaron PNG originales, mapping.csv ni la aplicación.
- No se modificó `main`.

## Candidatas visuales retenidas (17)
- `command-intent.png` — pizarra clara con objetivo, acciones, prioridades y estado final; comprobar terminología de mando.
- `decision-log-entry.png` — registro de decisión visualmente coherente; los datos son ficticios y deben quedar identificados como ejemplo.
- `multi-agency-coordination.png` — representa coordinación entre buque, plataforma, autoridad costera y tierra; validar actores y canales según escenario real.
- `communication-fallback.png` — ilustra canal primario/fallback; no implica que el canal alterno esté siempre disponible o autorizado.
- `contingency-command.png` — equipo y plan de contingencia reconocibles; alinear roles con muster list/SMS.
- `operational-pause.png` — señal visual clara de parada; reforzar que reanudar requiere autorización y controles cumplidos.
- `closed-loop-communication.png` — estructura de orden, read-back y confirmación clara; validar fraseología exacta según operación.
- `message-priority.png` — jerarquía visual de prioridades útil; validar definiciones y alcance GMDSS para no simplificar en exceso.
- `read-back-error.png` — ilustra detección de error numérico; valores deben ser ficticios y el ejemplo debe explicar corrección y read-back completo.
- `bridge-emergency-checklist.png` — checklist pertinente; recuperar contenido inferior y validar acciones con procedimientos aprobados antes de uso.
- `communications-hierarchy.png` — organigrama de comunicación legible en parte; verificar cargos, responsabilidades y líneas de autoridad de la compañía/buque.
- `distress-relay.png` — representa el concepto de retransmisión de socorro; debe validarse con GMDSS y no convertirse en guion operativo.
- `urgency-traffic.png` — concepto de tráfico de urgencia reconocible; validar el tratamiento de PAN-PAN y prioridad aplicable.
- `radio-watch.png` — representa una guardia de escucha; no tratar los canales/servicios mostrados como lista universal ni como estado de cumplimiento.
- `communication-log.png` — registro visual pertinente; datos y abreviaturas deben identificarse como ficticios y el formato adecuarse al SMS.
- `incident-command-transfer.png` — relevo entre responsables visualmente claro; validar aceptación explícita, briefing y autoridad.
- `communication-channel-failure.png` — representa fallas en canales; no asumir que todos los medios fallan ni prescribir una respuesta automática.

## Rework requerido (8)
- `status-update-interval.png` — muestra intervalos fijos (15/30/60 min) como si fueran universales. Sustituir por “intervalos definidos por el plan/autoridad/escenario” o identificar explícitamente un ejercicio ficticio autorizado.
- `correction-procedure.png` — usa una posición geográfica concreta como si fuera dato operacional. Rehacer con coordenadas claramente ficticias y un ejemplo didáctico completo de corrección; validar formato y fraseología.
- `critical-message-format.png` — incluye nombre de buque, destinatarios, posición, emergencia y asistencia como si fueran datos reales; retirar la identidad/datos específicos y reconstruir como plantilla ficticia con campos claramente marcados.
- `emergency-call-sign.png` — presenta un call sign inventado (“XXZZ7”) y repite “SAAVEDRA TIDE”; no usar identificadores inventados como si fueran asignados. Rehacer como plantilla con marcador [CALL SIGN AS ASSIGNED].
- `message-acknowledgement-time.png` — timestamps/ID y latencia exactos ficticios parecen registro real; convertirlo en ejemplo claramente ficticio o dejar campos vacíos.
- `emergency-contact-list.png` — muestra números telefónicos ficticios con apariencia real y referencias a entidades; riesgo alto de que se memoricen/usen por error. Sustituir por campos vacíos a completar desde la lista oficial vigente del buque/compañía.
- `message-authentication.png` — “AUTHENTICATED” y checks genéricos pueden sugerir autenticación garantizada; rediseñar para explicar verificación por procedimientos/canales aprobados, sin promesa automática ni “confirm message key” ambiguo.
- `readiness-declaration.png` — declara que buque, tripulación y sistemas están listos para proceder; una imagen genérica no puede certificar readiness. Rehacer como plantilla de declaración condicionada a comprobaciones reales, autorización y límites operacionales.

## Hallazgos de encuadre/texto
- `bridge-emergency-checklist.png`, `communications-hierarchy.png`, `position/report` (no aplica en esta tanda): algunas imágenes muestran fragmentos de tarjetas vecinas en bordes y/o contenido inferior cercano al límite. Revisar el archivo a tamaño completo antes de cualquier recorte derivado.
- `emergency-contact-list.png`, `critical-message-format.png`, `emergency-call-sign.png`, `correction-procedure.png` y `message-acknowledgement-time.png` contienen datos numéricos/identificadores que deben ser sustituidos, no simplemente recortados.
- No se detectó dentro de esta tanda una repetición exacta evidente del mismo concepto/escena; esto no sustituye una comparación hash/píxel de todos los lotes.

## Validación técnica/didáctica obligatoria
1. GMDSS: `message-priority.png`, `distress-relay.png`, `urgency-traffic.png`, `radio-watch.png`, `communication-channel-failure.png`: revisar prioridades, procedimientos, servicios/canales y responsabilidades con normativa vigente y equipo instalado.
2. SMCP: `closed-loop-communication.png`, `read-back-error.png`, `correction-procedure.png`, `critical-message-format.png`: validar expresiones exactas, orden/read-back/corrección, unidades, coordenadas y estructura; no enseñar datos ficticios como reales.
3. Operaciones: `operational-pause.png`, `contingency-command.png`, `bridge-emergency-checklist.png`, `readiness-declaration.png`: alinear con SMS, muster list, permisos, autoridad y procedimientos de la unidad; no inferir permiso de reanudación ni readiness de una ilustración.
4. Identidad y privacidad operacional: eliminar números de teléfono, callsigns, nombres de buques y coordenadas que puedan confundirse con datos reales; usar placeholders inequívocos y no inventar contactos.
5. Registros y coordinación: `decision-log-entry.png`, `status-update-interval.png`, `communication-log.png`, `message-acknowledgement-time.png`, `incident-command-transfer.png`: validar zona horaria, trazabilidad, intervalos, cargos y criterios de relevo conforme al plan aplicable.

## Política de recorte y conservación
Solo recortar sobrantes de marcos o fragmentos de tarjetas vecinas si no se pierde ningún título, palabra, dato o parte relevante. No intentar corregir contenido cortado recortando más: recuperar o rediseñar. Mantener intactos los PNG originales y guardar toda corrección como derivado nuevo. El estilo actual es póster/infografía anime y debe contrastarse con la dirección visual acordada y el entorno de marina mercante/offshore.

## Estado
Tanda 36 auditada visualmente: 17 retenidas como candidatas, 8 en rework y 0 aprobadas para integración final. El registro no implica que las imágenes estén técnicamente verificadas ni listas para uso operativo.


## Decisión del responsable del proyecto — aprobación de candidatas (2026-12-16)

Por instrucción del usuario, las **17 imágenes incluidas en la sección de candidatas visuales quedan APROBADAS como recursos candidatos para conservar y avanzar en el curso OEA**. Ya no se consideran pendientes de aceptación visual.

Esta aprobación:
- Autoriza conservarlas y pasarlas a la etapa de integración didáctica y asignación a lecciones.
- No elimina las correcciones específicas de texto/encuadre que pudieran detectarse durante el montaje.
- No certifica exactitud operacional ni reemplaza validación de SME contra manuales, FMEA, SMS, GMDSS, SMCP, normas y documentación del equipo.
- No aprueba las imágenes enumeradas en la sección de rework.
- No implica que los archivos hayan sido copiados a rutas de producción ni que la aplicación ya los esté mostrando.

**Estado de decisión actualizado:** 17 aprobadas como candidatas; las imágenes de rework permanecen en corrección; ninguna queda certificada como procedimiento operacional por esta decisión.


## Decisión de rescate individual — pendientes de tanda 36 (16 Dec 2026)

Se inspeccionaron los ocho PNG originales a tamaño completo. No hay un defecto que se resuelva solo recortando el borde: todos requieren corregir contenido o reconstruir el ejemplo. Se conserva el arte original como referencia, sin aprobarlo para uso final.

| Archivo | Decisión | Motivo |
|---|---|---|
| status-update-interval.png | REWORK DE CONTENIDO | Los intervalos 15/30/60 min se presentan como universales; sustituir por “as defined by the approved plan/authority”. |
| correction-procedure.png | REWORK DE CONTENIDO | Incluye coordenadas concretas como dato operativo; convertirlas en coordenadas ficticias marcadas y mostrar un read-back completo. |
| critical-message-format.png | REDISEÑAR | Incluye nombre de buque, destinatarios, posición y emergencia como si fueran datos reales; usar campos vacíos/ejemplo ficticio. |
| emergency-call-sign.png | REDISEÑAR | Repite “SAAVEDRA TIDE” y un call sign inventado; usar [VESSEL NAME AS ASSIGNED] y [CALL SIGN AS ASSIGNED]. |
| message-acknowledgement-time.png | REWORK DE CONTENIDO | ID y timestamps exactos parecen registro real; dejar campos vacíos o marcarlos de forma visible como datos ficticios. |
| emergency-contact-list.png | REDISEÑAR | Los teléfonos con formato real podrían memorizarse/llamarse por error; sustituirlos por campos vacíos que se completen desde la lista oficial vigente. |
| message-authentication.png | REDISEÑAR | “AUTHENTICATED” y checks genéricos prometen una verificación automática; explicar verificación según canales/procedimientos aprobados. |
| readiness-declaration.png | REDISEÑAR | Declara readiness del buque/tripulación/sistemas sin comprobación ni autorización; convertir en plantilla condicionada a evidencias y autoridad. |

**Resultado de rescate por simple recorte: 0/8.** Cuatro requieren sustitución importante de datos/texto y cuatro reconstrucción didáctica; el arte original puede servir de referencia visual, pero ninguno queda aprobado en su estado actual.
