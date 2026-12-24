# Tema 22 · Modelo relacional y lenguaje SQL

**Convocatoria:** Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, 2026. **Anexo I, tema 22**. Material original de preparación; ejemplos ficticios. Referencias técnicas consultadas el 21/12/2026. SQL estándar como marco; PostgreSQL se usa para los ejemplos específicos de gestor, no como gestor oficial del examen.

## 1. Diseño del modelo relacional
Una relación representa un conjunto de tuplas, cada una formada por atributos con dominios definidos. En SQL una tabla puede contener filas repetidas si no hay restricciones. El diseño conceptual identifica entidades, atributos y relaciones; el lógico traduce entidades en tablas y relaciones en claves; el físico decide índices y acceso.

| Concepto | Función | Ejemplo |
|---|---|---|
| Superclave | Identifica de forma única una tupla, aunque incluya atributos innecesarios | id, nombre |
| Clave candidata | Superclave mínima | id |
| Clave primaria (PK) | Candidata elegida para identificar filas; única y no nula | expediente.id |
| Clave alternativa | Candidata no elegida como primaria | código único |
| Clave foránea (FK) | Referencia una clave admitida del mismo u otro esquema relacional | expediente.unidad_id |

La integridad de entidad impide claves primarias nulas o duplicadas. La referencial impide referencias huérfanas; una FK anulable puede ser NULL. Una relación N:M se implementa con tabla intermedia, cuyas claves referencian a las entidades participantes. Una relación 1:N coloca normalmente la FK en el lado N. En PostgreSQL, una FK compuesta permite nulos parciales por defecto (MATCH SIMPLE); MATCH FULL exige todos nulos o una referencia completa válida. NOT NULL en todas las columnas impide omitir la referencia.

> ⚠️ **¡Foco Examen!:** Una PK puede tener varias columnas; una FK no tiene que ser única ni obligatoria salvo restricciones adicionales.

## 2. Normalización
Una dependencia funcional X → Y implica que dos filas con el mismo X necesariamente coinciden en Y. Normalizar reduce anomalías de actualización, inserción y borrado. Las formas se aplican a relaciones, considerando todas sus claves candidatas.

| Forma | Condición esencial | Ejemplo de infracción |
|---|---|---|
| 1FN | Valores atómicos conforme al dominio, sin grupos repetidos | lista de teléfonos en una sola celda |
| 2FN | 1FN y ningún atributo no primo depende de parte propia de una clave candidata | con PK (expediente, etiqueta), nombre_expediente depende solo de expediente |
| 3FN | 2FN; para cada dependencia no trivial X → A, X es superclave o A es atributo primo | unidad_id → nombre_unidad dentro de expediente |
| FNBC | Todo determinante de dependencia funcional no trivial es superclave | determinante no clave que fija otro atributo |

Ejemplo: separar Unidad(id, nombre) de Expediente(id, unidad_id, estado) para evitar duplicar el nombre de la unidad. Verificar reunión sin pérdida y conservación de dependencias; desnormalizar solo con motivo documentado y controles.

> ⚠️ **¡Foco Examen!:** 2FN trata dependencias parciales de claves candidatas; 3FN no equivale a «todas las columnas tienen un valor único».

## 3. Consultas SQL

| Operación | Uso |
|---|---|
| DDL | CREATE, ALTER, DROP: estructura |
| DML | INSERT, UPDATE, DELETE: filas |
| Consulta | SELECT |
| DCL | GRANT, REVOKE: permisos |
| Control de transacciones | COMMIT, ROLLBACK, SAVEPOINT |

Esquema de ejemplo:

```sql
CREATE TABLE unidad (
 id INTEGER PRIMARY KEY,
 nombre VARCHAR(100) NOT NULL
);
CREATE TABLE expediente (
 id INTEGER PRIMARY KEY,
 unidad_id INTEGER NOT NULL REFERENCES unidad(id),
 estado VARCHAR(20) NOT NULL CHECK (estado IN ('ABIERTO','CERRADO'))
);
INSERT INTO unidad VALUES (1,'Registro'),(2,'Personal');
INSERT INTO expediente VALUES (101,1,'ABIERTO'),(102,1,'CERRADO');
```

