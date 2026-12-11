# Tema 34 · Microsoft Windows 11 Pro III. Impresión y escaneado de documentos

## Epígrafe oficial

**Microsoft Windows 11 Pro III. Impresión y escaneado de documentos desde Microsoft Windows 11.**

## 1. Impresión en Windows 11

La impresión consiste en enviar un documento, imagen o contenido digital a una impresora física o virtual mediante el sistema de impresión de Windows.

Elementos básicos:

- aplicación desde la que se imprime;
- impresora seleccionada;
- controlador o sistema de compatibilidad;
- cola de impresión;
- configuración del trabajo;
- dispositivo físico o impresora virtual.

> ⚠️ **¡Foco Examen!:** La aplicación genera el trabajo, pero Windows administra la cola y lo remite a la impresora seleccionada.

## 2. Instalación de impresoras

Ruta habitual:

**Inicio → Configuración → Bluetooth y dispositivos → Impresoras y escáneres → Agregar dispositivo**.

Windows puede detectar:

- impresoras USB;
- impresoras Wi-Fi;
- impresoras de red;
- dispositivos multifunción;
- impresoras compatibles con IPP;
- impresoras virtuales, como Microsoft Print to PDF.

Si la impresora no aparece automáticamente, puede agregarse manualmente mediante:

- nombre del recurso compartido;
- dirección IP o nombre de host;
- detección en red;
- puerto local o TCP/IP;
- controlador proporcionado por Windows o el fabricante.

> ⚠️ **¡Foco Examen!:** Agregar una impresora no equivale a establecerla como predeterminada.

## 3. Impresora predeterminada

La impresora predeterminada es la que Windows propone inicialmente en los cuadros de impresión.

Windows puede:

- permitir elegirla manualmente;
- administrar automáticamente la impresora predeterminada usando la última utilizada, si esa opción está activada.

| Opción | Efecto |
|---|---|
| Predeterminada manual | El usuario fija una impresora concreta |
| Administración automática | Windows establece como predeterminada la última impresora utilizada; en equipos móviles puede cambiar a la última utilizada en una nueva ubicación |

> ⚠️ **¡Foco Examen!:** Para fijar manualmente una impresora, desactivar primero **Permitir que Windows administre mi impresora predeterminada**, seleccionar el dispositivo y pulsar **Establecer como predeterminada**.

## 4. Cuadro de impresión

El atajo general de impresión es **Ctrl + P**.

Las opciones dependen de la aplicación y de la impresora, pero suelen incluir:

- impresora;
- número de copias;
- intervalo de páginas;
- orientación vertical u horizontal;
- tamaño de papel;
- impresión a una o dos caras;
- color o escala de grises;
- calidad;
- páginas por hoja;
- intercalado;
- vista previa.

### Intervalos habituales

| Selección | Resultado |
|---|---|
| Todo | Imprime todo el documento |
| Página actual | Solo la página activa |
| Selección | Solo el contenido seleccionado, si la aplicación lo admite |
| Intervalo | Páginas concretas, por ejemplo `1-3,5` |

> ⚠️ **¡Foco Examen!:** **Ctrl + P** abre el cuadro de impresión; no envía necesariamente el trabajo sin confirmación.

### 4.1. Ejemplos prácticos de configuración

| Opción | Resultado |
|---|---|
| Dos copias intercaladas de tres páginas | 1, 2, 3; 1, 2, 3 |
| Dos copias sin intercalar | 1, 1; 2, 2; 3, 3 |
| Dúplex | Impresión por ambas caras; el borde de volteo determina la orientación |
| Dos páginas por hoja | Dos páginas del documento en una cara del papel |

Con 8 páginas, una copia, dos páginas por cara y dúplex se necesitan **2 hojas**, si el dispositivo y la aplicación admiten esa combinación. Dúplex por borde largo suele ser apropiado para lectura vertical tipo libro; borde corto, para volteo tipo bloc en orientación vertical.

> ⚠️ **¡Foco Examen!:** Intercalar cambia el orden de las copias, no el número de páginas. Páginas por hoja y dúplex son opciones distintas.

## 5. Impresión a PDF

**Microsoft Print to PDF** crea un archivo PDF en lugar de enviar el trabajo a una impresora física.

El usuario debe:

1. elegir Microsoft Print to PDF;
2. pulsar Imprimir;
3. seleccionar nombre y ubicación;
4. guardar el archivo.

