# Tema 14 · Identificación, autenticación y firma electrónica

**Programa oficial** · Identificación, autenticación y firma electrónica. Reglamento eIDAS y Reglamento (UE) 2024/1183 sobre identidad digital, junto con el marco nacional vigente. Certificados, PKI, sellos, firma de código, LDAP, federación de identidades y autenticación multifactor.

## 1. Identidad, autenticación y permisos

| Operación | Pregunta | Ejemplo en la sede |
|---|---|---|
| Identificación | ¿Quién se presenta? | Identificador de la persona |
| Autenticación | ¿Qué prueba aporta? | Acredita el control de una credencial |
| Autorización | ¿Qué puede hacer? | Consulta únicamente expedientes permitidos |
| Firma | ¿Qué contenido acepta? | Suscribe una solicitud concreta |

El Reglamento eIDAS **910/2014** distingue niveles de seguridad **bajo, sustancial y alto** para medios de identificación en los sistemas a los que se refiere su artículo 8. Son diferentes de los tipos de firma. La administración del ciclo de identidad incluye alta, vinculación de credenciales, modificación de roles, baja y revisión periódica de permisos.

> ⚠️ **¡Foco Examen!:** Un funcionario puede autenticarse correctamente y carecer de autorización para consultar un expediente del que no se ocupa.

## 2. Firma, sello y efectos jurídicos

El Reglamento eIDAS se aplica con las modificaciones del **Reglamento (UE) 2024/1183**. El **artículo 25** impide negar efectos jurídicos y admisibilidad como prueba a una firma por el mero hecho de ser electrónica o por no ser cualificada.

| Figura | Requisitos o efecto distintivo |
|---|---|
| Firma electrónica | Datos electrónicos asociados a otros que utiliza el firmante para firmar |
| Avanzada | Vinculación única, identificación del firmante, control exclusivo con alto nivel de confianza y detección de modificaciones posteriores |
| Cualificada | Avanzada creada mediante dispositivo cualificado y basada en certificado cualificado de firma |
| Sello cualificado | Presunción de integridad de los datos y corrección de su origen, artículo 35 |

La firma cualificada tiene efecto jurídico equivalente a la manuscrita. En eIDAS firma la persona física y crea el sello una persona jurídica. Un sello de tiempo vincula datos a un instante y sirve para acreditar su existencia temporal. No expresa consentimiento.

En España, la **Ley 6/2020** complementa el marco europeo. Los artículos **9 a 11 de la Ley 39/2015** regulan identificación y firma del interesado. Memoriza los actos que requieren firma: solicitudes, declaraciones responsables o comunicaciones, recursos, desistimiento de acciones y renuncia a derechos.

En actuación administrativa automatizada, la **Ley 40/2015, artículos 41 y 42**, exige determinar previamente los órganos responsables del diseño y control y el responsable a efectos de impugnación. Pueden utilizarse sello electrónico o código seguro de verificación en los términos legales. El CSV permite contrastar la integridad del documento en la sede correspondiente.

> ⚠️ **¡Foco Examen!:** Un certificado cualificado sin dispositivo cualificado no basta para elevar una firma avanzada a cualificada.

## 3. Certificados, PKI y firma de software

Una infraestructura de clave pública (PKI) articula políticas, entidades, certificados y procedimientos de confianza. La autoridad de registro comprueba los datos del solicitante. La autoridad de certificación emite el certificado que vincula la identidad o atributos del titular a una clave pública. La clave privada debe permanecer bajo el control correspondiente.

- Reconstruye la cadena desde el certificado final, pasando por las autoridades intermedias, hasta un ancla de confianza aceptada.
- Comprueba que el propósito del certificado es adecuado y que la firma corresponde al contenido examinado.
- Examina vigencia y estado en el instante pertinente. Una lista de revocación (CRL) publica certificados revocados. OCSP permite consultar el estado de un certificado.
- Conserva las evidencias necesarias para validar en el futuro. La expiración posterior del certificado exige analizar el momento acreditado de la firma y su estado entonces.

