# Tema 40 · Seguridad de aplicaciones y del ciclo de desarrollo

Seguridad de aplicaciones y del ciclo de desarrollo. Vulnerabilidades y riesgos habituales en aplicaciones web y APIs, OWASP Top 10 y API Security Top 10 vigentes, gestión de identidades y privilegios, secretos, cifrado, desarrollo seguro, cadena de suministro, pruebas de seguridad y gestión de vulnerabilidades.

Preparación defensiva municipal. Cotejo focal de fuentes técnicas a **24/12/2026**. Las listas de OWASP son instrumentos de concienciación y orientación, no certificaciones ni listas exhaustivas de controles.

## 1. OWASP Top 10 web y cambios de edición

La versión final publicada más reciente que recoge la Fundación es **2025**, no la de 2021. Mapa de riesgos (traducción explicativa, no texto literal oficial):

- A01: control de acceso deficiente. Comprobar permisos en servidor, para cada recurso y operación.
- A02: configuración insegura. Revisar valores predeterminados, servicios innecesarios, modos de depuración y configuración de despliegue.
- A03: fallos en cadena de suministro de software. Evaluar dependencias, procedencia, construcción y distribución, incluida integridad de artefactos.
- A04: defectos criptográficos. Proteger información en tránsito y reposo cuando procede y gestionar adecuadamente claves.
- A05: inyección. Separar instrucciones de datos mediante interfaces seguras y validar entradas según contratos; codificar salidas según contexto.
- A06: diseño sin seguridad. Modelar amenazas y reglas de negocio al diseñar; no dejarlo todo a pruebas finales.
- A07: fallos de autenticación. Verificación apropiada de identidad, protección de sesiones y recuperación segura de cuentas.
- A08: pérdida de integridad del software o de datos. Validar origen, autenticidad e integridad antes de utilizar artefactos y datos.
- A09: insuficiencia de registros y alertas. Registrar eventos pertinentes, protegerlos y activar respuesta cuando corresponda.
- A10: gestión incorrecta de condiciones excepcionales. Evitar conceder acceso cuando falla un control, no revelar detalles internos y mantener consistencia ante errores.

Cambios relevantes: A03 amplía el riesgo de componentes de 2021 a la cadena de suministro; A10 es nueva categoría. SSRF (peticiones del servidor a destinos no autorizados) se integra en A01 web 2025, pero conserva categoría propia en el mapa API 2023. A09 enfatiza que los registros sin alerta y respuesta no bastan. A03 y A08 pueden solaparse, con foco sistémico de suministro frente a comprobación de integridad de artefactos y datos.


> ⚠️ **¡Foco Examen!:** Web **2025**: A03 = suministro, A05 = inyección, A07 = autenticación, A10 = excepciones. SSRF se integra en A01 web 2025, no conserva A10 de 2021.

## 2. OWASP API Security Top 10

Edición publicada de referencia **2023**. Mapa explicativo y controles:

- API1: autorización de objeto deficiente (BOLA). Comprobar si la identidad tiene permiso para el registro concreto.
- API2: autenticación deficiente. Verificar identidad y validez de credenciales de manera robusta.
- API3: autorización de propiedades deficiente. Limitar campos legibles y modificables según función; no devolver ni aceptar propiedades innecesarias.
- API4: consumo de recursos sin control. Límites proporcionados de capacidad, tamaño, frecuencia y coste, con métricas.
- API5: funciones sin autorización adecuada (BFLA). Comprobar permisos para operaciones administrativas y ordinarias.
- API6: acceso sin restricciones a flujos sensibles de negocio. Proteger cupos, reservas y acciones que podrían perjudicar al servicio por uso masivo; no solo errores de código.
- API7: SSRF. Validar destinos legítimos y limitar las comunicaciones salientes del servidor.
- API8: configuración insegura. Ajustes restrictivos y revisión de entornos.
- API9: inventario incorrecto. Registrar versiones, endpoints, responsables y fechas de retirada; retirar versiones obsoletas de forma controlada.
- API10: consumo inseguro de APIs. Validar información recibida de terceros y aplicar controles también a las integraciones.

Objeto, propiedad y función son niveles diferentes de autorización. Por ejemplo, en un servicio sintético de citas se comprueba autorización sobre la cita (titular, representación autorizada u otra regla de acceso), campos permitidos y derecho a modificar o cancelar. Un identificador impredecible o un botón oculto no sustituyen esas comprobaciones.

| Riesgo API 2023 | Pregunta de control | Ejemplo de criterio en servidor |
|---|---|---|
| API1 · BOLA | ¿Puede acceder al objeto? | Solo citas autorizadas, incluida delegación válida |
| API3 | ¿Puede leer/modificar este campo? | Lista de propiedades por permiso |
| API5 · BFLA | ¿Puede ejecutar la función? | Gestión reservada al rol autorizado |
| API4 | ¿Cuántos recursos consume? | Límites de frecuencia, volumen o coste |
| API6 | ¿Puede abusar del flujo de negocio? | Cupos y restricciones de reserva |
| API7 · SSRF | ¿A qué destinos puede acceder el servidor? | Destinos legítimos y salida restringida |


> ⚠️ **¡Foco Examen!:** API1 no significa que solo el titular pueda acceder: exige autorización por objeto. API3 controla campos y API5 funciones. SSRF es API7:2023, no A10 web 2025.

## 3. Identidad, privilegios y criptografía

Autenticación comprueba identidad; autorización determina operaciones permitidas. RBAC asigna permisos por rol, ABAC evalúa atributos y contexto. Política restrictiva por defecto, mínimo privilegio y separación de funciones; renovaciones, caducidad y revocación de sesiones/credenciales. Datos de prueba ficticios y registro de decisiones sin almacenar valores sensibles.

