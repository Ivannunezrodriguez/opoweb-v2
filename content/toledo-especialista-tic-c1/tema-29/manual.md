# Tema 29 · CI/CD, DevOps y DevSecOps

## Qué entra en el tema

Integración, entrega y despliegue continuos (CI/CD). DevOps y DevSecOps. Automatización de compilación, pruebas, análisis de calidad y seguridad, despliegue, infraestructura como código y gestión de entornos.

## 1. De un cambio integrado a producción

- **Integración continua (CI):** integrar cambios pequeños y frecuentes, compilar y verificar cada integración. El objetivo es descubrir conflictos pronto; no exige publicar cada modificación.
- **Entrega continua:** mantener cambios verificados y listos para desplegar. La promoción a producción puede pasar por un control de autorización.
- **Despliegue continuo:** los cambios que superan los controles se promocionan automáticamente a producción. Automatizar solo la preproducción no es despliegue continuo a producción.
- **DevOps:** desarrollo y operación comparten objetivos, responsabilidad y retroalimentación. La automatización reduce tareas repetidas; no sustituye la coordinación ni el diseño. Desplegar y activar una función son decisiones separables.

## 2. Flujo de compilación, calidad y seguridad

Un cambio activa una ejecución. La compilación produce un artefacto identificable; formateo, análisis estático y pruebas aportan señales diferentes. Las pruebas unitarias aíslan piezas; las de integración comprueban interacciones; el humo tras desplegar recorre pocas funciones esenciales. Una suite verde no certifica que no existan fallos. Si un control obligatorio falla, el artefacto no sigue al entorno siguiente.

El **artefacto** es un resultado que se puede conservar y promover. La **caché** se puede descartar y se utiliza para acelerar tareas. Identificar la versión por huella y asociarla al commit y a la ejecución evita confundir la compilación probada con otra. El mismo artefacto se configura para cada entorno; no se recompila para incorporar secretos o direcciones.

**DevSecOps** integra seguridad durante todo el ciclo: requisitos de seguridad y revisiones, comprobaciones estáticas y de dependencias, detección de secretos, integridad de artefactos, verificación previa a promoción y tratamiento de fallos. Clasifica los hallazgos por contexto, impacto y política; si se permite una excepción, documenta la mitigación, responsable, vencimiento y seguimiento. Si aparece una credencial en un registro, restringe el acceso y revócala o rótala; borrar únicamente el mensaje no elimina la exposición.

## 3. Entornos e infraestructura como código

Desarrollo permite iterar; preproducción simula comportamiento con configuración equivalente donde importa y con datos sintéticos o adecuadamente anonimizados; producción sirve usuarios reales. Configuración separada, mínimos permisos por trabajo, credenciales acotadas por entorno y acceso a producción sujeto al control acordado. Registra origen, pruebas, huella y promoción, sin incluir secretos ni datos personales.

En infraestructura como código (IaC) se versiona el estado deseado. Se calcula y revisa el plan, que describe cambios previstos, y luego se aplica con permisos y controles apropiados. Si las condiciones cambian, se vuelve a revisar el plan. El estado de la herramienta vincula declaraciones a recursos y puede contener información sensible: controla acceso, respaldo y escrituras concurrentes. Si la realidad diverge del estado deseado (deriva), investiga el origen antes de reconciliar. No borres el estado ni fuerces una aplicación para esconder la diferencia.

## 4. Despliegue y recuperación

Acuerda criterios de aceptación (véase T28) y umbrales de error y latencia antes de promover. El despliegue gradual reduce el alcance si suben errores; las técnicas canario o azul/verde tienen costes y riesgos distintos. Si fallan las señales, detén la ampliación y registra el intervalo, versión y medida aplicada. Define quién toma la decisión y quién comprueba la recuperación.

Para cambios persistentes favorece expandir, migrar y contraer: añadir estructuras compatibles; migrar y verificar; retirar las antiguas en una entrega separada cuando ya no se necesiten. Antes de promover, comprueba recuperación coherente y compatibilidad con el código anterior; revertir un binario no revierte la base de datos. No des por bueno un respaldo sin haber probado el procedimiento de restauración y sus tiempos.

## Fuentes primarias

- [GitHub Docs · GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)
- [NIST · Secure Software Development Framework (SSDF)](https://csrc.nist.gov/pubs/sp/800/218/final)
- [HashiCorp · Introducción a Terraform](https://developer.hashicorp.com/terraform/intro)
