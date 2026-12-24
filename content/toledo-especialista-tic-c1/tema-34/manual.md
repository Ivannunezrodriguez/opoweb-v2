# Tema 34 · Redes de comunicaciones

**Programa oficial** · Redes de comunicaciones. Medios, arquitecturas, direccionamiento, routing y switching. TCP/IP, IPv4/IPv6, DNS, DHCP, NAT, QoS, conectividad, redundancia y resolución de incidencias.

## 1. Medios, arquitecturas y capas
El cobre de pares trenzados es habitual en puestos; la fibra enlaza armarios o edificios cuando el alcance, aislamiento o interferencia justifica su uso; la radio aporta movilidad y exige validar cobertura, capacidad y condiciones del canal. No elijas distancias sin consultar el estándar, medio, óptica y equipo concretos; verifica tipo de fibra, alcance, pérdida admisible, velocidad y compatibilidad del transceptor. Distingue LAN y WAN, topología física y lógica, y diseños centralizados o redundantes. En TCP/IP se suelen distinguir enlace, internet, transporte y aplicación. Usa las capas para separar causas: un enlace activo no demuestra un servicio operativo.

| Capa TCP/IP | Función | Ejemplos |
|---|---|---|
| Enlace | Comunicación en el enlace local | Ethernet, Wi-Fi, MAC |
| Internet | Direccionamiento y encaminamiento | IPv4, IPv6, ICMP |
| Transporte | Comunicación extremo a extremo | TCP y UDP |
| Aplicación | Servicio utilizado | DNS, DHCP, HTTP |

> ⚠️ **¡Foco Examen!:** Una VLAN es una segmentación lógica; no proporciona un medio adicional. La elección de fibra no autoriza a asignar cualquier distancia al enlace sin comprobar óptica y presupuesto de pérdidas.

## 2. Ethernet, redes lógicas y rutas
Un switch aprende MAC de origen por puerto y VLAN y reenvía según la MAC de destino. Una VLAN separa dominios de difusión Ethernet; un enlace troncal puede transportar varias VLAN etiquetadas. Para alcanzar otra red IP hace falta enrutamiento y una ruta de retorno válida. Un equipo multicapa puede cumplir ambas funciones. No deduzcas que una VLAN reemplaza los controles de acceso. Evita bucles en topologías redundantes mediante mecanismos de control de capa 2.

IPv4 usa **32 bits**. En CIDR, /n conserva n bits de red y deja 32−n bits para direcciones dentro del prefijo. En una subred convencional se reservan los extremos de red y difusión; la fórmula de hosts ordinarios es 2^(32−n) − 2. La máscara /26 es 255.255.255.192: bloques de 64 direcciones.

| Prefijo IPv4 | Direcciones totales | Hosts ordinarios |
|---|---:|---:|
| /24 | 256 | 254 |
| /25 | 128 | 126 |
| /26 | 64 | 62 |
| /27 | 32 | 30 |
| /28 | 16 | 14 |
| /30 | 4 | 2 |

En **192.0.2.77/26**, 77 AND 192 = 64 en el último octeto: red **192.0.2.64**, broadcast **192.0.2.127** y hosts ordinarios **.65–.126**, 62. No extrapoles la resta de dos a todos los prefijos: RFC 3021 permite usar las dos direcciones de un /31 en enlaces punto a punto; /32 identifica una sola dirección. Un router usa la coincidencia de prefijo más larga entre rutas disponibles; la ruta por defecto es la menos específica. 

| Aspecto | IPv4 | IPv6 |
|---|---|---|
| Longitud de dirección | 32 bits | 128 bits |
| Difusión | Broadcast disponible | No tiene direcciones de broadcast; emplea multicast donde corresponde |
| Fragmentación | Puede producirse en origen y, si se permite, en routers intermedios | Solo el origen fragmenta; los routers en tránsito no lo hacen |
| Descubrimiento del vecino | ARP para la resolución local | Neighbor Discovery (ICMPv6) |
| Configuración dinámica | DHCPv4 | SLAAC y/o DHCPv6 |

En IPv6, **Router Advertisement (RA)** de Neighbor Discovery (RFC 4861) permite conocer los routers por defecto y los prefijos anunciados según sus opciones. SLAAC (RFC 4862) configura direcciones sin un servidor central de asignación. DHCPv6 puede aportar parámetros sin estado y/o asignar direcciones o delegar prefijos con estado (IA_NA e IA_PD), coexistiendo con SLAAC; **no sustituye el descubrimiento de routers por RA**.

En el corte de **julio de 2026** la especificación vigente de DHCPv6 es **RFC 9915 (STD 102), enero de 2026**, que sustituye RFC 8415 y retira IA_TA (asignación temporal por DHCPv6), Server Unicast y UseMulticast. Esto no implica que desaparezcan las direcciones temporales de otros mecanismos de IPv6.

> ⚠️ **¡Foco Examen!:** En IPv6 no hay broadcast; los routers no fragmentan en tránsito. Un /26 más específico vence a un /24 coincidente en el encaminamiento incluso aunque exista una ruta por defecto. No confundir la asignación DHCPv6 con la elección del router por defecto.

