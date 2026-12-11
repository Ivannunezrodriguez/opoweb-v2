# Tema 37 · LibreOffice 24 Base

## Epígrafe oficial

**LibreOffice 24 III. Elaboración y uso de bases de datos con LibreOffice 24 Base.**

**Estado editorial:** `AUDITADO`

## 1. Concepto de base de datos

Una base de datos es un conjunto organizado de datos relacionados que permite almacenar, consultar, actualizar y presentar información de forma estructurada.

LibreOffice Base es el componente de LibreOffice destinado a trabajar con bases de datos. Puede:

- crear bases de datos nuevas;
- abrir bases de datos existentes;
- conectarse a fuentes externas;
- diseñar tablas, consultas, formularios e informes;
- ejecutar operaciones de búsqueda, filtrado y ordenación.

> ⚠️ **¡Foco Examen!:** Base no es una hoja de cálculo. Calc organiza información en celdas; Base trabaja con tablas relacionadas, registros, campos y consultas.

## 2. El archivo de Base

El formato nativo de LibreOffice Base es **ODB**.

El archivo ODB puede contener:

- la definición de tablas;
- consultas;
- formularios;
- informes;
- configuración de la conexión;
- macros y otros objetos auxiliares.

Cuando Base se conecta a una base externa, el archivo ODB puede actuar principalmente como contenedor de la conexión y de los objetos de trabajo, mientras que los datos permanecen en el sistema gestor externo.

| Situación | Ubicación principal de los datos |
|---|---|
| Base de datos incrustada | Dentro del archivo **ODB** |
| Conexión a base externa | En el servidor o archivo externo |
| Fuente registrada | En la fuente original |

> ⚠️ **¡Foco Examen!:** Guardar un archivo ODB conectado a una base externa no significa que todos los datos del servidor se copien dentro del archivo.

### 2.1. Interfaz y motor

Base es la interfaz de trabajo, no un motor único. La guía 24.8 ejemplifica la creación de una base incrustada HSQLDB mediante el asistente. HSQLDB y la generación de informes requieren JRE; se selecciona una instalación de Java en **Herramientas > Opciones > LibreOffice > Avanzado**. No debe deducirse que toda conexión de Base requiere Java.

## 3. Objetos principales de Base

La ventana principal organiza el trabajo en cuatro objetos esenciales:

| Objeto | Función |
|---|---|
| Tabla | Almacena datos en campos y registros |
| Consulta | Selecciona, combina, filtra, calcula u ordena datos |
| Formulario | Facilita la introducción y edición de datos |
| Informe | Presenta datos con formato para consulta o impresión |

### 3.1. Tablas

Las tablas constituyen la estructura básica de almacenamiento.

### 3.2. Consultas

Las consultas recuperan datos según criterios definidos y pueden combinar varias tablas.

### 3.3. Formularios

Los formularios proporcionan una interfaz más cómoda que la tabla para introducir, revisar o modificar registros.

### 3.4. Informes

Los informes organizan los datos para su lectura, agrupación, impresión o distribución.

> ⚠️ **¡Foco Examen!:** La tabla almacena; la consulta selecciona; el formulario introduce o edita; el informe presenta.

## 4. Tablas, campos y registros

Una tabla está formada por:

- **campos**, que corresponden a columnas;
- **registros**, que corresponden a filas.

Ejemplo:

| id_empleado | nombre | departamento | fecha_alta |
|---:|---|---|---|
| 1 | Ana | Intervención | 2026-01-15 |
| 2 | Luis | Recaudación | 2026-02-01 |

En este ejemplo:

- `nombre` es un campo;
- la fila de Ana es un registro;
- `id_empleado` puede actuar como clave primaria.

> ⚠️ **¡Foco Examen!:** Campo equivale a columna; registro equivale a fila.

## 5. Tipos de datos

Cada campo debe tener un tipo de dato adecuado.

| Tipo | Uso habitual |
|---|---|
| Texto | Nombres, códigos, descripciones |
| Número | Cantidades y valores calculables |
| Fecha | Fechas sin componente de hora |
| Hora | Horas |
| Fecha/hora | Instantes completos |
| Sí/No | Valores lógicos |
| Decimal | Importes y medidas |
| Imagen u objeto binario | Contenido binario, si el motor lo admite |

Elegir bien el tipo de dato:

- evita errores;
- reduce espacio;
- mejora búsquedas y ordenación;
- permite aplicar validaciones correctas.

