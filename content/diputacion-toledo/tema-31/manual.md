# Tema 31 · Servicios electrónicos de confianza, firma y certificados electrónicos

## Epígrafe oficial

**Ley 6/2020, de 11 de noviembre, reguladora de determinados aspectos de los servicios electrónicos de confianza. Firma electrónica y certificados electrónicos. Usos del certificado electrónico en la administración electrónica. Tipos y soportes. Autoridades certificadoras y servicios que prestan.**

**Estado editorial:** `AUDITADO_EIDAS_2`

## 1. Marco normativo vigente

La materia se regula principalmente por:

| Norma | Función |
|---|---|
| Reglamento (UE) nº 910/2014, eIDAS | Marco europeo de identificación electrónica y servicios de confianza |
| Reglamento (UE) 2024/1183, eIDAS 2 | Amplía eIDAS y crea el marco europeo de identidad digital |
| Ley 6/2020, de 11 de noviembre | Regula determinados aspectos nacionales de los servicios electrónicos de confianza |
| Ley 39/2015, de 1 de octubre | Identificación y firma ante las Administraciones Públicas |
| Real Decreto 203/2021, de 30 de marzo | Funcionamiento electrónico del sector público |

La Ley 6/2020 entró en vigor el **13 de noviembre de 2020**. No sustituye al Reglamento eIDAS: lo complementa en el ordenamiento español.

El Reglamento (UE) 2024/1183, publicado el **30 de abril de 2024**, modifica eIDAS y amplía el catálogo de servicios de confianza. El texto consolidado del Reglamento 910/2014 incorpora esta reforma desde el **18 de octubre de 2024**.

## 2. Concepto de servicio de confianza

Un servicio de confianza es un servicio electrónico, normalmente prestado a cambio de remuneración, que realiza alguna de las funciones reconocidas por eIDAS.

Tras eIDAS 2, el catálogo comprende:

- expedición y validación de certificados de firma, sello, autenticación web y otros servicios;
- creación y validación de firmas y sellos electrónicos;
- conservación de firmas, sellos y certificados;
- gestión de dispositivos remotos de creación de firma o sello;
- expedición y validación de declaraciones electrónicas de atributos;
- creación y validación de sellos de tiempo;
- entrega electrónica certificada y validación de sus evidencias;
- archivo electrónico de datos y documentos;
- registro de datos en libros mayores electrónicos.

> ⚠️ **¡Foco Examen!:** eIDAS 2 no elimina los servicios anteriores; añade nuevos servicios y amplía algunos ya existentes.

## 3. Servicios cualificados y no cualificados

| Clase | Caracterización |
|---|---|
| Servicio no cualificado | Cumple requisitos generales, pero no posee estatus cualificado |
| Servicio cualificado | Prestado por un prestador cualificado y reconocido como tal en la Lista de confianza |

La condición de cualificado no depende de la denominación comercial. Debe constar en la **Lista de confianza** correspondiente.

## 4. Firma electrónica

La firma electrónica son datos electrónicos anejos o asociados lógicamente a otros datos electrónicos utilizados por el firmante para firmar.

### Tipos

| Tipo | Requisitos esenciales | Efecto |
|---|---|---|
| Simple | Datos electrónicos usados para firmar | No puede rechazarse solo por ser electrónica |
| Avanzada | Vinculación única, identificación, control exclusivo y detección de cambios | Mayor garantía técnica |
| Cualificada | Firma avanzada, certificado cualificado y dispositivo cualificado | Equivale jurídicamente a la firma manuscrita |

La firma avanzada debe:

- estar vinculada al firmante de manera única;
- permitir su identificación;
- crearse con datos bajo su control exclusivo y alto nivel de confianza;
- quedar vinculada a los datos de modo que cualquier cambio posterior sea detectable.

### 4.1. Diferenciar eficacia probatoria de equivalencia a firma manuscrita

El **artículo 25.1 eIDAS** impide negar efectos jurídicos y admisibilidad como prueba a una firma electrónica únicamente por su formato electrónico o por no cumplir los requisitos de firma cualificada. Pero el **artículo 25.2** reserva el efecto legal **equivalente a firma manuscrita** a la **firma electrónica cualificada**.

> ⚠️ **¡Foco Examen!:** Una firma no cualificada puede tener efectos jurídicos y valor probatorio; no adquiere por ello la equivalencia automática con la manuscrita.

## 5. Sello electrónico

