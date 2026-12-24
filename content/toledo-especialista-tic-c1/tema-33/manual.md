# Tema 33 · Gestión y gobierno del dato

**Programa oficial** · Gestión y gobierno del dato. Calidad, catálogo, metadatos, linaje y datos maestros. Data warehouse, data lake/lakehouse, ETL/ELT, OLAP, inteligencia de negocio, cuadros de mando, analítica avanzada e inteligencia artificial.

## 1. Gobierno, gestión y calidad
El gobierno designa responsabilidades, reglas de decisión, acceso, conservación y definición de indicadores. La gestión aplica estas reglas al captar, validar, integrar, servir y retirar datos. Identifica quién responde de cada activo, quién mantiene las definiciones y quién custodia la plataforma. Como reparto organizativo orientativo, el propietario decide definición y usos; el responsable de calidad o *steward* mantiene reglas y supervisa incidencias; la custodia técnica ejecuta controles y opera el sistema. Los nombres de estos roles no son cargos jurídicos universales. Define finalidad y accesos por rol, minimiza datos y separa analítica de la operación nominal. Las decisiones operativas y de intercambio deben quedar trazables.

La calidad depende del uso: exactitud (coincide con la realidad comprobable), completitud (presentes los campos o registros esperados), validez (cumple formato o reglas), consistencia (no contradice otras representaciones), unicidad y actualidad. Cada medida necesita población y momento. Ejemplo: 920 fechas informadas de 1.000 esperadas dan **92 % de completitud**, no 92 % de exactitud. DQV (nota de grupo de trabajo de W3C) permite describir una dimensión, su métrica y la medición observada. La evaluación MQA de data.europa.eu examina los metadatos recolectados; no certifica que las filas del conjunto de datos sean completas ni correctas. Trata errores en origen cuando sea posible; no confundas ocultarlos en el panel con corregir la causa.

| Dimensión | Qué comprobar | Ejemplo |
|---|---|---|
| Completitud | Valores presentes entre los esperados | 920/1.000 fechas |
| Exactitud | Concordancia con una fuente contrastada | Fecha coincide con el registro original |
| Validez | Conformidad con formato, rango o regla | Fecha válida en el calendario |
| Unicidad | Ausencia de duplicados según una clave definida | Identificador de cita sin repetición |
| Consistencia | Ausencia de contradicciones entre representaciones | Estado de cita concordante en sistemas |
| Actualidad | Adecuación de la fecha o retraso de actualización | Panel actualizado en el intervalo declarado |

> ⚠️ **¡Foco Examen!:** Un campo no nulo prueba presencia, no exactitud. Un buen catálogo puede describir datos de mala calidad.

## 2. Catálogo, metadatos, linaje y datos maestros
El catálogo es un inventario consultable de activos. Reúne metadatos técnicos (esquema, formato y actualización), de negocio (definición y responsable) y operativos (procesos y controles). El acceso al catálogo no concede acceso a los datos. DCAT 3, recomendación W3C de **22 de agosto de 2024**, facilita describir e intercambiar catálogos. Distingue el conjunto lógico de datos (*Dataset*), una representación accesible de este (*Distribution*, por ejemplo un CSV) y un servicio de acceso o procesamiento (*DataService*, por ejemplo una API). El linaje sigue el dato desde origen y transformaciones hasta su destino, a nivel de conjuntos o campos según la instrumentación. Permite entender un indicador y estimar el efecto de un cambio de fuente. PROV-O modela procedencia a través de entidades, actividades y agentes; un visor de linaje es una implementación útil, pero su cobertura depende de las fuentes y procesos instrumentados.

Los datos maestros identifican entidades compartidas, por ejemplo una unidad municipal. Coordina identificadores estables, equivalencias y criterios de resolución si dos sistemas discrepan. Distingue referencias controladas, como tipologías, de los datos transaccionales y los indicadores derivados. No importes identificadores personales al cuadro agregado si no son necesarios.

> ⚠️ **¡Foco Examen!:** Catálogo, linaje y datos maestros resuelven problemas diferentes: localizar y describir, reconstruir procedencia y mantener identidades comunes, respectivamente.

## 3. Almacenamiento y procesamiento analítico
| Arquitectura | Finalidad y características | Cautela |
|---|---|---|
| Data warehouse | Datos integrados y modelados para análisis; hechos, dimensiones e historial frecuentes | Necesita grano y reglas de negocio definidos |
| Data lake | Archivos heterogéneos, tanto crudos como procesados | Requiere catálogo, control, calidad y seguridad |
| Lakehouse | Almacenamiento flexible con capa de tablas y capacidades analíticas | Control de esquema y transacciones dependen de la tecnología y su alcance; no asumir transacciones entre varias tablas |

Un data lake sin una capa adecuada no aporta automáticamente las garantías transaccionales del lakehouse.

