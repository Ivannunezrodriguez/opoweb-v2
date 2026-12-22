# Tema 35 · Redes de área local

Redes de área local. Ethernet, Wi-Fi, VLAN, STP/RSTP, agregación, segmentación, control de acceso, autenticación 802.1X, administración de usuarios y dispositivos y seguridad inalámbrica.

## 1. Ethernet y Wi-Fi
Ethernet conmutado suele disponer de enlaces dúplex completo: ambos extremos pueden transmitir y recibir simultáneamente. El switch aprende direcciones MAC por VLAN y reenvía según destino. Wi-Fi usa radio y comparte tiempo de canal; alcance, obstáculos, coexistencia, canales, carga y capacidad de dispositivos afectan al rendimiento. Un punto de acceso conecta estaciones inalámbricas a la LAN y puede presentar redes con perfiles distintos. El SSID es un nombre, no una prueba de identidad. Valora cobertura y capacidad donde se usa el servicio: la tasa nominal no representa el rendimiento real de cada estación.

## 2. VLAN, STP/RSTP y agregación
Una VLAN separa dominios de difusión. En un puerto de acceso, el tráfico del puesto se asigna habitualmente a una VLAN; los troncales transportan varias con etiquetado IEEE 802.1Q, según su configuración. Limita las VLAN autorizadas en cada enlace y separa el acceso de gestión. Para comunicar VLAN se necesita routing; aplica control de acceso entre ellas si el servicio lo requiere. Un diseño defectuoso o una política permisiva pueden frustrar la separación esperada.

STP elige una raíz y una topología lógica sin bucles, dejando ciertos caminos redundantes sin reenvío. RSTP acelera la transición en condiciones apropiadas, pero no garantiza recuperación instantánea. Revisa qué camino lleva tráfico y prueba una conmutación planificada. Una agregación reúne enlaces compatibles; LACP negocia sus miembros en el marco de IEEE 802.1AX. Los flujos suelen distribuirse según un hash; dos enlaces de 1 Gbit/s no garantizan 2 Gbit/s para un solo flujo. Agregar enlaces y usar árbol de expansión resuelven problemas distintos.

## 3. Segmentación y acceso
Distingue red de personal, invitados, dispositivos específicos y administración. Concede solo los flujos necesarios entre ellas y verifica rutas de acceso permitidas y denegadas. Aplica identidades y permisos individualizados y registra altas, cambios y bajas. Mantén inventario de equipos, propietarios, firmware, perfiles y fecha de revisión. Si un dispositivo imprescindible no soporta 802.1X, documenta una excepción acotada: segmento restringido, servicios concretos, responsable y caducidad; no le concedas acceso general por identificar su dirección MAC.

En 802.1X, el **suplicante** solicita acceso, el **autenticador** controla el puerto (switch o punto de acceso) y el **servidor de autenticación** verifica la identidad según la política, frecuentemente con RADIUS como protocolo entre autenticador y servidor. EAP es un marco para métodos de autenticación; EAP-TLS valida identidades mediante certificados. En autenticación mutua se comprueba la confianza del servidor además de la identidad del cliente. Mantén certificados y configuración gestionados, con renovación, revocación y baja. Autenticar no equivale a autorizar toda la red.

## 4. Seguridad inalámbrica y operación
Selecciona un perfil empresarial compatible y aprobado (por ejemplo, WPA3-Enterprise donde se cumplan los requisitos y exista soporte); aplica validación del servidor, firmware mantenido, gestión aislada y red de invitados separada. Trata los perfiles heredados como excepciones revisables en vez de admitir por defecto métodos obsoletos. Ocultar el SSID, compartir una clave de personal o filtrar solo por MAC no aporta el control individual de un despliegue empresarial.

Cuando falla el acceso de un cliente, documenta el alcance, cambios recientes y registros del autenticador y el servidor. Verifica reloj, vigencia de credenciales, confianza y perfil, y comprueba la política que se aplicó. Si autentica pero no llega al servicio, separa configuración IP, red asignada y filtrado; si la queja es de rendimiento, mide señal, tiempo de canal, interferencias y tráfico. Comprueba el resultado desde un equipo autorizado y no rebajes controles para silenciar un error.

## Fuentes primarias
- [Linux Kernel · Puentes Ethernet, VLAN y STP](https://docs.kernel.org/networking/bridge.html)
- [Linux Kernel · Bonding y 802.3ad](https://docs.kernel.org/networking/bonding.html)
- [IETF · EAP-TLS (RFC 9190)](https://www.rfc-editor.org/rfc/rfc9190)
- [NIST · Seguridad de redes inalámbricas (SP 800-153)](https://csrc.nist.gov/pubs/sp/800/153/final)
- [IETF · EAP (RFC 3748)](https://www.rfc-editor.org/rfc/rfc3748)
- [IEEE · Rapid Spanning Tree](https://www.ieee802.org/1/pages/802.1w.html)
