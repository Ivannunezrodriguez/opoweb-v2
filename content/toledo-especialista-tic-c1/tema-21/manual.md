# Tema 21 · Gestores relacionales y NoSQL: arquitectura y operación

**Anexo I · Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, tema 21.** El T22 desarrolla SQL y el T23, modelado. Aquí el foco es elegir, operar, proteger y restaurar el gestor. Los ejemplos no describen sistemas del Ayuntamiento.

## 1. Tipos de SGBD y arquitectura

Un gestor relacional organiza datos en tablas con restricciones, transacciones y operaciones declarativas. Para expedientes donde hay varias entidades relacionadas e informes por unidad, una base relacional es un punto de partida justificado. En NoSQL, un gestor documental organiza agregados, uno clave-valor recupera por clave, uno de columnas anchas organiza por clave de fila y familias, y uno de grafos favorece recorridos de relaciones. Son familias, no promesas sobre consistencia, esquemas ni velocidad. Decide con consultas reales, invariantes, latencia, recuperación y coste operativo. Flexibilidad de esquema no significa ausencia de validación. En MongoDB la escritura en un documento es atómica; hay transacciones multidocumento, pero no sustituyen un buen diseño de agregados.

En un motor cliente/servidor, separa sesiones, análisis y planificación de consultas, ejecución, búfer, archivos de datos y registro de cambios. El optimizador usa estadísticas y costes estimados, el ejecutor aplica un plan y el gestor transaccional coordina operaciones concurrentes. Un *checkpoint* ayuda a limitar el trabajo de recuperación del motor; no sustituye una copia. En PostgreSQL, WAL registra cambios antes de escribir las páginas de datos correspondientes. Replicar conserva datos en nodos relacionados; particionar divide datos (el *sharding* los reparte entre nodos); se pueden combinar, pero resuelven problemas distintos.

## 2. Transacciones y concurrencia desde la operación

Si dos sesiones ven disponible la última plaza, la lectura por sí sola no protege el cupo. Aplica una actualización condicional atómica y comprueba el resultado, o bloquea la fila pertinente, relee y decide dentro de la transacción. Si el invariante abarca varias filas, un bloqueo aislado puede no bastar; usa un diseño que haga cumplir la regla o aislamiento serializable con manejo de abortos.

MVCC mantiene versiones para que una lectura utilice una instantánea coherente según el aislamiento; no elimina todos los bloqueos ni conflictos entre escritores. En PostgreSQL, Read Committed obtiene una instantánea por sentencia; Repeatable Read mantiene la de la primera operación que determina la instantánea, pero puede permitir anomalías de serialización. Serializable exige un efecto equivalente a alguna ejecución en serie, no ejecutar físicamente cada transacción una detrás de otra. Ante fallo de serialización se reintenta la **transacción completa** de forma acotada. Mantén transacciones cortas, orden de bloqueos estable y efectos externos sin duplicación al reintentar.

## 3. Replicación y disponibilidad

La réplica física reproduce cambios de almacenamiento y normalmente sirve de candidata a reemplazar al primario; la lógica distribuye cambios según reglas y sirve, por ejemplo, para alimentar un subconjunto de tablas con una finalidad distinta. No des por hecho que cualquier suscriptor lógico es un sustituto completo del primario. En asíncrona puede faltar lo que el secundario aún no recibió o consolidó al fallar el primario. En síncrona, espera un acuse remoto según el nivel configurado, que puede distinguir recepción, persistencia o aplicación; aumentan latencia y dependencia de la red. Una réplica puede mostrar datos atrasados.

Una conmutación planificada no es una promoción a ciegas: confirma qué nodo sigue autorizado a escribir, aísla al antiguo primario, redirige conexiones y comprueba escrituras y lecturas. El aislamiento del primario viejo evita dos nodos aceptando escrituras en paralelo. Alta disponibilidad reduce la caída frente a ciertos fallos; una réplica también puede reproducir un borrado o una corrupción lógica.

## 4. Seguridad y cifrado

Usa cuentas separadas de aplicación, administración y copias, con mínimo privilegio y revisión de roles. Limita la exposición de la red, cifra el tránsito con TLS y valida la identidad del servidor. Protege también volúmenes y copias, con gestión y rotación controlada de claves y capacidad de recuperar versiones de clave bajo control de acceso. Cifrar un volumen no cifra automáticamente una copia exportada a otro destino. Registra accesos y cambios privilegiados sin exponer datos sensibles en el registro; prueba los permisos con identidades representativas. El cifrado no sustituye a la autorización, ni a las copias.

## 5. Copia, recuperación y administración

Una copia lógica exporta objetos y datos para una recuperación selectiva, con sus límites según versión y formato. Una copia física consistente sirve de base para restaurar el conjunto del motor; en PostgreSQL se combina con los segmentos WAL necesarios para **PITR** (recuperación a un punto en el tiempo). No confundas una exportación lógica con una base física para aplicar WAL. Define retención y vigila huecos en la cadena, tamaño, edad de la copia y disponibilidad de claves. Conserva una copia protegida e independiente; la sincronización del primario no reemplaza dicha copia.

- **RPO**: ventana de pérdida de datos tolerable. Incidente 11:00 y estado restaurado 10:54 → ventana observada de 6 min.
- **RTO**: tiempo tolerable hasta recuperar el servicio. Incidente 11:00 y servicio validado 11:27 → 27 min observados.
- **Ensayo**: restaurar en entorno aislado, comprobar integridad, cuentas y dependencias, probar una operación de aplicación, medir ambos tiempos y registrar desvíos y responsables.
- **Operación cotidiana**: vigilar espacio, sesiones y esperas, transacciones largas, latencia de consultas, desfase de réplica, fallos de archivo del WAL y retención; mantener estadísticas, parches y un procedimiento ensayado de cambios. Una copia completada no demuestra una restauración válida.

## Fuentes primarias

- [PostgreSQL 18 · arquitectura](https://www.postgresql.org/docs/18/tutorial-arch.html), [aislamiento](https://www.postgresql.org/docs/18/transaction-iso.html) y [planificador](https://www.postgresql.org/docs/18/planner-optimizer.html).
- [PostgreSQL 18 · réplica y disponibilidad](https://www.postgresql.org/docs/18/warm-standby.html), [PITR](https://www.postgresql.org/docs/18/continuous-archiving.html) y [estadísticas de operación](https://www.postgresql.org/docs/18/monitoring-stats.html).
- [PostgreSQL 18 · roles](https://www.postgresql.org/docs/18/user-manag.html) y [TLS](https://www.postgresql.org/docs/18/ssl-tcp.html); [NIST SP 800-111 · almacenamiento cifrado en dispositivos finales](https://csrc.nist.gov/pubs/sp/800/111/final) como referencia de separación de controles, no como prescripción de motor.
- [MongoDB · modelado](https://www.mongodb.com/docs/manual/data-modeling/) y [atomicidad](https://www.mongodb.com/docs/manual/core/write-operations-atomicity/); [NIST SP 800-34 Rev. 1 · planificación y recuperación](https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final).
