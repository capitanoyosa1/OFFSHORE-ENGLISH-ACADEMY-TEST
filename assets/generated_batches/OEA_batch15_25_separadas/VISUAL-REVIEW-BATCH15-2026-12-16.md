# OEA – revisión visual de la tanda 15

Fecha: 2026-12-16  
Rama: `image-inventory-audit-2026-12-15`  
Alcance: inspección visual individual de los 25 PNG de la tanda 15 desde GitHub.

## Criterio aplicado
- No rechazar una imagen solo por contener título, traducción o numeración.
- No recortar el encabezado cuando contiene el término que la imagen enseña.
- Los bordes decorativos solo se recortan si sobran sin quitar contenido útil.
- Separar idoneidad visual de validación técnica marítima/médica.
- Ninguna imagen se integra a producción por esta revisión solamente.

## Resultado visual
Las 25 imágenes mantienen una línea gráfica coherente de ilustración digital tipo anime/comic, con escenas de buque mercante, personal y equipos. Los títulos inglés/español son parte del diseño didáctico y no constituyen por sí mismos un problema de GitHub. Las franjas superiores contienen el término y la numeración; no deben eliminarse mediante recorte. No se ordena recorte masivo.

### Candidatas visuales para conservar
- absorbent-pad.png
- bilge-alarm.png
- casualty-assessment.png
- casualty-report.png
- collision-alarm-response.png
- contact-damage.png
- damage-control-team.png
- drain-cover.png
- first-aid-kit.png
- flooding-rate.png
- impact-assessment.png
- medical-evacuation.png
- medical-locker.png
- medical-log-entry.png
- oil-containment-barrier.png
- pollution-report.png
- portable-submersible-pump.png
- recovery-sling.png
- spill-response-kit.png
- stretcher-party.png
- stretcher-securing-strap.png
- telemedical-advice.png
- watertight-door.png
- watertight-integrity.png

### Revisión de contenido técnico antes de aprobación final
- collision-bulkhead.png — verificar que la representación del mamparo y su ubicación/estructura sean correctas.
- collision-alarm-response.png — verificar que la respuesta ilustrada no sugiera una acción incorrecta; la pantalla/radar es genérica.
- flooding-rate.png — verificar que el esquema y las barras no se interpreten como un cálculo operativo real.
- portable-submersible-pump.png — confirmar que el equipo y conexiones correspondan al tipo de bomba enseñado.
- recovery-sling.png y stretcher-securing-strap.png — comprobar configuración de eslinga y sujeción con referencia aprobada.
- medical-evacuation.png — revisión de contexto operativo de evacuación médica offshore.

## Estado
- 25/25 imágenes inspeccionadas individualmente.
- 0 cambios de imagen realizados.
- 0 imágenes aprobadas para uso operacional/producción todavía.
- 24 candidatas visuales para conservar sujetas a validación final.
- 1 imagen requiere corrección/confirmación de contenido: collision-bulkhead.png.
- Los títulos y traducciones se conservan; no se recortan.
- No se modificó `main`.


## Registro de aprobación del usuario — 2026-12-16
Por instrucción expresa del usuario —“Todas las que son candidatas hay que aprobarlas”— quedan **APROBADAS las 24 candidatas visuales enumeradas en este informe**, para conservarlas y avanzar a integración didáctica en OEA.

Esta aprobación aplica únicamente a los archivos incluidos en la lista “Candidatas visuales” de este informe. No aprueba las imágenes señaladas para rework/corrección, ni elimina las observaciones técnicas/didácticas específicas que deben resolverse antes de enseñar procedimientos, límites, configuraciones o valores como referencia operacional. No significa que estos archivos ya estén copiados a rutas de producción, asignados a lecciones o visibles en la PWA. Se conservan los originales y no se modifica la rama principal.