El sello electrónico se asocia normalmente a una **persona jurídica** y permite acreditar origen e integridad de los datos.

No debe confundirse con la firma:

- firma: vinculada a persona física firmante;
- sello: vinculado normalmente a persona jurídica u órgano;
- certificado: vincula identidad y datos de validación, pero no es por sí mismo una firma o sello.

## 6. Certificados electrónicos

Un certificado electrónico es una declaración electrónica que vincula datos de validación de firma o sello con una persona física o jurídica y confirma determinados atributos.

### Certificados principales

| Certificado | Titular habitual | Uso |
|---|---|---|
| Firma electrónica | Persona física | Firmar documentos y actuaciones |
| Sello electrónico | Persona jurídica | Garantizar origen e integridad |
| Autenticación de sitio web | Titular del sitio | Acreditar identidad del sitio y conexión segura |

Un certificado cualificado debe ser expedido por un prestador cualificado y cumplir los requisitos del Reglamento eIDAS.

### 6.1. Identidad, representación y comprobación (arts. 6–8)

| Titular | Identificación |
|---|---|
| Persona física | Nombre, apellidos e identificador legal, o pseudónimo expresamente identificado como tal |
| Persona jurídica | Denominación social y NIF o identificador registral equivalente |
| Representante | Identidad del representado, acreditación documental de facultades y datos registrales cuando sean obligatorios |

La comprobación ordinaria de identidad exige personación; se admite la legitimación notarial de la firma de la solicitud y métodos remotos con seguridad equivalente conforme a la regulación aplicable. Se comprueban también los atributos profesionales y las facultades de representación. Puede dispensarse la nueva comprobación de circunstancias permanentes acreditadas en una relación previa cuando concurran los requisitos del art. 7.6 y hayan pasado **menos de 5 años** desde la identificación.

El pseudónimo no exime al prestador de comprobar y documentar la identidad real, que deberá facilitar a las autoridades competentes en los casos del art. 8.

> ⚠️ **¡Foco Examen!:** Menos de **5 años** desde la identificación previa no equivale al máximo de vigencia de un certificado cualificado.

## 7. Vigencia, suspensión y revocación

La eficacia de un certificado depende de:

- periodo de validez;
- ausencia de suspensión;
- ausencia de revocación;
- disponibilidad de información actualizada sobre su estado.

La revocación extingue su validez desde el momento legalmente previsto. Un certificado caducado, suspendido o revocado no debe utilizarse como vigente.

### 7.1. Duración, revocación y suspensión: números de examen

| Concepto | Regla | Norma |
|---|---|---|
| Certificado **cualificado** | Vigencia no superior a **5 años** | **Ley 6/2020, art. 4.2** |
| Revocación | **Extingue la vigencia** | **Arts. 4 y 5.1** |
| Suspensión | Solo cuando concurra una causa legal y la **declaración de prácticas la prevea** | **Art. 5.2** |

> ⚠️ **¡Foco Examen!:** El máximo de **5 años** no es una duración universal obligatoria. La suspensión solo procede bajo las condiciones legales y de la declaración de prácticas.

### 7.2. Causas y comunicación (art. 5)

| Revocación | Suspensión (si está prevista en la declaración de prácticas) |
|---|---|
| Solicitud autorizada; compromiso de claves o uso indebido; orden judicial o administrativa; fallecimiento y demás cambios personales o jurídicos previstos por la ley; fin de representación; cese del prestador sin transferencia; datos falsos o alterados; criptografía insegura; otras causas lícitas previstas. | Solicitud autorizada, orden judicial o administrativa, inseguridad criptográfica; también duda sobre compromiso de claves o falsedad/alteración de datos. |

El representante y el representado deben solicitar la revocación al modificarse o extinguirse la representación. El prestador comunica al titular el motivo y el momento de pérdida de eficacia, antes o al mismo tiempo que actualiza el servicio de consulta, mediante un medio que permita acreditar recepción cuando sea factible.

> ⚠️ **¡Foco Examen!:** No todas las causas de revocación permiten suspender; la suspensión requiere previsión en la declaración de prácticas.

Si vence el plazo de suspensión sin que el prestador la levante, el certificado pierde definitivamente su vigencia (art. 5.3).

## 8. Prestadores y supervisión

El prestador de servicios de confianza puede ser persona física o jurídica. Debe adoptar medidas técnicas y organizativas adecuadas, entre ellas:

