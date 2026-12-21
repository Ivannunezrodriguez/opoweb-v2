# Tema 28 · Análisis funcional y requisitos

**Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, Anexo I.** El [tema 23](../../../index.html#toledo-especialista-tic-c1-2026/tema-23) desarrolla diagramas, modelado y documentación; aquí el punto de partida es convertir necesidades en acuerdos comprobables.

## 1. De la necesidad a la prueba

Delimita el objetivo, los actores, los sistemas externos y lo que queda fuera. Entrevistas, observación y prototipos permiten descubrir reglas y excepciones. El requisito funcional describe un comportamiento: «el sistema impedirá dos reservas confirmadas para la misma franja». La calidad expresa un nivel medible: «en el entorno de prueba, con 100 consultas concurrentes, el percentil 95 de latencia no superará 2 segundos». Una plataforma impuesta es una restricción de solución, no una función. Aclara condiciones, vocabulario y prioridad con quien toma la decisión.

No confundas **validar el requisito** (¿resuelve la necesidad?) con **verificar el cumplimiento** (¿la implementación satisface lo especificado?). Revisa ambigüedad, condiciones límite, escenarios alternativos y conflictos. Identifica y versiona cada requisito; conserva estado, origen, responsable y decisión. Una matriz de **trazabilidad** enlaza necesidad → requisito → diseño → pruebas → resultado. Recorrerla hacia atrás justifica por qué se prueba algo; hacia delante encuentra pruebas e interfaces afectadas por un cambio. Un enlace no es evidencia de ejecución: registra fecha, entorno y resultado.

## 2. Casos de uso, historias y aceptación

Un **caso de uso** describe la interacción para alcanzar un objetivo: actor, precondiciones, flujo principal, alternativas y postcondiciones. Ejemplo: reservar pista; si la franja se ocupa al confirmar, no hay alta y se ofrece consultar alternativas. Una **historia de usuario** expresa quién necesita qué y por qué; la conversación concreta los detalles. Los **criterios de aceptación** son condiciones observables de un elemento: «Dadas dos confirmaciones simultáneas para la misma pista y hora, cuando ambas se procesan, entonces solo una queda confirmada y la otra recibe un aviso de indisponibilidad». Incluye escenarios positivos, negativos y de límite; no conviertas una preferencia técnica en requisito funcional sin justificarla.

## 3. Ciclos de vida y Scrum

En un modelo predictivo se planifican fases, entregables, revisiones y control formal de cambios; sirve cuando requisitos y dependencias son estables. El modelo en V vincula niveles de especificación y diseño con niveles de prueba. **Iterar** permite revisar una solución; **incrementar** añade capacidad utilizable. Pueden combinarse. Evitar toda planificación no es agilidad: se ordena el trabajo por valor y riesgo, se obtiene evidencia pronto y se adapta el plan.

En Scrum, un Sprint dura un mes o menos, contiene los demás eventos y debe producir valor mediante un Incremento utilizable. El **Product Owner** responde por el valor y la gestión eficaz del Product Backlog; los **Developers** planifican y adaptan el trabajo del Sprint y aseguran la calidad; el **Scrum Master** responde por establecer Scrum y por la efectividad del equipo. Los compromisos de Product Backlog, Sprint Backlog e Incremento son Product Goal, Sprint Goal y Definition of Done, respectivamente. El Daily Scrum es para Developers; la Review inspecciona el resultado con interesados y adapta lo próximo; la Retrospective mejora calidad y efectividad. La Review no es una puerta obligatoria para liberar. Los criterios de una historia no sustituyen la Definition of Done, que fija la calidad requerida para el Incremento.

## 4. Kanban y métricas de flujo

Define y visualiza el flujo: qué cuenta como inicio y fin, políticas de transición, control del trabajo en curso (WIP) y expectativa del nivel de servicio (SLE). Se toma más trabajo cuando hay capacidad; un elemento bloqueado que ya empezó sigue en WIP. Actúa sobre bloqueos y cuellos de botella antes de abrir más trabajo. Kanban no exige sprints, roles específicos ni reemplazar la planificación existente.

| Medida | Qué cuenta |
|---|---|
| WIP | Elementos iniciados y aún no terminados |
| Throughput | Elementos terminados por unidad de tiempo |
| Edad | Tiempo transcurrido de un elemento iniciado y aún abierto |
| Tiempo de ciclo | Tiempo del inicio al final de un elemento terminado |

Un elemento que empezó el día 2 y terminó el 5 tiene 3 días de ciclo si se restan fechas. Otro iniciado el 4 y abierto el 7 tiene 3 días de edad, no de ciclo concluido. Una SLE «85 % en seis días o menos» es una previsión, no una garantía individual. Define primero unidades, calendario y puntos de medida.

## Fuentes de estudio

- [IREB · programa y manual de ingeniería de requisitos](https://cpre.ireb.org/en/downloads-and-resources/downloads).
- [Scrum Guide 2020 · Schwaber y Sutherland](https://scrumguides.org/scrum-guide.html).
- [The Kanban Guide · definición, gestión y medidas del flujo](https://kanbanguides.org/the-kanban-guide/).
