# Tema 23 · Modelado y análisis de sistemas y datos

**Anexo I, Técnico/a Especialista TIC C1 del Ayuntamiento de Toledo, tema 23.** Ejemplos ficticios y material de estudio original. Referencias: UML 2.5.1 y BPMN 2.0.2 (OMG); diseño relacional (OpenStax) y guía de ingeniería NASA como ejemplo de trazabilidad, no como norma municipal.

## 1. Analizar el problema antes de dibujar

Define sistema y límites, interesados, entradas, salidas, restricciones y resultados esperados. Separa el proceso actual (AS-IS) del propuesto (TO-BE) y no conviertas una implementación sugerida en requisito si no es obligatoria. 
- **Funcional:** conducta esperada; «al recibir una entrada válida, asignar una referencia única».
- **De calidad o no funcional:** condición verificable; «el 95 % de las confirmaciones se emite en menos de dos segundos a 20 solicitudes/segundo en el entorno acordado».
- **Regla de negocio:** restricción del dominio; «cada expediente activo tiene una unidad responsable». Documenta excepciones, fuente y criterio de aceptación.
- **Riesgo:** si dos actores describen resultados incompatibles, deja explícito quién decide y qué parte está pendiente. No resuelvas la contradicción inventando un requisito.

## 2. UML: elegir el diagrama según la pregunta

| Diagrama | Qué responde | Ejemplo | Qué no implica |
|---|---|---|---|
| Casos de uso | ¿Qué objetivos persiguen actores externos? | Persona solicitante presenta; unidad revisa | No da el orden de llamadas |
| Clases | ¿Qué estructura, asociaciones y multiplicidades hay? | Expediente tiene 0..* aportaciones | No obliga a mapear cada clase a una tabla |
| Secuencia | ¿Qué participantes intercambian mensajes y en qué orden? | Portal → Registro; respuesta de confirmación | No sustituye a un esquema de datos |
| Actividad | ¿Qué acciones, decisiones y ramas se recorren? | Revisión y comprobaciones paralelas | No toda barra o rombo significa lo mismo |
| Máquina de estados | ¿Cómo cambia un objeto según eventos y guardas? | Recibido → En revisión → Cerrado | No describe por sí sola el trabajo de todos los actores |

Caso de uso: el actor es un **rol**, no un nombre ni necesariamente una persona. `«include»` incorpora un comportamiento reutilizado en el punto de inclusión; `«extend»` añade comportamiento condicionado en puntos de extensión. Mantén flechas con sus direcciones: inclusión desde caso base al incluido; extensión desde caso extensor al extendido. 

En clases, coloca la multiplicidad junto al extremo contado: si un expediente tiene exactamente una unidad y una unidad puede no tener expedientes, escribe `1` junto a Unidad y `0..*` junto a Expediente. La composición (rombo negro en el todo) expresa una pertenencia fuerte con partes no compartidas simultáneamente; no implica que debas activar un borrado en cascada en una base sin analizar requisitos y retención.

En una secuencia, cada participante tiene una línea de vida; un fragmento `alt` muestra alternativas con guardas y `opt` una rama condicional. En actividades, una decisión elige salidas según guardas y un *join* sincroniza ramas; una fusión no sincroniza. En estados, escribe **evento [guarda] / efecto** y diferencia acción puntual de estado persistente.

## 3. Modelo entidad-relación: de reglas a estructura

Una entidad representa objetos distinguibles; sus atributos describen propiedades. Una relación liga ocurrencias. Documenta mínimos y máximos en ambos sentidos, identificadores y restricciones que el dibujo no expresa bien.
- **1:N:** Unidad (0..N expedientes) y Expediente (1 unidad). En el modelo lógico coloca la FK no nula en Expediente.
- **N:M:** Expediente (0..N etiquetas) y Etiqueta (0..N expedientes). Usa una entidad asociativa **ExpedienteEtiqueta**, que puede incluir la fecha de asignación. Si solo se admite una asignación vigente por pareja, impide duplicarla con PK compuesta o UNIQUE y ambas FK no nulas; si se implementa en SQLite, declarar NOT NULL explícitamente evita su excepción de PK en tablas ordinarias. Si se necesita histórico, no cambies la clave sin acordar cómo se distingue cada episodio.
- **Entidad dependiente:** Aportación puede usar `(expediente_id, número)` si «número» solo identifica dentro del expediente. Comprueba qué requisitos de conservación limitan el borrado.
- **Opcionalidad:** permitir NULL implementa una referencia opcional en lado hijo; no impone que cada padre tenga al menos un hijo. Las restricciones interfilas complejas pueden requerir validación adicional y pruebas.

## 4. Diagramas de flujo y modelado de procesos