## 3. Transporte, nombres y traducción
TCP ofrece un flujo de bytes ordenado y fiable mientras funciona la conexión; la aplicación define las fronteras de sus mensajes. UDP transporta datagramas sin garantizar entrega u orden. El transporte no asegura por sí solo confidencialidad ni tiempos de respuesta. DHCP para IPv4 concede configuración (dirección, máscara, router, DNS). DNS relaciona nombres y registros como A (IPv4) y AAAA (IPv6). El TTL marca el tiempo ordinario antes de volver a consultar la fuente. En ocasiones un resolvedor puede entregar excepcionalmente datos vencidos si no consigue renovarlos, según el mecanismo *serve-stale* de RFC 8767. Distingue servidor autoritativo, resolvedor y caché del cliente; comprueba el nombre de servicio y cómo se resuelve en cada tramo.

NAT básico modifica direcciones; NAPT (PAT) añade identificadores de transporte, normalmente puertos TCP/UDP y también el identificador de consultas ICMP cuando procede (RFC 3022), lo que permite compartir una dirección pública. Registra dependencias y efecto sobre la conectividad. Traducir no equivale por sí solo a autorizar ni sustituye reglas de filtrado.

> ⚠️ **¡Foco Examen!:** TCP no conserva los límites de cada escritura, no cifra por sí mismo ni garantiza tiempos máximos. La renovación DHCP no invalida automáticamente una caché DNS; tampoco presupongas que esperar el TTL garantiza una actualización correcta.

## 4. QoS, redundancia y resolución de incidencias
QoS clasifica tráfico y aplica plan de colas, prioridad o límites según la capacidad. Verifica latencia, variación temporal, pérdida y saturación por clase. No añade capacidad ni garantiza que cada red externa aplique la misma política. Diversifica circuitos y alimentación cuando el riesgo lo requiera y acredita recuperación con pruebas planificadas. Dos enlaces por el mismo conducto comparten un riesgo físico. Los medios alternativos del **ENS**, Real Decreto 311/2022, anexo II **op.cont.4**, se aplican cuando la dimensión de disponibilidad es de nivel **ALTO**: prever alternativas, fijar un tiempo máximo de entrada en servicio y mantener las garantías de seguridad. No significa que todo sistema deba duplicar cualquier enlace; el diseño se deriva del análisis de riesgo y continuidad aplicable.

Ante una incidencia, documenta alcance, momento y cambios recientes; comprueba medio y enlace, VLAN, configuración IP, puerta de enlace, ruta de vuelta, resolución DNS y disponibilidad del servicio por su nombre. Compara con una sede que funciona sin compartir datos privados. Un eco ICMP fallido no demuestra por sí solo caída; puede haber filtrado, y un eco correcto no confirma la aplicación. Si la conectividad autorizada funciona pero el destino de DNS es incorrecto, contrasta autoritativo, resolvedor y TTL, incluida la capacidad de refresco del resolvedor y su configuración serve-stale. Verifica tras la intervención desde el servicio, conserva evidencia y deja ruta de retorno.

> ⚠️ **¡Foco Examen!:** QoS prioriza según una política dentro de la capacidad disponible; no aumenta físicamente el enlace. La redundancia no equivale a independencia si los circuitos y la alimentación comparten un único punto de fallo.

## Fuentes primarias
- [Linux Kernel · Puentes Ethernet](https://docs.kernel.org/networking/bridge.html)
- [IETF · CIDR (RFC 4632)](https://www.rfc-editor.org/rfc/rfc4632)
- [IETF · IPv6 (RFC 8200)](https://www.rfc-editor.org/rfc/rfc8200)
- [IETF · DHCP para IPv4 (RFC 2131)](https://www.rfc-editor.org/rfc/rfc2131)
- [IETF · DNS (RFC 1034)](https://www.rfc-editor.org/rfc/rfc1034)
- [IETF · TCP (RFC 9293)](https://www.rfc-editor.org/rfc/rfc9293)
- [IETF · NAT tradicional (RFC 3022)](https://www.rfc-editor.org/rfc/rfc3022)
- [IETF · DiffServ (RFC 2475)](https://www.rfc-editor.org/rfc/rfc2475)
- [Juniper · Transceptores ópticos y alcance](https://www.juniper.net/documentation/us/en/software/junos/interfaces-ethernet-switches/topics/concept/overview-optical-transceivers.html)
- [IETF · Arquitectura de direccionamiento IPv6 (RFC 4291)](https://www.rfc-editor.org/rfc/rfc4291)
- [IETF · /31 punto a punto (RFC 3021)](https://www.rfc-editor.org/rfc/rfc3021)
- [IETF · Neighbor Discovery y anuncios de router (RFC 4861)](https://www.rfc-editor.org/rfc/rfc4861)
- [IETF · SLAAC (RFC 4862)](https://www.rfc-editor.org/rfc/rfc4862)
- [IETF · DHCPv6 (RFC 9915)](https://www.rfc-editor.org/rfc/rfc9915)
- [IETF · DNS serve-stale (RFC 8767)](https://www.rfc-editor.org/rfc/rfc8767)
- [BOE · ENS (RD 311/2022), anexo II op.cont.4](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [Cisco · Infraestructura física, fibra e interferencia](https://www.cisco.com/c/en/us/td/docs/sanity/suman/CPwE-Physical-Infrastructure_Feb2023.html)
