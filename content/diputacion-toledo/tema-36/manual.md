# Tema 36 · LibreOffice 24 Calc

## Epígrafe oficial

**LibreOffice 24 II. Elaboración y uso de hojas de cálculo con LibreOffice 24 Calc.**

**Estado editorial:** `AUDITADO`

## 1. Concepto y finalidad

LibreOffice Calc es la aplicación de hoja de cálculo de LibreOffice. Permite **introducir, calcular, analizar, ordenar, filtrar y representar datos** mediante tablas, fórmulas, funciones y gráficos.

El formato nativo de Calc es **ODS**.

| Elemento | Función |
|---|---|
| Libro | Archivo completo de Calc |
| Hoja | Cada pestaña incluida en el libro |
| Celda | Intersección de fila y columna |
| Rango | Conjunto de celdas |
| Fórmula | Expresión que calcula un resultado |
| Función | Fórmula predefinida |

> ⚠️ **¡Foco Examen!:** El libro puede contener varias hojas. Una hoja no es un archivo independiente salvo que se exporte o copie a otro libro.

## 2. Interfaz de Calc

La ventana incluye:

- barra de menús;
- barras de herramientas;
- cuadro de nombre;
- barra de fórmulas;
- encabezados de filas y columnas;
- área de celdas;
- pestañas de hojas;
- barra de estado.

El **cuadro de nombre** muestra la referencia de la celda activa o del rango seleccionado. La **barra de fórmulas** permite introducir o modificar datos y fórmulas.

> ⚠️ **¡Foco Examen!:** La barra de fórmulas muestra la fórmula almacenada; la celda muestra normalmente su resultado.

## 3. Filas, columnas, celdas y rangos

Las columnas se identifican con letras y las filas con números. La referencia `B4` designa la celda situada en la columna B y fila 4.

Un rango continuo se expresa con dos referencias separadas por dos puntos, por ejemplo `A1:C5`.

Según la guía de iniciación de Calc **24.8**, cada documento admite hasta **10.000 hojas**, cada una con **1.048.576 filas** y **16.384 columnas** (última columna **XFD**).

### Selección

- una celda: clic;
- rango continuo: arrastre o **Mayús + clic**;
- rangos no contiguos: **Ctrl + selección**;
- toda la hoja: cuadro de la esquina superior izquierda; los atajos de selección dependen de la configuración y del contexto.

> ⚠️ **¡Foco Examen!:** `A1:C5` incluye todas las celdas comprendidas entre ambas referencias, no solo A1 y C5.

## 4. Introducción y edición de datos

Una celda puede contener:

- texto;
- número;
- fecha;
- hora;
- porcentaje;
- moneda;
- fórmula.

Para editar el contenido puede utilizarse doble clic, la barra de fórmulas o **F2**.

### Relleno automático

El controlador de relleno permite copiar valores, fórmulas o continuar series. Al arrastrarlo sobre una fórmula, las referencias relativas se ajustan.

> ⚠️ **¡Foco Examen!:** El controlador de relleno no siempre copia literalmente: puede continuar series o adaptar referencias.

## 5. Fórmulas y operadores

Todas las fórmulas comienzan con el signo **=**.

Ejemplos:

- `=A1+B1`
- `=A1*10%`
- `=(A1+B1)/2`
- `=SUMA(A1:A10)`

El orden ordinario de cálculo respeta:

1. paréntesis;
2. potencias;
3. multiplicación y división;
4. suma y resta.

| Operador | Significado |
|---|---|
| `+` | Suma |
| `-` | Resta |
| `*` | Multiplicación |
| `/` | División |
| `^` | Potencia |
| `=` | Igual |
| `<>` | Distinto |
| `>` / `<` | Mayor / menor |
| `>=` / `<=` | Mayor o igual / menor o igual |
| `%` | Porcentaje |
| `&` | Concatenación de texto |

> ⚠️ **¡Foco Examen!:** `=1+2*3` devuelve 7, mientras que `=(1+2)*3` devuelve 9.

## 6. Referencias relativas, absolutas y mixtas

| Tipo | Ejemplo | Comportamiento al copiar |
|---|---|---|
| Relativa | `A1` | Cambia fila y columna |
| Absoluta | `$A$1` | No cambia |
| Mixta | `$A1` | Columna fija |
| Mixta | `A$1` | Fila fija |