Para un algoritmo sencillo usa inicio/fin, operación y decisión, con ramas rotuladas y flechas inequívocas. Recorre con datos un caso normal, uno alternativo y uno límite. Cierra bucles con un criterio verificable de salida; si falta un dato, distingue repetir solicitud de esperar respuesta. Este diagrama aclara la lógica, pero no expresa por sí solo semántica BPMN.

Para procesos entre áreas y participantes usa **BPMN 2.0.2**: eventos de inicio/intermedios/fin, tareas, compuertas y conectores.
- **Pool**: participante en una colaboración. **Carril (lane)**: partición de responsabilidades dentro del pool. Usa flujo de secuencia dentro del proceso (puede cruzar carriles) y flujo de mensaje entre participantes de pools distintos. No cruces pools con secuencia ni uses mensaje entre dos carriles del mismo pool.
- **XOR**: decisión exclusiva cuando debe tomarse una rama; condiciones no ambiguas y rama por defecto si procede. La unión XOR no sincroniza.
- **AND**: salida por todas las ramas; al sincronizar, espera un token de cada entrada. No unas con AND dos ramas mutuamente excluyentes: una entrada nunca llegará.
- **OR inclusiva**: admite una o varias ramas según condiciones; su unión depende de las ramas activadas y del contexto de ejecución. No equivale al AND.
- En una espera exclusiva basada en eventos, las salidas conducen a eventos intermedios receptores o tareas de recepción admitidas; no llevan guardas de datos. Correlacionar el mensaje con la instancia; tras vencer el evento ganador, cancelar las otras alternativas para esa espera, sin descartar documentos tardíos por defecto. Si mensaje y temporizador coinciden, acordar precedencia y probar la frontera.
- Un temporizador en borde de una tarea de espera puede interrumpirla (contorno continuo) o abrir seguimiento sin cancelarla (discontinuo). La elección depende del efecto real al vencer el plazo.
- Valida roles, excepciones, estado final y camino de retorno. Rotula actividades como «Validar documentación» y las ramas con condiciones verificables.

## 5. Documentación técnica y trazabilidad

Conserva alcance, glosario, requisitos y restricciones; documenta diagramas con versión y fecha, interfaces, diccionario de datos, reglas de integridad, decisiones de diseño y procedimientos operativos. Identifica qué documento prevalece si están en desacuerdo; homogeneiza identificadores en lugar de copiar texto.
- **Hacia delante:** de requisito a modelo/diseño, implementación cuando exista y pruebas/evidencia. Permite detectar requisitos sin cobertura.
- **Hacia atrás:** de la prueba, componente o decisión al requisito y origen que la justifica. Permite detectar trabajo sin respaldo y analizar impacto.
- Un requisito puede requerir varias pruebas y una prueba puede cubrir varios requisitos. Una casilla enlazada no demuestra que la prueba haya pasado: registra versión, resultado y evidencia por separado.
- Al cambiar «vence a los 5 días» por «vence a los 10», actualiza la regla, el evento temporizador, sus excepciones, la prueba de ambos límites y documentación. No cambies todos los temporizadores que coincidan por texto; sigue IDs y dependencias.

| ID | Origen | Diseño / modelo | Verificación concreta |
|---|---|---|---|
| RF-01 | Regla de entrada | Confirmar recepción / secuencia | Envía dos entradas; comprueba id distinto |
| RN-02 | Regla de asignación | Expediente → Unidad, 1 obligatoria | Rechazo de unidad inexistente y de valor nulo |
| RF-03 | Regla de espera | Eventos respuesta/temporizador excluyentes | Antes del límite se reanuda; al vencer solo se deriva a revisión |

**Resumen:** casos de uso para objetivos, clases y E-R para estructura según nivel, secuencia para interacción, actividad/flujo para lógica y BPMN para procesos y colaboraciones. Usa requisitos y pruebas para validar que el dibujo explica lo que el sistema debe hacer.

## Fuentes primarias y material técnico

- [OMG: UML 2.5.1](https://www.omg.org/spec/UML/2.5.1/About-UML).
- [OMG: BPMN 2.0.2](https://www.omg.org/spec/BPMN/2.0.2/About-BPMN).
- [OpenStax: sistemas relacionales y normalización](https://openstax.org/books/introduction-computer-science/pages/8-3-relational-database-management-systems).
- [NASA: análisis de requisitos](https://swehb.nasa.gov/pages/viewpage.action?pageId=207291050) y [trazabilidad bidireccional](https://swehb.nasa.gov/spaces/SWEHBVD/pages/102695427/SWE-052%2B-%2BBidirectional%2BTraceability).

**Práctica:** desde la cabecera del tema abre el supuesto resuelto de tramitación municipal. El banco integrado es de entrenamiento, no un examen oficial.
