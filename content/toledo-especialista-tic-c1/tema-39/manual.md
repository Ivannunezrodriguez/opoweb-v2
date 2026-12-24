# Tema 39 · Ciberseguridad de redes e infraestructuras

Ciberseguridad de redes e infraestructuras. Segmentación, firewalls, IDS/IPS, VPN, acceso remoto, protección perimetral, Zero Trust, gestión de vulnerabilidades, detección de amenazas y respuesta a incidentes.

Preparación defensiva municipal. Cotejo focal de fuentes técnicas y ENS a **24/12/2026**.

## 1. Segmentación y protección perimetral
El objetivo es reducir la exposición y limitar el alcance de un incidente. Clasifica activos, servicios y datos; separa puestos, invitados, servidores, administración y copias según riesgos. Una VLAN crea separación lógica de capa 2, pero el tráfico entre segmentos requiere políticas de acceso. Documenta flujos mínimos por origen, destino y servicio, responsables y justificación. Un cortafuegos aplica una política de tránsito; uno con estado también tiene en cuenta el contexto de la conexión. La DMZ separa servicios expuestos de redes internas. No presupongas que una DMZ o un filtro por sí solo acredita protección. Revisión periódica de reglas, caducidad de excepciones, registro y verificación controlada de flujos.

| Control | Función | No garantiza por sí solo |
|---|---|---|
| VLAN | Separación lógica de enlace | Filtrado de tráfico enrutado |
| Cortafuegos con estado | Decisión según política y contexto de conexión | Permisos dentro de la aplicación |
| DMZ | Aislar servicios expuestos | Ausencia de incidentes |


> ⚠️ **¡Foco Examen!:** Una VLAN no autoriza el tránsito entre zonas. Un cortafuegos con estado sigue conexiones; una DMZ no equivale a confianza plena.

## 2. IDS/IPS y detección
Un IDS observa actividad y avisa de posibles anomalías o patrones conocidos. Un IPS puede intervenir para impedir tráfico detectado, conforme a su política y posición. La detección por firmas y la detección de desviaciones respecto al comportamiento esperado son complementarias. Hay **falsos positivos** (actividad benigna clasificada erróneamente como maliciosa) y **falsos negativos** (actividad maliciosa no detectada). Diferencia el resultado de clasificación de la gravedad o el impacto del incidente. Correlaciona señales de red, identidad, equipo y servicio, con reloj sincronizado, contexto y protección de registros. Comprueba el alcance y valida la señal antes de adoptar medidas que puedan interrumpir servicios. El cifrado limita lo que observa un sensor sin acceso autorizado al contenido. NIST SP 800-94 es referencia conceptual final de **2007**; el borrador de revisión de 2012 se retiró en **2022**, no constituye revisión final.

| Situación validada | Alerta | Sin alerta |
|---|---|---|
| Amenaza real | Verdadero positivo | Falso negativo |
| Actividad benigna | Falso positivo | Verdadero negativo |


> ⚠️ **¡Foco Examen!:** IDS detecta y alerta; IPS puede intervenir según configuración. Una alerta que clasifica erróneamente actividad benigna como maliciosa es un falso positivo, no un falso negativo.

## 3. VPN y acceso remoto
Una VPN puede proteger comunicaciones a través de una red no confiable; IPsec presta servicios de seguridad en capa IP. La VPN entre sedes y el acceso de usuarios remotos tienen objetivos distintos. Complementa el canal con autenticación multifactor adecuada, autorización de mínimo privilegio, equipos gestionados y actualizados, revocación y políticas de sesión. El acceso al túnel no concede acceso a todos los recursos. Protege registros y revisa accesos de terceros, temporales o administrativos.


> ⚠️ **¡Foco Examen!:** Una VPN brinda protección al canal según su configuración; no sustituye MFA, control de recursos ni protección de los extremos.

## 4. Zero Trust y defensa en profundidad
NIST SP 800-207 centra la decisión en identidad, dispositivo, recurso y contexto; no confiere confianza implícita por ubicación en la LAN o propiedad del equipo. Autenticación verifica identidad; autorización decide qué operación se permite. Las políticas deben poder reevaluarse conforme evoluciona el riesgo. Zero Trust complementa segmentación, control perimetral y observación, no es un único producto ni equivale a VPN. Defensa en profundidad significa combinar controles complementarios e independientes cuando sea posible, y preparar recuperación.

| Concepto | Pregunta que responde |
|---|---|
| VPN | ¿Cómo se protege la comunicación? |
| Autenticación | ¿Quién o qué solicita acceso? |
| Autorización | ¿A qué recurso y operación tiene permiso? |
| Zero Trust | ¿Se cumplen las condiciones de acceso al recurso sin confiar implícitamente en ubicación o propiedad? |


> ⚠️ **¡Foco Examen!:** Estar dentro del edificio, usar la LAN o tener un dispositivo municipal no otorga por sí solo confianza ni permiso sobre recursos.

