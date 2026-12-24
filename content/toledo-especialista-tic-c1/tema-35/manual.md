# Tema 35 · Redes de área local

Redes de área local. Ethernet, Wi-Fi, VLAN, STP/RSTP, agregación, segmentación, control de acceso, autenticación 802.1X, administración de usuarios y dispositivos y seguridad inalámbrica.

## 1. Ethernet y Wi-Fi

Ethernet (familia **IEEE 802.3**) conmutado suele disponer de enlaces dúplex completo: ambos extremos pueden transmitir y recibir simultáneamente. El switch aprende direcciones MAC por VLAN y reenvía según destino. Wi-Fi (familia **IEEE 802.11**) usa radio y comparte tiempo de canal; alcance, obstáculos, coexistencia, canales, carga y capacidad de dispositivos afectan al rendimiento. Un punto de acceso conecta estaciones inalámbricas a la LAN y puede presentar redes con perfiles distintos. El SSID es un nombre, no una prueba de identidad.

| Aspecto | Ethernet conmutado dúplex completo | Wi-Fi |
|---|---|---|
| Medio | Enlace cableado punto a punto típico | Radio compartida |
| Capacidad | Transmisión y recepción simultáneas | Depende del tiempo de radio disponible, interferencias y capacidades |
| Diagnóstico | Velocidad negociada, errores, enlace | Cobertura, señal, canal, ocupación |

> ⚠️ **¡Foco Examen!:** Un enlace Ethernet dúplex completo no necesita el mecanismo de detección de colisiones del Ethernet compartido histórico. La velocidad nominal de Wi-Fi no es el rendimiento garantizado por estación.

## 2. VLAN, STP/RSTP y agregación

Una **VLAN** separa dominios de difusión. En un puerto de acceso, el tráfico del puesto se asigna habitualmente a una VLAN; los troncales transportan varias mediante etiquetado IEEE 802.1Q según configuración (puede existir tráfico no etiquetado según la política del puerto). Limita las VLAN autorizadas en cada enlace y separa el acceso de gestión. Para comunicar VLAN se necesita routing; aplica control de acceso entre ellas si el servicio lo requiere. Un diseño defectuoso o una política permisiva pueden frustrar la separación esperada.

STP elige una raíz y una topología lógica sin bucles, dejando ciertos caminos redundantes sin reenvío. RSTP acelera la transición en condiciones apropiadas, pero no garantiza recuperación instantánea. Revisa qué camino lleva tráfico y prueba una conmutación planificada. Una agregación reúne enlaces compatibles; LACP negocia sus miembros en el marco de IEEE 802.1AX. Los flujos suelen distribuirse según un hash; dos enlaces de **1 Gbit/s** no garantizan **2 Gbit/s** para un solo flujo.

| Mecanismo | Finalidad | Referencia |
|---|---|---|
| VLAN | Clasificación y separación lógica en capa 2 | IEEE 802.1Q-2022 |
| STP / RSTP | Prevenir bucles; RSTP busca convergencia más rápida | IEEE 802.1Q-2022 (802.1w es antecedente histórico de RSTP) |
| LACP | Negociar la pertenencia de enlaces a una agregación | IEEE 802.1AX-2020 |

> ⚠️ **¡Foco Examen!:** RSTP y LACP no son intercambiables. Un agregado incrementa la capacidad potencial del conjunto de flujos, no necesariamente el caudal de cada flujo. Una VLAN tampoco equivale a una regla de autorización.

## 3. Segmentación y acceso

Distingue red de personal, invitados, dispositivos específicos y administración. Concede solo los flujos necesarios entre ellas y verifica rutas de acceso permitidas y denegadas. Aplica identidades y permisos individualizados y registra altas, cambios y bajas. Mantén inventario de equipos, propietarios, firmware, perfiles y fecha de revisión. Si un dispositivo imprescindible no soporta 802.1X, documenta una excepción acotada: segmento restringido, servicios concretos, responsable y caducidad; no le concedas acceso general por identificar su dirección MAC.

### Aplicación al ENS

El **Real Decreto 311/2022, de 3 de mayo**, anexo II, medida **mp.com.4**, dispone la separación de flujos según la necesidad de acceso de los equipos y, cuando se utilicen comunicaciones inalámbricas, su ubicación en un segmento separado. Su aplicación depende de la categoría del sistema:

| Categoría | Aplicación de mp.com.4 |
|---|---|
| **BÁSICA** | No aplica esta medida |
| **MEDIA** | Medida base + uno de los refuerzos R1, R2 o R3 |
| **ALTA** | Medida base + R2 o R3, y además R4 |

