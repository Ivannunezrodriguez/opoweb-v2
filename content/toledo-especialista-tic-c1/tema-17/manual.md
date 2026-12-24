# Tema 17 · Sistemas operativos

**Ayuntamiento de Toledo · TIC C1 · Parte específica**

Sistemas operativos. Arquitectura, procesos, memoria, almacenamiento y seguridad. Windows, GNU/Linux y sistemas para dispositivos móviles. Administración, automatización, gestión de usuarios, endurecimiento y actualización de sistemas.

Corte técnico **22/12/2026**. Las funciones comunes se ilustran con Windows, GNU/Linux y Android. Las opciones predeterminadas dependen de la versión y de la política del organismo.

## 1. Arquitectura y ejecución

Un empleado abre un expediente en el visor municipal. La aplicación solicita abrir un archivo mediante una API. Cuando hace falta una operación privilegiada, la llamada al sistema transfiere el control al núcleo. Este comprueba el acceso, resuelve el archivo y coordina la entrada y salida con los controladores. Si los datos están en caché, la lectura puede completarse sin acudir al disco.

| Elemento | Función | Ejemplo |
| --- | --- | --- |
| Modo usuario | Ejecución con acceso restringido | Visor PDF |
| Modo núcleo | Operaciones privilegiadas sobre recursos del sistema | Gestión de memoria |
| Servicio | Función en segundo plano bajo una identidad | Cola de impresión |
| Controlador | Comunicación con un dispositivo o subsistema | Controlador de almacenamiento |

Un servicio con amplios permisos puede ejecutarse en **modo usuario**; también hay controladores en modo usuario, no todos son código de núcleo. Los privilegios de una cuenta y el modo de ejecución del procesador son conceptos distintos. Un fallo en código de núcleo puede comprometer la estabilidad de todo el equipo.

### Proceso e hilo

Un **programa** es código almacenado. Un **proceso** en ejecución reúne recursos como espacio virtual, identificador y objetos abiertos. El **hilo** es una unidad de ejecución planificable. Los hilos de un proceso comparten su espacio de direcciones, mientras cada hilo mantiene su pila y contexto de registros.

- **Listo** significa que puede ejecutar cuando reciba CPU.
- **En ejecución** significa que utiliza un procesador lógico.
- **Bloqueado** significa que espera un suceso, como la llegada de datos. Tras el suceso puede volver a estar listo.

Si dos hilos leen el mismo contador y ambos escriben el valor anterior más uno, se puede perder una actualización. La sección crítica debe proteger toda la operación de lectura, modificación y escritura. Un bloqueo excesivo también puede frenar el servicio.

> ⚠️ **¡Foco Examen!:** Un hilo que espera la respuesta de una impresora no acelerará por recibir mayor prioridad de CPU. Primero debe completarse la espera.

## 2. Memoria y almacenamiento

La **memoria virtual** proporciona direcciones que se traducen mediante tablas de páginas. Una página virtual puede corresponder a un marco de RAM, estar pendiente de asignación o tener respaldo en un archivo. Distintos procesos pueden compartir páginas físicas de bibliotecas.

| Indicio | Interpretación | Comprobación siguiente |
| --- | --- | --- |
| Fallo de página menor | Se resuelve sin leer del almacenamiento | Revisar asignación bajo demanda y páginas compartidas |
| Fallo mayor en Linux | Requiere entrada desde almacenamiento | Correlacionar con latencia y actividad de disco |
| RAM libre escasa | Parte puede ser caché recuperable | Consultar MemAvailable y presión sostenida |
| Intercambio intenso y servicio lento | Posible exceso de memoria activa para la RAM disponible | Identificar procesos, carga y evolución temporal |

**Ejemplo.** Para páginas de 4096 bytes, un área alineada de 10 000 bytes necesita tres páginas. La capacidad cubierta por esas páginas asciende a 12 288 bytes y quedan 2288 bytes en la última página. Este cálculo no indica cuántas páginas residen ya en RAM.