En ETL se extrae y transforma antes de cargar al destino analítico; en ELT se carga primero y se transforma allí. Se pueden combinar estrategias. Conserva control de cargas, validación, trazabilidad de transformaciones, tratamiento de duplicados y posibilidad de repetir lotes sin duplicar resultados. Define el grano: una fila por cita no es una fila por cambio de estado. Una unión con varios estados por cita puede multiplicar los conteos. Para medir citas atendidas, acuerda primero qué estado acredita la atención, en qué instante y periodo se contabiliza, y aplica la regla a una única fila o identificador por cita. Contar citas válidas o cambios de estado no equivale a contar citas atendidas.

> ⚠️ **¡Foco Examen!:** ETL transforma antes de cargar en el destino analítico; ELT transforma después. Una unión SQL válida puede inflar un KPI si multiplica el grano.

## 4. OLAP, BI, analítica avanzada e IA
OLTP soporta transacciones operativas. OLAP analiza medidas por dimensiones como oficina, tiempo y trámite; permite agregar (roll-up), descender al detalle (drill-down), filtrar y comparar. En BI, un cuadro de mando debe describir KPI, fórmula, filtros, fuente, periodo, actualización y limitaciones, no solo el gráfico. Asegura que un filtro no cambie en silencio el denominador.

| Analítica | Pregunta que responde | Ejemplo |
|---|---|---|
| Descriptiva | ¿Qué ocurrió? | Citas atendidas por mes |
| Diagnóstica | ¿Qué factores ayudan a entender lo ocurrido? | Explorar diferencias entre oficinas |
| Predictiva | ¿Qué puede ocurrir? | Demanda estimada de la semana próxima |
| Prescriptiva | ¿Qué actuación conviene considerar? | Proponer refuerzos según capacidad y criterios |

No confundas asociaciones ni predicción con causalidad. En previsión temporal entrena con datos anteriores y valida con posteriores sin fuga de información futura; respeta el horizonte de predicción y usa solo las variables disponibles cuando se genera cada pronóstico. Si comparas particiones temporales, define ventanas y periodos equivalentes cuando sea necesario. Compara con una línea base simple y mide errores por periodos y centros. Define supervisión humana, registro de versiones y cambios, y respuestas a deriva, sesgos o resultados dudosos. El NIST AI RMF **1.0, enero de 2023**, es un marco voluntario con cuatro funciones: **GOVERN** (transversal), **MAP** (contextualizar riesgos), **MEASURE** (medir) y **MANAGE** (gestionar). No sustituye las obligaciones jurídicas aplicables. Según el portal NIST consultado el **24 de diciembre de 2026**, la actualización SI RMF 2.0 publicada el **9 de diciembre de 2026** es un **borrador**, no una versión final. Usa previsiones agregadas y supervisión humana; no se presume evaluación individual de empleados por planificar demanda.

> ⚠️ **¡Foco Examen!:** No mezcles datos futuros en el entrenamiento. Un modelo preciso en promedio puede fallar en una oficina o periodo. NIST 1.0 no es una ley española y la actualización borrador no sustituye un texto definitivo.

## Fuentes primarias
- [W3C · Data Catalog Vocabulary (DCAT) 3](https://www.w3.org/TR/vocab-dcat-3/)
- [W3C · Data Quality Vocabulary (nota de grupo de trabajo)](https://www.w3.org/TR/vocab-dqv/)
- [W3C · PROV-O](https://www.w3.org/TR/prov-o/)
- [Microsoft Learn · Arquitectura y gestión de datos](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/data-management-architecture)
- [Microsoft Learn · Linaje en Fabric](https://learn.microsoft.com/en-us/fabric/governance/lineage)
- [Microsoft Learn · Modelado dimensional](https://learn.microsoft.com/en-us/fabric/data-warehouse/dimensional-modeling-fact-tables)
- [Microsoft Learn · Descenso en jerarquías Power BI](https://learn.microsoft.com/en-us/power-bi/explore-reports/end-user-drill)
- [scikit-learn · Partición de series temporales](https://scikit-learn.org/stable/modules/generated/sklearn.model_selection.TimeSeriesSplit.html)
- [IBM · Tipos de análisis](https://www.ibm.com/es-es/think/topics/prescriptive-analytics)
- [NIST · AI RMF 1.0 (texto final)](https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf)
- [NIST · Estado de la actualización](https://www.nist.gov/itl/ai-risk-management-framework)
- [Microsoft Learn · Lakehouse](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-overview)
- [Portal oficial de datos europeos · Metodología MQA](https://data.europa.eu/mqa/methodology?locale=en)
- [Microsoft Learn · ETL y ELT](https://learn.microsoft.com/en-us/fabric/data-factory/data-factory-overview)
