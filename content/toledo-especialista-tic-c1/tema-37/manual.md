# Tema 37 · Modelos de referencia OSI y TCP/IP

Modelos de referencia OSI y TCP/IP. Capas, protocolos, interfaces, encapsulación, direccionamiento, enrutamiento, puertos y resolución de nombres. Diagnóstico de comunicaciones y análisis de tráfico.

## 1. Capas y servicios

El modelo OSI, recomendación UIT-T X.200 (**julio de 1994**), organiza la comunicación en siete niveles conceptuales. En TCP/IP se agrupan habitualmente enlace, internet, transporte y aplicación; algunos esquemas didácticos separan física y enlace.

| Capa OSI (de abajo arriba) | Función | Agrupación TCP/IP orientativa | Ejemplo |
|---|---|---|---|
| 1. Física | Señales y medio | Enlace | Cable, radio |
| 2. Enlace | Tramas y entrega local | Enlace | Ethernet, MAC |
| 3. Red | Direccionamiento lógico y encaminamiento | Internet | IP |
| 4. Transporte | Comunicación entre procesos | Transporte | TCP, UDP |
| 5. Sesión | Organización del diálogo | Aplicación | Gestión de una sesión |
| 6. Presentación | Representación de datos | Aplicación | Codificación y serialización |
| 7. Aplicación | Servicios de comunicación para aplicaciones | Aplicación | HTTP, DNS |

Esta equivalencia es didáctica, no una clasificación estricta de cualquier tecnología. Un nivel ofrece servicios al superior mediante una interfaz, mientras sus entidades pares siguen un protocolo. La comunicación lógica entre pares se apoya en los servicios inferiores. Una interfaz de servicio no es necesariamente un conector físico.

> ⚠️ **¡Foco Examen!:** OSI tiene **7 capas**; el esquema habitual TCP/IP tiene **4**. Interfaz es el acceso al servicio de una capa adyacente; protocolo son las reglas entre entidades pares. No confundas interfaz lógica con toma física.

## 2. Encapsulación, direccionamiento y rutas

Al transmitir una petición con TCP sobre IP y Ethernet, los datos de aplicación se transportan en segmentos TCP, encapsulados en paquetes IP y tramas Ethernet; el medio transmite señales. En la recepción se procesan y retiran las estructuras de control necesarias para entregar los datos al nivel superior. Algunas funciones tienen sus propias unidades y no siempre hay relación uno a uno entre mensaje, segmento, paquete y trama.

| Nivel | Identificador o unidad | Ámbito |
|---|---|---|
| Aplicación | Datos/mensajes y nombres del servicio | Semántica de la aplicación |
| Transporte | Puertos TCP/UDP; segmentos TCP o datagramas UDP | Extremos de transporte |
| Internet | Dirección IP y paquete IP | Destino de red; selección de ruta |
| Enlace Ethernet | Dirección MAC y trama | Entrega al siguiente vecino |

La dirección de enlace corresponde a la entrega local. La dirección IP identifica la interfaz o destino de red y permite decidir el prefijo y siguiente salto. Un router recibe una trama, realiza el encaminamiento y crea una trama apropiada al siguiente tramo, actualizando también campos IP de tránsito. En ausencia de traducción, el destino IP de la comunicación no se convierte en el del siguiente salto. Repasa el cálculo CIDR y prefijo más específico en T34.

ARP determina la dirección de enlace para una IPv4 vecina, normalmente la del destino local o la puerta de enlace según la ruta. Si no existe una entrada utilizable, una solicitud ARP inicial en Ethernet puede ser difusión (broadcast). La **primera trama de datos que lleva el paquete IPv4**, una vez resuelto el vecino, se dirige a la MAC del siguiente salto. En IPv6, Neighbor Discovery (ND) usa ICMPv6 para descubrir vecinos y routers y mantener información de alcance. No confundir vecino con servidor de nombres.

Ejemplo de documentación (RFC 5737): puesto 192.0.2.10/24, puerta de enlace 192.0.2.1, destino 198.51.100.40. Con ruta por defecto, sin ruta más específica ni NAT, el destino IP permanece 198.51.100.40 y el destino MAC de la primera trama IPv4 es el del router local; si la caché ARP está vacía, antes se resuelve su MAC. No son direcciones para desplegar en redes reales.

> ⚠️ **¡Foco Examen!:** Si preguntan por el primer paquete **IP encapsulado en una trama Ethernet**, su MAC de destino es la del siguiente salto. Si preguntan por la primera trama emitida sin más, podría ser una solicitud ARP broadcast. IP de destino y siguiente salto no son sinónimos.

## 3. Transporte, puertos y nombres

| Característica | TCP (RFC 9293) | UDP (RFC 768) |
|---|---|---|
| Servicio | Flujo fiable de bytes en orden | Datagramas, conserva límites del datagrama |
| Conexión de transporte | Sí | No requiere conexión |
| Entrega y orden | TCP usa mecanismos de secuencia, confirmación y retransmisión, sin prometer éxito si falla la conexión | No garantiza entrega ni orden |
| Delimitación | La aplicación delimita sus propios mensajes | Los mensajes de transporte son datagramas |