- seguridad de sistemas y procesos;
- personal cualificado;
- conservación de información relevante;
- continuidad y cese ordenado;
- comunicación de incidentes;
- garantía financiera cuando proceda.

La supervisión estatal corresponde al órgano competente de la Administración General del Estado. La **Lista de confianza** identifica prestadores cualificados, servicios reconocidos y estado de cada servicio.

### 8.1. Obligaciones cuantificables del prestador cualificado

Según el **artículo 9.3 de Ley 6/2020**:

- Conservación de información relativa a los servicios durante **15 años** desde extinción del certificado o finalización del servicio (**9.3.a**).
- Seguro de responsabilidad civil por al menos **1.500.000 €**, más **500.000 €** por cada tipo adicional de servicio cualificado, **excepto prestadores del sector público** (**9.3.b**).
- Preaviso del cese de actividad de un prestador cualificado a clientes y órgano supervisor con al menos **2 meses** de antelación (**9.3.c**).

> ⚠️ **¡Foco Examen!:** Los **15 años** son del **artículo 9.3.a**, **no del 11.3.a**. La cifra de **1,5 millones de euros** corresponde al seguro, no al valor del certificado.

### 8.2. Inicio, supervisión y plazos nacionales

| Actuación | Regla | Ley 6/2020 |
|---|---|---|
| Prestador no cualificado | Sin verificación previa; comunicar inicio, cambios y cese en **3 meses** | Art. 12 |
| Verificación previa de cualificación | Resolver y notificar en **6 meses**; silencio desestimatorio | Art. 16.2 |
| Informe de actividad del cualificado | Hasta el **1 de febrero** de cada año, referido al año anterior | Art. 17.3 |

> ⚠️ **¡Foco Examen!:** No confundir la comunicación de actividad del no cualificado con la verificación previa del cualificado.

### 8.3. Obligaciones adicionales y control

El art. 9 exige información veraz, protección de las claves y consulta pública del estado de los certificados expedidos. La custodia de datos de creación por el prestador solo se admite cuando los gestiona en nombre del titular con las garantías legales. El art. 13.3 establece un máximo de **1 mes** para ampliar la información del incidente tras su notificación y, si se ha resuelto, tras su resolución. Retirar la cualificación de la lista de confianza es independiente de sancionar (art. 16.3).

> ⚠️ **¡Foco Examen!:** La retirada de cualificación no equivale a una multa administrativa.

## 9. Nuevos servicios de eIDAS 2

### 9.1. Gestión remota de dispositivos cualificados

La gestión de dispositivos remotos de creación de firma o sello pasa a reconocerse expresamente como servicio de confianza. Permite operar claves en infraestructura remota segura manteniendo las garantías de control, autenticación y protección exigidas.

El soporte remoto no convierte automáticamente una firma en cualificada: también deben concurrir certificado cualificado y dispositivo cualificado.

### 9.2. Declaraciones electrónicas de atributos

Permiten acreditar electrónicamente atributos como:

- titulación;
- representación;
- condición profesional;
- edad;
- licencia o habilitación;
- pertenencia a una organización.

Pueden ser cualificadas cuando las expide un prestador cualificado conforme a eIDAS. No sustituyen necesariamente al documento de identidad; acreditan atributos concretos.

### 9.3. Archivo electrónico

El archivo electrónico comprende recepción, almacenamiento, recuperación y eliminación de datos o documentos electrónicos para garantizar:

- durabilidad y legibilidad;
- integridad;
- confidencialidad;
- prueba del origen durante el periodo de conservación.

Los servicios cualificados de archivo electrónico disfrutan de una presunción reforzada de integridad y origen durante el periodo de conservación.

### 9.4. Libros mayores electrónicos

Un libro mayor electrónico es una secuencia de registros electrónicos que garantiza integridad y orden cronológico.

Los registros contenidos en un libro mayor electrónico cualificado gozan de presunción de:

- orden cronológico secuencial único y exacto;
- integridad de los datos.

Puede utilizar tecnologías centralizadas o distribuidas; eIDAS mantiene neutralidad tecnológica.

### 9.5. Validación como servicio autónomo

La reforma reconoce expresamente la validación de certificados, firmas, sellos, sellos de tiempo, entregas certificadas y declaraciones de atributos como servicios de confianza diferenciados.

## 10. Cartera Europea de Identidad Digital

La reforma eIDAS 2 crea el marco de la **Cartera Europea de Identidad Digital**.

Permite a personas físicas y jurídicas:

- identificarse electrónicamente;
- almacenar y presentar datos de identidad;
- compartir atributos de forma selectiva;
- firmar electrónicamente;
- acceder a servicios públicos y privados transfronterizos.

La cartera debe permitir al usuario controlar qué datos comparte. No debe confundirse con un simple certificado software: es un instrumento europeo de identidad y atributos con funciones más amplias.

## 11. Identificación y firma en la Ley 39/2015

La Ley 39/2015 distingue identificación y firma.

### Identificación

Las Administraciones verifican la identidad mediante sistemas admitidos, entre ellos:

- certificados cualificados de firma;
- certificados cualificados de sello;
- sistemas de clave concertada u otros con registro previo.

### Firma obligatoria

Con carácter general, se exige firma para:

- formular solicitudes;
- presentar declaraciones responsables o comunicaciones;
- interponer recursos;
- desistir de acciones;
- renunciar a derechos.

> ⚠️ **¡Foco Examen!:** identificarse no equivale siempre a firmar.

## 12. Actuación administrativa automatizada

La actuación automatizada se realiza íntegramente por medios electrónicos dentro de un procedimiento, sin intervención directa de empleado público. Deben designarse previamente los órganos técnicos competentes y el responsable a efectos de impugnación (art. 41 de la Ley 40/2015).

El art. 42 contempla dos sistemas: sello electrónico basado en certificado reconocido o cualificado y código seguro de verificación (CSV), comprobable en sede electrónica. La firma personal del titular del órgano o empleado se regula separadamente en el art. 43.

> ⚠️ **¡Foco Examen!:** La firma personal del empleado no es uno de los dos sistemas enumerados en el art. 42.

| Sistema | Uso habitual |
|---|---|
| Firma del empleado público | Actuación personal del funcionario |
| Sello de órgano | Actuación automatizada o institucional |
| Código seguro de verificación | Contraste en sede electrónica |

## 13. Soportes de certificados y claves

| Soporte | Características |
|---|---|
| Tarjeta criptográfica | Chip físico, como el DNI electrónico |
| Token USB | Custodia claves y ejecuta operaciones criptográficas |
| Certificado software | Instalado en navegador o almacén del sistema |
| Dispositivo remoto o nube | Claves gestionadas en infraestructura segura |
| Dispositivo móvil | Aplicación, elemento seguro o firma remota |

La seguridad depende de la protección de la clave privada, autenticación y control exclusivo. El soporte no determina por sí solo el nivel jurídico de la firma.

## 14. Autoridades certificadoras y servicios

La expresión tradicional «autoridad certificadora» corresponde hoy a los prestadores de servicios de confianza que expiden certificados o prestan servicios relacionados.

Pueden ofrecer:

- expedición y renovación de certificados;
- identificación del solicitante;
- consulta, suspensión y revocación;
- validación de firma y sello;
- sellado de tiempo;
- entrega electrónica certificada;
- conservación y archivo electrónico;
- autenticación de sitios web;
- declaraciones de atributos;
- gestión remota de dispositivos;
- libros mayores electrónicos.

## 15. Responsabilidad y cese

Los prestadores responden por daños causados intencionadamente o por negligencia en el incumplimiento de sus obligaciones. En caso de cese deben:

- comunicarlo a usuarios y autoridad competente;
- asegurar conservación de datos relevantes;
- transferir servicios o registros cuando proceda;
- mantener accesible la información sobre certificados revocados o expirados.

### 15.0. Responsabilidad y límites (arts. 10–11)

El prestador mantiene frente a terceros la responsabilidad por las funciones delegadas, incluida la comprobación de identidad.

Los límites legales de responsabilidad incluyen información incorrecta que no pudo detectarse con diligencia, falta de comunicación de cambios, custodia negligente de claves, omisión de solicitud de suspensión o revocación cuando exista duda sobre su confidencialidad, utilización tras caducidad o notificación de pérdida de vigencia, negligencia del destinatario y datos acreditados mediante documentos oficiales o públicos conforme al art. 11.

> ⚠️ **¡Foco Examen!:** Delegar la identificación no libera al prestador de responsabilidad frente a terceros.

### 15.1. Régimen sancionador nacional (arts. 19, 19 bis y 20)

| Infracción | Multa |
|---|---:|
| Leve | Hasta **50.000 €** |
| Grave | **50.001–150.000 €** |
| Muy grave | **150.001–300.000 €** |