> ⚠️ **¡Foco Examen!:** Un teléfono o un código postal suele almacenarse como texto, porque no se utiliza para operaciones aritméticas y puede contener ceros iniciales.

## 6. Clave primaria

La clave primaria identifica de forma única cada registro de una tabla.

Debe cumplir:

- unicidad;
- ausencia de duplicados;
- estabilidad;
- valor no nulo.

Puede ser:

- simple, si utiliza un solo campo;
- compuesta, si utiliza varios campos.

Una práctica habitual es utilizar un campo numérico autoincremental.

| Concepto | Regla |
|---|---|
| Clave primaria | Identifica unívocamente cada registro |
| Índice único | Impide duplicados, pero no sustituye necesariamente la clave primaria |
| Clave ajena | Referencia la clave de otra tabla |

> ⚠️ **¡Foco Examen!:** Una tabla puede tener una sola clave primaria, aunque esta pueda estar formada por varios campos.

## 7. Propiedades de los campos

Al diseñar una tabla pueden establecerse propiedades como:

- longitud;
- valor predeterminado;
- entrada obligatoria;
- formato;
- autovalor;
- decimales;
- índice;
- descripción.

### Valor predeterminado

Se aplica cuando el usuario no introduce otro valor.

### Entrada obligatoria

Impide guardar registros sin contenido en ese campo, salvo que el motor admita otro comportamiento.

### Autovalor

Genera automáticamente valores, normalmente consecutivos, para campos identificadores.

> ⚠️ **¡Foco Examen!:** Valor predeterminado no equivale a campo obligatorio: un campo puede tener valor predeterminado y, aun así, permitir su modificación.

### 7.1. Índices

Un índice es una estructura auxiliar que facilita la localización de registros; puede incrementar el coste de las escrituras y ocupar espacio adicional. Un índice único restringe duplicados según las reglas del motor; uno no único permite valores repetidos. Puede abarcar varios campos. No es lo mismo un índice que una clave primaria.