Los puertos de transporte distinguen extremos de comunicación; un flujo se puede identificar por protocolo y direcciones/puertos de origen y destino, añadiendo contexto según el sistema. Los registros de IANA establecen convenciones; usar habitualmente el puerto TCP **443** para HTTPS no acredita cifrado, certificado válido ni contenido particular de una captura.

DNS permite consultar nombres y registros como A para IPv4 (RFC 1035) o AAAA para IPv6 (RFC 3596). Un nombre puede resolver a varias direcciones o cambiar con el tiempo. Distingue resolvedor, servidor autoritativo y caché con TTL. Si el nombre responde correctamente no queda probada la disponibilidad de la ruta, del puerto ni de la aplicación.

> ⚠️ **¡Foco Examen!:** TCP no conserva las fronteras de las escrituras de la aplicación. A es IPv4 y AAAA es IPv6. Puerto **443** no demuestra autenticación TLS ni éxito funcional; DNS tampoco garantiza que el servicio responda.

## 4. Diagnóstico de comunicaciones y análisis de tráfico

Parte del síntoma, identifica la población afectada y compara con un caso de referencia. Comprueba medio, enlace y VLAN, dirección IP, prefijo y puerta de enlace; confirma resolución del vecino y rutas. Comprueba el nombre, conexión de transporte y operación de aplicación con instrumentos autorizados.

| Resultado observado | Qué permite concluir | Qué queda por comprobar |
|---|---|---|
| Puerta de enlace responde a eco ICMP | Se completó ese intercambio ICMP | Ruta y retorno al destino, transporte y aplicación |
| DNS devuelve la IP prevista | Se obtuvo una resolución esperada | Conexión al servicio y su identidad |
| Se completa una conexión TCP | Se estableció esa conexión | TLS si procede, autenticación y resultado de negocio |

Un eco ICMP correcto confirma solo su intercambio; fallar puede deberse a política de filtrado. En una aplicación cifrada verifica identidad del servicio sin desactivar controles ni interpretar datos privados sin necesidad.

En un análisis de tráfico autorizado y acotado, registra punto y ventana de observación, filtros, sentido, volumen y pérdidas. Correlaciona tiempos, retransmisiones y mensajes de error con las medidas del servicio. Una retransmisión o una respuesta tardía no prueban por sí solas el origen del problema. Respeta alcance, minimiza contenido, protege la evidencia y comprueba la recuperación por el mismo flujo.

Si la captura o los registros permiten identificar personas, aplica el **Reglamento (UE) 2016/679, arts. 5, 6 y 32**: finalidad determinada, base jurídica adecuada, recogida limitada a lo necesario, conservación justificada y medidas de protección proporcionales al riesgo. Por ejemplo, usar cabeceras o métricas agregadas cuando sean suficientes, restringir acceso y fijar revisión/eliminación conforme a la finalidad. No existe aquí un plazo universal de conservación de capturas ni se presume la categoría ENS del ayuntamiento.

> ⚠️ **¡Foco Examen!:** Ni un ping ni un puerto abierto garantizan que la operación administrativa funcione. Una autorización técnica para capturar no sustituye la base jurídica del tratamiento de datos personales; protege la evidencia y no recopiles más de lo necesario.

## Fuentes primarias

- [UIT-T · X.200 Modelo de referencia OSI (07/1994)](https://www.itu.int/rec/T-REC-X.200-199407-I/es)
- [IETF · Capas de comunicación de Internet (RFC 1122)](https://www.rfc-editor.org/rfc/rfc1122)
- [IETF · TCP (RFC 9293)](https://www.rfc-editor.org/rfc/rfc9293)
- [IETF · UDP (RFC 768)](https://www.rfc-editor.org/rfc/rfc768)
- [IETF · ARP (RFC 826)](https://www.rfc-editor.org/rfc/rfc826)
- [IETF · Neighbor Discovery IPv6 (RFC 4861)](https://www.rfc-editor.org/rfc/rfc4861)
- [IETF · Prefijos IPv4 de documentación (RFC 5737)](https://www.rfc-editor.org/rfc/rfc5737)
- [IANA · Registro de puertos y servicios](https://www.iana.org/assignments/service-names-port-numbers/)
- [IETF · DNS (RFC 1034)](https://www.rfc-editor.org/rfc/rfc1034)
- [IETF · DNS, implementación y registro A (RFC 1035)](https://www.rfc-editor.org/rfc/rfc1035)
- [IETF · Marco de telemetría de redes (RFC 9232)](https://www.rfc-editor.org/rfc/rfc9232)
- [IETF · Extensiones DNS para IPv6 (RFC 3596)](https://www.rfc-editor.org/rfc/rfc3596)
- [DOUE/BOE · Reglamento General de Protección de Datos, arts. 5, 6 y 32](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807)