No debe confundirse con:

- imprimir en papel;
- guardar el documento en su formato original;
- exportar mediante una función propia de la aplicación.

> ⚠️ **¡Foco Examen!:** Imprimir a PDF genera un archivo nuevo; no modifica automáticamente el documento original.

## 6. Cola de impresión

La cola muestra los trabajos pendientes, en curso, pausados o con error.

Desde ella puede:

- pausar un trabajo;
- reanudarlo;
- cancelarlo;
- comprobar su estado;
- identificar bloqueos.

La cancelación puede no ser inmediata si parte del trabajo ya se ha enviado al dispositivo.

| Estado | Significado |
|---|---|
| Imprimiendo | Trabajo en proceso |
| En pausa | Detenido temporalmente |
| Error | Existe una incidencia |
| Eliminando | Windows intenta retirarlo de la cola |

> ⚠️ **¡Foco Examen!:** Cancelar un trabajo en la cola no garantiza que la impresora deje de imprimir instantáneamente si ya recibió datos.

## 7. Problemas frecuentes de impresión

Comprobaciones básicas:

- impresora encendida;
- papel disponible;
- ausencia de atascos;
- tinta o tóner suficiente;
- conexión USB o red;
- impresora correcta seleccionada;
- cola sin trabajos bloqueados;
- controlador actualizado;
- dispositivo no configurado como sin conexión.

Una prueba útil es imprimir una página de prueba o imprimir desde otra aplicación.

> ⚠️ **¡Foco Examen!:** Un fallo al imprimir desde una sola aplicación no demuestra por sí solo que la impresora esté averiada.

## 8. Escáneres y dispositivos multifunción

Un escáner convierte documentos o imágenes en archivos digitales.

Windows 11 puede detectar:

- escáneres USB;
- escáneres de red;
- dispositivos multifunción;
- escáneres compatibles con eSCL o sistemas modernos de digitalización.

Ruta habitual:

**Inicio → Configuración → Bluetooth y dispositivos → Impresoras y escáneres**.

En un dispositivo multifunción, Windows puede mostrar funciones separadas de impresión y escaneado.

> ⚠️ **¡Foco Examen!:** Que Windows detecte una impresora multifunción no implica necesariamente que la función de escáner esté correctamente instalada.

## 9. Aplicación Escáner de Windows

La aplicación **Escáner de Windows** permite digitalizar documentos e imágenes, pero **puede no venir instalada**: si no aparece, Microsoft indica que se obtenga desde **Microsoft Store**.

Opciones habituales:

- selección del escáner;
- origen: cristal, alimentador o automático;
- tipo de archivo;
- modo de color;
- resolución;
- ubicación de guardado;
- vista previa;
- digitalización final.

**El alimentador automático (ADF)** no implica que el escáner tenga lectura **dúplex**: algunos alimentadores digitalizan una sola cara y requieren girar las hojas manualmente.

### Orígenes de digitalización

| Origen | Uso habitual |
|---|---|
| Cristal o cama plana | Fotografías, documentos únicos o material delicado |
| Alimentador automático | Varias páginas seguidas |
| Automático | El dispositivo decide el origen disponible |

> ⚠️ **¡Foco Examen!:** El alimentador automático facilita varias páginas, pero no todos los modelos admiten doble cara.

## 10. Formatos de archivo

Formatos frecuentes:

| Formato | Uso característico |
|---|---|
| PDF | Documentos, especialmente varias páginas |
| JPEG | Fotografías y archivos de tamaño moderado |
| PNG | Imágenes con buena calidad y sin pérdidas destructivas |
| TIFF | Archivo de alta calidad, a menudo de mayor tamaño |

La disponibilidad depende de la aplicación y del dispositivo. En particular, la documentación de Microsoft de **Escáner de Windows (Windows Scan)** enumera **JPEG, PNG, TIFF y mapa de bits (BMP)**. PDF no figura entre las opciones documentadas de esa aplicación; para crear un PDF multipágina puede recurrirse a otro programa compatible o a una conversión posterior. Un PDF que solo contiene imágenes no ofrece necesariamente texto seleccionable: para reconocer caracteres se requiere OCR, que es una operación distinta de escanear.

