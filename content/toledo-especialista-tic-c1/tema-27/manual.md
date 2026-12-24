# Tema 27 · Integración de sistemas y APIs

**Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, Anexo I.** Ejemplos ficticios. El [tema 25](../../../index.html#toledo-especialista-tic-c1-2026/tema-25) desarrolla arquitectura por eventos; el [tema 26](../../../index.html#toledo-especialista-tic-c1-2026/tema-26) trata su consumo web.

## 1. REST, HTTP y HTTPS

REST es un estilo de arquitectura: recursos identificables, representaciones e interfaz uniforme. En HTTP cada petición debe aportar el contexto necesario; no implica que el servidor no guarde el estado de los recursos. En un padrón ficticio de actividades, `GET /actividades/42` recupera una representación; `POST /inscripciones` puede crear una inscripción y responder 201 con Location. 202 confirma la aceptación para procesamiento, no su resultado. Documenta cómo consultar el estado si el trabajo es asíncrono.

Un método **seguro** en la semántica HTTP no pide modificar el recurso; GET lo es, aunque pueda generar registros internos. **Idempotente** significa que repetir la misma petición tiene el mismo efecto previsto que ejecutarla una vez; no exige la misma respuesta. PUT y DELETE son idempotentes por semántica, POST no lo garantiza de por sí. Un POST de alta puede admitir una clave de idempotencia documentada: misma operación, huella de entrada y ámbito del cliente, resultado recuperable y rechazo de reutilización con datos diferentes. Tras una respuesta perdida no se debe repetir el alta a ciegas.

HTTPS protege el transporte y permite comprobar la identidad del servidor conforme a la validación del certificado; no autoriza la lectura de un expediente. 401 expresa falta de credenciales válidas; 403, negativa a cumplir la petición. Negocia representación con Accept y declara el formato enviado en Content-Type.

## 2. Representaciones y contrato

JSON modela objetos, listas y valores primitivos; un campo ausente no equivale automáticamente a null. Define tipos, campos requeridos, precisión y ejemplos. XML representa contenido estructurado mediante elementos y atributos; los espacios de nombres distinguen vocabularios. Un documento bien formado cumple sintaxis; ser válido respecto de un esquema es otro requisito. Elige por contrato e interoperabilidad, no porque REST obligue a JSON.

**OpenAPI** describe rutas, operaciones, parámetros, cuerpos, formatos, esquemas, respuestas y requisitos de seguridad de una API HTTP. No valida automáticamente la implementación. Ejecuta pruebas de contrato para comprobar lo publicado frente a lo servido, incluyendo errores. Mantener el significado de un campo es tan importante como conservar su tipo. Quitar un campo obligatorio para un consumidor o cambiar su unidad requiere plan de migración.

## 3. Petición, mensaje y evento

La integración síncrona va bien para respuestas inmediatas; el cliente espera solo dentro de un plazo. Un mensaje representa una unidad de comunicación y puede contener un comando o un evento. Un comando pide una acción; un evento declara un hecho consumado. Un alta puede responder con recibo tras guardarse y emitir después `InscripcionRegistrada` para archivo y avisos. Aplica la outbox y deduplicación del tema 25. CloudEvents normaliza el sobre (por ejemplo, source, id y type); no define el significado de los datos municipales. Distingue el identificador de correlación del identificador estable del evento. Conserva trazas sin registrar tokens ni datos personales innecesarios.

## 4. Autenticación, autorización y operación segura

**Autenticación** identifica al usuario o servicio; **autorización** decide el acceso a la operación y al recurso. **OAuth 2.0** delega acceso a recursos; el access token lo recibe el servidor de recursos. **OpenID Connect** añade identidad sobre OAuth 2.0, incluido el ID token destinado al cliente; no se usa el ID token como sustituto del access token de la API. El refresh token, cuando se emite, sirve para renovar acceso en el servidor de autorización, no para llamar a la API.

Para un usuario con inicio de sesión, usa biblioteca mantenida y flujo de código de autorización con PKCE; registra URI de redirección exactas. Para integración máquina a máquina en su propio nombre, usa credenciales de cliente confidencial bajo política del proveedor; no representa a un ciudadano. Scopes reducen el permiso delegado, pero no sustituyen la comprobación de que la identidad pueda operar sobre ese expediente. Comprueba los tokens con mecanismos soportados por el proveedor: un JWT requiere validación conforme a la configuración confiable (por ejemplo emisor, audiencia y caducidad); un token opaco puede validarse por introspección, no decodificándolo como JWT. Rota credenciales, limita el ámbito y la duración, y monitoriza errores y caducidad sin exponer secretos. No implementes protocolos criptográficos propios.

## Fuentes de contraste

- [IETF · Semántica HTTP](https://www.rfc-editor.org/rfc/rfc9110)
- [IETF · JSON](https://www.rfc-editor.org/rfc/rfc8259)
- [W3C · XML](https://www.w3.org/TR/xml/)
- [OpenAPI Initiative · OpenAPI](https://spec.openapis.org/oas/v3.2.1.html)
- [IETF · Buenas prácticas OAuth 2.0](https://www.rfc-editor.org/rfc/rfc9700)
- [OpenID Foundation · OpenID Connect](https://openid.net/specs/openid-connect-core-1_0.html)
- [CloudEvents · Eventos](https://github.com/cloudevents/spec/blob/main/cloudevents/spec.md)
- [IETF · Marco OAuth 2.0](https://www.rfc-editor.org/rfc/rfc6749)
- [OWASP · Comprobación de permisos en cada petición](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
- [JSON Schema · Diferencia entre un valor null y una propiedad ausente](https://json-schema.org/understanding-json-schema/reference/null)
