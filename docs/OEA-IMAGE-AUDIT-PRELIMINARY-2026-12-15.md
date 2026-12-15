# OEA — auditoría preliminar de imágenes

**Fecha:** 2026-12-15  
**Repositorio:** `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`  
**Rama:** `image-inventory-audit-2026-12-15`  
**Alcance:** lotes locales 13–38.

## Inventario comprobado

- 26 carpetas de lote.
- 643 archivos PNG individuales: lotes 13–37 con 25 cada uno y lote 38 con 18.
- 0 grupos de duplicados binarios exactos según SHA-256.
- Tamaños de imagen observados: 301×198, 301×199, 302×198, 302×199 y paneles de aproximadamente 274–275 px por lado.
- Los PNG suman aproximadamente 69.7 MB sin comprimir; el ZIP maestro local ocupa aproximadamente 69.7 MB.

## Estado de calidad

**Estado: BORRADORES VISUALES — NO APROBADOS.**

La separación en archivos individuales y la ausencia de duplicados binarios exactos no prueban que cada panel represente correctamente su término. Los lotes 13–37 proceden de láminas 5×5; el lote 38 procede de una lámina 5×4 con 18 paneles utilizados. Los recortes conservan posibles defectos de la lámina original: texto ilegible o deformado, elementos mezclados, proporciones incorrectas y asociaciones semánticas equivocadas.

Tampoco se ha demostrado que todas las vistas representen fielmente al Saavedra Tide real. El nombre pintado en el casco no sustituye la validación de la silueta, superestructura, puente, cubiertas, maquinaria, equipos y distribución interna con fotografías o documentación auténtica del buque.

## Revisión técnica obligatoria antes de publicar

1. Revisar visualmente cada PNG contra su término del manifiesto.
2. Marcar como rechazados los paneles que no representen el término, que estén recortados incorrectamente o que contengan elementos confusos.
3. Validar las vistas del buque contra referencias reales del Saavedra Tide; no presentar interiores o equipos inventados como planos reales.
4. Contrastar DP, FMEA, alarmas, referencias, propulsores, límites, SWL, aparejos, certificados, permisos, navegación, GMDSS y procedimientos con manuales y registros aprobados.
5. Corregir el manifiesto para que cada término apunte únicamente a una imagen aprobada.
6. Integrar en la aplicación solo los archivos aprobados y probar las rutas en móvil y modo offline.

## Integración en GitHub

Este documento registra el resultado de la auditoría preliminar. **No significa que los 643 PNG binarios estén incorporados al repositorio ni que estén listos para producción.** Los PNG y el ZIP maestro permanecen como archivos de trabajo locales. La rama `main` no debe modificarse durante esta fase.

## Resultado

Se verificó el conteo y la integridad binaria básica del conjunto local. No se certificó la exactitud semántica ni técnica de las ilustraciones. La siguiente etapa es una auditoría visual término por término y una validación específica del Saavedra Tide antes de publicar.
