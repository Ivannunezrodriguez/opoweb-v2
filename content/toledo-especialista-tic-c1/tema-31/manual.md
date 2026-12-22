# Tema 31 · Gestión de cambios y configuración

Gestión de cambios y configuración de software. Control de versiones, Git, estrategias de ramas, artefactos, dependencias, entornos, versionado semántico, gestión de releases y trazabilidad de despliegues.

## 1. Configuración y cambios
Identifica qué debe mantenerse bajo control: fuentes, manifiesto y fichero de bloqueo de dependencias, migraciones, infraestructura declarativa, parámetros no secretos, documentación y pruebas. Una línea base es una configuración identificada que sirve como referencia para reconstruir o comparar. Gestiona un cambio desde su solicitud: motivo e impacto en datos, contrato y operación; revisión, validación, autorización, despliegue, comprobación y registro. Mantén secretos fuera de Git y de los logs. Vincula cada cambio con su decisión y evidencia. El entorno no queda definido solo por el nombre de una rama.

## 2. Git y estrategias de ramas
Un commit identifica una revisión con su historial; la rama es una referencia móvil y la etiqueta señala una revisión. Un merge incorpora historias y puede avanzar directamente la referencia si es posible. Rebase reaplica commits sobre otra base y cambia sus identificadores; evita reescribir historia compartida. Revert añade un commit compensatorio preservando el historial. Restaurar el servicio y recuperar datos requieren además el procedimiento operativo: revertir el código no borra los efectos ya persistidos.

Las ramas cortas, revisadas y probadas continuamente reducen divergencias. Una rama de release puede servir para estabilizar una versión si el proceso lo requiere; las de mantenimiento dan soporte a series antiguas. Si una corrección debe llegar a varias series, porta el cambio relevante, no toda la evolución, y valida cada una. Separa el despliegue del encendido de una función, si procede; documenta el estado de ese indicador por entorno.

## 3. Dependencias, artefactos y entornos
Un manifiesto declara dependencias y restricciones. El fichero de bloqueo registra las resoluciones, también transitivas; en npm, npm ci comprueba que concuerde con el manifiesto y no reescribe el lockfile. Controla versión de herramientas, plataforma, configuración y otras entradas al reproducir una construcción. Un lockfile no certifica la seguridad. Una caché acelera tareas; un artefacto es el producto construido y verificable. Promueve el mismo artefacto probado (T29), con configuración separada y permisos propios en cada entorno. No uses una referencia mutable como único identificador de despliegue.

## 4. SemVer y gestión de releases
Para una API pública estable, una incompatibilidad eleva MAJOR; una funcionalidad compatible eleva MINOR y pone PATCH a cero; un arreglo compatible eleva PATCH. Al subir MAJOR se reinician los dos números inferiores. Los candidatos como 2.5.0-rc.1 preceden a 2.5.0; los metadatos +build no cambian la precedencia. No extrapoles las mismas garantías a una API en versión 0.y.z. No se modifica el contenido ya liberado: se identifica una versión nueva.

Gestiona una release con etiqueta, artefactos identificables, compatibilidad, cambios y pasos de retorno. La trazabilidad efectiva añade el registro de promoción: revisión y etiqueta, huella de artefacto, entorno, configuración, autorización, hora y resultado observado. La etiqueta no demuestra qué binario sirve el entorno. Verifica una operación esencial y la versión observada antes de dar el despliegue por terminado.

## Fuentes primarias
- [Git · Ramas y referencias](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- [Semantic Versioning 2.0.0 · Especificación](https://semver.org/spec/v2.0.0.html)
- [npm · package-lock.json](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json)
- [Git · git revert](https://git-scm.com/docs/git-revert)
- [npm · npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci)