En la **Ley 6/2020, artículo 4**, el máximo de vigencia de los certificados cualificados es **5 años**. Pueden tener vigencia inferior o perder validez antes. La firma de código, como Authenticode, ayuda a verificar el editor y la integridad de un paquete. Antes de desplegarlo, contrasta editor esperado, versión aprobada, compatibilidad y resultado de pruebas.

> ⚠️ **¡Foco Examen!:** La firma válida de un instalador no certifica que funcione bien ni que esté aprobado para ese equipo.

## 4. Directorio, federación y factores

LDAP es un protocolo de acceso a directorios. Las entradas forman un árbol con atributos. El nombre distinguido (DN) ubica de manera única una entrada en el directorio. En uid=ana,ou=personal,dc=ejemplo,dc=es, la parte uid=ana distingue la entrada dentro de su rama. Bind permite establecer el contexto de autenticación de la sesión y Search busca entradas según base, alcance y filtro.

En federación, el proveedor de identidad (IdP) autentica y emite una declaración para el servicio que confía en él. El servicio comprueba emisor, destinatario, validez temporal e integridad y aplica permisos locales. SAML y OpenID Connect permiten escenarios de identidad federada. El inicio de sesión único (SSO) describe la experiencia de acceder a varios servicios sin repetir la autenticación en cada uno.

| Factor | Ejemplo |
|---|---|
| Conocimiento | Contraseña o PIN |
| Posesión | Dispositivo registrado que demuestra su control |
| Inherencia | Característica biométrica verificada |

La autenticación multifactor combina categorías diferentes. Dos pasos de conocimiento siguen perteneciendo a la misma categoría. La recuperación de cuenta debe mantener garantías suficientes.

> ⚠️ **¡Foco Examen!:** LDAP permite consultar el directorio. La federación requiere confianza entre partes. Un servicio puede utilizar ambos.

## 5. Cartera europea de identidad digital

La reforma de **2024** incorpora las carteras europeas de identidad digital. El usuario puede gestionar datos de identificación y declaraciones electrónicas de atributos y presentarlos a partes usuarias. La utilización de la cartera es voluntaria conforme al **artículo 5 bis, apartado 15**. Distingue la obligación estatal de suministrar al menos una cartera en los términos reglamentarios de la libertad de uso de la persona.

Ejemplo. Para una actividad reservada a mayores de edad, si el procedimiento y la tecnología lo permiten, presenta el atributo de cumplimiento del umbral en lugar de comunicar fecha de nacimiento y domicilio. La parte usuaria debe comprobar qué atributo necesita, quién lo acredita y si sigue siendo válido.

> ⚠️ **¡Foco Examen!:** La presentación de un atributo prueba un hecho. La firma de la solicitud expresa la voluntad de tramitarla.

## Fuentes de consulta

- [BOP de Toledo, 10 de diciembre de 2026 · Programa](https://www.toledo.es/wp-content/uploads/2026/12/anuncio_2026-5689.pdf)
- [Reglamento 910/2014 · eIDAS, texto original](https://www.boe.es/buscar/doc.php?id=DOUE-L-2014-81822)
- [Reglamento 2024/1183 · Reforma de eIDAS](https://www.boe.es/doue/2024/1183/L00001-00056.pdf)
- [Ley 39/2015 · Procedimiento común](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565)
- [Ley 40/2015 · Régimen jurídico del sector público](https://www.boe.es/buscar/act.php?id=BOE-A-2015-10566)
- [NIST SP 800-63B · Autenticación](https://pages.nist.gov/800-63-4/sp800-63b/aal/)
- [NIST SP 800-63C · Federación](https://pages.nist.gov/800-63-4/sp800-63c/introduction/)
- [Ley 6/2020 · Servicios de confianza](https://www.boe.es/buscar/act.php?id=BOE-A-2020-14046)
- [Microsoft · Authenticode](https://learn.microsoft.com/es-es/windows-hardware/drivers/install/authenticode)
- [RFC 4511 · LDAP](https://www.rfc-editor.org/rfc/rfc4511.html)
