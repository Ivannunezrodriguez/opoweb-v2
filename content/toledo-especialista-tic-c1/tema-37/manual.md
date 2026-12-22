# Tema 37 · Modelos de referencia OSI y TCP/IP

Modelos de referencia OSI y TCP/IP. Capas, protocolos, interfaces, encapsulación, direccionamiento, enrutamiento, puertos y resolución de nombres. Diagnóstico de comunicaciones y análisis de tráfico.

## 1. Capas y servicios
El modelo OSI distingue física (señales y medio), enlace (tramas y comunicación local), red (direccionamiento lógico y encaminamiento), transporte (comunicación entre procesos), sesión (organización del diálogo), presentación (representación de datos) y aplicación (servicios de comunicación para aplicaciones). Son niveles conceptuales, no siete productos que haya que instalar por separado. En TCP/IP se agrupan habitualmente enlace, internet, transporte y aplicación; algunos esquemas didácticos separan física y enlace. No fuerces una correspondencia única entre ambos modelos.

Un nivel ofrece servicios al superior mediante una interfaz, mientras sus entidades pares siguen un protocolo. La comunicación lógica entre pares se apoya en los servicios inferiores. Una interfaz de servicio no es necesariamente un conector físico.

## 2. Encapsulación, direccionamiento y rutas
Al transmitir una petición con TCP sobre IP y Ethernet, los datos de aplicación se transportan en segmentos TCP, encapsulados en paquetes IP y tramas Ethernet; el medio transmite señales. En la recepción se procesan y retiran las estructuras de control necesarias para entregar los datos al nivel superior. Algunas funciones tienen sus propias unidades y no siempre hay relación uno a uno entre mensaje, segmento, paquete y trama.

La dirección de enlace corresponde a la entrega local. La dirección IP identifica la interfaz o destino de red y permite decidir el prefijo y siguiente salto. Un router recibe una trama, realiza el encaminamiento y crea la trama apropiada al siguiente tramo, actualizando también campos IP de tránsito. En ausencia de traducción, el destino IP de la comunicación no se convierte en el del siguiente salto. Repasa el cálculo CIDR y prefijo más específico en T34.

ARP permite determinar la dirección de enlace para una IPv4 vecina, normalmente la del destino local o la puerta de enlace según la ruta. En IPv6, Neighbor Discovery (ND) usa ICMPv6 para descubrir vecinos y routers y mantener información de alcance. No confundir vecino con servidor de nombres.

## 3. Transporte, puertos y nombres
TCP transporta un flujo fiable de bytes en orden mientras funciona la conexión; la aplicación debe definir sus mensajes. UDP trabaja con datagramas y no garantiza entrega ni orden. Los puertos de transporte distinguen extremos de comunicación; un flujo se puede identificar por protocolo y direcciones/puertos de origen y destino, añadiendo contexto según el sistema. Los registros de IANA establecen convenciones; usar habitualmente 443 para HTTPS no acredita cifrado, certificado válido ni contenido particular de una captura.

DNS permite consultar nombres y registros como A para IPv4 o AAAA para IPv6. Un nombre puede resolver a varias direcciones o cambiar con el tiempo. Distingue resolvedor, servidor autoritativo y caché con TTL. Si el nombre responde correctamente no queda probada la disponibilidad de la ruta, del puerto ni de la aplicación.

## 4. Diagnóstico de comunicaciones y análisis de tráfico
Parte del síntoma, identifica la población afectada y compara con un caso de referencia. Comprueba medio, enlace y VLAN, dirección IP, prefijo y puerta de enlace; confirma resolución del vecino y rutas. Comprueba el nombre, conexión de transporte y operación de aplicación con instrumentos autorizados. Un eco ICMP correcto confirma solo su intercambio; fallar puede deberse a política de filtrado. En una aplicación cifrada verifica identidad del servicio sin desactivar controles ni interpretar datos privados sin necesidad.

En un análisis de tráfico autorizado y acotado, registra punto y ventana de observación, filtros, sentido, volumen y pérdidas. Correlaciona tiempos, retransmisiones y mensajes de error con las medidas del servicio. Una retransmisión o una respuesta tardía no prueban por sí solas el origen del problema. Respeta alcance, minimiza contenido, protege la evidencia y comprueba la recuperación por el mismo flujo.

## Fuentes primarias
- [UIT-T · X.200 Modelo de referencia OSI](https://www.itu.int/itu-t/recommendations/rec.aspx?lang=en&rec=2820)
- [IETF · Capas de comunicación de Internet (RFC 1122)](https://www.rfc-editor.org/rfc/rfc1122)
- [IETF · TCP (RFC 9293)](https://www.rfc-editor.org/rfc/rfc9293)
- [IETF · ARP (RFC 826)](https://www.rfc-editor.org/rfc/rfc826)
- [IETF · Neighbor Discovery IPv6 (RFC 4861)](https://www.rfc-editor.org/rfc/rfc4861)
- [IANA · Registro de puertos y servicios](https://www.iana.org/assignments/service-names-port-numbers/)
- [IETF · DNS (RFC 1034)](https://www.rfc-editor.org/rfc/rfc1034)
- [IETF · Marco de telemetría de redes (RFC 9232)](https://www.rfc-editor.org/rfc/rfc9232)
- [IETF · Extensiones DNS para IPv6 (RFC 3596)](https://www.rfc-editor.org/rfc/rfc3596)