La tecla **F4** alterna los distintos tipos de referencia mientras se edita una fórmula. La fijación mediante `# Tema 36 · LibreOffice 24 Calc

## Epígrafe oficial

**LibreOffice 24 II. Elaboración y uso de hojas de cálculo con LibreOffice 24 Calc.**

**Estado editorial:** `AUDITADO`

## 1. Concepto y finalidad

LibreOffice Calc es la aplicación de hoja de cálculo de LibreOffice. Permite **introducir, calcular, analizar, ordenar, filtrar y representar datos** mediante tablas, fórmulas, funciones y gráficos.

El formato nativo de Calc es **ODS**.

| Elemento | Función |
|---|---|
| Libro | Archivo completo de Calc |
| Hoja | Cada pestaña incluida en el libro |
| Celda | Intersección de fila y columna |
| Rango | Conjunto de celdas |
| Fórmula | Expresión que calcula un resultado |
| Función | Fórmula predefinida |

> ⚠️ **¡Foco Examen!:** El libro puede contener varias hojas. Una hoja no es un archivo independiente salvo que se exporte o copie a otro libro.

## 2. Interfaz de Calc

La ventana incluye:

- barra de menús;
- barras de herramientas;
- cuadro de nombre;
- barra de fórmulas;
- encabezados de filas y columnas;
- área de celdas;
- pestañas de hojas;
- barra de estado.

El **cuadro de nombre** muestra la referencia de la celda activa o del rango seleccionado. La **barra de fórmulas** permite introducir o modificar datos y fórmulas.

> ⚠️ **¡Foco Examen!:** La barra de fórmulas muestra la fórmula almacenada; la celda muestra normalmente su resultado.

## 3. Filas, columnas, celdas y rangos

Las columnas se identifican con letras y las filas con números. La referencia `B4` designa la celda situada en la columna B y fila 4.

Un rango continuo se expresa con dos referencias separadas por dos puntos, por ejemplo `A1:C5`.

Según la guía de iniciación de Calc **24.8**, cada documento admite hasta **10.000 hojas**, cada una con **1.048.576 filas** y **16.384 columnas** (última columna **XFD**).

### Selección

- una celda: clic;
- rango continuo: arrastre o **Mayús + clic**;
- rangos no contiguos: **Ctrl + selección**;
- toda la hoja: cuadro de la esquina superior izquierda; los atajos de selección dependen de la configuración y del contexto.

> ⚠️ **¡Foco Examen!:** `A1:C5` incluye todas las celdas comprendidas entre ambas referencias, no solo A1 y C5.

## 4. Introducción y edición de datos

Una celda puede contener:

- texto;
- número;
- fecha;
- hora;
- porcentaje;
- moneda;
- fórmula.

Para editar el contenido puede utilizarse doble clic, la barra de fórmulas o **F2**.

### Relleno automático

El controlador de relleno permite copiar valores, fórmulas o continuar series. Al arrastrarlo sobre una fórmula, las referencias relativas se ajustan.

> ⚠️ **¡Foco Examen!:** El controlador de relleno no siempre copia literalmente: puede continuar series o adaptar referencias.

## 5. Fórmulas y operadores

Todas las fórmulas comienzan con el signo **=**.

Ejemplos:

- `=A1+B1`
- `=A1*10%`
- `=(A1+B1)/2`
- `=SUMA(A1:A10)`

El orden ordinario de cálculo respeta:

1. paréntesis;
2. potencias;
3. multiplicación y división;
4. suma y resta.

| Operador | Significado |
|---|---|
| `+` | Suma |
| `-` | Resta |
| `*` | Multiplicación |
| `/` | División |
| `^` | Potencia |
| `=` | Igual |
| `<>` | Distinto |
| `>` / `<` | Mayor / menor |
| `>=` / `<=` | Mayor o igual / menor o igual |
| `%` | Porcentaje |
| `&` | Concatenación de texto |

> ⚠️ **¡Foco Examen!:** `=1+2*3` devuelve 7, mientras que `=(1+2)*3` devuelve 9.

## 6. Referencias relativas, absolutas y mixtas

| Tipo | Ejemplo | Comportamiento al copiar |
|---|---|---|
| Relativa | `A1` | Cambia fila y columna |
| Absoluta | `$A$1` | No cambia |
| Mixta | `$A1` | Columna fija |
| Mixta | `A$1` | Fila fija |

 se refiere al comportamiento al **copiar** fórmulas. Si se desplaza el área referenciada, por ejemplo al insertar filas o columnas, Calc puede actualizar también las referencias absolutas. [Ayuda oficial 26.2 sobre referencias](https://help.libreoffice.org/latest/es/text/scalc/guide/relativ_absolut_ref.html); comprobación específica de este matiz en instalación 24.8 pendiente.

> ⚠️ **¡Foco Examen!:** El signo `$` fija únicamente la fila o columna a la que precede.

## 7. Funciones esenciales

### Matemáticas y estadísticas

- `SUMA(rango)`
- `PROMEDIO(rango)`
- `MAX(rango)`
- `MIN(rango)`
- `CONTAR(rango)`
- `CONTARA(rango)`
- `REDONDEAR(número; decimales)`

### Condicionales

- `SI(prueba; valor_si_verdadero; valor_si_falso)`
- `CONTAR.SI(rango; criterio)`
- `SUMAR.SI(rango; criterio; rango_suma)`

### Texto y fechas

- `CONCATENAR(...)` o unión mediante `&`;
- `HOY()`;
- `AHORA()`;
- funciones de año, mes y día.

El separador habitual de argumentos en la configuración española es el **punto y coma (`;`)**.

> ⚠️ **¡Foco Examen!:** `CONTAR` cuenta celdas numéricas; `CONTARA` cuenta celdas no vacías.

## 8. Errores frecuentes

| Error | Significado habitual |
|---|---|
| `#DIV/0!` | División entre cero |
| `#NOMBRE?` | Nombre o función no reconocida |
| `#VALOR!` | Tipo de dato incompatible |
| `#REF!` | Referencia no válida |
| `#N/A` | Valor no disponible |

