# Tema 19 · Virtualización de servidores, escritorios y aplicaciones

**Programa oficial** · Virtualización de servidores, escritorios y aplicaciones. Hipervisores, máquinas virtuales, contenedores y orquestación. Alta disponibilidad, migración, continuidad de servicio y recuperación ante desastres.

## 1. Del equipo físico al servicio virtual

Un servidor físico o **host** aporta procesadores, memoria, interfaces de red y almacenamiento. El **hipervisor** arbitra esos recursos y presenta hardware virtual a cada máquina virtual (VM). El sistema **invitado** ejecuta su propio núcleo y sus aplicaciones. Cada VM puede reiniciarse por separado, pero un fallo físico afecta a todas las que dependan del mismo host.

| Concepto | Qué representa | Decisión de examen |
|---|---|---|
| Hipervisor tipo 1 | Capa de virtualización directamente sobre el hardware | Hyper-V pertenece a este grupo aunque disponga de una partición de administración con Windows. |
| Hipervisor tipo 2 | Virtualización alojada sobre un sistema anfitrión convencional | Frecuente en laboratorios de escritorio. |
| vCPU | Procesador lógico presentado al invitado | La planificación puede compartir CPU física. |
| Disco virtual | Dispositivo de bloques visto por la VM | Puede residir en un fichero o volumen gestionado. |
| Conmutador virtual | Conecta interfaces virtuales y, según configuración, redes externas | Dos invitados en el mismo host pueden tener redes aisladas. |

El **sobreaprovisionamiento** asigna recursos virtuales por encima de la capacidad física simultánea. Cuatro VM de 4 vCPU suman 16 vCPU configuradas. En un host de ocho núcleos físicos, la proporción nominal es 2 a 1. Si todas exigen CPU a la vez aparecerá contención. Comprueba tiempos de espera y picos antes de consolidar.

> ⚠️ **¡Foco Examen!:** Asignar cuatro vCPU no reserva automáticamente cuatro núcleos físicos exclusivos. Hay que distinguir inventario virtual y garantías de capacidad.

## 2. Escritorios y aplicaciones

| Solución | Lo que recibe el empleado | Qué se comparte |
|---|---|---|
| VDI personal | Escritorio de una VM asignada al usuario | Infraestructura física y servicios de gestión. |
| Escritorio de grupo | Escritorio disponible en un conjunto de hosts | La asignación puede variar. El perfil debe conservarse por separado si se requiere persistencia. |
| Sesiones múltiples | Una sesión de escritorio por usuario | Varias sesiones pueden usar la misma instancia del sistema operativo. |
| Aplicación remota | Ventana de la aplicación publicada | La ejecución ocurre en el servidor y se redirige la interacción. |
| Aplicación aislada localmente | Aplicación empaquetada con parte de sus dependencias | Usa el sistema del puesto con separación lógica de componentes. |

Un empleado de padrón que solo necesita una aplicación heredada puede trabajar con una aplicación remota. Para un entorno de desarrollo con ajustes persistentes y dependencias incompatibles puede convenir VDI personal. Antes de decidir, mide latencia percibida, licencias, consumo por sesión, tiempos de conexión, periféricos y persistencia de perfiles.

> ⚠️ **¡Foco Examen!:** Ver una ventana integrada en el escritorio local no demuestra dónde se ejecuta el programa. Una sesión remota tampoco equivale necesariamente a una VM exclusiva.

## 3. Aislamiento, contenedores y orquestación

Una VM incluye un sistema operativo invitado. Los contenedores con aislamiento de procesos comparten el núcleo del anfitrión y aíslan la vista de procesos, red y ficheros. En Linux los espacios de nombres delimitan qué se ve y los grupos de control contabilizan y limitan recursos. También hay contenedores con aislamiento basado en una VM ligera.

| Pieza | Cometido |
|---|---|
| Imagen | Plantilla versionada para crear instancias. |
| Contenedor | Proceso o conjunto de procesos aislados en ejecución. |
| Pod | Unidad que Kubernetes programa en un nodo. Sus contenedores comparten red y pueden compartir volúmenes. |
| Controlador | Compara el estado real y el deseado y promueve la convergencia. |
| Volumen persistente | Permite desacoplar datos de la vida del contenedor según sus políticas y soporte. |