El sistema de archivos organiza nombres, directorios, metadatos y datos. En GNU/Linux el **VFS** ofrece una interfaz común a sistemas de archivos distintos. Una entrada de directorio relaciona un nombre con un objeto. El **inodo** representa el objeto y sus metadatos. Un descriptor abierto identifica una referencia en la tabla del proceso.

En Windows un volumen NTFS puede aparecer como una unidad o montarse en una carpeta. En Linux un montaje integra otro sistema de archivos en el árbol de directorios. Antes de ampliar capacidad hay que identificar qué volumen contiene la ruta afectada. En Linux conviene revisar tanto el espacio de bloques como los inodos disponibles.

> ⚠️ **¡Foco Examen!:** Miles de archivos pequeños pueden agotar los inodos de un sistema con un número fijo de ellos aunque todavía queden bloques libres.

## 3. Administración y control de acceso

| Tarea | Windows | GNU/Linux |
| --- | --- | --- |
| Identificar al usuario | SID de la cuenta y grupos del token | UID, GID y grupos suplementarios |
| Autorizar sobre archivos | Entradas de la DACL y derechos solicitados | Propietario, grupo y otros, más ACL si se usan |
| Observar actividad | Administrador de tareas y Visor de eventos | ps, top y journalctl en sistemas con systemd |
| Automatizar | PowerShell y Programador de tareas | Intérprete de órdenes y temporizadores de systemd |

**Autenticación** verifica identidad. **Autorización** decide el acceso solicitado. **Auditoría** registra sucesos según la política configurada. En Windows, la DACL interviene en la decisión de acceso y la SACL puede indicar qué intentos auditar. Distinguir DACL nula (sin lista: permite acceso al objeto según ese control) de DACL vacía (sin ACE: no concede acceso por esa lista); no confundir con otros controles de seguridad. Verificar los grupos efectivos del token evita atribuir una incidencia a la contraseña cuando el problema son los permisos.

En GNU/Linux **640** en un archivo ordinario concede lectura y escritura al propietario, lectura al grupo y ningún permiso al resto. Los valores son lectura 4, escritura 2 y ejecución 1. En un directorio, ejecución significa atravesarlo o buscar por nombre. Leer su contenido permite listar nombres. Eliminar una entrada depende de los permisos sobre el directorio y de restricciones adicionales.

### Alta, cambio y baja

1. Vincular el alta a una identidad nominal y asignar grupos por función.
2. En un traslado, retirar los permisos anteriores y validar los nuevos con pruebas permitidas y denegadas.
3. En una baja, deshabilitar el acceso, revisar sesiones y credenciales alternativas, reasignar recursos y conservar las evidencias exigibles.

> ⚠️ **¡Foco Examen!:** Bloquear la contraseña de una cuenta Linux puede dejar operativas otras vías de acceso, como claves autorizadas. Revisar también las sesiones existentes.

## 4. Sistemas móviles

Android emplea un núcleo Linux. El aislamiento de aplicaciones asigna normalmente un **UID propio a cada aplicación** y utiliza los mecanismos del núcleo para limitar el acceso a datos ajenos. Los permisos regulan capacidades concretas. Compartir un documento mediante un mecanismo autorizado no requiere abrir todo el almacenamiento privado de la aplicación.

En un móvil corporativo se comprueban soporte del fabricante, nivel de parches, bloqueo de pantalla, cifrado, permisos concedidos y separación entre el perfil de trabajo y el personal cuando esté disponible. La gestión centralizada permite aplicar políticas y comprobar cumplimiento. Antes de un borrado remoto hay que distinguir la retirada del perfil profesional del borrado íntegro del dispositivo.

> ⚠️ **¡Foco Examen!:** Instalar dos aplicaciones bajo el mismo usuario humano no les concede acceso mutuo a sus directorios privados.

## 5. Automatización, endurecimiento y actualización

Una tarea de inventario debe definir identidad de ejecución, alcance, condiciones de inicio, registro de resultados y tratamiento de errores. En systemd la unidad **.timer** determina cuándo activar la unidad asociada y **.service** describe el trabajo. OnCalendar expresa un calendario. El inicio efectivo puede variar por AccuracySec y RandomizedDelaySec; si la unidad ya está activa, el temporizador no crea otra instancia por ese vencimiento. Persistent=yes en temporizadores OnCalendar permite recuperar una activación perdida durante inactividad, no garantiza ejecutar una por cada vencimiento omitido. Comprobar hora civil/zona horaria y registro real de la ejecución.