> ⚠️ **¡Foco Examen!:** Mostrar un error no implica que Calc haya dejado de funcionar; normalmente indica un problema en datos, referencias o fórmula.

## 9. Formato de celdas

Puede configurarse:

- tipo de número;
- decimales;
- porcentaje;
- moneda;
- fecha y hora;
- fuente;
- alineación;
- bordes;
- fondo;
- protección.

El formato modifica la presentación, no necesariamente el valor almacenado.

### Formato condicional

Aplica estilos según reglas, valores, escalas de color o condiciones.

> ⚠️ **¡Foco Examen!:** Formatear un número como porcentaje no equivale a dividirlo manualmente entre 100; el valor subyacente y su visualización deben distinguirse.

## 10. Ordenación y filtros

### Ordenar

Permite reorganizar filas según una o varias claves, en orden ascendente o descendente.

### Filtro automático

Añade listas desplegables a los encabezados para mostrar solo los registros que cumplen determinados criterios.

### Filtro estándar y avanzado

Permiten utilizar varios criterios y condiciones más complejas.

| Operación | Efecto |
|---|---|
| Ordenar | Cambia el orden de los registros |
| Filtrar | Oculta temporalmente los que no cumplen |

> ⚠️ **¡Foco Examen!:** Filtrar no borra los datos; únicamente oculta temporalmente las filas excluidas.

## 11. Validación de datos

La validación restringe lo que puede introducirse en una celda, por ejemplo:

- números dentro de un intervalo;
- fechas válidas;
- listas de valores permitidos;
- longitudes concretas.

En **Datos > Validez** se configuran criterios, ayuda de entrada y alertas. La guía Calc 24.8 distingue cuatro acciones ante una entrada no válida:

| Acción | Efecto |
|---|---|
| Detener | Rechaza la entrada |
| Advertencia | Permite aceptar o cancelar |
| Información | Permite aceptar o cancelar |
| Macro | Ejecuta la macro configurada |

La validez no garantiza por sí sola la ausencia de datos incorrectos. La herramienta Detective permite marcar entradas no válidas.

> ⚠️ **¡Foco Examen!:** La validación controla la entrada; no sustituye por sí sola la protección de hoja.

## 12. Hojas y libros

Es posible:

- insertar, eliminar, renombrar y mover hojas;
- copiar una hoja dentro del libro o a otro libro;
- ocultar y mostrar hojas;
- referenciar celdas de otras hojas.

