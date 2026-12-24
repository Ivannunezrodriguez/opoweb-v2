# Tema 25 · Arquitectura de aplicaciones y sistemas

**Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, Anexo I.** Los ejemplos son ficticios. El [tema 24](../../../index.html#toledo-especialista-tic-c1-2026/tema-24) aporta SOLID y el patrón Adaptador; aquí se aplican al diseño de un sistema completo.

## 1. Multicapa, SOA y microservicios

**Multicapa.** Separa presentación, lógica de aplicación y persistencia. Una capa es una división lógica; un nivel de despliegue (tier) es una frontera de ejecución. Tres capas pueden convivir en un proceso. Separar niveles físicos facilita aislar carga o fallos, pero introduce red, latencia y operación. Un monolito modular puede tener contratos claros y desplegarse como una unidad: no es sinónimo de código acoplado.

**Arquitectura orientada a servicios (SOA).** Exponer capacidades reutilizables mediante contratos y una semántica compartida permite integrar, por ejemplo, registro, expedientes y archivo, aunque usen tecnologías distintas. Un bus puede ayudar a integrar sistemas heredados, pero no define SOA ni es obligatorio. Mantén la responsabilidad de cada dato en su servicio y evita que cada consumidor replique reglas del propietario.

**Microservicios.** Unidades desplegables de forma independiente, organizadas por capacidad de negocio, con contratos claros y propiedad de sus datos. Consultar directamente tablas ajenas acopla cambios de esquema y despliegues. Desplegar y escalar avisos aparte puede ser útil si carga y equipo son distintos. A cambio se introducen fallos parciales, trazas distribuidas, compatibilidad de contratos y coordinación de datos. Para poca carga y un único equipo, es defendible iniciar con un monolito modular y medir antes de dividirlo. SOA y microservicios comparten orientación a servicios; no se separan por un límite universal de tamaño ni por un protocolo concreto.

## 2. Arquitectura hexagonal

El núcleo define la interfaz de entrada de «registrar solicitud» y el contrato de salida del repositorio. Una API HTTP o una CLI son **adaptadores de entrada**; SQL o un repositorio en memoria son **adaptadores de salida**. Los puertos expresan capacidades: no contienen tipos HTTP ni consultas SQL. El adaptador de salida implementa el contrato del núcleo, pero es el caso de uso el que lo llama en ejecución. Dependencias de código y dirección de la llamada no son lo mismo. Así se prueba el caso de uso con un doble y el adaptador SQL por separado. Es compatible con un monolito o un microservicio.

## 3. Eventos y fallos parciales

Un comando pide una acción; un **evento** comunica un hecho ya ocurrido: «SolicitudRegistrada». Un productor publica y cada suscripción relevante lo consume. Varios trabajadores de una sola cola compiten por sus mensajes; dos suscripciones reciben una copia lógica cada una. No presupongas orden total ni entrega única. Con reentregas, usa una clave estable por efecto y reproducción segura; guarda deduplicación y efecto en la misma transacción si la frontera lo permite. Si envías mediante un proveedor externo, necesitarás idempotencia allí o reconciliación; registrar «enviado» antes de llamar puede perder el efecto. Una bandeja de salida transaccional (outbox) guarda el cambio y el evento juntos; un publicador posterior puede repetirlo. La proyección de lectura puede quedar temporalmente atrasada. No uses asincronía para prometer confirmación inmediata de un trabajo que aún no terminó.

## 4. Modularidad, escala, resiliencia e interoperabilidad

- **Modularidad:** alta cohesión dentro del módulo, acoplamiento bajo entre módulos. Publica el contrato necesario y esconde detalles de persistencia. Prueba los límites, no solo el camino feliz.
- **Escala:** vertical = más recursos por instancia; horizontal = más instancias. Escala el cuello de botella: añadir trabajadores no ayuda si el proveedor ya alcanzó su cuota. Mide latencia p95, edad de la cola y tasa de errores; una cola amortigua picos, no crea capacidad. Si crece sin límite, aplica contrapresión y política de admisión.
- **Resiliencia:** plazo finito, reintentos limitados con espera creciente y aleatoria para fallos transitorios y operaciones seguras, y cortacircuitos para no seguir saturando una dependencia caída. Después de un intervalo el circuito prueba con tráfico limitado. Los compartimentos estancos (bulkheads) separan recursos para evitar que avisos agote los de registro. Para errores permanentes no se reintenta a ciegas: revisión, registro y recuperación controlada.
- **Interoperabilidad:** acuerda protocolo, esquema y significado. OpenAPI describe la interfaz HTTP; CloudEvents normaliza metadatos de un evento, no decide qué significa el código de estado ni sus reglas de negocio. Documenta identificadores, zona horaria, versión y evolución: probar compatibilidad de un campo opcional nuevo no autoriza a cambiar de significado un campo ya usado. Un adaptador traduce el sistema heredado sin contaminar el dominio.

## Fuentes de contraste

- [Microsoft Learn · Multinivel](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier)
- [Microsoft Learn · Microservicios](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices)
- [Microsoft Learn · Eventos](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven)
- [AWS · Puertos y adaptadores](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/hexagonal-architecture.html)
- [Microsoft Learn · Cortacircuitos](https://learn.microsoft.com/en-us/azure/architecture/patterns/circuit-breaker)
- [Microsoft Learn · Compartimentos estancos](https://learn.microsoft.com/en-us/azure/architecture/patterns/bulkhead)
- [OpenAPI Initiative · Especificación](https://spec.openapis.org/oas/latest.html)
- [CloudEvents · Especificación](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md)
- [Microsoft Learn · Consumidores en competencia](https://learn.microsoft.com/en-us/azure/architecture/patterns/competing-consumers)
- [AWS · Patrón transactional outbox y coherencia entre escritura y publicación](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html)