Un cambio **idempotente** compara el estado observado con el deseado y solo aplica las diferencias. Si se ejecuta dos veces la instrucción de asegurar pertenencia a un grupo, la segunda pasada debe conservar el estado correcto. Registrar el resultado permite distinguir un equipo ya conforme de otro inaccesible.

### Despliegue de una actualización municipal

1. **Inventariar.** Identificar versiones, equipos sin soporte, exposición, dependencias del registro y responsables.
2. **Endurecer.** Aplicar una configuración de referencia adaptada, retirar servicios innecesarios, restringir privilegios y documentar excepciones con responsable y revisión.
3. **Preparar.** Revisar avisos del fabricante, compatibilidad, copia recuperable, reinicios y criterio de reversión.
4. **Probar.** Incluir en el piloto equipos con lectores de tarjetas e impresoras reales. Probar inicio de sesión, firma y emisión del justificante.
5. **Desplegar por grupos.** Detener la ampliación ante un fallo crítico. En Ubuntu, unattended-upgrades aplica actualizaciones de orígenes permitidos según configuración. Comprobar registros y reinicios pendientes.
6. **Validar.** Contrastar versión efectiva, estado de servicios, prueba funcional e incidencias. Registrar equipos pendientes y fecha de revisión.

> ⚠️ **¡Foco Examen!:** Un instalador puede terminar con éxito y dejar pendiente el reinicio necesario para ejecutar la versión corregida.

## 6. Supuesto resuelto · Registro de entrada

Tras actualizar diez puestos piloto de un parque de cien, dos dejan de imprimir justificantes. En ambos se inicia sesión y se consultan expedientes correctamente. El servicio de cola está detenido y el registro muestra un error al cargar el controlador.

**Decisión.** Pausar la siguiente tanda y habilitar puestos ya validados. El fallo afecta al 20 % del piloto. La muestra no permite asegurar que afectará al 20 % del parque.

**Diagnóstico.** Comparar versión del controlador, modelo, estado del servicio y eventos con un puesto sano. Comprobar si el fallo se reproduce con la misma combinación. Evitar conceder permisos administrativos generales para resolver una incidencia del servicio.

**Recuperación.** Aplicar una versión compatible aprobada o revertir el cambio afectado conforme al plan. Reiniciar cuando proceda y comprobar con una cuenta ordinaria la emisión de un justificante de prueba, sin datos reales. Confirmar que el servicio persiste tras reiniciar.

**Criterio para continuar.** Documentar causa, versión aplicada, prueba completa y responsable. Reanudar por grupos después de comprobar todos los modelos afectados y mantener la vigilancia.

## Fuentes primarias

- [Microsoft · Procesos e hilos](https://learn.microsoft.com/en-us/windows/win32/procthread/about-processes-and-threads)
- [Linux · Memoria virtual](https://docs.kernel.org/admin-guide/mm/concepts.html)
- [Android · Aislamiento de aplicaciones](https://source.android.com/docs/security/app-sandbox)
- [Microsoft · Control de acceso](https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/access-control)
- [Ubuntu · Actualizaciones automáticas](https://documentation.ubuntu.com/server/how-to/software/automatic-updates/)
- [Microsoft · Configuraciones de seguridad](https://learn.microsoft.com/en-us/windows/security/operating-system-security/device-management/windows-security-configuration-framework/windows-security-baselines)
- [systemd · Temporizadores](https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html)
- [Linux · VFS](https://docs.kernel.org/filesystems/vfs.html)
- [Ubuntu · Gestión de usuarios](https://documentation.ubuntu.com/server/how-to/security/user-management/)
- [Microsoft · Modos de ejecución](https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode)
- [Microsoft · Plan de despliegue](https://learn.microsoft.com/en-us/windows/deployment/update/create-deployment-plan)
