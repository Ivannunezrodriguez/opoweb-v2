# Tema 20 · Arquitecturas de almacenamiento

**Programa oficial** · Arquitecturas de almacenamiento. DAS, NAS, SAN, almacenamiento de objetos y almacenamiento definido por software. Copias de seguridad, snapshots, replicación, deduplicación, protección, recuperación y objetivos RPO/RTO.

## 1. Elegir por la interfaz que consume el cliente

Primero identifica qué recibe la aplicación. Después averigua cómo está conectado el almacenamiento. Un servidor puede montar una LUN de una SAN, crear en ella un sistema de ficheros y compartir una carpeta por SMB. El servidor consume bloques y el empleado consume ficheros.

| Arquitectura | Interfaz habitual | Quién organiza los datos | Ejemplo |
|---|---|---|---|
| DAS | Dispositivo conectado directamente al host | El host suele gestionar el sistema de ficheros | SSD local o cabina SAS conectada directamente. |
| NAS | Ficheros y directorios mediante SMB o NFS | El servidor de ficheros administra su sistema de archivos | Carpeta de Urbanismo compartida entre puestos. |
| SAN | Acceso de red a bloques mediante Fibre Channel o iSCSI, entre otros | El host recibe un volumen lógico y decide cómo usarlo | Discos compartidos de un clúster de virtualización. |
| Objetos | Operaciones de API sobre un identificador o clave | El servicio conserva contenido y metadatos dentro de un contenedor o depósito | Imágenes de expedientes con política de retención. |

Una **LUN** identifica una unidad lógica presentada al iniciador. Dar acceso de escritura al mismo volumen a dos hosts sin coordinación puede corromper un sistema de archivos convencional. El acceso concurrente exige un mecanismo compatible de coordinación.

> ⚠️ **¡Foco Examen!:** iSCSI usa redes IP y sigue dando acceso a bloques. Para distinguir NAS y SAN, mira si el cliente abre una ruta de fichero o administra un dispositivo lógico.

## 2. Almacenamiento definido por software y rendimiento

El **SDS** abstrae recursos físicos y permite administrar agrupaciones, colocación, redundancia y capacidad mediante software y políticas. Puede apoyarse en discos locales de varios nodos y ofrecer almacenamiento distribuido. La hiperconvergencia reúne cómputo y almacenamiento en los mismos nodos. SDS también puede operar en una capa separada.

| Métrica | Pregunta que responde | Ejemplo |
|---|---|---|
| IOPS | ¿Cuántas operaciones se completan por segundo? | Accesos aleatorios pequeños de una base de datos. |
| Caudal | ¿Cuántos bytes se transfieren por segundo? | Lectura secuencial de un archivo para restauración. |
| Latencia | ¿Cuánto tarda una operación? | Tiempo de confirmación de una escritura. |
| Capacidad útil | ¿Cuánto queda después de redundancia y reservas? | Cuota asignable a los servicios. |

Con 4.096 operaciones por segundo de 8 KiB, el caudal de datos es 32.768 KiB/s, es decir, **32 MiB/s**. No determina por sí solo la latencia. En aprovisionamiento fino se presenta capacidad lógica y se asigna espacio físico al escribir. Vigila crecimiento, instantáneas y umbrales de saturación.

> ⚠️ **¡Foco Examen!:** Una política de réplica triple consume aproximadamente tres unidades físicas por cada unidad lógica antes de metadatos y reservas. La capacidad bruta no es la capacidad útil.

## 3. Copias, instantáneas y replicación

| Técnica | Qué conserva | Qué hace falta para volver al punto elegido |
|---|---|---|
| Completa | Todo el conjunto seleccionado | La copia íntegra y los recursos de restauración. |
| Incremental convencional | Cambios desde la copia anterior de la cadena | Completa inicial y todos los incrementos necesarios en orden. |
| Diferencial convencional | Cambios desde la última completa | Completa y diferencial elegido. |
| Instantánea | Vista de un volumen en un instante | Todos los bloques y metadatos de los que dependa. |
| Réplica | Otra instancia de los datos | Un destino consistente, accesible y apto para activación. |

Una instantánea en la propia cabina es útil para revertir rápidamente cambios. Si comparte el dominio de fallo con el original, perder la cabina puede inutilizar ambos. Una copia coherente tras caída permite el tratamiento de recuperación de un apagado imprevisto. Una copia consistente con la aplicación coordina las escrituras y el estado del servicio, por ejemplo mediante mecanismos de la base de datos.

