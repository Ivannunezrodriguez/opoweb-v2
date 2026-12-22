# Tema 18 · Computación en la nube

**Programa oficial** · Computación en la nube. IaaS, PaaS, SaaS, nube pública, privada, híbrida y multinube. Arquitecturas cloud-native, contenedores, orquestación, resiliencia, costes, soberanía del dato y responsabilidades compartidas.

## 1. Reconocer un servicio en la nube

Una sede electrónica abre una convocatoria y multiplica por diez las solicitudes del último día. El Ayuntamiento puede disponer de recursos adicionales mediante una API y liberarlos cuando termina el pico. Para identificar el modelo, busca las **cinco características esenciales de NIST SP 800-145**.

| Característica | Evidencia observable |
|---|---|
| Autoservicio bajo demanda | El equipo autorizado aprovisiona recursos sin una intervención humana del proveedor para cada solicitud. |
| Acceso amplio por red | Se accede mediante mecanismos estándar desde clientes diversos. |
| Agrupación de recursos | Un conjunto común atiende a distintos consumidores con asignación dinámica y aislamiento. |
| Elasticidad rápida | Se incorporan y retiran recursos en función de la demanda. |
| Servicio medido | Se monitoriza y comunica el consumo de recursos. |

La **escalabilidad vertical** aumenta capacidad de una instancia. La **horizontal** añade instancias. La elasticidad ajusta esa capacidad a la demanda en ambas direcciones. Si la base de datos ya está saturada, añadir servidores web puede empeorar la espera.

> ⚠️ **¡Foco Examen!:** Un centro de datos con máquinas virtuales puede carecer de autoservicio o elasticidad. Virtualizar por sí solo no acredita las cinco características.

## 2. Servicio contratado y reparto de tareas

El modelo de servicio indica qué se consume. Para clasificarlo pregunta quién administra el sistema operativo y quién aporta la aplicación.

| Modelo | Consumo municipal | Gestión habitual del cliente |
|---|---|---|
| **IaaS** | Máquina virtual, red y discos | Sistema operativo invitado, parches, aplicaciones, datos y reglas de red que configure. |
| **PaaS** | Plataforma gestionada para desplegar código | Código, bibliotecas propias, configuración de la aplicación, datos y accesos. |
| **SaaS** | Aplicación terminada, como un gestor de citas | Usuarios, permisos, configuración disponible, uso y ciclo de vida de los datos. |

El proveedor suele operar instalaciones, hardware y virtualización subyacente. El reparto concreto se comprueba en el contrato y en la documentación del servicio. En SaaS hay que retirar cuentas al cesar el personal, revisar exportaciones y comprobar la recuperación ofrecida. En PaaS el proveedor puede actualizar el entorno de ejecución mientras el cliente conserva una dependencia vulnerable en su código.

> ⚠️ **¡Foco Examen!:** Que el proveedor parchee el equipo físico no implica que actualice el sistema operativo invitado de una máquina IaaS.

## 3. Despliegue e interoperabilidad

| Término | Criterio decisivo | Caso |
|---|---|---|
| Privada | Uso exclusivo de una organización | Nube municipal dedicada operada por un tercero fuera del ayuntamiento. |
| Pública | Infraestructura ofrecida para uso abierto al público en general | Servicio comercial con recursos municipales aislados. |
| Comunitaria | Uso exclusivo de una comunidad con necesidades comunes | Entidades que comparten exigencias de misión y cumplimiento. |
| Híbrida | Dos o más nubes distintas unidas por tecnología que permite portar datos o aplicaciones | Nube privada que desplaza parte de una carga a la pública. |
| Multinube | Participan varios proveedores de nube | Servicios públicos de dos proveedores independientes. |

En la clasificación original de NIST hay **cuatro modelos de despliegue**. Multinube describe la diversidad de proveedores. Un diseño puede ser híbrido y multinube a la vez. En el uso comercial también se habla de entorno híbrido para conectar instalaciones tradicionales y nube. Si el enunciado cita NIST, aplica su definición estricta.

> ⚠️ **¡Foco Examen!:** «Pública» describe la oferta de infraestructura. Un expediente alojado en ella sigue requiriendo control de acceso.

## 4. Arquitectura nativa de nube y resiliencia

