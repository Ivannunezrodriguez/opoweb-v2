# Tema 38 · Redes y servicios de comunicaciones de las Administraciones Públicas

Red SARA, interconexión, servicios comunes, planificación, segmentación, redundancia, monitorización y gestión de redes. Preparación técnica con contraste normativo a 23/12/2026.

## 1. Marco normativo y alcance
El RD 4/2010 (ENI), art. 13, identifica SARA como la red de comunicaciones interadministrativa y prevé su utilización preferente. La conexión de redes o nodos de interoperabilidad favorece prestar e intercambiar servicios entre Administraciones, también en el ámbito europeo. El **art. 14** obliga a aplicar el Plan de direccionamiento e interconexión de redes en la Administración para la interconexión mediante redes de comunicaciones.

> ⚠️ **¡Foco Examen!:** El uso preferente de la red se recoge en el art. 13. El art. 14 regula el direccionamiento. La preferencia del primero no convierte el segundo en una opción.

La Ley 40/2015, art. 155, regula el acceso interadministrativo a datos con condiciones y garantías; la posibilidad técnica de conectarse no proporciona permiso para consultar cualquier información. El art. 156 encuadra ENI y ENS. No confundir la interoperabilidad con la autorización de los tratamientos, ni el ENS con el servicio de transporte.

## 2. Interconexión y agentes de SARA
La Resolución de 19 de julio de 2011 aprueba la NTI de requisitos de conexión. En su esquema distingue el **Punto de Presencia (PdP)** donde hay conexión directa, el **Proveedor de Acceso a SARA (PAS)** y los usuarios finales de la infraestructura. El apartado **II.3.2** asigna las entidades locales al PAS autonómico correspondiente; las condiciones de enlace dependen del proveedor administrativo y deben concretarse con él. El órgano final dirige su solicitud al PAS del que depende (II.4.3). El texto usa denominaciones orgánicas de 2011: la estructura institucional y contactos actuales se consultan en el directorio oficial y no se deducen de esas denominaciones históricas.

Para el PAS, el apartado III contempla un **Área de Conexión (AC)** con zona intermedia (DMZ), controles perimetrales y conexión al resto de la infraestructura; describe servicios telemáticos básicos, entre ellos DNS, SMTP, NTP y proxy. El esquema facilita separar flujos internos y externos. Es una arquitectura normativa, no una descripción inventada de cada circuito o configuración actualmente desplegada.

## 3. Servicios comunes e interoperabilidad
Red SARA facilita el acceso a servicios compartidos entre organismos. La descripción funcional del PAe recoge, entre otros, verificación de identidad y residencia, validación de firma electrónica (@firma), registro y catálogos. El Sistema de Información Administrativa (SIA) mantiene información de procedimientos y servicios de organismos participantes. Una plataforma común realiza una función específica; la red facilita comunicación con ella. Antes de integrar un sistema, verifica el catálogo actual, requisitos de alta, interfaces y permisos específicos del servicio, no solo el acceso al segmento de red.

## 4. Planificación, segmentación y continuidad
Incluye inventario de activos y enlaces, responsables, dependencias de servicio, capacidad, plan IP coordinado, clasificación de segmentos, flujos autorizados y criterios de aceptación. Mantén separación entre administración técnica, puestos, servicios e interconexión. Acredita los controles de acceso por identidad y servicio. Evita trasladar datos personales a registros operativos cuando no se necesitan.

La redundancia debe cubrir los riesgos identificados: operador y conductos, equipos, alimentación y dependencias de DNS o autenticación pueden compartir fallo. Prueba conmutación planificada, comprueba los servicios prioritarios y documenta los tiempos. El ENS (RD 311/2022, especialmente art. 10 y anexo II) aporta el marco de vigilancia y medidas de protección según riesgos y categoría del sistema; no se presume conformidad por estar conectado a SARA.

### Qué determina la medida exigible

La tabla del **anexo II del ENS** distingue el nivel de una dimensión concreta de la categoría global del sistema. Para resolver un supuesto, identifica primero qué columna decide la aplicación.

| Medida | Criterio | Aplicación según la tabla |
| --- | --- | --- |
| Análisis de impacto (op.cont.1) | Disponibilidad D | Nivel MEDIO o ALTO |
| Plan, pruebas periódicas y medios alternativos (op.cont.2 a 4) | Disponibilidad D | Nivel ALTO |
| Separación de flujos (mp.com.4) | Categoría | MEDIA o ALTA, con refuerzos distintos |
| Detección, métricas y vigilancia (op.mon.1 a 3) | Categoría | Todas, con los refuerzos que correspondan |

**Ejemplo.** Si la categoría es ALTA por otra dimensión y D es MEDIO, corresponde analizar el impacto. La categoría por sí sola no activa op.cont.2 a 4. Sí determina los refuerzos de separación de flujos y monitorización. Un análisis de riesgos puede justificar medidas adicionales.

> ⚠️ **¡Foco Examen!:** Dos contratos pueden depender del mismo conducto. Justifica qué fallo común evitas y cómo comprobarás el trámite tras conmutar. Conectarse a SARA no fija por sí solo el nivel D ni obliga universalmente a contratar dos circuitos.

## 5. Operación y monitorización
Mide disponibilidad del circuito y del trámite, calidad y uso, cambios, errores y saturación. Relaciona alertas con servicios y responsables. Ante una incidencia, acota alcance, verifica primero señales locales y de acceso y escala al PAS o responsable de la plataforma, según evidencia. Mitiga conforme al procedimiento, confirma servicio desde el usuario autorizado y documenta causa cuando se acredite, tiempos, cambios y mejoras. Proteger las comunicaciones e investigar incidentes no autoriza la recopilación indiscriminada de datos. Revisa T34–T37 para los fundamentos de routing, segmentación y observación.

## Fuentes primarias
- [BOE · ENI, artículo 14, plan de direccionamiento](https://www.boe.es/buscar/act.php?id=BOE-A-2010-1331#a14)
- [BOE · RD 4/2010, Esquema Nacional de Interoperabilidad, arts. 13–14](https://www.boe.es/buscar/act.php?id=BOE-A-2010-1331#a13)
- [BOE · NTI Requisitos de conexión a la red de comunicaciones, 19/07/2011](https://www.boe.es/buscar/act.php?id=BOE-A-2011-13173)
- [BOE · Ley 40/2015, art. 155](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566#a155)
- [PAe · Red SARA, descripción funcional y servicios comunes](https://administracionelectronica.gob.es/ctt/redsara/infoadicional)
- [BOE · RD 311/2022, ENS, principios y medidas](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [PAe · Red SARA](https://administracionelectronica.gob.es/ctt/redsara)
- [PAe · Sistema de Información Administrativa](https://administracionelectronica.gob.es/ctt/sia)
