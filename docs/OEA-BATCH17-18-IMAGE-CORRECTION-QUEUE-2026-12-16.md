# OEA — cola de correcciones visuales: tandas 17–18
Fecha: 2026-12-16
Rama: image-inventory-audit-2026-12-15

## Resultado confirmado en los informes
- Tanda 17: 22 candidatas visuales aprobadas; 3 imágenes marcadas para corrección de encuadre.
- Tanda 18: 14 candidatas visuales aprobadas; 11 imágenes marcadas para corrección de composición/texto.
- Total: 36 candidatas visuales aprobadas y 14 archivos en corrección.
- La aprobación es para conservar y avanzar a integración didáctica; no equivale a validación técnica de DP, navegación o propulsión ni confirma que ya estén integradas en la PWA.

## Reinspección de los 14 PNG señalados
Los originales se recuperaron desde GitHub y se abrieron individualmente. Se confirma lo siguiente:

### Tanda 17
1. `azimuth-thruster-unit.png`: franja residual de otra tarjeta en el borde superior. Limpiar el área residual sin tocar el encabezado ni el propulsor.
2. `container-twistlock.png`: el rótulo/flecha “LOCK” queda cortado en el borde inferior derecho. Rehacer el encuadre o reubicar el indicador completo; no recortar el borde inferior.
3. `uncommanded-thrust.png`: advertencia roja inferior parcialmente fuera del lienzo y restos de otra tarjeta arriba. Reencuadrar la tarjeta completa para conservar encabezado, propulsor, flecha y advertencia.

### Tanda 18
1. `course-over-ground.png`: encabezado y expansión “COG” cortados a la derecha.
2. `cross-track-error.png`: encabezado inglés/español demasiado pegado/cortado en el borde derecho.
3. `dp-alert-consequence.png`: encabezado y traducción truncados a la derecha.
4. `failure-mode-effect-analysis.png`: encabezado bilingüe cortado a la derecha.
5. `operational-capability.png`: encabezado derecho y parte de la lista inferior fuera del cuadro.
6. `position-reference-coverage.png`: encabezado bilingüe cortado a la derecha.
7. `reference-disagreement.png`: encabezado inglés/español truncado a la derecha.
8. `reference-sensor-status.png`: título cortado y lista de sensores continúa más allá del borde inferior.
9. `thruster-feedback-signal.png`: encabezado bilingüe cortado a la derecha.
10. `thruster-response-time.png`: título truncado a la derecha y eje/etiqueta inferior parcialmente fuera del lienzo.
11. `wheel-over-position.png`: título y traducción cortados a la derecha.

## Instrucciones de corrección
- No aplicar recorte automático al borde derecho/inferior: en varios casos se perdería texto o información del gráfico.
- Rehacer el lienzo o reubicar/reducir los elementos para que el encabezado inglés, la traducción y el contenido útil queden completamente dentro del marco.
- Eliminar solo las franjas residuales de tarjetas vecinas.
- Conservar numeración, término, traducción, símbolos y contenido técnico relevante.
- Guardar versiones corregidas con nombres nuevos o en una carpeta de revisión; no sobrescribir los PNG originales.
- Abrir cada resultado corregido a resolución completa y verificar todos los bordes antes de cambiar su estado.

## Precauciones de contenido técnico
Las candidatas de estas tandas cubren DP, propulsión, referencias de posición, navegación y equipos de carga. Antes de usarlas para enseñar decisiones o límites operativos, contrastar gráficos, estados, umbrales, nomenclatura y configuración con manuales del fabricante, FMEA/ASOG/operational guidance de la unidad y procedimientos aprobados. En particular, los estados verdes de sensores o valores ilustrativos no deben presentarse como garantía universal de capacidad DP.

## Estado de ejecución
- Reinspeccionados los 14 PNG marcados para rework.
- Se confirma la necesidad de corregir composición/encuadre descrita arriba.
- No se editaron los originales ni se generaron todavía versiones corregidas.
- No se modificó `main`; no se realizó integración en producción.