[Microsoft Support: instalar y usar un escáner](https://support.microsoft.com/en-us/windows/hardware/printer/install-and-use-a-scanner-in-windows).

> ⚠️ **¡Foco Examen!:** JPEG suele reducir tamaño mediante compresión con pérdida; PNG conserva mejor gráficos y texto nítido.

## 11. Resolución y color

La resolución se expresa normalmente en **ppp o dpi**.

- mayor resolución: más detalle y archivo mayor;
- menor resolución: menos detalle y archivo menor.

Modos habituales:

- color;
- escala de grises;
- blanco y negro.

Para documentos de texto, una resolución moderada suele ser suficiente. Para fotografías o ampliaciones, puede requerirse mayor resolución.

> ⚠️ **¡Foco Examen!:** Aumentar los dpi incrementa el detalle potencial, pero también el tamaño del archivo y el tiempo de digitalización.

## 12. Vista previa, recorte y guardado

La vista previa permite:

- comprobar orientación;
- ajustar el área;
- evitar márgenes innecesarios;
- verificar que el documento está recto;
- elegir el encuadre.

En la aplicación **Escáner de Windows**, la digitalización se guarda automáticamente en la carpeta seleccionada. Si no se eligió destino, la ubicación predeterminada documentada por Microsoft es la carpeta **Imágenes/Scans** del perfil de usuario. El nombre y ubicación concretos pueden variar si se cambian las opciones.

Es imprescindible comprobar que el archivo resultante figura en la ubicación de destino.

## 13. Impresión y escaneado en red

En red intervienen:

- conectividad;
- permisos;
- disponibilidad del dispositivo;
- dirección o nombre del equipo;
- configuración del servidor de impresión, si existe;
- controlador o protocolo compatible.

Una impresora compartida puede instalarse mediante una ruta del tipo:

```text
\\servidor\impresora
```

> ⚠️ **¡Foco Examen!:** Una impresora de red puede estar instalada en el equipo y, aun así, no estar disponible si falla la red o el servidor.

## 14. Seguridad y protección de datos

En entornos administrativos deben evitarse:

- documentos olvidados en la bandeja;
- impresiones confidenciales sin control;
- escaneos guardados en carpetas públicas;
- envío a dispositivos equivocados;
- conservación innecesaria de copias digitales;
- uso de memorias o ubicaciones no autorizadas.

Cuando exista impresión segura, el trabajo puede quedar retenido hasta que el usuario se identifique en el dispositivo.

> ⚠️ **¡Foco Examen!:** La impresión segura protege la retirada física del documento; no sustituye las demás medidas de seguridad.

## 15. Tabla final de atajos y reglas

| Acción | Regla |
|---|---|
| Abrir impresión | **Ctrl + P** |
| Agregar dispositivo | Configuración → Bluetooth y dispositivos → Impresoras y escáneres |
| Impresión virtual | Microsoft Print to PDF |
| Cola de impresión | Gestiona trabajos pendientes y errores |
| Escaneo | Aplicación Escáner de Windows |
| Cama plana | Documento único o delicado |
| Alimentador | Varias páginas |
| Mayor dpi | Mayor detalle potencial y normalmente mayor tamaño |
| Windows Scan: formatos documentados | JPEG, PNG, TIFF y BMP |
| Ruta compartida | `\\servidor\impresora` |

## 16. Esquema final

```text
IMPRESIÓN
├─ Instalar impresora
├─ Seleccionar dispositivo
├─ Ctrl + P
├─ Configurar páginas, copias, orientación y color
├─ Cola de impresión
└─ Salida física o Microsoft Print to PDF

ESCANEADO
├─ Instalar o detectar escáner
├─ Abrir Escáner de Windows
├─ Elegir origen
├─ Elegir formato, color y resolución
├─ Vista previa
└─ Digitalizar y guardar
```

> ⚠️ **¡Foco Examen!:** Las trampas más frecuentes son confundir impresora instalada con predeterminada, cancelar con detener instantáneamente, imprimir a PDF con guardar el original y detectar una multifunción con tener operativo el escáner.

## 17. Comparativa de tareas y resolución de incidencias — **29/10/2026**

| Función | Ubicación o procedimiento | Punto susceptible de test |
|---|---|---|
| **Agregar impresora** | **Configuración → Bluetooth y dispositivos → Impresoras y escáneres → Agregar dispositivo** | Instalar no implica seleccionarla como predeterminada |
| **Establecer predeterminada manual** | Desactivar **Permitir que Windows administre mi impresora predeterminada** y elegir impresora | Si la gestión automática está activada, Windows puede usar la **última impresora utilizada** |
| **Consultar cola de impresión** | Seleccionar impresora → **Abrir cola de impresión** | Muestra trabajos **pendientes** y en espera |
| **Impresora física** | Produce salida sobre papel u otro soporte físico | No equivale a escanear |
| **Microsoft Print to PDF** | Seleccionar como impresora virtual en el diálogo de impresión | Produce **archivo PDF**, no papel |
| **Escáner USB o de red** | Detección automática cuando es compatible; posibilidad de agregarlo manualmente | Una multifunción puede detectarse como impresora **sin que funcione aún su escáner** |
| **Impresora de red no detectable** | Comprobar alimentación, red y compatibilidad; intentar agregar manualmente | La ubicación en red y los **permisos** condicionan el acceso |

> ⚠️ **¡Foco Examen!:** La opción **Permitir que Windows administre mi impresora predeterminada** puede convertir en predeterminada la **última utilizada**. Para elegirla manualmente, normalmente se debe **desactivar** primero.

> ⚠️ **¡Foco Examen!:** Ver una impresora multifunción en **Impresoras y escáneres** no demuestra por sí solo que Windows haya reconocido la función de **escaneado**. Hay que comprobar que figure como escáner.

**Referencias oficiales de Microsoft:** [agregar impresora](https://support.microsoft.com/es-es/windows/hardware/printer/add-or-install-a-printer-in-windows), [impresora predeterminada](https://support.microsoft.com/es-es/windows/hardware/printer/set-a-default-printer-in-windows), [cola de impresión](https://support.microsoft.com/es-es/windows/hardware/printer/view-a-printer-s-print-queue-in-windows) e [instalar y usar un escáner](https://support.microsoft.com/es-es/windows/hardware/printer/install-and-use-a-scanner-in-windows). **20 preguntas**; pendiente auditoría editorial completa y prueba funcional del sitio.

## 18. Cotejo específico de Windows 11 — **05/11/2026**

### Servicio de cola e instalación de Escáner de Windows

El servicio **Cola de impresión (Print Spooler)** administra los trabajos de impresión en Windows: si el servicio falla, pueden bloquearse trabajos en cola o fallar cuadros de impresión. No se confunde con una **impresora física** ni con **Microsoft Print to PDF**.

La aplicación **Escáner de Windows** puede requerir instalación desde **Microsoft Store**. No hay que concluir que el escáner está inutilizable únicamente porque la aplicación no figure en el menú Inicio.

| Elemento | Función | Trampa de examen |
|---|---|---|
| **Print Spooler** | Administra trabajos enviados a imprimir | No es un controlador de escáner |
| **Cola de impresión** | Lista de trabajos pendientes, pausados y en curso | Cancelar no siempre interrumpe lo ya transmitido |
| **Escáner de Windows** | Aplicación para digitalizar | Puede **no estar instalada** |
| **Ubicación de escaneos** | Seleccionada por usuario; por defecto **Imágenes/Scans** | No es la bandeja de la impresora |
| **ADF (alimentador)** | Procesa varios documentos | No garantiza escaneo **a doble cara** |

> ⚠️ **¡Foco Examen!:** **Print Spooler** gestiona trabajos de impresión; la ausencia de **Escáner de Windows** no demuestra la ausencia del controlador ni de un escáner funcional.

**Documentación oficial:** [Microsoft: instalar y usar un escáner](https://support.microsoft.com/en-us/windows/hardware/printer/install-and-use-a-scanner-in-windows) y [Microsoft: servicio de cola de impresión](https://support.microsoft.com/en-us/windows/hardware/printer/fix-print-spooler-service-not-running-errors-in-windows).

**Cierre editorial del bloque 32–35:** **05/11/2026**. [Informe de evidencia](../cierre-editorial-32-35-2026-11-05.md). No equivale a validación end-to-end en navegador real/móvil.

**Revisión focal 09/12/2026:** [Microsoft: escáner](https://support.microsoft.com/en-us/windows/hardware/printer/install-and-use-a-scanner-in-windows) y [predeterminada](https://support.microsoft.com/en-us/windows/hardware/printer/set-a-default-printer-in-windows). Rutas UNC comprobadas en texto fuente; no se modifican porque ya tienen dos barras iniciales y una interna. Ejemplos de impresión didácticos, no probados en dispositivo real.
