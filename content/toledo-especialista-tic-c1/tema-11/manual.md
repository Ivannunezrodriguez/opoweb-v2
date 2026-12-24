# Tema 11 · Esquema Nacional de Seguridad
Cotejo focal 22/12/2026. RD 311/2022 sustituyó RD 3/2010. Complemento a protección de datos (T9), administración electrónica (T10) y redes/seguridad del bloque T34–40. El ENS protege información y servicios en sector público y sistemas de proveedores privados comprendidos por la prestación contractual de funciones públicas (art. 2); no confundir ENI.
## Principios y organización
Arts. 5–11: seguridad integral (personas, técnica, organización y normas), enfoque de riesgo continuo, prevención/detección/respuesta/conservación, defensa en capas, vigilancia continua, reevaluación y responsabilidad diferenciada. Política de seguridad formal y roles: responsable información determina requisitos de información; responsable servicio requisitos del servicio; responsable seguridad decide controles; responsable sistema desarrolla, opera y mantiene según funciones y separación legal (art. 13.2–3): seguridad y sistema deben ser distintos y sin dependencia jerárquica; si faltan recursos de forma justificada, excepción con medidas compensatorias. En servicios externalizados, salvo causa documentada, proveedor designa POC de seguridad vinculado a su responsable de seguridad; responsabilidad última permanece en entidad pública (art. 13.5). Art. 12–27: requisitos mínimos: organización, riesgo, personal/profesionalidad, acceso e instalaciones, contratación segura, mínimo privilegio, integridad/actualización, protección almacenada y en tránsito, interconexión, registro/detección, incidentes, continuidad y mejora continua. Formación, inventario, permisos, cambio controlado y revisión de registros.

> ⚠️ **¡Foco Examen!:** El responsable del servicio fija sus requisitos. El responsable de seguridad determina las decisiones necesarias para satisfacerlos.

## Categoría y riesgo
Anexo I: dimensiones disponibilidad D, autenticidad A, integridad I, confidencialidad C, trazabilidad T, niveles bajo/medio/alto según impacto de pérdida. Categoría alta si alguna dimensión alta; media si alguna media y ninguna alta; básica si alguna baja y ninguna superior. Cuando hay varias informaciones o servicios, tomar máximo en cada dimensión; no promediar ni elevar automáticamente las dimensiones restantes. La valoración corresponde a responsables de información/servicio y la categoría al **responsable de seguridad** (art. 41); reevaluarla anualmente o tras modificaciones significativas de los criterios (anexo I). Analizar servicios, información, dependencias, activos, amenazas/vulnerabilidades, impacto/probabilidad, medidas, riesgo residual, aceptación y revisión; no sustituir análisis por etiqueta. Atención a datos personales: aplicar normativa RGPD además de ENS y medidas agravadas si procede.

> ⚠️ **¡Foco Examen!:** Una sola dimensión de nivel alto basta para clasificar el sistema como de categoría ALTA. No se promedian niveles.

## Medidas y evidencias
Anexo II divide marco organizativo (org), marco operacional (op), medidas de protección (mp). Aplicabilidad según categoría/dimensiones y refuerzos. Art. 28: mínimos ampliables según riesgo, formalización en Declaración de Aplicabilidad firmada responsable seguridad, compensatorias solo protección equivalente/superior documentada, correspondencia y aprobación formal. No excluir medidas sin justificación. Controles de acceso mínimo, autenticación, segregación, registro, parches, protección de información, continuidad y copias verificadas; definir alcance y evidencia. Art. 30 perfiles específicos según análisis de riesgo y categoría, consultar guía aplicable.

> ⚠️ **¡Foco Examen!:** Una medida compensatoria exige justificar y documentar que la protección es equivalente o superior.

## Auditoría, conformidad, respuesta y guías
Arts. 31 y 38 + anexo III: auditoría ordinaria al menos cada **dos años**, extraordinaria tras cambio sustancial relevante, que reinicia cómputo bienal; posible ampliación de tres meses por fuerza mayor no imputable (art. 31.1); básica autoevaluación para declaración, media/alta auditoría para certificación. Declaración/certificado no son DoA ni convierten automáticamente a servicios ajenos en conformes. Informe identifica controles, evidencia, deficiencias y corrección; seguridad analiza y eleva conclusiones a sistema, que adopta correcciones; en alta el responsable del sistema puede suspender temporalmente tratamiento, servicio u operación hasta subsanar o mitigar según gravedad (art. 31.5–6). Guías CCN-STIC serie 800: 802 auditoría, 804 implantación, 808 verificación, 809 declaración/certificación y distintivos; actualización 2026 de 802/808/809/825. ITS de auditoría aplicable en marco RD 311/2022, no tomar referencias históricas al RD 3/2010 como normativa vigente.
Incidentes: art. 25, 33–34 y op.exp.7/9: detectar, clasificar/escalar, contener de forma proporcional, preservar registros y evidencia, notificar al CCN los incidentes con impacto significativo (art. 33.2 e ITS BOE-A-2018-5370), coordinar con **CCN-CERT** conforme procedimiento, investigar, recuperar y verificar, informar responsables, prevenir recurrencia y registrar. Cuando afecta a datos personales, evaluar y tramitar obligaciones RGPD de modo adicional.

## Conformidad con el ENS

| Categoría | Vía mínima |
|---|---|
| BÁSICA | Autoevaluación y declaración de conformidad. |
| MEDIA o ALTA | Auditoría para la certificación de conformidad. |

> ⚠️ **¡Foco Examen!:** En categoría BÁSICA basta la autoevaluación para declarar la conformidad. En MEDIA y ALTA se exige auditoría para certificarla.

En op.exp.7 se exige proceso base en todas las categorías, MEDIA añade R1 y R2, ALTA añade R1, R2 y R3; op.exp.9 exige registros de gestión en todas. Para el registro de actividad op.exp.8 los refuerzos dependen del nivel T, no solo de categoría. Las declaraciones y certificaciones se publican en sede/portal (art. 38.2).

## Fuentes
- [BOE RD 311/2022 vigente](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
- [CCN: guías 802, 808, 809 y 825 actualizadas](https://www.ccn-cert.cni.es/es/seguridad-al-dia/novedades-ccn-cert/13155-el-ccn-actualiza-cuatro-guias-ccn-stic-de-su-serie-800-sobre-el-esquema-nacional-de-seguridad.html)
- [ITS auditoría de seguridad (aplicar junto al RD 311/2022)](https://www.boe.es/buscar/act.php?id=BOE-A-2018-4573)