En **replicación síncrona**, la escritura espera la confirmación requerida del destino. Añade latencia y puede reducir la pérdida de operaciones confirmadas ante los fallos cubiertos. En **asíncrona**, el origen confirma antes y puede quedar una cola de cambios sin replicar. Ambas pueden propagar una eliminación legítima o accidental.

> ⚠️ **¡Foco Examen!:** Si se borra un expediente y la réplica refleja el borrado, interesa una versión anterior recuperable. La redundancia de discos tampoco conserva por sí sola el historial.

## 4. Protección y ahorro de espacio

La **deduplicación** identifica bloques o segmentos repetidos y reutiliza una representación común mediante referencias. La **compresión** representa los datos con menos bits. Son mecanismos distintos y pueden combinarse. Si 8 TiB lógicos pasan a ocupar 2 TiB físicos por deduplicación, la relación es **4 a 1** y el ahorro es **75 %**. No presupongas la misma reducción para datos nuevos.

Como pauta de diseño, **3-2-1** propone tres copias de los datos, incluido el original, en dos tipos de soporte y una fuera de la ubicación principal. Añade aislamiento de credenciales, retención protegida, cifrado, registro de accesos y restauraciones ensayadas. Una copia inmutable evita ciertas modificaciones o eliminaciones durante su retención. Su utilidad depende de elegir una versión sana y de poder leerla.

> ⚠️ **¡Foco Examen!:** Deduplicar reduce espacio y crea dependencias compartidas. Un bloque referenciado desde muchas copias debe conservarse mientras lo necesite cualquiera de ellas.

## 5. RPO y RTO con reloj

- **RPO**, punto objetivo de recuperación, expresa la pérdida temporal máxima tolerada. Se mide hacia atrás desde el incidente hasta el último estado consistente recuperable.
- **RTO**, tiempo objetivo de recuperación, expresa la indisponibilidad máxima aceptable del servicio. Se compara con el tiempo transcurrido hasta recuperar su funcionamiento acordado.

El registro se interrumpe a las **10:00**. El último punto íntegro es de las **09:48**. Los discos vuelven a estar disponibles a las **10:20** y la primera operación validada llega a las **10:47**. Si el servicio se considera recuperado tras esa validación, se pierden **12 minutos** de cambios y se tardan **47 minutos** en recuperar el servicio. Con RPO de **15 minutos** y RTO de **45 minutos**, se cumple el primero y se excede el segundo en **2 minutos**.

Para estimar un límite inferior, restaurar 900 GiB a 300 MiB/s exige 900 × 1.024 / 300 = 3.072 segundos, **51 minutos y 12 segundos**. Faltan aún preparación, arranque y validación. Verifica la recuperación en un entorno aislado con comprobaciones de integridad, recuento de expedientes y una transacción de extremo a extremo.

> ⚠️ **¡Foco Examen!:** Reducir el intervalo entre copias puede mejorar el RPO. Para reducir el RTO hay que acortar el tiempo de restitución y validación del servicio.

## Fuentes de consulta

- [BOP de Toledo, 10 de diciembre de 2026 · Programa](https://www.toledo.es/wp-content/uploads/2026/12/anuncio_2026-5689.pdf)
- [NIST SP 800-209 · Almacenamiento](https://csrc.nist.gov/pubs/sp/800/209/final)
- [Microsoft · Inmutabilidad](https://learn.microsoft.com/en-us/azure/backup/backup-azure-immutable-vault-concept)
- [IBM · NAS](https://www.ibm.com/think/topics/network-attached-storage)
- [IBM · SAN](https://www.ibm.com/think/topics/storage-area-network)
- [Microsoft · Blob Storage](https://learn.microsoft.com/es-es/azure/storage/blobs/storage-blobs-introduction)
- [Microsoft · Storage Spaces Direct](https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/storage-spaces-direct-overview)
- [Microsoft · Opciones de almacenamiento](https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/storage-options)
- [Microsoft · Puntos de control](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/checkpoints)
- [Microsoft · Deduplicación](https://learn.microsoft.com/en-us/windows-server/storage/data-deduplication/overview)
- [Microsoft · Recuperación ante desastres](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
