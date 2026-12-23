# Tema 36 · Monitorización y gestión de redes

Monitorización y gestión de redes. SNMP, syslog, telemetría, NetFlow/IPFIX, monitorización de disponibilidad y rendimiento, análisis de tráfico, alertas, inventario, capacidad y observabilidad.

## 1. Gestión e inventario de red
La gestión dispone de inventario de componentes, ubicación, función, versión, enlaces y dependencias con servicios, responsable y criticidad. Mantén identificadores estables y registra cambios; no almacenes secretos en el inventario ordinario. La monitorización obtiene datos de disponibilidad y rendimiento; la observabilidad combina señales para explicar comportamiento, como se estudió en T30. Distingue señal del componente y experiencia del usuario; una interfaz activa no garantiza éxito del portal.

El **ENS, anexo II, op.exp.1.1**, exige en todas las categorías mantener el inventario actualizado, detallar la naturaleza de cada elemento e identificar a su responsable. La relación entre sede, circuito y trámite ayuda a estimar el impacto de una caída.

## 2. SNMP y registros
SNMP organiza comunicación entre entidad gestora y agente; los objetos gestionados se describen en módulos MIB y se identifican con OID. Se pueden consultar valores y recibir notificaciones; las modificaciones solo deben permitirse a identidades y acciones expresamente autorizadas. Un sondeo proporciona muestras regulares; las notificaciones ayudan a detectar cambios entre muestras. SNMPv3 puede usar noAuthNoPriv, authNoPriv o authPriv. Selecciona autenticación y privacidad donde proceda, limita permisos de lectura, restringe gestión a su red y rota credenciales según el procedimiento; no presupongas que cualquier configuración v3 cifra.

| Operación SNMP | Inicio | Confirmación |
| --- | --- | --- |
| Sondeo de lectura | El gestor solicita un valor | Se espera una respuesta del agente |
| SNMPv2-Trap | El emisor notifica un evento | El protocolo no exige confirmación |
| InformRequest | El emisor notifica un evento | Espera una respuesta, aunque puede perderse el mensaje o la respuesta |

Syslog transporta eventos con categoría (facility) y severidad. Conserva marca temporal, aplicación y contexto útil, sincroniza relojes y protege envío y acceso a los registros. Un colector central permite correlacionar eventos sin guardar contraseñas ni datos personales si no son necesarios. No atribuyas causalidad solo por coincidir en el tiempo.

**Prioridad syslog.** PRI = 8 × facility + severidad. Con facility 16 y severidad 3 se obtiene 131. En sentido inverso, el cociente entero de 131 entre 8 identifica la facility y el resto identifica la severidad.

> ⚠️ **¡Foco Examen!:** La severidad 0 indica emergencia y la 7 depuración. Para comparar la urgencia de mensajes de distintas facilities, extrae primero el resto de dividir PRI entre 8.

## 3. Telemetría y análisis de flujos
La telemetría de red recopila medidas y estados; según el mecanismo permite sondeos, exportación periódica o por cambios y suscripciones. Define frecuencia según necesidad y vigila retrasos, pérdidas, saturación del colector y retención; no uses identificadores únicos como etiquetas indiscriminadas. NetFlow e IPFIX recogen datos sobre flujos; IPFIX define exportación con plantillas que describen campos de los registros. Para medir capacidad suelen bastar tiempos, direcciones pertinentes y contadores. Una plantilla IPFIX también puede incluir octetos de la carga útil (elemento 314 de IANA). Los elementos 409 y 410 indican el desplazamiento y, cuando hay relleno, la longitud observada de la sección. Revisa la plantilla y excluye contenidos innecesarios. Documenta muestreo antes de estimar el tráfico total y limita la conservación de identificadores.

## 4. Disponibilidad, rendimiento y capacidad
Define indicadores y ventana: disponibilidad temporal = tiempo disponible / tiempo observado según exclusiones acordadas. Disponibilidad por solicitudes es otra medida y no se confunde con esta. Mide latencia, variación temporal, pérdida, errores, descartes, utilización y saturación. Calcula tasa entre dos muestras válidas de un contador de octetos: (valor final − inicial) × 8 / segundos, en bit/s. Para 375.000.000 octetos en 60 s resulta 50 Mbit/s; un enlace de 100 Mbit/s tiene 50 % de utilización media de entrada. Distingue dirección de entrada y salida; comprueba anchura del contador y discontinuidades/reinicios. Por ejemplo, IF-MIB define contadores de gran capacidad y un indicador de discontinuidad. Nunca interpretes un descenso por reinicio como tráfico negativo.

### Validar el intervalo antes de calcular

1. Comprueba **sysUpTime** y compara **ifCounterDiscontinuityTime** en ambos sondeos de la misma interfaz. Si se reinició el agente o cambió el indicador de discontinuidad, descarta esa diferencia y toma una nueva referencia válida.
2. Distingue el reinicio de la vuelta a cero por límite del contador. A caudal constante, un contador de 32 bits que cuenta octetos completa un ciclo en 2³² × 8 / caudal en bit/s. Son unos **34,36 s a 1 Gbit/s** y **343,60 s a 100 Mbit/s**.
3. Si caben varias vueltas entre muestras, la resta modular no determina el volumen real. Prefiere **ifHCInOctets** e **ifHCOutOctets** de 64 bits si están disponibles. Calcula por separado cada sentido.

> ⚠️ **¡Foco Examen!:** Utilización en porcentaje = 100 × incremento de octetos × 8 / (segundos × capacidad en bit/s). El cociente 0,50 representa el 50 %.

Para capacidad, compara percentiles y picos con carga, tipo de tráfico, colas, descartes y crecimiento. Las medias largas ocultan congestión breve; dimensionar solo por el máximo sin contexto también puede ser ineficiente.

## 5. Alertas y atención operativa
Define condición, persistencia y umbrales coherentes con el impacto. Una falta de datos debe distinguirse de un servicio estable. Agrupa avisos correlacionados por dependencia sin perder eventos. Comprueba desde el servicio, identifica alcance y responsable, mitiga con cambios definidos y autorizados, verifica recuperación y deja evidencia. Trata recurrencia, falsos avisos y falta de cobertura mediante ajustes revisados. Correlación no prueba causa: confirma con una observación reproducible y evita cambios generales ante una anomalía local.

## Fuentes primarias
- [IETF · Trap e Inform, RFC 3416, apartados 4.2.6 y 4.2.7](https://www.rfc-editor.org/rfc/rfc3416)
- [IANA · Registro de elementos IPFIX](https://www.iana.org/assignments/ipfix/ipfix.xhtml)
- [BOE · ENS, anexo II, inventario de activos](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [IETF · Arquitectura SNMP (RFC 3411)](https://www.rfc-editor.org/rfc/rfc3411)
- [IETF · Modelo de seguridad USM (RFC 3414)](https://www.rfc-editor.org/rfc/rfc3414)
- [IETF · Syslog (RFC 5424)](https://www.rfc-editor.org/rfc/rfc5424)
- [IETF · IPFIX (RFC 7011)](https://www.rfc-editor.org/rfc/rfc7011)
- [IETF · Interfaces Group MIB (RFC 2863)](https://www.rfc-editor.org/rfc/rfc2863)
- [Google SRE · Monitorización](https://sre.google/sre-book/monitoring-distributed-systems/)
- [IETF · Marco de telemetría de redes (RFC 9232)](https://www.rfc-editor.org/rfc/rfc9232)
