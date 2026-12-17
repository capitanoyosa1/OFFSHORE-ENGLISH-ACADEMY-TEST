# OEA — reconciliación de inventario visual y estado de integración
Fecha: 2026-12-17
Rama: `image-inventory-audit-2026-12-15`
Repositorio: `capitanoyosa1/OFFSHORE-ENGLISH-ACADEMY-TEST`

## Resultado de esta pasada

Esta actualización reconcilia los inventarios existentes y los cambios confirmados en GitHub. **No declara completas las 880 imágenes**: el manifiesto nominal disponible contiene 876 filas, no 880, y no se recuperó la fuente histórica completa de las tandas 1–12.

### 1. Manifiesto nominal histórico

Archivo: `docs/MARITIME-IMAGE-INVENTORY-2026-12-15.csv`

- Filas de datos: **876**.
- IDs: **1–876**.
- IDs 877–880: **no existen en este manifiesto**; no se inventan cuatro registros.
- `MISSING_ASSET`: **862**.
- `EXISTING_REVIEW_REQUIRED`: **14**.

Este manifiesto representa el inventario nominal histórico disponible. Sus 862 estados MISSING_ASSET no deben confundirse con 862 ilustraciones nuevas por generar: primero deben cruzarse con el registro de términos del curso, las imágenes por tandas y las rutas existentes.

### 2. Archivos raster presentes actualmente en GitHub

Recuento nuevo del árbol recursivo de la rama en esta fecha:

| Tipo | Rutas | Contenidos únicos por Git blob SHA |
|---|---:|---:|
| PNG | 876 | 658 |
| JPG/JPEG | 83 | 81 |
| **Total** | **959** | **739** |

Hay **220 rutas adicionales que comparten contenido binario** con otra ruta (959 rutas menos 739 blobs únicos). Esto incluye copias de integración y duplicados; no equivale a 220 ilustraciones repetidas que deban borrarse. Se preservan los originales.

Este recuento actual sustituye el recuento anterior de 797 rutas / 726 blobs, que correspondía a una captura previa a los últimos archivos integrados.

### 3. Auditoría de rutas de los 640 términos del curso

Archivo: `docs/OEA-640-COURSE-TERM-IMAGE-ROUTE-AUDIT-2026-12-17.csv`

| Estado de ruta | Términos |
|---|---:|
| Ruta efectiva existe | **412** |
| Hay archivo con nombre exacto, pero el mapa está roto | **35** |
| No hay archivo coincidente por nombre exacto | **193** |
| **Total** | **640** |

Los 35 casos con archivo exacto requieren corregir la ruta solo después de verificar su disposición visual. Los 193 sin coincidencia exacta requieren búsqueda semántica controlada o una imagen nueva. No se añaden placeholders.

### 4. Registro QA de 643 PNG de las tandas 13–38

Archivo: `docs/OEA-IMAGE-QA-REGISTER-643-2026-12-15.csv`

| Decisión QA de origen | Filas |
|---|---:|
| KEEP AS LOW-RES REFERENCE; no aprobado como master de alta resolución | **570** |
| APPROVED AS VISUAL CANDIDATE; validación técnica aún requerida | **73** |
| **Total** | **643** |

El QA de contacto no es por sí mismo aprobación final de alta resolución ni certificación técnica. Se mantiene separado del registro de candidatas aprobadas por revisión posterior.

### 5. Último ledger de 194 registros y 13 integraciones confirmadas

El ledger `docs/OEA-PENDING-194-NORMALIZED-DISPOSITION-2026-12-17.csv` conserva:
- 149 `APPROVED_VISUAL_FOR_DIDACTIC_INTEGRATION`
- 45 `REWORK_PENDING`

Después de crear ese ledger, se cargaron y verificaron en la rama 13 archivos que pertenecían a la lista de 45. Los 13 existen en `assets/approved_terms/`, sus 13 entradas exactas están en `js/oea-visual-map.js` y sus 13 rutas están en el precache de `sw.js`; el cache se avanzó a r9.

Los 13 nombres confirmados:
- `competency-matrix.png`
- `distress-call.png`
- `echo-sounder-alarm-setting.png`
- `emergency-generator.png`
- `lifting-point-identification.png`
- `navigation-light-configuration.png`
- `position-sensor-integrity.png`
- `professional-reference.png`
- `rest-hour-record.png`
- `safety-message.png`
- `service-due-date.png`
- `squat-effect.png`
- `thruster-response-time.png`

Por tanto, en esa cola de 45 quedan **32 registros todavía por reconciliar** con una disposición formal. El CSV de 194 no se ha sobrescrito; esta nota registra el cambio posterior para evitar que se cuenten esos 13 como pendientes activos. La integración de código y precache está verificada; el renderizado real en navegador y la reapertura offline aún requieren prueba de ejecución.

### 6. HOLD y revisiones técnicas

Los HOLD deben mantenerse separados de REWORK. Los ledgers individuales de tandas 19 y 25–29 documentan seis registros retenidos sin decisión dentro de ese alcance; no se suman como rework ni se generaliza ese número a todas las tandas. La revisión técnica/SME también permanece separada de la aprobación visual didáctica.

### 7. Fuentes faltantes: tandas 1–12 y objetivo de 880

La búsqueda documentada no recuperó:
- los seis collages originales de las tandas 1–6 (solo existe un registro textual preliminar de 27 paneles);
- las fuentes o registro individualizado de las tandas 7–12;
- un manifiesto autoritativo de 880 filas.

La documentación histórica también utiliza una meta de 874 ilustraciones únicas. No se fuerza una equivalencia entre 874 y 880. Para certificar 880/880 hace falta recuperar el ZIP/fuentes originales y resolver los cuatro IDs que faltan respecto del manifiesto de 876.

## Próximas acciones de cierre

1. Obtener el ZIP original o las fuentes de las tandas 1–12 y un manifiesto autoritativo de 880 IDs.
2. Actualizar el ledger de 194 mediante disposición nominal de los 13 archivos ya integrados, sin alterar su evidencia histórica.
3. Reconciliar por nombre/concepto los 32 casos REWORK restantes y los HOLD por separado.
4. Resolver los 35 mapeos rotos y los 193 términos sin coincidencia exacta.
5. Reconciliar cada ruta de imagen del mapa visual, incluidos aliases fuera de los 640 términos actuales.
6. Ejecutar pruebas reales de visualización, Android/iOS y offline antes de declarar cualquier imagen completamente integrada.

## Protección

- Todo el trabajo permanece en la rama `image-inventory-audit-2026-12-15`.
- La rama `main` no se modificó.
- No se borraron originales ni se aprobaron HOLD por inferencia.
- Estado global: **auditoría abierta; 880/880 no certificadas**.
