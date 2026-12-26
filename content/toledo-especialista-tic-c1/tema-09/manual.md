# Tema 9 · Protección de datos personales
Cotejo focal 26/12/2026. Reutiliza el [Tema 9 de La Puebla](https://ivannunezrodriguez.github.io/opoweb-v2/index.html#la-puebla-auxiliar-administrativo-2026/tema-9) como base jurídica. Este complemento aplica RGPD y LO 3/2018 al diseño, operación y auditoría de sistemas municipales.
## Principios y licitud
RGPD arts. 4–6: dato personal identifica o permite identificar persona física; seudonimización separa identificador de información adicional protegida, no anonimiza automáticamente. Principios: licitud, lealtad y transparencia; finalidad delimitada; minimización; exactitud; conservación limitada; integridad y confidencialidad; obligación de demostrar cumplimiento. Las **seis bases del art. 6.1** son consentimiento, ejecución de contrato o medidas precontractuales a petición del interesado, obligación legal, protección de intereses vitales, misión de interés público o ejercicio de poderes públicos e interés legítimo sujeto a ponderación. En el ayuntamiento conviene distinguir obligación legal y misión de interés público/poderes públicos conforme norma aplicable (LO 3/2018 art. 8), no pedir consentimiento por defecto en trámite obligatorio. Interés legítimo no aplica a autoridades públicas cuando desempeñan funciones. Art. 9 categorías especiales (salud, origen racial/étnico, orientación, etc.): prohibición general con excepciones tasadas, además de base de licitud. LO 3/2018 art. 9: el solo consentimiento no basta cuando la finalidad principal sea identificar ideología, afiliación sindical, religión, orientación sexual, creencias u origen racial o étnico; las excepciones del art. 9.2.g), h) e i) del RGPD fundadas en Derecho español requieren norma con rango de ley. Art. 10 condenas/infracciones: garantías específicas.

> ⚠️ **¡Foco Examen!:** La seudonimización permite volver a atribuir datos mediante información adicional. Sigue siendo aplicable el RGPD.

## Derechos y roles
RGPD 12–22: información, acceso, rectificación, supresión, limitación, portabilidad, oposición y garantías frente a decisiones exclusivamente automatizadas que produzcan efectos jurídicos o similares significativos. Art. 22: como regla general, no someter a decisiones exclusivamente automatizadas con esos efectos; excepciones de contrato necesario, habilitación legal con salvaguardas o consentimiento explícito. Para contrato/consentimiento, al menos intervención humana, expresar el punto de vista e impugnar; categorías especiales solo en los supuestos del art. 22.4 y con garantías. La supresión admite límites por obligación legal o ejercicio de potestad pública; portabilidad en automatizados basados en consentimiento/contrato, datos facilitados, sin lesión de terceros; no para misión pública. Plazo general **un mes**, ampliable dos con razón informada dentro del primero. Responsable determina fines/medios; encargado trata por cuenta y conforme instrucciones, contrato/acto jurídico art. 28; corresponsabilidad si se determinan conjuntamente. **Delegado de protección de datos** en autoridad pública (salvo tribunales en función jurisdiccional), asesora y supervisa con independencia, no sustituye responsable.

> ⚠️ **¡Foco Examen!:** El responsable determina fines y medios. El encargado trata los datos por cuenta del responsable.

## Responsabilidad proactiva y seguridad
Arts. 24–25 y 30: medidas organizativas/documentales, registro de actividades (art. 30.5 excepciones limitadas; no se presume exención por tener menos de 250 personas), privacidad desde diseño y por defecto (cantidad, extensión, conservación, accesibilidad). En TIC: separar entornos, datos sintéticos, control de acceso por funciones/objeto, trazabilidad sin datos excesivos, cifrado cuando proceda y gestión de conservación. Art. 32: seleccionar medidas según riesgo de derechos y libertades, estado de técnica, costes, contexto y fines; se contempla seudonimización/cifrado, confidencialidad/integridad/disponibilidad/resiliencia, recuperación y verificación periódica. Distinto del análisis de riesgo de seguridad ENS, aunque pueden compartir evidencia.

> ⚠️ **¡Foco Examen!:** La privacidad por defecto exige limitar también el acceso a los datos, incluso cuando la aplicación admita permisos más amplios.

## Evaluación de impacto y respuesta a brechas
Art. 35: evaluación previa si probable alto riesgo (evaluación sistemática y exhaustiva automatizada de aspectos personales en la que se basen decisiones con efectos jurídicos o significativos, tratamiento a gran escala de categorías especiales/condenas, observación sistemática a gran escala de acceso público); describir operaciones, necesidad/proporcionalidad, riesgo, medidas y garantías. Si sigue alto riesgo no mitigado, consulta previa art. 36. 
Arts. 33–34: brecha implica destrucción, pérdida, alteración, divulgación o acceso no autorizado a datos personales; no cualquier incidente técnico. Encargado comunica al responsable sin dilación. Responsable documenta todas, notifica autoridad sin dilación y si posible en **72 horas** desde constancia, salvo improbable riesgo; si demora motiva y puede aportar por fases. Comunicación a afectados sin dilación si probable alto riesgo salvo excepciones art. 34.3; distinguir notificación y comunicación. Contener, limitar daño, asegurar evidencia, valorar riesgo y registrar decisiones, no publicar datos personales en informes.