Ejemplo de referencia a otra hoja: `Hoja2.A1`.

> ⚠️ **¡Foco Examen!:** Renombrar una hoja puede actualizar referencias internas, pero no convierte la hoja en otro archivo.

## 13. Gráficos

Los gráficos representan visualmente datos seleccionados. Tipos habituales:

- columnas;
- barras;
- líneas;
- sectores;
- áreas;
- dispersión.

Un gráfico puede estar vinculado a los datos y actualizarse cuando estos cambian.

> ⚠️ **¡Foco Examen!:** Un gráfico no sustituye a los datos de origen; los representa.

## 14. Impresión y áreas de impresión

Calc permite:

- definir áreas de impresión;
- repetir filas o columnas como títulos;
- ajustar escala;
- configurar orientación y márgenes;
- insertar encabezados y pies;
- previsualizar saltos de página.

El comando general de impresión se abre con **Ctrl + P**.

> ⚠️ **¡Foco Examen!:** Definir un área de impresión limita qué celdas se imprimen, pero no elimina las restantes.

## 15. Protección

Puede protegerse:

- una hoja;
- la estructura del libro;
- determinadas celdas.

Para que la protección de celdas sea efectiva debe protegerse la hoja correspondiente.

> ⚠️ **¡Foco Examen!:** Marcar una celda como protegida no produce efecto mientras la hoja no esté protegida.

## 16. Importación, exportación y compatibilidad

Calc abre y guarda formatos como:

- **ODS**;
- XLSX;
- XLS;
- CSV;
- PDF mediante exportación.

Al guardar en formatos ajenos puede aparecer un aviso por posibles diferencias de compatibilidad.