La ayuda actual de Base describe un diálogo de diseño de índice accesible desde el diseño de tabla, con opciones de creación, eliminación, nombre, campos, orden y unicidad. La disponibilidad depende del motor. [Ayuda oficial actual](https://help.libreoffice.org/latest/es/text/sdatabase/05010100.html?DbPAR=BASIC&System=MAC); no se ha probado la interfaz exacta en 24.8.

> ⚠️ **¡Foco Examen!:** Un índice no único no impide valores repetidos.

## 8. Relaciones entre tablas

Las relaciones permiten conectar datos de varias tablas sin repetir información innecesariamente.

Ejemplo:

```text
DEPARTAMENTO
- id_departamento (PK)
- nombre

EMPLEADO
- id_empleado (PK)
- nombre
- id_departamento (FK)
```

Tipos de relación:

| Relación | Ejemplo |
|---|---|
| Uno a uno | Un empleado y una ficha exclusiva |
| Uno a muchos | Un departamento tiene muchos empleados |
| Muchos a muchos | Empleados participan en muchos cursos y cada curso tiene muchos empleados |

Una relación muchos a muchos suele resolverse mediante una tabla intermedia.

> ⚠️ **¡Foco Examen!:** La relación más habitual es uno a muchos. La tabla del lado “muchos” contiene normalmente la clave ajena.

## 9. Integridad referencial

La integridad referencial evita referencias inválidas entre tablas relacionadas.

Puede impedir:

- insertar una clave ajena que no exista en la tabla principal;
- borrar un registro principal que todavía esté referenciado;
- modificar una clave sin actualizar sus referencias.

Según el motor, pueden configurarse acciones en cascada:

- actualizar en cascada;
- eliminar en cascada;
- restringir la operación;
- establecer valores nulos.

> ⚠️ **¡Foco Examen!:** Eliminar en cascada puede borrar automáticamente registros relacionados. No es una simple ocultación.

## 10. Consultas

Las consultas permiten obtener una vista de datos sin alterar necesariamente las tablas de origen.

Pueden:

- seleccionar campos;
- establecer criterios;
- ordenar;
- agrupar;
- calcular;
- combinar tablas;
- eliminar duplicados;
- limitar resultados.

### 10.1. Consulta de selección

Recupera registros que cumplen condiciones.

Ejemplo conceptual:

```sql
SELECT nombre, departamento
FROM empleados
WHERE activo = TRUE
ORDER BY nombre;
```

### 10.2. Criterios

Los criterios pueden utilizar:

- igualdad: `=`;
- desigualdad: `<>`;
- mayor o menor: `>`, `<`, `>=`, `<=`;
- intervalos;
- comodines;
- operadores lógicos `AND`, `OR`, `NOT`;
- comprobación de nulos.

### 10.3. Ordenación

Puede ser:

- ascendente;
- descendente;
- por uno o varios campos.

> ⚠️ **¡Foco Examen!:** Una consulta de selección muestra datos según criterios; no modifica por sí sola los registros de origen.

## 11. SQL y vista de diseño

Base permite trabajar mediante:

- asistente;
- vista de diseño;
- vista SQL.

SQL es el lenguaje utilizado para definir, consultar y manipular datos en sistemas relacionales.

Sentencias básicas:

| Sentencia | Función |
|---|---|
| `SELECT` | Consultar |
| `INSERT` | Insertar |
| `UPDATE` | Actualizar |
| `DELETE` | Eliminar |
| `CREATE TABLE` | Crear una tabla |

> ⚠️ **¡Foco Examen!:** `DELETE` elimina registros; `DROP TABLE` elimina la tabla completa, si el motor lo permite.

### 11.1. SQL: ejemplo didáctico relacional

Para estos ejemplos se supone un esquema independiente con tablas DEPARTAMENTO (ID_DEPARTAMENTO, NOMBRE) y EMPLEADO (ID_EMPLEADO, NOMBRE, ID_DEPARTAMENTO). Se usan identificadores SQL sin espacios. Si las tablas reales se crearon con nombres entrecomillados y distinta capitalización, adaptar los identificadores al motor.

```sql
SELECT e.NOMBRE, d.NOMBRE AS DEPARTAMENTO
FROM EMPLEADO e
INNER JOIN DEPARTAMENTO d
ON e.ID_DEPARTAMENTO = d.ID_DEPARTAMENTO;
```

```sql
SELECT ID_DEPARTAMENTO, COUNT(*) AS TOTAL
FROM EMPLEADO
GROUP BY ID_DEPARTAMENTO
HAVING COUNT(*) >= 2;
```

| Cláusula | Función |
|---|---|
| WHERE | Filtra registros antes de agrupar |
| INNER JOIN | Combina registros con coincidencia |
| GROUP BY | Agrupa por valores |
| HAVING | Filtra los grupos |
| IS NULL | Comprueba si falta un valor; no se sustituye por = NULL |

La ayuda actual del diseñador de consultas confirma que las funciones y uniones disponibles dependen del motor y del controlador. Estos ejemplos son SQL didáctico, no se han ejecutado en Base 24.8. [Ayuda oficial de diseño de consultas](https://help.libreoffice.org/latest/en-GB/text/sdatabase/02010100.html).

> ⚠️ **¡Foco Examen!:** WHERE y HAVING no son intercambiables.

## 12. Formularios

Los formularios facilitan la interacción con los datos.

Pueden incluir:

- cuadros de texto;
- cuadros combinados;
- listas;
- botones;
- casillas de verificación;
- etiquetas;
- controles de fecha;
- subformularios.

Un formulario puede estar vinculado a:

- una tabla;
- una consulta;
- una instrucción SQL.

### Subformularios

Permiten mostrar datos relacionados, por ejemplo:

- formulario principal: departamento;
- subformulario: empleados del departamento seleccionado.

> ⚠️ **¡Foco Examen!:** El formulario no sustituye a la tabla. Es una interfaz para visualizar o modificar los datos de una fuente vinculada.

## 13. Informes

Los informes presentan datos de forma estructurada y apta para impresión.

Pueden contener:

- encabezados;
- pies;
- agrupaciones;
- totales;
- campos calculados;
- numeración;
- imágenes;
- ordenación.

Los datos de un informe suelen proceder de una tabla o consulta.

| Formulario | Informe |
|---|---|
| Pensado para interacción | Pensado para presentación |
| Puede permitir edición | Normalmente no edita datos |
| Uso en pantalla | Uso en pantalla o impresión |

> ⚠️ **¡Foco Examen!:** El informe presenta información; el formulario está orientado a la entrada y edición.

## 14. Ordenación, búsqueda y filtrado

En tablas y formularios pueden aplicarse:

- orden ascendente o descendente;
- filtro automático;
- filtro estándar;
- filtro por selección;
- búsqueda de registros.

Filtrar no elimina registros: solo limita temporalmente los visibles.

> ⚠️ **¡Foco Examen!:** El filtro oculta temporalmente los registros que no cumplen el criterio; no los borra.

## 15. Importación y conexión a fuentes externas

Base puede trabajar con distintos orígenes, según controladores y componentes disponibles:

- hojas de cálculo;
- archivos de texto;
- bases de datos relacionales;
- conexiones JDBC u ODBC;
- libretas de direcciones;
- otras fuentes registradas.

### JDBC

Utiliza controladores Java.

### ODBC

Utiliza la infraestructura de conectividad de bases de datos del sistema operativo.

> ⚠️ **¡Foco Examen!:** Conectarse por JDBC u ODBC no convierte automáticamente la base externa en una base incrustada dentro del ODB.

### 15.1. Conectar una hoja de cálculo

En el asistente, seleccionar la conexión a una base existente de tipo hoja de cálculo, elegir el archivo y guardar el ODB. La guía 24.8 establece que esta conexión es **de solo lectura** respecto a los datos: se pueden consultar y generar informes, pero la edición de la hoja se realiza en Calc. Un formulario sobre una fuente de solo lectura no adquiere por ello capacidad de modificarla.

## 16. Registro de bases de datos

Una base registrada puede utilizarse como fuente de datos desde otros componentes de LibreOffice, especialmente Writer. En **Herramientas > Opciones > LibreOffice Base > Bases de datos**, seleccionar Nuevo, localizar el ODB, asignar un nombre de registro y aceptar. En Writer o Calc, **Ctrl + Mayús + F4** o **Ver > Orígenes de datos** muestra las fuentes registradas.

Esto permite, por ejemplo:

- combinación de correspondencia;
- etiquetas;
- cartas personalizadas;
- inserción de campos de base de datos.

> ⚠️ **¡Foco Examen!:** Registrar una base de datos la hace accesible para LibreOffice; no significa publicarla ni compartirla externamente.

## 17. Seguridad y copias de respaldo

Buenas prácticas:

- realizar copias periódicas del archivo ODB y de la base externa;
- evitar editar simultáneamente una base incrustada sin soporte multiusuario;
- restringir permisos;
- usar contraseñas y cifrado cuando el sistema lo permita;
- cerrar correctamente la base antes de copiarla;
- verificar restauraciones.

En bases externas, la seguridad depende también del gestor, servidor, usuarios, roles y permisos configurados.

> ⚠️ **¡Foco Examen!:** Copiar solo el archivo ODB puede ser insuficiente cuando los datos están alojados en un servidor externo.

## 18. Atajos y operaciones habituales

| Acción | Atajo habitual |
|---|---|
| Nuevo documento (**guía 24.8 en español**) | **Ctrl + U** |
| Abrir | **Ctrl + O** |
| Guardar (**guía 24.8 en español**) | **Ctrl + G** |
| Buscar (**guía 24.8 en español**) | **Ctrl + B** |
| Deshacer | **Ctrl + Z** |
| Rehacer | **Ctrl + Y** |
| Copiar | **Ctrl + C** |
| Cortar | **Ctrl + X** |
| Pegar | **Ctrl + V** |

Los atajos pueden variar según contexto, sistema operativo o configuración.

### 18.1. Atajos en la guía española 24.8

Los atajos **generales** de la guía **24.8** son **Ctrl + U** (nuevo), **Ctrl + G** (guardar) y **Ctrl + B** (buscar). En otras disposiciones pueden diferir. **Ctrl + Mayús + F4** abre los orígenes de datos desde **Writer/Calc**, no crea una base.

> ⚠️ **¡Foco Examen!:** **Ctrl + Mayús + F4** muestra fuentes registradas en Writer/Calc, mientras un documento **ODB** conectado a servidor no almacena necesariamente todos los registros del servidor.

## 19. Esquema final

```text
LIBREOFFICE BASE
├─ Archivo nativo: ODB
├─ Objetos
│  ├─ Tablas: almacenan
│  ├─ Consultas: seleccionan y calculan
│  ├─ Formularios: introducen y editan
│  └─ Informes: presentan e imprimen
├─ Estructura
│  ├─ Campo = columna
│  ├─ Registro = fila
│  ├─ Clave primaria = identificación única
│  └─ Clave ajena = relación
├─ Relaciones
│  ├─ Uno a uno
│  ├─ Uno a muchos
│  └─ Muchos a muchos
├─ Consultas
│  ├─ Criterios
│  ├─ Ordenación
│  ├─ Agrupación
│  └─ SQL
└─ Conectividad
   ├─ Base incrustada
   ├─ JDBC
   ├─ ODBC
   └─ Fuentes registradas
```

> ⚠️ **¡Foco Examen!:** La secuencia conceptual esencial es tabla para almacenar, consulta para seleccionar, formulario para introducir y editar, e informe para presentar.

## 20. Comparativa práctica de relaciones y objetos — **29/10/2026**

| Concepto | Uso en LibreOffice Base | Precisión de examen |
|---|---|---|
| **Tabla** | Guarda registros y campos | El **registro** es fila y el **campo** es columna |
| **Clave primaria** | Identifica un registro de forma **única** | Se referencia desde otras tablas |
| **Clave foránea** | Vincula un registro con clave de otra tabla | Habitual en el lado **muchos** de relación uno a muchos |
| **Herramientas → Relaciones** | Diseña relaciones entre tablas | Disponible si el **motor de base de datos admite relaciones** |
| **Actualización en cascada** | Propaga cambios de clave primaria a claves foráneas relacionadas | Depende del soporte del motor |
| **Eliminación en cascada** | Puede eliminar también registros relacionados dependientes | **Riesgo de pérdida de datos** |
| **Consulta** | Selecciona campos, registros y criterios; puede ordenar | No equivale a almacenar otra tabla por sí sola |
| **Formulario** | Facilita introducción y edición de datos | Utiliza controles |
| **Orígenes de datos en Writer/Calc** | **Ctrl + Mayús + F4** | Abre vista de orígenes de datos |

> ⚠️ **¡Foco Examen!:** La **clave primaria** identifica el registro de una tabla; la **clave foránea** hace referencia a ella desde otra tabla. La **eliminación en cascada** puede borrar automáticamente registros dependientes y **solo funciona si el motor lo permite**.

> ⚠️ **¡Foco Examen!:** Una **consulta** selecciona y muestra datos según criterios; un **formulario** facilita capturarlos o modificarlos. **Herramientas → Relaciones** sirve para configurar vínculos entre tablas, no para crear informes.

**Documentación oficial contrastada:** https://help.libreoffice.org/latest/es/text/sdatabase/05020000.html ; https://help.libreoffice.org/latest/es/text/sdatabase/05020100.html ; https://help.libreoffice.org/latest/es/text/sdatabase/02000000.html ; https://help.libreoffice.org/latest/es/text/sdatabase/04000000.html ; https://help.libreoffice.org/latest/es/text/shared/guide/database_main.html . **20 preguntas**; quedan pendientes auditoría integral y prueba funcional.

## 21. Consultas y formularios: supuestos prácticos — **05/11/2026**

| Concepto | Expresión u operación | Efecto |
|---|---|---|
| Contar filas | `SELECT COUNT(*) FROM empleados` | Cuenta todas las filas |
| Contar datos de un campo | `COUNT(departamento)` | Excluye registros con departamento **NULL** |
| Parámetro | `WHERE departamento = :Departamento` | Solicita un valor al ejecutar |
| Criterios en la misma fila de diseño | Condiciones de columnas en una misma fila | **Y (AND)** |
| Criterios en distintas filas de diseño | Condiciones en diferentes filas | **O (OR)** |
| Subformulario | Empleado / solicitudes relacionadas | Muestra datos dependientes del registro principal |

La disponibilidad de funciones puede depender del **motor y controlador**. La consulta de selección no modifica por sí misma las tablas.

> ⚠️ **¡Foco Examen!:** **COUNT(*)** cuenta filas aunque el campo tenga **NULL**; **COUNT(campo)** no cuenta los nulos. **:Departamento** es un parámetro que se solicita al ejecutar.

**Cierre editorial:** [informe de lote **05/11/2026**](../cierre-editorial-36-39-2026-11-05.md). Validación funcional transversal aún pendiente.

**Revisión focal 09/12/2026:** [Guía de iniciación 24.8, capítulo 8](https://books.libreoffice.org/es/GS248/GS24808-IniciacionABase.html); ayuda actual 26.2 de diseño de consultas e índices, diferenciada de la versión exigida. Ejemplos SQL didácticos no ejecutados en Base 24.8.
