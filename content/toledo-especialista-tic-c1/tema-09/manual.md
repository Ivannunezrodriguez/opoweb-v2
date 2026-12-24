# Tema 9 · Protección de datos personales
Cotejo focal 22/12/2026. Reutiliza el [Tema 9 de La Puebla](https://ivannunezrodriguez.github.io/opoweb-v2/index.html#la-puebla-auxiliar-administrativo-2026/tema-9) como base jurídica. Este complemento aplica RGPD y LO 3/2018 al diseño, operación y auditoría de sistemas municipales.
## Principios y licitud
RGPD arts. 4–6: dato personal identifica o permite identificar persona física; pseudonimización separa identificador de información adicional protegida, no anonimiza automáticamente. Principios: licitud, lealtad y transparencia; finalidad delimitada; minimización; exactitud; conservación limitada; integridad y confidencialidad; obligación de demostrar cumplimiento. Seis bases del art. 6; distinguir obligación legal y misión de interés público/poderes públicos conforme norma aplicable (LO 3/2018 art. 8), no pedir consentimiento por defecto en trámite obligatorio. Interés legítimo no aplica a autoridades públicas cuando desempeñan funciones. Art. 9 categorías especiales (salud, origen racial/étnico, orientación, etc.): prohibición general con excepciones tasadas, además de base de licitud. LO 3/2018 art. 9: el solo consentimiento no basta cuando la finalidad principal sea identificar ideología, afiliación sindical, religión, orientación sexual, creencias u origen racial o étnico; las excepciones del art. 9.2.g), h) e i) del RGPD fundadas en Derecho español requieren norma con rango de ley. Art. 10 condenas/infracciones: garantías específicas.

> ⚠️ **¡Foco Examen!:** La seudonimización permite volver a atribuir datos mediante información adicional. Sigue siendo aplicable el RGPD.

## Derechos y roles
RGPD 12–22: información, acceso, rectificación, supresión, limitación, portabilidad, oposición y garantías frente a decisiones exclusivamente automatizadas que produzcan efectos jurídicos o similares significativos. Art. 22: como regla general, no someter a decisiones exclusivamente automatizadas con esos efectos; excepciones de contrato necesario, habilitación legal con salvaguardas o consentimiento explícito. Para contrato/consentimiento, al menos intervención humana, expresar el punto de vista e impugnar; categorías especiales solo en los supuestos del art. 22.4 y con garantías. La supresión admite límites por obligación legal o ejercicio de potestad pública; portabilidad en automatizados basados en consentimiento/contrato, datos facilitados, sin lesión de terceros; no para misión pública. Plazo general **un mes**, ampliable dos con razón informada dentro del primero. Responsable determina fines/medios; encargado trata por cuenta y conforme instrucciones, contrato/acto jurídico art. 28; corresponsabilidad si se determinan conjuntamente. **Delegado de protección de datos** en autoridad pública (salvo tribunales en función jurisdiccional), asesora y supervisa con independencia, no sustituye responsable.

> ⚠️ **¡Foco Examen!:** El responsable determina fines y medios. El encargado trata los datos por cuenta del responsable.

## Responsabilidad proactiva y seguridad
Arts. 24–25 y 30: medidas organizativas/documentales, registro de actividades (art. 30.5 excepciones limitadas; no se presume exención por tener menos de 250 personas), privacidad desde diseño y por defecto (cantidad, extensión, conservación, accesibilidad). En TIC: separar entornos, datos sintéticos, control de acceso por funciones/objeto, trazabilidad sin datos excesivos, cifrado cuando proceda y gestión de conservación. Art. 32: seleccionar medidas según riesgo de derechos y libertades, estado de técnica, costes, contexto y fines; se contempla pseudonimización/cifrado, confidencialidad/integridad/disponibilidad/resiliencia, recuperación y verificación periódica. Distinto del análisis de riesgo de seguridad ENS, aunque pueden compartir evidencia.

> ⚠️ **¡Foco Examen!:** La privacidad por defecto exige limitar también el acceso a los datos, incluso cuando la aplicación admita permisos más amplios.

## Evaluación de impacto y respuesta a brechas
Art. 35: evaluación previa si probable alto riesgo (evaluación sistemática y exhaustiva automatizada de aspectos personales en la que se basen decisiones con efectos jurídicos o significativos, tratamiento a gran escala de categorías especiales/condenas, observación sistemática a gran escala de acceso público); describir operaciones, necesidad/proporcionalidad, riesgo, medidas y garantías. Si sigue alto riesgo no mitigado, consulta previa art. 36. 
Arts. 33–34: brecha implica destrucción, pérdida, alteración, divulgación o acceso no autorizado a datos personales; no cualquier incidente técnico. Encargado comunica al responsable sin dilación. Responsable documenta todas, notifica autoridad sin dilación y si posible en **72 horas** desde constancia, salvo improbable riesgo; si demora motiva y puede aportar por fases. Comunicación a afectados sin dilación si probable alto riesgo salvo excepciones art. 34.3; distinguir notificación y comunicación. Contener, limitar daño, asegurar evidencia, valorar riesgo y registrar decisiones, no publicar datos personales en informes.

> ⚠️ **¡Foco Examen!:** El plazo de **72 horas** se refiere a la notificación a la autoridad, si procede y de ser posible. El alto riesgo activa otra obligación frente a los afectados, con las excepciones del artículo 34.

## Marco español
LO 3/2018 complementa RGPD, deber confidencialidad, tratamiento por obligación legal/interés público, derechos digitales, DPD y régimen específico para ciertas entidades públicas art. 77; no implica inmunidad frente a medidas correctoras. Respetar reglas de archivo/publicación y derechos. No confundir transparencia con acceso indiscriminado.

## Brecha de datos

| Destinatario | Regla del RGPD |
|---|---|
| **Autoridad de control competente** | El responsable notifica sin dilación indebida y, de ser posible, dentro de **72 horas** desde que tenga constancia, salvo que sea improbable el riesgo. |
| Personas afectadas | Comunicación sin dilación indebida si es probable el alto riesgo, con las excepciones del artículo 34.3. |

> ⚠️ **¡Foco Examen!:** La designación de un delegado de protección de datos no traslada a este la responsabilidad del tratamiento.

## Fuentes
- [EUR-Lex RGPD (UE) 2016/679](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32016R0679)
- [BOE LO 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [AEPD · Notificación de brechas de datos](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales-notificacion)