- **R1:** segmentación lógica básica mediante VLAN; contempla al menos usuarios, servicios y administración.
- **R2:** segmentación mediante VPN.
- **R3:** separación con medios físicos distintos.
- **R4:** controles de entrada de usuarios y de flujos de información en la interconexión, con aseguramiento, mantenimiento y monitorización del punto.

La categoría se determina para el sistema; no se presume por tratarse de una biblioteca municipal. No aplicar esta medida en categoría BÁSICA no elimina otros requisitos ENS que resulten aplicables.

### Identidad y control del acceso

| Papel | Responsabilidad |
|---|---|
| **Suplicante** | Terminal que solicita acceso y presenta su identidad |
| **Autenticador** | Switch o punto de acceso que controla el puerto y hace cumplir la decisión de acceso |
| **Servidor de autenticación** | Verifica las credenciales y decide conforme a política |

En **IEEE 802.1X-2020**, EAPOL transporta EAP entre suplicante y autenticador; en la arquitectura con servidor externo se emplea frecuentemente RADIUS entre autenticador y servidor, sin que RADIUS sea el único mecanismo posible. EAP es un marco para métodos de autenticación. EAP-TLS utiliza certificados; en autenticación mutua se comprueba la confianza del servidor además de la identidad del cliente. El RFC 9190, apartado 5.4, exige en **EAP-TLS con TLS 1.3** comprobar el estado de revocación de los certificados de las cadenas, salvo el ancla de confianza. Mantén certificados y configuración gestionados, con renovación, revocación y baja; comprueba el rechazo de credenciales retiradas y, cuando proceda, la terminación de sesiones activas. Autenticar no equivale a autorizar toda la red.

> ⚠️ **¡Foco Examen!:** En ENS, VLAN sola no satisface mp.com.4 para categoría ALTA: R2 o R3 más R4. En 802.1X no confundas EAPOL con RADIUS, ni la verificación de identidad con el permiso efectivo de acceso.

## 4. Seguridad inalámbrica y operación

Selecciona un perfil empresarial compatible y aprobado (por ejemplo, WPA3-Enterprise donde se cumplan los requisitos y exista soporte); aplica validación del servidor, firmware mantenido, gestión aislada y red de invitados separada. Trata los perfiles heredados como excepciones revisables en vez de admitir por defecto métodos obsoletos. Ocultar el SSID, compartir una clave de personal o filtrar solo por MAC no aporta el control individual de un despliegue empresarial.

Cuando falla el acceso de un cliente, documenta el alcance, cambios recientes y registros del autenticador y el servidor. Verifica reloj, vigencia de credenciales, confianza y perfil, y comprueba la política que se aplicó. Si autentica pero no llega al servicio, separa configuración IP, red asignada y filtrado; si la queja es de rendimiento, mide señal, tiempo de canal, interferencias y tráfico. Comprueba el resultado desde un equipo autorizado y no rebajes controles para silenciar un error.

> ⚠️ **¡Foco Examen!:** Ante un fallo tras renovar un certificado, examina registros, reloj, vigencia y cadena de confianza antes de alterar la política. No desactives la validación del servidor para conseguir que conecte.

## Fuentes primarias y documentación técnica

- [IEEE · 802.3 Ethernet](https://www.ieee802.org/3/)
- [IEEE · 802.11 WLAN](https://www.ieee802.org/11/)
- [IEEE · 802.1Q-2022, bridges y redes puenteadas](https://1.ieee802.org/maintenance/p802-1q-rev/)
- [IEEE · 802.1AX-2020, agregación](https://1.ieee802.org/tsn/802-1ax-rev/)
- [IEEE · 802.1X-2020, control de acceso](https://1.ieee802.org/security/802-1x/)
- [BOE · Real Decreto 311/2022, anexo II, mp.com.4](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [Linux Kernel · Puentes Ethernet, VLAN y STP](https://docs.kernel.org/networking/bridge.html)
- [Linux Kernel · Bonding y 802.3ad](https://docs.kernel.org/networking/bonding.html)
- [IETF · EAP-TLS con TLS 1.3 (RFC 9190)](https://www.rfc-editor.org/rfc/rfc9190)
- [NIST · Seguridad de redes inalámbricas (SP 800-153, febrero de 2012; guía de ciclo de vida WLAN, no especificación WPA3)](https://csrc.nist.gov/pubs/sp/800/153/final)
- [IETF · EAP (RFC 3748)](https://www.rfc-editor.org/rfc/rfc3748)
- [IEEE · 802.1w, antecedente histórico de RSTP](https://www.ieee802.org/1/pages/802.1w.html)
