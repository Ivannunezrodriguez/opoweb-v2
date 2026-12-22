# Tema 33 · Gestión y gobierno del dato

Gestión y gobierno del dato. Calidad, catálogo, metadatos, linaje y datos maestros. Data warehouse, data lake/lakehouse, ETL/ELT, OLAP, inteligencia de negocio, cuadros de mando, analítica avanzada e inteligencia artificial.

## 1. Gobierno, gestión y calidad
El gobierno designa responsabilidades, reglas de decisión, acceso, conservación y definición de indicadores. La gestión aplica estas reglas al captar, validar, integrar, servir y retirar datos. Identifica quién responde de cada activo, quién mantiene las definiciones y quién custodia la plataforma. Define finalidad y accesos por rol, minimiza datos y separa analítica de la operación nominal. Las decisiones operativas y de intercambio deben quedar trazables.

La calidad depende del uso: exactitud (coincide con la realidad comprobable), completitud (presentes los campos o registros esperados), validez (cumple formato o reglas), consistencia (no contradice otras representaciones), unicidad y actualidad. Cada medida necesita población y momento. Ejemplo: 920 fechas informadas de 1.000 esperadas dan 92 % de completitud, no 92 % de exactitud. Trata errores en origen cuando sea posible; no confundas ocultarlos en el panel con corregir la causa.

## 2. Catálogo, metadatos, linaje y datos maestros
El catálogo es un inventario consultable de activos. Reúne metadatos técnicos (esquema, formato y actualización), de negocio (definición y responsable) y operativos (procesos y controles). El acceso al catálogo no concede acceso a los datos. DCAT facilita describir e intercambiar catálogos y distinguir conjunto, distribución y servicio. El linaje sigue el dato desde origen y transformaciones hasta su destino, a nivel de conjuntos o campos según la instrumentación. Permite entender un indicador y estimar el efecto de un cambio de fuente.

Los datos maestros identifican entidades compartidas, por ejemplo una unidad municipal. Coordina identificadores estables, equivalencias y criterios de resolución si dos sistemas discrepan. Distingue referencias controladas, como tipologías, de los datos transaccionales y los indicadores derivados. No importes identificadores personales al cuadro agregado si no son necesarios.

## 3. Almacenamiento y procesamiento analítico
Un data warehouse integra datos definidos para análisis, a menudo con historial y modelos de hechos y dimensiones. Un data lake puede recibir archivos heterogéneos crudos y transformados; requiere metadatos, controles y calidad igualmente. Un lakehouse combina almacenamiento flexible con gestión de tablas y capacidades analíticas, como control de esquema o transacciones según su implementación. No presupongas que un lago sin capa de control aporta estas garantías.

En ETL se extrae y transforma antes de cargar al destino analítico; en ELT se carga primero y se transforma allí. Se pueden combinar estrategias. Conserva control de cargas, validación, trazabilidad de transformaciones, tratamiento de duplicados y posibilidad de repetir lotes sin duplicar resultados. Define el grano: una fila por cita no es una fila por cambio de estado. Una unión con varios estados por cita puede multiplicar los conteos.

## 4. OLAP, BI, analítica avanzada e IA
OLTP soporta transacciones operativas. OLAP analiza medidas por dimensiones como oficina, tiempo y trámite; permite agregar (roll-up), descender al detalle (drill-down), filtrar y comparar. En BI, un cuadro de mando debe describir KPI, fórmula, filtros, fuente, periodo, actualización y limitaciones, no solo el gráfico. Asegura que un filtro no cambie en silencio el denominador.

La analítica descriptiva explica qué pasó; la predictiva estima qué puede pasar; la prescriptiva apoya la elección bajo criterios. No confundir predicción con causalidad. En previsión temporal entrena con datos anteriores y valida con posteriores sin fuga de información futura. Compara con una línea base simple y mide errores por periodos y centros. Define supervisión humana, registro de versiones y cambios, y respuestas a deriva, sesgos o resultados dudosos. El NIST AI RMF ofrece un marco de gobierno, contextualización, medición y gestión del riesgo, no una exención de obligaciones aplicables.

## Fuentes primarias
- [W3C · Data Catalog Vocabulary (DCAT) 3](https://www.w3.org/TR/vocab-dcat-3/)
- [Microsoft Learn · Linaje de datos](https://learn.microsoft.com/en-us/purview/data-gov-classic-lineage-user-guide)
- [Microsoft Learn · Modelado dimensional](https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables)
- [NIST · AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft Learn · Lakehouse](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview)
- [Comisión Europea · Metadata Quality Assessment](https://data.europa.eu/mqa/)
- [Microsoft Learn · ETL y ELT](https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview)