INNER JOIN solo devuelve coincidencias; LEFT JOIN conserva las filas de la izquierda y completa con NULL cuando no existe coincidencia; FULL OUTER JOIN conserva ambas partes cuando el gestor lo admite. WHERE filtra filas antes de agrupar; HAVING filtra grupos. COUNT(*) cuenta filas; COUNT(columna) excluye NULL.

```sql
SELECT u.id, u.nombre, COUNT(e.id) AS abiertos
FROM unidad u
LEFT JOIN expediente e ON e.unidad_id=u.id AND e.estado='ABIERTO'
GROUP BY u.id,u.nombre
ORDER BY u.id;
```

Resultado esperado: Registro=1 y Personal=0. Si se mueve el filtro de estado al WHERE, desaparecen las unidades sin coincidencia. Para comparar con NULL se utiliza IS NULL e IS NOT NULL, no = NULL. UNION elimina duplicados mientras UNION ALL los conserva.

> ⚠️ **¡Foco Examen!:** COUNT(*) tras LEFT JOIN puede dar 1 para una unidad sin expedientes, por la fila extendida con NULL; COUNT(e.id) devuelve 0.

## 4. Procedimientos, funciones y transacciones
Una función devuelve un valor o conjunto según el gestor; un procedimiento encapsula operaciones y normalmente se invoca mediante CALL en gestores que lo soportan. Los disparadores se ejecutan ante eventos configurados. Evitar lógica duplicada y documentar excepciones y permisos.

ACID: atomicidad (todo o nada), consistencia (invariantes), aislamiento (control de interferencias concurrentes), durabilidad (persistencia de cambios confirmados). No confundir consistencia con aislamiento. En SQL, BEGIN inicia una transacción en PostgreSQL, COMMIT la confirma y ROLLBACK revierte cambios no confirmados. SAVEPOINT permite retroceso parcial.

```sql
BEGIN;
UPDATE expediente SET estado='CERRADO' WHERE id=101;
ROLLBACK;
```

El expediente 101 sigue ABIERTO. Los niveles de aislamiento regulan anomalías como lecturas sucias, no repetibles y fantasmas; el comportamiento exacto depende del gestor. PostgreSQL trata READ UNCOMMITTED como READ COMMITTED; su nivel SERIALIZABLE puede exigir reintentar una transacción abortada. No asumir que todos los gestores reproducen esta implementación.

> ⚠️ **¡Foco Examen!:** ROLLBACK no deshace por sí solo un COMMIT previo; el aislamiento no sustituye a las restricciones de integridad.

## 5. Optimización e índices
El optimizador elige un plan a partir de estadísticas, cardinalidades, costes y alternativas de acceso. EXPLAIN permite inspeccionar planes; en PostgreSQL EXPLAIN ANALYZE ejecuta realmente la consulta y debe aplicarse con cautela a modificaciones.

- Índice B-tree: útil comúnmente para igualdad, rangos y ordenación.
- Índice compuesto (unidad_id, estado): ayuda a búsquedas por unidad y por combinación; eficacia depende de selectividad y gestor.
- Índices aceleran algunas lecturas a cambio de espacio y mantenimiento de escrituras.
- Predicados sobre expresiones, conversiones implícitas y estadísticas obsoletas pueden perjudicar el plan; medir, no deducir rendimiento solo de la existencia del índice.

```sql
CREATE INDEX expediente_unidad_estado_idx
ON expediente(unidad_id,estado);
```

> ⚠️ **¡Foco Examen!:** Crear un índice no obliga al optimizador a usarlo ni garantiza que cualquier consulta sea más rápida.

## 6. Seguridad e interoperabilidad
Aplicar mínimo privilegio a roles, separar cuentas de administración y aplicación, auditar accesos, usar conexiones cifradas y probar restauraciones. Las consultas parametrizadas separan valores y código SQL; no concatenar entrada de usuario. Para identificadores dinámicos (tabla/columna), usar una lista permitida y mecanismos adecuados del driver.

La compatibilidad entre gestores se favorece mediante SQL estándar, tipos portables, documentación de funciones y migraciones, pruebas comparativas y control de transacciones. Revisar diferencias en tipos booleanos, paginación, identidades, funciones de fecha, colaciones, NULL, procedimientos, aislamiento y dialectos. El motor y la versión deben quedar explícitos.

