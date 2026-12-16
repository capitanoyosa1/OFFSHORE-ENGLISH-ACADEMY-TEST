# OEA – revisión visual de la tanda 28

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 28.

## Criterio aplicado
Se conserva el texto útil y no se recortan títulos ni frases. Se señalan franjas de tarjetas vecinas, tablas incompletas y documentos que podrían confundirse con certificados auténticos. Las tarjetas de vocabulario pueden llevar solo inglés si esa sección está diseñada para inmersión; si el estándar de la pantalla exige bilingüe, añadir español como ayuda desplegable, sin saturar la imagen.

## Resultado visual
25/25 imágenes abiertas e inspeccionadas. La tanda mezcla frases conversacionales para el puente, vocabulario de servicios a bordo, relevo de guardia, horas de descanso, liderazgo de seguridad y documentación profesional (CoC, DP, STCW, sea-service).

### Candidatas visuales para conservar, sujetas a revisión lingüística y técnica
- as-far-as-i-know.png
- could-you-do-me-a-favour.png
- have-a-safe-watch.png
- how-was-your-watch.png
- i-appreciate-your-help.png
- i-see-what-you-mean.png
- ill-be-back-shortly.png
- ill-take-care-of-it.png
- im-just-heading-to-the-mess.png
- im-not-sure-i-follow.png
- laundry-token.png
- let-me-get-back-to-you.png
- no-rush.png
- safety-leadership.png
- that-works-for-me.png
- would-you-mind.png

### Rework visual / encuadre, idioma o integridad documental
- are-you-on-duty-today.png — franja parcial de otra ilustración visible en el borde superior; limpiar solo el residuo exterior y conservar el título completo.
- audit-finding.png — formulario de auditoría parece documento real sin marca de ejemplo; añadir “SAMPLE / TRAINING EXAMPLE” y datos ficticios.
- certificate-of-competency.png — certificado ilustrado con sello y firma; debe identificarse inequívocamente como ejemplo ficticio, sin reproducir formato oficial ni datos que parezcan válidos.
- dp-certificate.png — certificado genérico con emblema/sello; rotular “SAMPLE – NOT VALID” y evitar apariencia de acreditación oficial.
- mess-room-duty-rota.png — tabla inferior queda cortada; recuperar todas las filas y aclarar que la distribución es un ejemplo.
- rest-hour-exception-report.png — parte inferior del formulario/campo de detalles queda fuera del marco; recuperar el campo completo y añadir marca de ejemplo.
- sea-service-letter.png — carta con firma manuscrita ilustrada; marcar como muestra ficticia y no como carta emitida por compañía real.
- stcw-endorsement.png — documento con sellos/emblemas y firma que puede confundirse con endoso oficial; rediseñar como tarjeta didáctica esquemática, claramente no válida.
- watch-relief / are-you-on-duty: confirmar que el horario de guardias es ejemplo y no prescripción universal.

## Revisión de lenguaje y uso
- `Could you do me a favour?`, `Have a safe watch.`, `How was your watch?`, `I appreciate your help.`, `I see what you mean.`, `I'll be back shortly.`, `I'll take care of it.`, `I'm not sure I follow.`, `Let me get back to you.`, `No rush.`, `That works for me.` y `Would you mind...?` son expresiones naturales para conversación; enseñar el uso y registro según jerarquía y contexto.
- “Are you on duty today?” es correcta; el cuadro horario A–D necesita contexto de ejemplo.
- “Mess-room duty rota” es comprensible en inglés marítimo británico; explicar “rota” como cuadrante/turno.
- “Rest-hour exception report” es un término documental entendible, pero debe enseñarse como reporte de excepción, no como permiso para incumplir descanso.
- “Command experience”, “audit finding” y “safety leadership” requieren contexto para que el alumno entienda el uso profesional.

## Validación técnica/documental obligatoria
- certificate-of-competency.png, dp-certificate.png, stcw-endorsement.png, sea-service-letter.png: no deben imitar documentos oficiales utilizables. Usar nombres, números, firmas y sellos ficticios, marca visible “SAMPLE / NOT VALID”, y no sugerir que una ilustración certifica competencia.
- command-experience.png: la imagen de binoculares sugiere observación/vigilancia, pero no comunica por sí sola experiencia de mando; acompañar con contexto o cambiar la escena.
- rest-hour-exception-report.png, mess-room-duty-rota.png, are-you-on-duty-today.png: verificar ejemplos frente a políticas de compañía y requisitos aplicables de horas de trabajo/descanso y dotación. Los turnos 00–06/06–12/12–18/18–24 son un ejemplo, no una pauta legal universal.
- audit-finding.png y safety-leadership.png: alinear terminología con SMS, auditoría, hallazgos, acciones correctivas y liderazgo de seguridad.
- laundry-token.png, im-just-heading-to-the-mess.png: mantener contexto de servicios a bordo y vocabulario natural; “mess” se explica como comedor de tripulación, no “desorden”.

## Estado
- 25/25 inspeccionadas individualmente.
- 16 candidatas visuales sujetas a revisión lingüística/operacional.
- 9 requieren corrección de encuadre, tabla, contexto o identificación de documentos de muestra.
- 0 aprobadas para uso formativo final.
- 0 imágenes originales modificadas.
- No se recortan títulos ni se alteran originales.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario, quedan **APROBADAS las 16 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

La aprobación no incluye imágenes señaladas para rework/corrección y no elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. Tampoco significa que los archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.


## Addendum — conciliación de la imagen no clasificada (16 Dec 2026)

La comparación del informe con los 25 PNG identificó command-experience.png como el único archivo que no estaba en la lista de candidatas ni en la lista de rework. Se abrió el PNG original: muestra a un oficial usando binoculares desde el puente, por lo que comunica vigilancia/observación, no experiencia de mando. Se clasifica como REWORK: crear una escena que represente experiencia de mando, toma de decisiones y liderazgo a bordo sin confundirla con una guardia de vigía.

**Balance confirmado: 16 candidatas aprobadas + 9 pendientes identificados = 25 PNG.** No se añade ninguna aprobación; el original se conserva.
