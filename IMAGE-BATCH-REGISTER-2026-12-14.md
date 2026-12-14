# OEA — Registro de las seis tandas visuales recibidas
Fecha: 2026-12-14
Rama de trabajo: v4-preview-staging-2026-12-12
Estado: inventario preliminar; las imágenes originales siguen siendo collages y NO están instaladas como archivos individuales en `assets/terms/`.

## Criterio de clasificación
- Una viñeta de un collage no cuenta todavía como un recurso individual instalado.
- Antes de mapearla hay que separar la viñeta, revisar el recorte, confirmar que representa el término exacto y comprobar que no duplica otra imagen.
- SMCP se usa como referencia de comunicación y contexto operacional. No es un catálogo ilustrado de equipos ni un manual técnico. Los nombres técnicos añadidos se consideran vocabulario marítimo complementario, no citas oficiales del SMCP.
- No asignar una imagen de contexto (por ejemplo, una persona en sala de máquinas) a un componente específico que no se vea claramente.

## Inventario visual por tanda

### Tanda 1 — “Collage marítimo de oficial y tripulación.png” (1536×1024)
1. Oficial en el puente usando VHF: candidato para **VHF radio / bridge communication**.
2. Bote salvavidas naranja suspendido en pescantes: candidato para **lifeboat / lifeboat davit**; comprobar qué elemento se quiere enseñar.
3. Marinero trabajando con cabo en una bita: candidato para **mooring line / bollard**; no confundir el cabo con una heaving line.
4. Oficial en sala de máquinas con portapapeles: escena contextual de **engine-room inspection**, no imagen exacta de una pieza.
5. Escala exterior inclinada con barandales: candidato para **accommodation ladder / gangway**; confirmar el término según la estructura representada.

### Tanda 2 — “Guía visual de seguridad marítima.png” (1536×1024)
1. Oficial en puente con VHF: repetición visual del concepto de la tanda 1.
2. Bote salvavidas naranja en pescantes: repetición visual del concepto de la tanda 1.
3. Marinero trabajando con cabo en bita: repetición visual del concepto de la tanda 1.
4. Extintor portátil rojo instalado en mamparo: candidato para **portable fire extinguisher**.
5. Mecánico inspeccionando maquinaria con herramienta: escena contextual de **engine-room maintenance**; no asignar a una herramienta o componente concreto.

### Tanda 3 — “Marinera sonriente junto al equipo contra incendios.png” (1402×1122)
1. Tubería roja de incendio con válvula de volante: candidato para **fire main / fire-main valve**.
2. Manguera contra incendios enrollada con acoplamiento: candidato para **fire hose**; comprobar que el recorte muestre claramente la manguera y el acoplamiento.

### Tanda 4 — “Collage de seguridad marítima animada.png” (1536×1024)
1. Oficial en puente con VHF: repetición visual de bridge/VHF.
2. Buque portacontenedores navegando: candidato para **container ship / underway**.
3. Tripulante con chaleco salvavidas junto a aro salvavidas: candidato para **lifejacket / lifebuoy**; son dos términos distintos y requieren recortes separados si ambos se conservan.
4. Winch con cabo de amarre: candidato para **mooring winch / mooring rope**; no usar una misma imagen para ambos si no se distinguen claramente.
5. Bote salvavidas naranja con oficial: repetición visual del concepto de lifeboat.

### Tanda 5 — “Capitana y operaciones marítimas.png” (1536×1024)
1. Oficial en puente con VHF: repetición visual de bridge/VHF.
2. Escala de práctico de cuerda: candidato para **pilot ladder**.
3. Oficial con casco junto a maquinaria: escena contextual de engine-room inspection/maintenance; revisar solapamiento con tandas 1 y 2.
4. Bote salvavidas naranja: repetición visual de lifeboat.
5. Extintor portátil con señal de incendio: repetición del concepto de portable fire extinguisher; puede ser mejor candidato que la tanda 2 si el objeto queda más claro.

### Tanda 6 — “Cartel de seguridad marítima en anime.png” (1536×1024)
1. **Emergency announcement**: escena de anuncio por megafonía/radio en puente.
2. **Briefing**: reunión de tripulación alrededor de un plano.
3. **Toolbox talk**: charla de seguridad previa al trabajo.
4. **Fire extinguisher**: extintor portátil; repetición del concepto de tandas 2 y 5.
5. **Engine room**: escena de sala de máquinas; contexto de área, no componente específico.

## Duplicados y solapamientos detectados
- VHF/bridge officer: tandas 1, 2, 4 y 5. Conservar como máximo una imagen exacta para el término; las demás solo podrían usarse como escenas de lección si aportan una situación diferente.
- Lifeboat: tandas 1, 2, 4 y 5. Seleccionar un único recorte claramente centrado en el bote y su sistema de arriado.
- Mooring line/bollard: tandas 1 y 2. Son prácticamente la misma escena; no contarlas como dos imágenes distintas del término.
- Portable fire extinguisher: tandas 2, 5 y 6. Elegir un único recorte exacto; los otros no aumentan el número de términos cubiertos.
- Engine-room personnel/maintenance: tandas 1, 2 y 5. Son escenas de contexto, no imágenes diferentes de vocabulario técnico específico.
- Toolbox talk, briefing y emergency announcement son conceptos distintos; no fusionarlos.

## Relación con el SMCP suministrado
- **On-board communication y safety** (páginas impresas 65–89): apoyan el contexto de briefing, anuncios, alarmas, seguridad, firefighting y reportes a bordo.
- **Passenger care** (páginas impresas 98–103): apoya emergency announcements, muster/evacuation y life-saving appliances.
- **Bridge and shiphandling communication** (páginas impresas 57–64): apoya comunicación en puente y órdenes; la imagen de VHF es material visual complementario, no una frase SMCP por sí sola.
- **Cargo/cargo care** (páginas impresas 89–97): puede apoyar contexto de buque portacontenedores y equipos de cubierta, pero las imágenes deben corresponder al término exacto.
- El SMCP no valida por sí solo la identificación técnica de fire main, fire hose, mooring winch, bollard, pilot ladder o accommodation ladder. Esos términos requieren contraste técnico adicional antes de su aprobación definitiva.

## Estado de incorporación
- Tandas recibidas e inventariadas: **6 de 6**.
- Paneles visuales identificados preliminarmente: **27**.
- Grupos con repetición evidente: **4** (VHF/bridge, lifeboat, mooring line/bollard, portable fire extinguisher).
- Archivos individuales nuevos instalados en `assets/terms/`: **0**.
- Nuevos mapeos añadidos a `js/oea-visual-map.js`: **0**.
- No se ha borrado, sobrescrito ni alterado ningún recurso existente.
- Siguiente fase: separar los paneles útiles en archivos individuales, revisar cada recorte, escoger una sola imagen por término repetido y solo entonces preparar los mapeos y la caché offline.