Gestionar secretos fuera del código, con acceso limitado, auditoría, separación de producción y desarrollo, rotación y revocación. Un secreto expuesto requiere sustitución y evaluación del alcance; quitarlo del último commit no lo invalida. Cifrado protege confidencialidad con claves; integridad y autenticidad requieren los mecanismos adecuados. Cuando el servicio actúa como verificador local de contraseñas, usa derivación/hash específico de contraseñas, con sal individual y parámetros adecuados (p. ej. Argon2id), sin almacenamiento recuperable mediante cifrado reversible. Si se usa identidad federada, el proveedor de identidad verifica las credenciales; la aplicación no debe custodiar contraseñas ajenas, sino validar las credenciales federadas y aplicar sus propios permisos. TLS protege el canal; no reemplaza permisos, gestión de sesiones ni protección del almacenamiento.


> ⚠️ **¡Foco Examen!:** Eliminar una línea con un secreto publicado no lo revoca: invalidar, sustituir y evaluar alcance. TLS protege el canal; hash adaptativo con sal protege contraseñas del verificador local; ninguno sustituye la autorización.

## 4. Desarrollo seguro y suministro

Según el catálogo de NIST consultado el **24/12/2026**, SP 800-218 SSDF v1.1 es final (**03/02/2022**); SP 800-218 Rev. 1, versión 1.2, figura como borrador inicial (**17/12/2025**). El cierre del período de comentarios no lo convierte en publicación final.

| Instrumento | Estado y función |
|---|---|
| OWASP Top 10 web **2025** | Concienciación sobre riesgos web |
| OWASP API Security Top 10 **2023** | Riesgos de APIs |
| OWASP ASVS **5.0.0** | Marco de requisitos comprobables para diseño y verificación |
| NIST SSDF **v1.1 final** | Prácticas de desarrollo seguro durante el ciclo de vida |
| NIST SSDF **v1.2 borrador** | Revisión propuesta, no versión final | Cuatro líneas de trabajo de v1.1: preparar el equipo, proteger software y sus artefactos, producir software seguro y responder a vulnerabilidades. Seguridad desde requisitos y diseño, revisión de cambios y pruebas, despliegue, operación y mantenimiento. Inventario de componentes y versiones (SBOM), dependencias verificadas, control de cambios y entornos, procedencia y comprobación de integridad de artefactos. No basta fijar una versión si es vulnerable o el artefacto no es confiable.


> ⚠️ **¡Foco Examen!:** SSDF v1.1 final no es igual a la 1.2 borrador. Una SBOM inventaría componentes y versiones; no certifica por sí sola que sean seguros. Top 10 no es ASVS ni un certificado.

## 5. Pruebas y gestión de vulnerabilidades

En entornos autorizados con datos sintéticos, aplicar revisión de código, SAST (análisis estático), DAST (comportamiento durante ejecución controlada), SCA (dependencias), detección de secretos y pruebas funcionales de seguridad. Son complementarios; las herramientas automáticas no demuestran ausencia de riesgos.

| Verificación | Qué analiza | Límite |
|---|---|---|
| SAST | Código o representaciones sin ejecutar la aplicación | Hallazgos a confirmar; no reproduce todos los fallos en ejecución |
| DAST | Comportamiento de aplicación en ejecución autorizada | Depende de alcance y cobertura |
| SCA | Componentes y dependencias, versiones y riesgos conocidos | No verifica todos los fallos propios de código |
| Pruebas de permisos y reglas de negocio | Decisiones permitidas/denegadas con datos sintéticos | Requieren casos explícitos y representativos |

Usa requisitos verificables (por ejemplo, ASVS 5.0.0 como apoyo) para criterios de aceptación; el Top 10 no sustituye su comprobación ni certifica una entrega. Probar permisos por rol/objeto/campo, límites y errores con casos permitidos y denegados; verificar que registros no incluyen secretos. Priorizar vulnerabilidades según aplicabilidad, exposición, impacto y evidencia, asignar responsable y plazo, corregir, verificar y prevenir recurrencia; excepción temporal solo documentada y aprobada. Separar desarrollo y producción; no hacer pruebas activas en sistemas ajenos sin autorización.


> ⚠️ **¡Foco Examen!:** SAST no ejecuta la aplicación, DAST observa su ejecución y SCA revisa componentes. Un informe sin hallazgos no acredita ausencia de vulnerabilidades; exige pruebas de permisos y verifica las correcciones.

## Fuentes primarias
- [OWASP · riesgos web 2025](https://top10.owasp.org/2025/0x00_2025-Introduction/)
- [OWASP · riesgos API 2023](https://api-security.owasp.org/editions/2023/en/0x11-t10/)
- [NIST · SSDF v1.1 final](https://csrc.nist.gov/pubs/sp/800/218/final)
- [NIST · SSDF v1.2 borrador de revisión](https://csrc.nist.gov/pubs/sp/800/218/r1/ipd)
- [OWASP · gestión de secretos](https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html)
- [OWASP · autorización](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [OWASP · almacenamiento de contraseñas](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)
- [OWASP · desarrollo seguro](https://cheatsheetseries.owasp.org/cheatsheets/Secure_Application_Development_Cheat_Sheet.html)
- [NIST · catálogo y estado de publicaciones SSDF](https://csrc.nist.gov/projects/ssdf/publications)
- [OWASP · ASVS 5.0.0, requisitos verificables](https://asvs.owasp.org/)
- [OWASP Developer Guide · SAST y pruebas complementarias](https://devguide.owasp.org/en/05-implementation/05-static-analysis/)