> ⚠️ **¡Foco Examen!:** El cifrado no evita por sí mismo la inyección SQL; los parámetros son la defensa principal para valores, no para nombres de tablas.

## 7. Autoevaluación original (no oficial)
1. ¿Qué restricción garantiza que toda referencia no nula a unidad apunte a una unidad existente? **FK**.
2. ¿Qué forma normal elimina dependencias parciales de una clave candidata? **2FN**.
3. ¿Qué combinación conserva unidades sin expedientes? **LEFT JOIN** con unidad a la izquierda.
4. ¿Qué diferencia hay entre WHERE y HAVING? **Filas antes de agrupar frente a grupos**.
5. ¿Qué instrucción confirma una transacción? **COMMIT**.
6. ¿Por qué un índice puede ser descartado por el optimizador? **Porque otro plan tiene coste estimado inferior**.
7. ¿Qué medida evita interpretar un valor de usuario como código SQL? **Consulta parametrizada**.
8. ¿Cómo verificarías una migración entre gestores? **Pruebas de resultados, tipos y restricciones, concurrencia, planes y restauración en entorno aislado**.

## Fuentes de ampliación y verificación
- [PostgreSQL: tutorial SQL y transacciones](https://www.postgresql.org/docs/current/tutorial.html).
- [PostgreSQL: restricciones](https://www.postgresql.org/docs/current/ddl-constraints.html).
- [PostgreSQL: aislamiento](https://www.postgresql.org/docs/current/sql-set-transaction.html).
- [OpenStax: sistemas relacionales y normalización](https://openstax.org/books/introduction-computer-science/pages/8-3-relational-database-management-systems).

## 8. Ejercita cada inciso
- Abre «Resolver supuesto de SQL» en la cabecera del tema: consulta, transacción, índice y migración.
- En PostgreSQL, un procedimiento llamado con CALL no siempre puede controlar transacciones: comprueba el contexto de llamada. Una función no es el lugar para confirmar la transacción que ejecuta la consulta.
- Para un índice compuesto, el orden depende de predicados, rangos y ordenación. No conviertas «el orden importa» en «siempre se ignora al faltar la primera columna». Contrasta el plan con la versión concreta del gestor.
- En una migración a SQLite, activa y verifica claves foráneas en cada conexión según el modo de compilación y configuración. Prueba inserciones huérfanas, consultas con cero resultados de la parte derecha y la reversión de transacciones. SQLite tiene una excepción histórica al SQL estándar: una PK en una tabla ordinaria puede admitir NULL si no se declara NOT NULL (salvo INTEGER PRIMARY KEY como rowid y tablas STRICT o WITHOUT ROWID). En claves compuestas de entidades asociativas declara las dos columnas NOT NULL; verifica rechazo de nulos y duplicados. Un CHECK puede admitir NULL, así que no sustituye a NOT NULL.
- Fuentes: [rutinas PostgreSQL 19](https://www.postgresql.org/docs/19/sql-createprocedure.html), [índices multicolumna](https://www.postgresql.org/docs/19/indexes-multicolumn.html), [planes](https://www.postgresql.org/docs/19/using-explain.html) y [claves foráneas SQLite](https://www.sqlite.org/foreignkeys.html) y [CREATE TABLE SQLite, sección 3.5](https://www.sqlite.org/lang_createtable.html#the_primary_key).

## Referencias del test · PostgreSQL 19

- [Restricciones y claves foráneas](https://www.postgresql.org/docs/19/ddl-constraints.html)
- [Combinaciones de tablas y filtros](https://www.postgresql.org/docs/19/queries-table-expressions.html)
- [Valores nulos y comparaciones](https://www.postgresql.org/docs/19/functions-comparison.html)
- [Puntos de salvaguarda](https://www.postgresql.org/docs/19/sql-savepoint.html)
- [Concesión de privilegios](https://www.postgresql.org/docs/19/sql-grant.html)

**Estado editorial:** material original. Los ejemplos no prescriben un gestor de examen. Consulta el test integrado y el supuesto; no extrapoles la ejecución SQLite a rutinas o planes de PostgreSQL.