Separa la recepción del trámite del envío de avisos. Tras guardar la solicitud y el aviso pendiente en una transacción, un trabajador procesa la cola. Si se reentrega el mensaje, una clave estable de operación permite reconocer el trabajo ya realizado. El ciudadano conserva el justificante aunque falle el correo.

- Una **imagen** empaqueta la aplicación y sus dependencias. Un **contenedor** ejecuta una instancia aislada.
- En Kubernetes, el **Pod** agrupa uno o más contenedores estrechamente relacionados. Un **Deployment** mantiene el número de réplicas y permite actualizaciones progresivas. Un **Service** ofrece un acceso estable a destinos cambiantes.
- La sonda de **inicio** da tiempo a arrancar. La de **disponibilidad** indica si se debe enviar tráfico ordinario. La de **vitalidad** detecta situaciones que pueden requerir reiniciar el contenedor tras los fallos configurados.
- Distribuye las réplicas entre dominios de fallo, externaliza sesiones y vigila percentil 95 de latencia, errores, saturación y antigüedad de la cola. Limita la espera y los reintentos para no amplificar una avería.

Un **SLI** es la medida observada, un **SLO** es el objetivo y un **SLA** es el acuerdo de servicio. Si el objetivo temporal es del **99,9 %** durante **30 días** completos sin exclusiones, el margen de indisponibilidad es 43,2 minutos. No apliques ese cálculo a un indicador definido por porcentaje de peticiones.

> ⚠️ **¡Foco Examen!:** Replicar tres procesos en un solo nodo no protege de perder ese nodo. Una sonda de disponibilidad fallida tampoco ordena por sí sola el reinicio.

## 5. Coste, soberanía y salida del proveedor

Calcula cómputo, almacenamiento, operaciones, tráfico saliente, copias, observabilidad, soporte y trabajo del personal. Ejemplo didáctico de **30 días** a 0,10 €/hora por instancia. Dos instancias permanentes cuestan 144 €. Añadir tres durante 20 horas cuesta 6 € más. Con 40 € de almacenamiento y 10 € de tráfico, el total es **200 €**. Para 4.000 trámites son **0,05 €/trámite**. Son precios del ejercicio.

La **residencia** señala dónde están los datos. La **soberanía** exige además conocer jurisdicción, acceso administrativo, subencargados, ubicaciones de las copias y capacidad efectiva de control y salida. La portabilidad se prueba exportando datos, documentos, metadatos y relaciones y reimportándolos con resultados verificables.

Para el servicio municipal comprueba el alcance del **ENS**, anexo II, medida **op.nub.1**, la categoría del sistema y los refuerzos aplicables. Si hay tratamiento por cuenta del Ayuntamiento, documenta las garantías del encargado conforme al **artículo 28 del RGPD**, las medidas de seguridad del **artículo 32** y las posibles transferencias internacionales del **capítulo V**. Comprueba también el borrado final y la conservación obligatoria del expediente.

> ⚠️ **¡Foco Examen!:** Seleccionar una región europea no resuelve por sí solo quién accede desde terceros países ni dónde se guardan las réplicas.

## Fuentes de consulta

- [BOP de Toledo, 10 de diciembre de 2026 · Programa](https://www.toledo.es/wp-content/uploads/2026/12/anuncio_2026-5689.pdf)
- [NIST SP 800-145 · Definición de nube](https://csrc.nist.gov/pubs/sp/800/145/final)
- [CNCF · Definición de cloud native](https://github.com/cncf/toc/blob/main/DEFINITION.md)
- [Microsoft · Responsabilidad compartida](https://learn.microsoft.com/es-es/azure/security/fundamentals/shared-responsibility)
- [Microsoft · Híbrida y multinube](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/hybrid/)
- [Kubernetes · Pods](https://kubernetes.io/docs/concepts/workloads/pods/)
- [Kubernetes · Sondas](https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/)
- [Microsoft · Métricas de fiabilidad](https://learn.microsoft.com/es-es/azure/well-architected/reliability/metrics)
- [Microsoft · Optimización de costes](https://learn.microsoft.com/es-es/azure/well-architected/cost-optimization/principles)
- [BOE · Reglamento (UE) 2016/679](https://www.boe.es/buscar/doc.php?id=DOUE-L-2016-80807)
- [BOE · RD 311/2022, anexo II](https://www.boe.es/buscar/act.php?id=BOE-A-2022-7191)
