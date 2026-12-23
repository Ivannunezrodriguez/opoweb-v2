# Tema 15 · Accesibilidad y usabilidad de servicios digitales

**Programa oficial** · Accesibilidad y usabilidad de servicios digitales. Directiva (UE) 2016/2102, Real Decreto 1112/2018, EN 301 549 y WCAG vigentes. Diseño universal y adaptativo, accesibilidad web y móvil, tecnologías de apoyo y evaluación de conformidad.

## 1. Qué norma aplicar en el examen

La **Directiva (UE) 2016/2102** establece requisitos de accesibilidad para sitios web y aplicaciones móviles de organismos del sector público. El **Real Decreto 1112/2018** incorpora el marco en España. Incluye a las entidades locales. Examina la entidad, el tipo de contenido y las excepciones antes de decidir si existe obligación.

| Referencia | Función |
|---|---|
| Directiva, artículos 4 y 6 | Principios de accesibilidad y presunción de conformidad |
| RD 1112/2018 | Obligaciones, declaración, comunicación, reclamación y seguimiento |
| EN 301 549 | Requisitos de accesibilidad de productos y servicios TIC. Incluye web, documentos y software |
| WCAG | Criterios técnicos comprobables sobre accesibilidad del contenido web |

En **julio de 2026**, la referencia armonizada para la Directiva era **EN 301 549 V3.2.1**, citada mediante Decisión de Ejecución **2021/1339**. Su parte web incorpora criterios de WCAG 2.1 de niveles A y AA. Consulta el anexo A para determinar qué requisitos resultan aplicables. La conformidad con las partes pertinentes genera presunción respecto de los requisitos cubiertos.

Actualización posterior al corte. En **septiembre de 2026** se publicó **V4.1.1**. La publicación de una edición técnica por sí sola no cambia la referencia armonizada. Para una pregunta fechada, comprueba la cita en el Diario Oficial de la Unión Europea y el instrumento europeo al que corresponde. WCAG 2.2 añade criterios útiles para evaluar mejoras.

> ⚠️ **¡Foco Examen!:** Ante una pregunta sobre la versión armonizada, busca la fecha y la norma jurídica. WCAG y EN 301 549 no tienen el mismo alcance.

## 2. Los cuatro principios en un formulario

| Principio | Barrera | Comprobación práctica |
|---|---|---|
| Perceptible | Error indicado únicamente en rojo | Añadir mensaje textual vinculado al campo |
| Operable | Calendario utilizable solo con ratón | Elegir fecha con teclado y poder salir |
| Comprensible | Formato de fecha ambiguo | Mostrar ejemplo, indicar error y orientar la corrección |
| Robusto | Botón personalizado sin nombre ni función | Verificar nombre, función y estado en el árbol de accesibilidad |

Los niveles son acumulativos. Para AA deben satisfacerse todos los criterios aplicables A y AA. La conformidad se evalúa sobre páginas completas y procesos completos. Si el registro tiene cuatro pantallas y la última impide firmar con teclado, las tres primeras no salvan el trámite.

Reglas cuantitativas de WCAG. En **1.4.3, AA**, el contraste mínimo del texto ordinario es **4,5:1** y el del texto grande **3:1**, con excepciones como logotipos o texto incidental. Texto grande significa al menos **18 puntos**, o **14 puntos en negrita**. El criterio **1.4.11** exige **3:1** para la información visual necesaria de ciertos componentes y gráficos frente a colores adyacentes, con las excepciones del criterio.

> ⚠️ **¡Foco Examen!:** Un contraste de **4,49:1** no alcanza **4,5:1**. El resultado no se redondea para obtener el aprobado.

## 3. Diseño universal, adaptativo y móvil

El diseño universal intenta que la mayor diversidad de personas pueda utilizar el servicio desde el inicio. La usabilidad valora si logran la tarea con eficacia, eficiencia y satisfacción en su contexto. Un diseño adaptativo elige disposiciones según el entorno. Un diseño fluido redistribuye los elementos al cambiar el espacio. Ambos requieren pruebas de accesibilidad.

- Reflujo. En contenido de desplazamiento vertical comprueba el equivalente a **320 píxeles CSS** de ancho sin pérdida ni desplazamiento en dos dimensiones, salvo contenidos que requieren disposición bidimensional, como determinados mapas.
- Ampliación. Comprueba el cambio de tamaño del texto hasta el **200 %** sin perder contenido ni funcionalidad, con las excepciones de **1.4.4**.
- Móvil. Respeta las preferencias de orientación salvo necesidad esencial. Ofrece alternativas a gestos complejos y comprueba controles con lector de pantalla y teclado externo.
- WCAG 2.2. El criterio **2.4.11 AA** evita que el foco quede totalmente oculto por contenido creado por el autor. El **2.5.8 AA** establece **24 × 24 píxeles CSS** como referencia mínima para objetivos de puntero, con excepciones por separación, equivalencia, elementos en línea, control del agente de usuario o esencialidad.

