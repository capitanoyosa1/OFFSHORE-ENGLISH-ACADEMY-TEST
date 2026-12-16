# OEA — revisión y cola de correcciones visuales: tandas 27–28
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resumen de candidatas
- Tanda 27: 16 candidatas visuales aprobadas para conservar/avanzar a integración didáctica; 9 archivos en corrección según el inventario de la tanda.
- Tanda 28: 16 candidatas visuales aprobadas; el informe de origen indica 9 reworks, pero su lista enumera 8 archivos únicos. Se registran aquí esos 8 archivos y se deja la diferencia documentada, sin inventar un noveno archivo.
- Total confirmado: 32 candidatas aprobadas y 17 archivos únicos de corrección/revisión listados en las dos tandas. La aprobación no significa certificación profesional, validación legal ni integración en la PWA.

## Reinspección de los archivos

### Tanda 27 — 9 correcciones de contenido/composición
1. `cabin-inspection.png`: título solo en inglés; añadir traducción española si la tarjeta debe ser bilingüe. Se aprecia una franja superior de tarjeta vecina; limpiar solo el residuo externo.
2. `cabin-key.png`: falta traducción española y hay franja residual superior; recuperar composición sin cortar título.
3. `leave-pass.png`: sello “APPROVED” y firma aparecen preimpresos. Rediseñar como formulario claramente ficticio, sin aprobación ni firma que parezcan auténticas.
4. `let-me-check-i-understood.png`: la frase del título se repite en el globo; reducir redundancia y mantener puntuación uniforme.
5. `overtime-record.png`: plantilla vacía; añadir “SAMPLE / EXAMPLE” y limpiar borde superior.
6. `personal-appointment.png`: cita marcada sin contexto; identificar como ejemplo y añadir traducción española si el diseño de la tanda lo exige.
7. `rest-hours.png`: falta traducción española; completar título bilingüe y marcar la hoja como plantilla.
8. `shore-pass-request.png`: falta traducción española; marcar el formulario como ejemplo no autorizado.
9. `short-staffed.png`: el diagrama muestra una plaza de guardia ausente; etiquetar como ejemplo y evitar que parezca mínimo de dotación aprobado.

`watch-relief.png` se abrió también: la escena de relevo no muestra diálogo ni confirmación. El informe lo plantea como mejora didáctica opcional, no como uno de los nueve reworks contados; conviene añadir en la lección diálogo de relevo y closed-loop communication. `off-duty-period.png` y `service-provider-report.png` aparecen en el informe 27 como referencias de tandas anteriores, no se vuelven a contar como archivos de esta tanda.

### Tanda 28 — 8 archivos únicos listados
1. `are-you-on-duty-today.png`: franja parcial de otra tarjeta en el borde superior; limpiar únicamente el residuo. El horario A–D debe marcarse como ejemplo.
2. `audit-finding.png`: formulario puede confundirse con documento real; añadir “SAMPLE / TRAINING EXAMPLE” y datos ficticios.
3. `certificate-of-competency.png`: certificado con sello/firma; rediseñar como tarjeta esquemática con “SAMPLE – NOT VALID”, sin imitar formato oficial.
4. `dp-certificate.png`: emblema/sello puede parecer acreditación auténtica; marcar claramente “SAMPLE – NOT VALID” y evitar formato oficial.
5. `mess-room-duty-rota.png`: tabla inferior cortada; recuperar todas las filas y marcar la distribución como ejemplo.
6. `rest-hour-exception-report.png`: campo de detalles inferior queda fuera del marco; completar formulario y marcarlo como ejemplo.
7. `sea-service-letter.png`: carta y firma manuscrita ilustrada; identificar como muestra ficticia, no emitida por compañía real.
8. `stcw-endorsement.png`: documento con sellos/emblemas y firma puede confundirse con endoso oficial; convertirlo en tarjeta didáctica esquemática “SAMPLE – NOT VALID”.

**Discrepancia del informe de origen:** el estado de tanda 28 afirma “9 requieren corrección”, pero el apartado de rework contiene 8 nombres únicos. La mención “watch-relief / are-you-on-duty” no agrega un noveno archivo de tanda 28: `watch-relief.png` pertenece a la tanda 27 y figura como candidata allí. Se recomienda corregir el contador del informe de tanda 28 a 8, salvo que se identifique un noveno archivo real.

## Revisión lingüística y operacional
- Las frases conversacionales de ambas tandas son naturales en general; enseñar registro, cortesía y contexto jerárquico.
- “Catch up on sleep” es informal y no autoriza exceder límites de trabajo/descanso.
- “Short-staffed” describe falta de personal; no define dotación mínima.
- “Mess-room duty rota” es un cuadrante/turno del comedor de tripulación.
- Las tarjetas sobre descanso, horas extra, dotación y guardias deben cotejarse con requisitos aplicables, políticas de compañía y SMS. Los horarios dibujados son ejemplos, no prescripciones universales.
- Permisos, firmas, auditorías, certificados CoC/DP/STCW y cartas de servicio deben ser inequívocamente ficticios, no reproducir documentos oficiales utilizables ni dar apariencia de acreditación válida.
- Proteger privacidad: nombres, camarotes, números, compañías y registros de ejemplo deben ser ficticios.

## Instrucciones de corrección
- Mantener títulos y frases completos; no recortar automáticamente bandas superiores.
- Añadir traducción española donde el estándar didáctico de la tarjeta sea bilingüe; si la sección es de inmersión, usar ayuda española desplegable en la interfaz.
- Añadir marcas visibles de muestra a formularios y documentos; retirar firmas/sellos preimpresos que parezcan aprobaciones reales.
- Guardar las versiones corregidas con nombres nuevos; conservar PNG originales.
- Abrir cada versión nueva a resolución completa antes de actualizar su estado.

## Estado de ejecución
- Se recuperaron y abrieron los 18 PNG correspondientes a los nueve reworks de tanda 27 y los ocho archivos únicos de tanda 28, más la imagen watch-relief como mejora opcional.
- Se confirma la necesidad de las correcciones descritas.
- Se documenta la discrepancia de conteo de tanda 28 (9 declarados frente a 8 nombres únicos).
- No se editaron ni sobrescribieron originales; todavía no se generaron versiones corregidas.
- No se copiaron recursos a producción ni se modificó `main`.
