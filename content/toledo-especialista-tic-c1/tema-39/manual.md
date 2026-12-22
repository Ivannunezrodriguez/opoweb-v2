# Tema 39 · Ciberseguridad de redes e infraestructuras

Preparación defensiva municipal. Cotejo de fuentes técnicas y ENS a 22/12/2026.

## 1. Segmentación y protección perimetral
El objetivo es reducir la exposición y limitar el alcance de un incidente. Clasifica activos, servicios y datos; separa puestos, invitados, servidores, administración y copias según riesgos. Una VLAN crea separación lógica de capa 2, pero el tráfico entre segmentos requiere políticas de acceso. Documenta flujos mínimos por origen, destino y servicio, responsables y justificación. Un cortafuegos aplica una política de tránsito; uno con estado también tiene en cuenta el contexto de la conexión. La DMZ separa servicios expuestos de redes internas. No presupongas que una DMZ o un filtro por sí solo acredita protección. Revisión periódica de reglas, caducidad de excepciones, registro y verificación controlada de flujos.

## 2. IDS/IPS y detección
Un IDS observa actividad y avisa de posibles anomalías o patrones conocidos. Un IPS puede intervenir para impedir tráfico detectado, conforme a su política y posición. La detección por firmas y la detección de desviaciones respecto al comportamiento esperado son complementarias. Hay falsos positivos (alerta sin incidente real) y falsos negativos (incidente no detectado). Correlaciona señales de red, identidad, equipo y servicio, con reloj sincronizado, contexto y protección de registros. Comprueba el alcance y valida la señal antes de adoptar medidas que puedan interrumpir servicios. El cifrado limita lo que observa un sensor sin acceso autorizado al contenido. NIST SP 800-94 es referencia conceptual de 2007; el borrador de revisión fue retirado, no es una revisión final.

## 3. VPN y acceso remoto
Una VPN puede proteger comunicaciones a través de una red no confiable; IPsec presta servicios de seguridad en capa IP. La VPN entre sedes y el acceso de usuarios remotos tienen objetivos distintos. Complementa el canal con autenticación multifactor adecuada, autorización de mínimo privilegio, equipos gestionados y actualizados, revocación y políticas de sesión. El acceso al túnel no concede acceso a todos los recursos. Protege registros y revisa accesos de terceros, temporales o administrativos.

## 4. Zero Trust y defensa en profundidad
NIST SP 800-207 centra la decisión en identidad, dispositivo, recurso y contexto; no confiere confianza implícita por ubicación en la LAN o propiedad del equipo. Autenticación verifica identidad; autorización decide qué operación se permite. Las políticas deben poder reevaluarse conforme evoluciona el riesgo. Zero Trust complementa segmentación, control perimetral y observación, no es un único producto ni equivale a VPN. Defensa en profundidad significa combinar controles independientes y preparar recuperación.

## 5. Gestión de vulnerabilidades
Inventario de activos y versiones, avisos de fabricantes y evaluación autorizada, análisis de aplicabilidad y riesgo. Priorizar por exposición, impacto en el servicio, criticidad, evidencia de explotación conocida (KEV de CISA) y medidas compensatorias; la puntuación de severidad no basta. Aprobar parche o mitigación, probar compatibilidad y recuperación, desplegar en ventana adecuada y verificar que se ha corregido, documentando excepciones con responsable, vencimiento y seguimiento. El catálogo KEV es una fuente de priorización, no acredita que un equipo municipal concreto esté comprometido.

## 6. Respuesta a incidentes
NIST SP 800-61 rev. 3 (abril 2025) integra respuesta en CSF 2.0 y sustituye rev. 2. Preparación y mejora se conectan con gobernar, identificar y proteger; detectar, responder y recuperar se coordinan según contexto. Registrar alerta, validar alcance y gravedad, activar responsable, preservar evidencia, contener de forma proporcional, remediar y recuperar desde estado confiable, comprobar servicios y documentar lecciones. No borrar registros ni declarar cierre por desaparecer una alarma. El ENS (RD 311/2022, arts. 8–10 y anexo II) vincula prevención, detección, respuesta y conservación, líneas de defensa y vigilancia continua con el riesgo y las medidas aplicables al sistema. La guía NIST no sustituye las obligaciones jurídicas españolas.

## Fuentes primarias
- [NIST SP 800-41 rev. 1 · políticas de cortafuegos](https://csrc.nist.gov/pubs/sp/800/41/r1/final)
- [NIST SP 800-94 · fundamentos IDS/IPS](https://csrc.nist.gov/pubs/sp/800/94/final)
- [NIST SP 800-77 rev. 1 · VPN IPsec](https://csrc.nist.gov/pubs/sp/800/77/r1/final)
- [NIST SP 800-207 · Zero Trust](https://csrc.nist.gov/pubs/sp/800/207/final)
- [NIST SP 800-61 rev. 3 · respuesta a incidentes](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- [CISA · espejo oficial del catálogo KEV](https://cisagov.github.io/kev-data/)
- [BOE · RD 311/2022, ENS](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