> ⚠️ **¡Foco Examen!:** Una web que cabe en el móvil puede seguir siendo inaccesible si el teclado virtual tapa el control enfocado o el lector anuncia botones sin nombre.

## 4. Evaluación de conformidad

Selecciona pantallas representativas, estados de error y procesos completos. Incluye documentos descargables, autenticación, firma y justificante. En la EN 301 549, distingue los capítulos **9** (web), **10** (documentos no web) y **11** (software), además de otros requisitos aplicables.

1. Ejecuta comprobaciones automáticas de estructura, etiquetas y contrastes detectables.
2. Recorre el proceso con Tab, Mayús+Tab, Enter y las teclas propias de cada componente. Verifica foco visible, secuencia lógica y salida de diálogos.
3. Con lector de pantalla, comprueba encabezados, etiquetas, avisos de error y cambios dinámicos. Con ampliador, comprueba el reflujo. En móvil, explora por gestos y valida el orden de lectura.
4. Registra pantalla, dispositivo, pasos, resultado esperado y obtenido, criterio, impacto y evidencia. Corrige el componente, repite el caso y revisa las demás pantallas que lo utilizan.

> ⚠️ **¡Foco Examen!:** Un análisis automático sin alertas no determina por sí solo si un texto alternativo comunica la información relevante.

## 5. Declaración, comunicaciones y reclamaciones

La declaración de accesibilidad debe ser clara, detallada y accesible. Indica situación de conformidad, contenido inaccesible, causas, alternativas, mecanismo de comunicación y vía de reclamación. Se actualiza como mínimo **una vez al año** o cada vez que se realiza la revisión de accesibilidad del artículo 17. En la web debe poder consultarse desde todas las páginas mediante el enlace «Accesibilidad». La carga desproporcionada exige evaluación escrita y revisión de esta al menos **una vez al año** (art. 7.5); no exime automáticamente a todo el sitio ni elimina la obligación de identificar las partes inaccesibles y ofrecer alternativas cuando proceda.

| Actuación | Regla del RD 1112/2018 |
|---|---|
| Comunicación de incidencia o sugerencia | Canal del artículo 11 |
| Solicitud de información accesible o queja registrada | Respuesta en **20 días hábiles**, artículo 12 |
| Aclaración necesaria (arts. 12.4 y 13.5) | **10 días hábiles** para efectuarla, con posible suspensión. Si no se aclara, continúa la tramitación |
| Reclamación tras desestimación, desacuerdo, respuesta incompleta o falta de respuesta en plazo | **Unidad responsable de accesibilidad** o superior jerárquico si la propia unidad respondió |
| Respuesta a la reclamación | Máximo de **2 meses**, artículo 13; falta de notificación en plazo: desestimación según el texto estatal |

**Alcance competencial.** La STC 100/2019, fallo 2.c), declaró sin carácter básico los apartados 1, 3, 4 y 6 del artículo 12 y el inciso de veinte días hábiles del artículo 13.1 (párrafo segundo), además de sus apartados 2 a 6. No los anuló. En preguntas que piden el texto del real decreto, conserva esas cifras y órganos; ante un caso municipal real, comprueba el procedimiento autonómico/local aplicable y la unidad indicada en la declaración de accesibilidad. No hemos acreditado un cauce municipal específico de Toledo distinto del texto estatal.

La respuesta del artículo 12.5 identifica la unidad que responde, la decisión y, cuando proceda, la información accesible, las medidas con su unidad y plazo estimado, así como el órgano y cauce de reclamación. Contra la resolución proceden los recursos administrativos que correspondan (art. 14 y art. 112 de la Ley 39/2015).

> ⚠️ **¡Foco Examen!:** La periodicidad de actualización de la declaración y los plazos para responder a una queja son obligaciones distintas.

## Fuentes de consulta

- [BOP de Toledo, 10 de diciembre de 2026 · Programa](https://www.toledo.es/wp-content/uploads/2026/12/anuncio_2026-5689.pdf)
- [RD 1112/2018 · Accesibilidad web y móvil](https://www.boe.es/buscar/act.php?id=BOE-A-2018-12699)
- [STC 100/2019 · Fallo 2.c) y alcance competencial](https://www.boe.es/buscar/doc.php?id=BOE-A-2019-11912)
- [Directiva 2016/2102 · Accesibilidad](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-82305)
- [Decisión 2021/1339 · Referencia armonizada](https://www.boe.es/doue/2021/289/L00053-00055.pdf)
- [Comisión Europea · Estándares de accesibilidad](https://digital-strategy.ec.europa.eu/en/policies/latest-changes-accessibility-standard)
- [AccessibleEU · Actualización de septiembre de 2026](https://accessible-eu-centre.ec.europa.eu/content-corner/news/european-accessibility-standard-en-301-549-has-been-updated-2026-09-07_en)
- [W3C · WCAG 2.2](https://www.w3.org/TR/WCAG22/)