Separa el plano de gestión de los servicios, restringe privilegios de administración y actualiza anfitriones, invitados e imágenes. El aislamiento de una VM no sustituye la segregación de red ni las copias.

> ⚠️ **¡Foco Examen!:** Crear de nuevo un Pod puede recuperar capacidad de cómputo sin recuperar el fichero que solo existía en la capa escribible del contenedor.

## 4. Alta disponibilidad y migración

Un clúster supervisa el estado de nodos y recursos. Si falla el propietario de una carga, otro nodo puede asumirla. El **quórum** determina qué conjunto de miembros puede seguir operando ante una partición. El aislamiento del nodo anterior evita escrituras simultáneas incompatibles. Un testigo puede aportar un voto, pero no ejecuta la aplicación por ese hecho.

| Operación | Estado de origen | Objetivo |
|---|---|---|
| Migración en frío | VM detenida | Traslado sencillo con interrupción planificada. |
| Migración en vivo | VM en ejecución | Trasladar memoria y estado minimizando la interrupción. |
| Migración de almacenamiento | Cambia la ubicación de los discos | Reorganizar capacidad sin exigir necesariamente cambiar de host. |
| Conmutación por fallo | El origen ya no puede servir la carga o se fuerza un cambio controlado | Poner en servicio el destino. Puede requerir reinicio. |

Antes de migrar verifica CPU y versiones compatibles, capacidad de destino, conectividad, acceso a discos, permisos y ruta de retorno. En precopia se transfieren páginas mientras la VM sigue funcionando. Si modifica memoria más deprisa de lo que se transfiere, el cambio final puede demorarse.

> ⚠️ **¡Foco Examen!:** No se puede transferir en vivo la memoria de un servidor que ya ha perdido la alimentación. En ese caso hay que recuperar la carga desde los recursos supervivientes.

## 5. Continuidad y recuperación

En un diseño **N+1** se añade capacidad para soportar la pérdida de un nodo. Con tres hosts de 64 GB útiles, tras perder uno quedan 128 GB. Si las VM necesitan 140 GB simultáneos faltan **12 GB**. La mera existencia de un clúster no garantiza capacidad suficiente.

- **Antes del incidente** inventaría directorio, DNS, redes, almacenamiento, licencias y dependencias. Define el tiempo máximo de recuperación y la pérdida de datos tolerable.
- **Durante el incidente** confirma el fallo, evita dos orígenes activos incompatibles, elige el punto recuperable y activa los servicios en orden de dependencia.
- **Antes de abrir** valida inicio de sesión, consulta, escritura y lectura posterior de una operación de prueba. Mide los tiempos reales.
- **Para volver al origen** sincroniza los cambios producidos en el destino, programa el retorno, verifica la consistencia y reactiva la protección.

Una réplica asíncrona puede perder cambios pendientes. Una réplica accesible también puede contener un borrado erróneo. Mantén copias históricas independientes y ensaya la restauración.

> ⚠️ **¡Foco Examen!:** La alta disponibilidad local cubre determinados fallos del clúster. La pérdida de toda la sede obliga a comprobar que existe otro entorno con datos, red y dependencias recuperables.

## Fuentes de consulta

- [BOP de Toledo, 10 de diciembre de 2026 · Programa](https://www.toledo.es/wp-content/uploads/2026/12/anuncio_2026-5689.pdf)
- [NIST SP 800-125 · Virtualización](https://csrc.nist.gov/pubs/sp/800/125/final)
- [Microsoft · Hyper-V](https://learn.microsoft.com/es-es/windows-server/virtualization/hyper-v/overview)
- [Microsoft · Azure Virtual Desktop](https://learn.microsoft.com/es-es/azure/virtual-desktop/overview)
- [Microsoft · Contenedores y VM](https://learn.microsoft.com/es-es/virtualization/windowscontainers/about/containers-vs-vm)
- [Kubernetes · Orquestación](https://kubernetes.io/es/docs/concepts/overview/)
- [Microsoft · Migración en vivo](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/manage/live-migration-overview)
- [Microsoft · Clúster de conmutación por error](https://learn.microsoft.com/en-us/windows-server/failover-clustering/failover-clustering-overview)
- [Microsoft · Hyper-V Replica](https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/replication-overview)
- [Microsoft · Recuperación ante desastres](https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery)