> ⚠️ **¡Foco Examen!:** CSV guarda texto tabular de una sola hoja, no los gráficos, los estilos ni la estructura de un libro ODS. La [guía de iniciación de Calc 24.8](https://books.libreoffice.org/en/GS248/GS24803-GettingStartedWithCalc.html) documenta cómo exportar valores y expresiones de fórmula; la [ayuda 26.2](https://help.libreoffice.org/latest/en-GB/text/scalc/guide/csv_formula.html) explica la selección entre resultados y expresiones como texto. Guardar la expresión en el CSV no equivale a conservar un libro de cálculo funcional. Cotejo documental, sin ejecutar Calc 24.8.

## 17. Atajos esenciales

| Acción | Atajo |
|---|---|
| Guardar (**guía 24.8 en español**) | **Ctrl + G** |
| Guardar como | **Ctrl + Mayús + S** |
| Buscar (**guía 24.8 en español**) | **Ctrl + B** |
| Reemplazar | **Ctrl + H** |
| Editar celda | **F2** |
| Alternar referencias | **F4** |
| Insertar función | **Ctrl + F2** |
| Formato de celdas | **Ctrl + 1** |
| Imprimir | **Ctrl + P** |
| Recalcular | **F9** |

### 17.1. Atajos y variaciones de idioma

En el **Apéndice A de la Guía de iniciación 24.8 en español**, aplicable también a **Calc**, los atajos generales son **Ctrl + G** para guardar, **Ctrl + B** para buscar y **Ctrl + U** para un documento nuevo. En una instalación o ayuda internacional pueden aparecer **Ctrl + S**, **Ctrl + F** y **Ctrl + N** respectivamente. **F2** y **F4** son atajos específicos verificados por la ayuda de Calc.

| Acción | Guía española **24.8** | Otras configuraciones posibles |
|---|---|---|
| Guardar | **Ctrl + G** | **Ctrl + S** |
| Buscar | **Ctrl + B** | **Ctrl + F** |
| Nuevo documento | **Ctrl + U** | **Ctrl + N** |
| Editar celda | **F2** | Función de Calc |
| Alternar referencias | **F4** | Se aplica al editar una fórmula con el cursor en una referencia |

> ⚠️ **¡Foco Examen!:** **F4** cambia el tipo de referencia de Calc. **Ctrl + G** corresponde a **Guardar** en la guía española **24.8**; no confundas esos atajos ni traslades sin comprobar los de otra localización.

## 18. Esquema final

```text
CALC
├─ Libro (.ods)
│  └─ Hojas
├─ Celdas y rangos
├─ Fórmulas (=)
│  ├─ operadores
│  ├─ referencias relativas
│  ├─ referencias absolutas
│  └─ funciones
├─ Datos
│  ├─ ordenar
│  ├─ filtrar
│  └─ validar
├─ Presentación
│  ├─ formato
│  ├─ formato condicional
│  └─ gráficos
└─ Salida
   ├─ impresión
   ├─ PDF
   └─ exportación
```

> ⚠️ **¡Foco Examen!:** Las trampas más frecuentes son distinguir libro y hoja, fórmula y función, valor y formato, referencia relativa y absoluta, ordenar y filtrar, y ODS frente a CSV.

## 19. Referencias y funciones: comparativa para el examen — **29/10/2026**

| Elemento | Ejemplo | Comportamiento en Calc |
|---|---|---|
| Referencia **relativa** | `A1` | Cambia al copiar la fórmula según el desplazamiento |
| Referencia **absoluta** | `$A$1` | Fija **columna y fila** al copiar |
| Referencia **mixta** de fila | `A$1` | Fija la **fila**, permite variar la columna |
| Referencia **mixta** de columna | `$A1` | Fija la **columna**, permite variar la fila |
| **F4** durante edición de referencia | `A1` | Ciclo: **`$A$1` → `A$1` → `$A1` → `A1`** |
| **CONTAR** | `=CONTAR(A1:A5)` | Cuenta celdas con **números** |
| **CONTARA** | `=CONTARA(A1:A5)` | Cuenta las **no vacías** |
| **SUMA** | `=SUMA(2;3;4)` | Devuelve **9** |
| **SI.ERROR** | `=SI.ERROR(1/0;0)` | Devuelve el valor alternativo **0** |

> ⚠️ **¡Foco Examen!:** El signo `$` fija solo la coordenada situada a su derecha. **`$A1`** fija columna; **`A$1`** fija fila. **`$A$1`** fija ambas. En **Calc**, la tecla **F4** alterna estas cuatro formas en el orden indicado.

> ⚠️ **¡Foco Examen!:** **CONTAR** no equivale a **CONTARA**. Una celda que contiene texto se computa con **CONTARA**, pero no con **CONTAR** si no contiene un valor numérico.

**Fuentes oficiales:** [referencias relativas y absolutas](https://help.libreoffice.org/latest/es/text/scalc/guide/relativ_absolut_ref.html), [CONTAR y CONTARA](https://help.libreoffice.org/latest/es/text/scalc/02/08080000.html), [SUMA](https://help.libreoffice.org/latest/es/text/scalc/01/func_sum.html) y [SI.ERROR](https://help.libreoffice.org/latest/es/text/scalc/01/04060104.html). Banco ampliado a **20 preguntas**; quedan pendientes auditoría editorial completa y prueba funcional.

## 20. Casos prácticos de examen — **05/11/2026**

| Operación | Entrada | Resultado |
|---|---|---|
| Copiar fórmula **mixta** una fila abajo | `=$A2+B$1` de **C2** a **C3** | `=$A3+B$1` |
| Función **SI** | `=SI(A1>=5;"APTO";"NO APTO")` con **A1=7** | **APTO** |
| Contar según criterio | `=CONTAR.SI(A1:A4;">5")` con **3,7,9,5** | **2** |
| Guardar en español 24.8 | **Ctrl + G** | Guarda el documento |

El filtro limita temporalmente los registros mostrados; ordenar cambia su disposición. No son operaciones equivalentes ni eliminan los datos.

> ⚠️ **¡Foco Examen!:** Al copiar `$A2` varía la **fila**; al copiar `B$1` varía la **columna**. **CONTAR.SI** aplica criterio, **CONTAR** cuenta números sin criterio.

**Cierre editorial:** **05/11/2026**, [informe de lote](../cierre-editorial-36-39-2026-11-05.md). Pendiente certificación funcional transversal.

**Revisión focal 09/12/2026:** [Guía Calc 24.8, iniciación](https://books.libreoffice.org/en/GS248/GS24803-GettingStartedWithCalc.html), [Calc Guide 24.8, datos y validez](https://books.libreoffice.org/en/CG248/CG24802-EnteringandEditingData.html), [ayuda 26.2 CSV](https://help.libreoffice.org/latest/en-GB/text/scalc/guide/csv_formula.html). Se distingue la versión de las fuentes; sin prueba real 24.8.