## 5. Gestión de vulnerabilidades
Inventario de activos y versiones, avisos de fabricantes y evaluación autorizada, análisis de aplicabilidad y riesgo. Priorizar por exposición, impacto en el servicio, criticidad, evidencia de explotación conocida (KEV de CISA) y medidas compensatorias; la puntuación de severidad no basta. Aprobar parche o mitigación, probar compatibilidad y recuperación, desplegar en ventana adecuada y verificar que se ha corregido, documentando excepciones con responsable, vencimiento y seguimiento. El catálogo KEV (Known Exploited Vulnerabilities) recoge vulnerabilidades identificadas por CVE con explotación conocida, no una lista de productos o equipos comprometidos. Sirve para priorizar; comprueba versión, exposición y riesgo local. Los vencimientos de las directivas federales de CISA no se trasladan automáticamente a un ayuntamiento español.


> ⚠️ **¡Foco Examen!:** Una CVE incluida en KEV no demuestra compromiso local; tampoco la mayor puntuación de severidad determina por sí sola la prioridad. Valora aplicabilidad, criticidad y evidencia de explotación.

## 6. Respuesta a incidentes
NIST SP 800-61 rev. 3 (abril 2025) integra respuesta en CSF 2.0 y sustituye rev. 2. Preparación y mejora se conectan con gobernar, identificar y proteger; detectar, responder y recuperar se coordinan según contexto. Registrar alerta, validar alcance y gravedad, activar responsable, preservar evidencia, contener de forma proporcional, remediar y recuperar desde estado confiable, comprobar servicios y documentar lecciones. No borrar registros ni declarar cierre por desaparecer una alarma. El ENS (RD 311/2022, arts. 8–10 y anexo II) vincula prevención, detección, respuesta y conservación, líneas de defensa y vigilancia continua con el riesgo y las medidas aplicables al sistema. La guía NIST no sustituye las obligaciones jurídicas españolas.

### Gestión, registro y notificación en el ámbito público

El **Real Decreto 311/2022, de 3 de mayo**, art. 25, exige procedimientos de gestión de incidentes según art. 33 e ITS aplicable. La medida **op.exp.7** del anexo II (gestión) y **op.exp.9** (registro de actuación y evidencias) se aplican en todas las categorías, con refuerzos distintos de gestión.

| Situación | Actuación exigible o criterio |
|---|---|
| Incidente ENS | Gestionar y registrar conforme a **op.exp.7 y op.exp.9**: reportes, actuaciones, evidencias pertinentes y mejora. |
| Impacto significativo en seguridad del sistema público | Notificar al **CCN** conforme al art. 33.2 y a la ITS de **13 de abril de 2018**; evaluar también impacto potencial **ALTO, MUY ALTO o CRÍTICO** (apartado IV.3, notificación al producirse). |
| Brecha de datos personales (RGPD, art. 33) | El **responsable del tratamiento** notifica a la **autoridad de control competente** sin demora indebida y, si es posible, como máximo **72 horas** desde que tiene constancia, salvo que sea improbable un riesgo para derechos y libertades. Justifica retrasos; documenta toda brecha. El encargado informa al responsable sin dilación indebida. |
| Brecha con probable alto riesgo (RGPD, art. 34) | El **responsable del tratamiento** comunica a los **interesados** sin demora indebida, salvo excepciones del art. 34.3 (protección eficaz aplicada, medidas posteriores que eliminen la probabilidad de alto riesgo o esfuerzo desproporcionado con comunicación pública equivalente). |

Son evaluaciones distintas y pueden concurrir; no se presume brecha de datos ni impacto significativo solo por una alerta del sensor. Conserva evidencias y activa los responsables conforme al procedimiento, sin esperar al cierre de la investigación cuando proceda notificar. Repasa el detalle de protección de datos en T9.


> ⚠️ **¡Foco Examen!:** No confundir la notificación ENS al CCN con la del RGPD a la autoridad de control. Las **72 horas** del art. 33 se cuentan desde la constancia de la brecha por el responsable y están condicionadas al riesgo; no son un plazo general de todos los incidentes ni de comunicación a los interesados.

## Fuentes primarias
- [NIST SP 800-41 rev. 1 · políticas de cortafuegos](https://csrc.nist.gov/pubs/sp/800/41/r1/final)
- [NIST SP 800-94 · fundamentos IDS/IPS](https://csrc.nist.gov/pubs/sp/800/94/final)
- [NIST SP 800-77 rev. 1 · VPN IPsec](https://csrc.nist.gov/pubs/sp/800/77/r1/final)
- [NIST SP 800-207 · Zero Trust](https://csrc.nist.gov/pubs/sp/800/207/final)
- [NIST SP 800-61 rev. 3 · respuesta a incidentes](https://csrc.nist.gov/pubs/sp/800/61/r3/final)
- [CISA · espejo oficial del catálogo KEV](https://cisagov.github.io/kev-data/)
- [BOE · RD 311/2022, ENS](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [NIST · glosario de falso positivo](https://csrc.nist.gov/glossary/term/false_positive)
- [CISA · repositorio oficial de datos KEV](https://github.com/cisagov/kev-data)
- [BOE · ITS de Notificación de Incidentes de Seguridad](https://www.boe.es/buscar/act.php?id=BOE-A-2018-5370)
- [DOUE/BOE · RGPD arts. 33–34](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807)
