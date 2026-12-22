# Tema 34 · Redes de comunicaciones

Redes de comunicaciones. Medios, arquitecturas, direccionamiento, routing y switching. TCP/IP, IPv4/IPv6, DNS, DHCP, NAT, QoS, conectividad, redundancia y resolución de incidencias.

## 1. Medios, arquitecturas y capas
El cobre de pares trenzados es habitual en puestos; la fibra enlaza armarios o edificios cuando el alcance, aislamiento o interferencia justifica su uso; la radio aporta movilidad y exige validar cobertura, capacidad y condiciones del canal. No elijas distancias sin consultar el estándar, medio, óptica y equipo concretos. Distingue LAN y WAN, topología física y lógica, y diseños centralizados o redundantes. En TCP/IP se suelen distinguir enlace, internet, transporte y aplicación. Usa las capas para separar causas: un enlace activo no demuestra un servicio operativo.

## 2. Ethernet, redes lógicas y rutas
Un switch aprende MAC de origen por puerto y VLAN y reenvía según la MAC de destino. Una VLAN separa dominios de difusión Ethernet; un enlace troncal puede transportar varias VLAN etiquetadas. Para alcanzar otra red IP hace falta enrutamiento y una ruta de retorno válida. Un equipo multicapa puede cumplir ambas funciones. No deduzcas que una VLAN reemplaza los controles de acceso. Evita bucles en topologías redundantes mediante mecanismos de control de capa 2.

IPv4 usa 32 bits. En CIDR, /26 deja seis bits para el host: bloques de 64 direcciones. En 192.0.2.77/26, red 192.0.2.64, broadcast 192.0.2.127 y rango ordinario de hosts .65–.126. No extrapoles esa resta de dos direcciones a todos los tipos de prefijo, como /31 punto a punto. Un router usa la coincidencia de prefijo más larga entre rutas disponibles; la ruta por defecto es la menos específica. IPv6 usa 128 bits, no tiene broadcast y los routers no fragmentan paquetes en tránsito. Usa descubrimiento de vecinos en IPv6; aprende a distinguir SLAAC y DHCPv6. La ruta por defecto IPv6 se anuncia normalmente con Router Advertisement, no copiando sin más el esquema DHCP de IPv4.

## 3. Transporte, nombres y traducción
TCP ofrece un flujo de bytes ordenado y fiable mientras funciona la conexión; la aplicación define las fronteras de sus mensajes. UDP transporta datagramas sin garantizar entrega u orden. El transporte no asegura por sí solo confidencialidad ni tiempos de respuesta. DHCP para IPv4 concede configuración (dirección, máscara, router, DNS). DNS relaciona nombres y registros como A y AAAA; una caché puede conservar una respuesta positiva hasta el TTL. Diferencia servidor autoritativo y resolvedor y verifica cómo llega el cliente al servicio.

NAT modifica direcciones; NAPT (PAT) también puede traducir puertos, permitiendo compartir dirección pública. Registra dependencias y efecto sobre la conectividad. Traducir no equivale por sí solo a autorizar ni sustituye reglas de filtrado.

## 4. QoS, redundancia y resolución de incidencias
QoS clasifica tráfico y aplica plan de colas, prioridad o límites según la capacidad. Verifica latencia, variación temporal, pérdida y saturación por clase. No añade capacidad ni garantiza que cada red externa aplique la misma política. Diversifica circuitos y alimentación cuando el riesgo lo requiera y acredita recuperación con pruebas planificadas. Dos enlaces por el mismo conducto comparten un riesgo físico.

Ante una incidencia, documenta alcance, momento y cambios recientes; comprueba medio y enlace, VLAN, configuración IP, puerta de enlace, ruta de vuelta, resolución DNS y disponibilidad del servicio por su nombre. Compara con una sede que funciona sin compartir datos privados. Un eco ICMP fallido no demuestra por sí solo caída; puede haber filtrado, y un eco correcto no confirma la aplicación. Si la conectividad autorizada funciona pero el destino de DNS es incorrecto, contrasta autoritativo, resolvedor y TTL. Verifica tras la intervención desde el servicio, conserva evidencia y deja ruta de retorno.

## Fuentes primarias
- [Linux Kernel · Puentes Ethernet](https://docs.kernel.org/networking/bridge.html)
- [IETF · CIDR (RFC 4632)](https://www.rfc-editor.org/rfc/rfc4632)
- [IETF · IPv6 (RFC 8200)](https://www.rfc-editor.org/rfc/rfc8200)
- [IETF · DHCP para IPv4 (RFC 2131)](https://www.rfc-editor.org/rfc/rfc2131)
- [IETF · DNS (RFC 1034)](https://www.rfc-editor.org/rfc/rfc1034)
- [IETF · TCP (RFC 9293)](https://www.rfc-editor.org/rfc/rfc9293)
- [IETF · NAT tradicional (RFC 3022)](https://www.rfc-editor.org/rfc/rfc3022)
- [IETF · DiffServ (RFC 2475)](https://www.rfc-editor.org/rfc/rfc2475)
- [Juniper · Transceptores ópticos y alcance](https://www.juniper.net/documentation/us/en/hardware/lwc-hardware-guide/lwc/topics/topic-map/lwc-cable-transceiver-planning.html)
- [IETF · Arquitectura de direccionamiento IPv6 (RFC 4291)](https://www.rfc-editor.org/rfc/rfc4291)
