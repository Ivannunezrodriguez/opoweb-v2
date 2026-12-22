# Tema 30 · Mantenimiento y operación

Mantenimiento y operación de sistemas y aplicaciones. Mantenimiento correctivo, adaptativo, perfectivo y preventivo. Gestión de incidencias, observabilidad, métricas, logs, trazas, rendimiento, disponibilidad y continuidad.

## 1. Operación y mantenimiento

Operar un servicio incluye vigilar, desplegar de forma controlada, atender incidencias y recuperar servicio. Mantener el software significa modificar el producto ya entregado. En este epígrafe se distinguen cuatro finalidades:

- **Correctivo:** Repara fallos observados tras la entrega. Si el defecto ya se manifiesta, no se clasifica por el momento de la próxima publicación.
- **Adaptativo:** Conserva utilidad cuando cambia el entorno externo. Compatibilidad con una nueva API no es necesariamente una prestación nueva.
- **Perfectivo:** Mejora atributos como rendimiento, mantenibilidad o experiencia. Si corrige un requisito ya incumplido, puede predominar corrección.
- **Preventivo:** Reduce fallos latentes antes de que se manifiesten. Refactorizar no determina por sí solo el tipo: importa el objetivo.

Documenta la finalidad y el cambio. Una intervención puede perseguir más de un objetivo. Si el examen pide una categoría, atiende al motivo explícito del supuesto, no al nombre de la técnica aplicada. Verifica regresiones y ruta de vuelta antes de publicar (T29).

## 2. Gestión de incidencias

Detecta y confirma el impacto real con una comprobación desde el punto de vista de la persona usuaria. Registra hora de inicio conocida o estimada, alcance, severidad, responsable y próximos pasos. Separa coordinación, operación y comunicación cuando el alcance lo justifique. Propón medidas reversibles compatibles con los datos, conserva evidencia y deja una cronología. Verifica que los flujos principales funcionan y que error y latencia vuelven a los niveles acordados antes de comunicar recuperación. Después documenta factores contribuyentes y acciones de mejora con responsable y fecha; una mitigación no equivale a eliminar la causa.

## 3. Observabilidad: métricas, logs y trazas

La observabilidad permite inferir el funcionamiento interno a partir de sus señales. Para la **monitorización** conviene combinar pruebas exteriores (una cita ficticia, por ejemplo) e indicadores internos. Un contador acumula eventos; un indicador de nivel expresa un valor instantáneo; un histograma agrupa observaciones por rangos. Compara tasas en ventanas coherentes, considerando reinicios y volumen de la muestra. Los **logs** registran eventos con tiempo, nivel y contexto. Las **trazas** relacionan segmentos de la misma solicitud a medida que atraviesa servicios; no confundir el volumen de trazas muestreadas con el tráfico total.

Instrumenta latencia, tráfico, errores y saturación. Cruza señales para comprobar una hipótesis; una coincidencia temporal no demuestra causalidad. Minimiza datos personales, evita incluir secretos y no uses identificadores únicos como etiquetas de métricas de alta cardinalidad. Alertar debe servir para actuar, no para reenviar cada pico aislado.

## 4. Rendimiento y disponibilidad

Mide latencia con carga y concurrencia especificadas; un percentil 95 describe la parte alta de la distribución que puede quedar oculta en la media. Rendimiento también incluye volumen de trabajo por unidad de tiempo y saturación de recursos. Distingue SLI (lo que mides), SLO (objetivo) y SLA (acuerdo). Para disponibilidad basada en solicitudes, el SLI puede ser exitosas ÷ válidas, con ventana y exclusiones explícitas; si no hay solicitudes válidas, la fracción no se puede evaluar. Una comprobación verde de infraestructura no prueba disponibilidad de todo el flujo.

## 5. Continuidad y recuperación

Disponibilidad busca mantener el servicio; continuidad mantiene o restablece capacidades críticas durante y después de una interrupción. Un inventario y un análisis de impacto permiten priorizar dependencia, personal, comunicación y alternativas. RTO fija cuánto se tolera hasta recuperar; RPO cuánto retroceso de datos se tolera. Por ejemplo, recuperar en 25 minutos cumple un RTO de 30; volver a una copia de hace 12 minutos incumple un RPO de 5. Ensaya restauraciones sin afectar a producción, acredita integridad y servicio, y revisa tiempos, responsables y acciones tras el ensayo.

## Fuentes primarias

- [IEEE Computer Society · SWEBOK (mantenimiento)](https://ieeecs-media.computer.org/media/education/swebok/swebok-v3.pdf#page=107)
- [OpenTelemetry · Señales](https://opentelemetry.io/docs/concepts/signals/)
- [Google SRE · Monitorización](https://sre.google/sre-book/monitoring-distributed-systems/)
- [NIST · Planificación de contingencia](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final)