> ⚠️ **¡Foco Examen!:** El plazo de **72 horas** se refiere a la notificación a la autoridad, si procede y de ser posible. El alto riesgo activa otra obligación frente a los afectados, con las excepciones del artículo 34.

## Marco español
LO 3/2018 complementa RGPD, deber confidencialidad, tratamiento por obligación legal/interés público, derechos digitales, DPD y régimen específico para ciertas entidades públicas art. 77; no implica inmunidad frente a medidas correctoras. Respetar reglas de archivo/publicación y derechos. No confundir transparencia con acceso indiscriminado.

### Qué debe poder demostrar un ayuntamiento

- **Inventario público.** El registro de actividades describe el tratamiento. La entidad local publica electrónicamente un inventario con la información del art. 30 RGPD y su base legal. Por ejemplo, identifica la finalidad de gestionar ayudas y las categorías de datos, sin mostrar las solicitudes individuales. [LO 3/2018, arts. 31 y 77.1.c](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a3-3).
- **Bloqueo.** Cuando proceda la rectificación o supresión, el responsable debe bloquear los datos, con las salvedades del art. 32.5. Impide incluso su visualización ordinaria. Solo quedan disponibles para jueces y tribunales, Ministerio Fiscal o administraciones competentes a efectos de exigir posibles responsabilidades durante su plazo de prescripción. Después procede destruirlos. [Art. 32 LO 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a3-4).
- **Responsabilidad.** Ante una infracción de los arts. 72 a 74, la autoridad competente declara la infracción de la entidad local y establece, en su caso, medidas para que cese la conducta o se corrijan sus efectos. Se excluye la multa administrativa del art. 58.2.i RGPD en este régimen. No extiendas automáticamente esa exclusión a un contratista privado. [Art. 77 LO 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673#a7-9).

> ⚠️ **¡Foco Examen!:** Si preguntan por el artículo 32, identifica primero la norma. En el RGPD regula la seguridad del tratamiento. En la LO 3/2018 regula el bloqueo.

## Brecha de datos

| Destinatario | Regla del RGPD |
|---|---|
| Responsable | El encargado le avisa sin dilación indebida desde que conoce la brecha. El encargado no dispone de un plazo propio de 72 horas. |
| **Autoridad de control competente** | El responsable notifica sin dilación indebida y, de ser posible, dentro de **72 horas** desde que tenga constancia, salvo que sea improbable el riesgo. |
| Personas afectadas | Comunicación sin dilación indebida si es probable el alto riesgo, con las excepciones del artículo 34.3. |

> ⚠️ **¡Foco Examen!:** La designación de un delegado de protección de datos no traslada a este la responsabilidad del tratamiento.

### Cómo redactar la respuesta al incidente

1. **Documenta incluso si no notificas.** Registra hechos, efectos, medidas correctivas y por qué consideras improbable el riesgo, si esa es tu conclusión. Guarda también el momento de constancia.
2. **Autoridad de control.** Describe la naturaleza de la brecha y, cuando sea posible, las categorías y cifras aproximadas de personas y registros afectados. Añade el contacto del DPD u otro punto de información, las posibles consecuencias y las medidas adoptadas o propuestas para remediar y mitigar. Si no dispones de todo a la vez, completa gradualmente sin dilación indebida.
3. **Personas afectadas.** Explica en lenguaje claro la naturaleza de la brecha e incluye como mínimo el contacto, las posibles consecuencias y las medidas. No basta con reenviar un informe técnico.

| Excepción del art. 34.3 RGPD | Qué debe acreditarse |
|---|---|
| Protección previa | Medidas apropiadas realmente aplicadas a los datos afectados, en particular las que los vuelvan ininteligibles para terceros sin autorización. Cifrar el disco no protege un fichero que el enlace entrega en claro. |
| Medidas posteriores | Garantizan que ya no sea probable que se materialice el alto riesgo. Retirar el enlace no borra las copias ya descargadas. |
| Esfuerzo desproporcionado | Se sustituye el aviso individual por comunicación pública o medida semejante igualmente efectiva. No permite guardar silencio. |

> ⚠️ **¡Foco Examen!:** Estas excepciones afectan al aviso a las personas. Evalúa por separado la notificación a la autoridad y documenta siempre la brecha.

## Fuentes
- [BOE · RGPD, arts. 33 a 36](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807)
- [EUR-Lex RGPD (UE) 2016/679](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32016R0679)
- [BOE LO 3/2018](https://www.boe.es/buscar/act.php?id=BOE-A-2018-16673)
- [AEPD · Notificación de brechas de datos](https://www.aepd.es/derechos-y-deberes/cumple-tus-deberes/medidas-de-cumplimiento/brechas-de-datos-personales-notificacion)