Duración máxima del procedimiento: **9 meses** desde la incoación; simplificado: **3 meses**. En infracciones leves o graves, el órgano competente puede optar por apercibimiento y exigir medidas correctoras en el plazo que determine, conforme al art. 19 bis. Su incumplimiento da lugar a la apertura del procedimiento correspondiente.

> ⚠️ **¡Foco Examen!:** El apercibimiento previo del art. 19 bis no se contempla para infracciones muy graves.

## 16. Tabla final de examen

| Concepto | Regla |
|---|---|
| Ley 6/2020 | Entró en vigor el 13 de noviembre de 2020 |
| eIDAS 2 | Reglamento (UE) 2024/1183 |
| Firma equivalente a manuscrita | Firma electrónica cualificada |
| Titular típico de firma | Persona física |
| Titular típico de sello | Persona jurídica |
| Lista de confianza | Identifica prestadores y servicios cualificados |
| Archivo cualificado | Presunción de integridad y origen |
| Libro mayor cualificado | Presunción de orden cronológico e integridad |
| Declaración de atributos | Acredita atributos concretos |
| Cartera europea | Identidad, atributos y acceso transfronterizo |
| Identificación | No siempre exige firma |
| CSV | Permite contraste en sede electrónica |

## 17. Esquema final

```text
SERVICIOS DE CONFIANZA
├─ Firma y sello
├─ Certificados y validación
├─ Sello de tiempo
├─ Entrega electrónica certificada
├─ Autenticación web
├─ Conservación
├─ Gestión remota de dispositivos
├─ Declaraciones de atributos
├─ Archivo electrónico
└─ Libros mayores electrónicos

ADMINISTRACIÓN ELECTRÓNICA
├─ Identificación
├─ Firma
├─ Sello de órgano
├─ CSV
└─ Actuación automatizada
```

> ⚠️ **¡Foco Examen!:** las confusiones más frecuentes son equiparar identificación y firma, confundir certificado con firma, atribuir a toda firma electrónica el efecto de la manuscrita y olvidar los nuevos servicios incorporados por eIDAS 2.

## 18. Cuadro de revisión normativa — **29/10/2026**

| Dato de examen | Regla | Referencia |
|---|---|---|
| Firma electrónica **cualificada** | Efecto jurídico equivalente a firma **manuscrita** | **eIDAS art. 25.2** |
| Firma **avanzada** | Vinculación única, identificación, control exclusivo con alta confianza y detección de cambios | **eIDAS art. 26** |
| Certificado **cualificado** | Vigencia máxima de **5 años** | **Ley 6/2020 art. 4.2** |
| Conservación por prestador cualificado | **15 años** desde extinción del certificado o fin del servicio | **Ley 6/2020 art. 9.3.a** |
| Revocación del certificado | **Extingue** la vigencia | **Ley 6/2020 arts. 4–5** |
| Lista de confianza | Contiene prestadores y servicios **cualificados** | **Ley 6/2020 art. 16.1** |
| Firma en procedimiento administrativo | Exigida, entre otros actos, al **interponer recursos** | **Ley 39/2015 art. 11.2** |

> ⚠️ **¡Foco Examen!:** Una firma **avanzada** no es necesariamente **cualificada**. Solo eIDAS atribuye expresamente a la firma **cualificada** efecto equivalente a la **manuscrita**. No confundir la vigencia máxima del certificado (**5 años**) con la conservación documental del prestador cualificado (**15 años**).

**Fuentes oficiales:** https://www.boe.es/buscar/act.php?id=BOE-A-2020-14046 ; https://www.boe.es/buscar/doc.php?id=DOUE-L-2014-81822 ; https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565 . **20 preguntas**; pendiente revisión integral y comprobación de navegación.

**Cierre editorial de bloque:** **05/11/2026**, [informe C1 28–31](../cierre-editorial-28-31-2026-11-05.md). Pruebas funcionales transversales no completadas.

**Revisión focal 09/12/2026:** [Ley 6/2020 consolidada](https://www.boe.es/buscar/act.php?id=BOE-A-2020-14046), arts. 5, 12, 16, 17 y 19–20; [Ley 40/2015](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566), arts. 41–43. Sin nueva certificación del calendario eIDAS 2 ni de todo el banco.

**Ampliación focal 09/12/2026:** [Ley 6/2020, arts. 5–11, 13 y 16.3](https://www.boe.es/buscar/act.php?id=BOE-A-2020-14046). Sin nuevo cotejo integral de eIDAS.
