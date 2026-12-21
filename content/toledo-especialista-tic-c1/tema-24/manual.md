# Tema 24 · Lenguajes y paradigmas de programación

**Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, Anexo I.** Los ejemplos son ficticios. El tema 23 explica el modelado; aquí se implementan reglas y servicios. Las referencias muestran mecanismos concretos de Python y .NET, no obligan a elegir esos lenguajes.

## 1. Lenguajes, paradigmas y estructuras

La **programación estructurada** compone secuencia, selección e iteración. Ejemplo: validar cada solicitud, decidir si supera el filtro y acumular el resultado. Una función debe tener un propósito reconocible; separar validación, reglas y salida evita mezclar flujo con detalles de infraestructura. Recursión es una opción, no un requisito; exige caso base y avance.

La **orientación a objetos** reúne estado y comportamiento. Encapsular es obligar a que cambios relevantes pasen por operaciones que hagan cumplir las invariantes. Una interfaz expresa un contrato; el polimorfismo permite intercambiar implementaciones compatibles. Composición utiliza otros objetos; herencia modela subtipos solo si respetan el contrato. No se debe heredar solo para evitar repetir dos líneas.

En la **programación funcional**, una función pura devuelve el mismo resultado para los mismos argumentos y no altera estado externo. La composición encadena resultados: validar → transformar → clasificar. Las estructuras inmutables ayudan a compartir valores sin cambios inesperados. Leer reloj, base de datos o fichero es un efecto; puede concentrarse en fronteras y entregar el dato al núcleo como argumento. Un programa útil combina paradigmas: bucle de entrada estructurado, dominio orientado a objetos y cálculo puro.

**Tipado**: estático/dinámico indica cuándo se comprueban ciertos usos de tipos, no si hay tipos. Inferencia estática no es lo mismo que tipado dinámico. Las anotaciones de Python pueden alimentar comprobadores, pero no validan por sí solas datos recibidos. Evita la clasificación ambigua fuerte/débil sin concretar qué conversiones permite el lenguaje. Escoge listas para conservar orden o duplicados, conjuntos para pertenencia única, mapas para acceso por clave, pilas LIFO y colas FIFO. No prometas tiempos absolutos sin conocer estructura e implementación.

## 2. Funciones, excepciones y validación

Define entradas, resultado y fallos previstos. En un dominio de plazos, usa una función que reciba fecha, regla y calendario explícitos; el adaptador obtiene los datos y la función queda comprobable. Valida en la frontera formatos y tipos; aplica dentro las reglas de negocio. Captura errores previstos en el menor ámbito posible, propaga los inesperados con contexto y limpia recursos con un gestor de contexto o finally. No ocultes errores convirtiendo cualquier fallo en cero. Para efectos externos, documenta quién reintenta, qué fallo es transitorio y cómo se evita duplicar una operación.

## 3. Concurrencia, paralelismo y asincronía

Concurrencia: varias unidades progresan durante un intervalo común. Paralelismo: trabajo simultáneo. Asincronía: un resultado puede estar pendiente sin que el llamador tenga que bloquearse para esperarlo. En un bucle de eventos las tareas son cooperativas: una llamada bloqueante o cálculo largo sin ceder detiene el progreso de las otras. En Python, await no garantiza cesión si la operación ya está lista. Escoge operación realmente asíncrona para E/S y valora procesos u otro ejecutor para CPU según el entorno y la biblioteca. No confundas una tarea, un hilo y un proceso.

Dos actualizaciones intercaladas sobre estado compartido pueden perder cambios: evita compartir estado, sérialo mediante un único escritor o protege la sección crítica. No mantengas un bloqueo durante una espera remota innecesaria. Limita la concurrencia, define tiempo máximo y política de cancelación; libera recursos incluso si una tarea se cancela. Capturar cancelación para ocultarla puede invalidar la coordinación del grupo. En una consulta de dos servicios, decide antes si basta respuesta parcial o si ambos son obligatorios; un grupo con fallo coordinado no equivale a una interfaz que devuelve resultados parciales por contrato.

## 4. SOLID y patrones

- **S · responsabilidad única:** agrupa lo que cambia por la misma razón; cálculo de prioridad y notificación cambian por razones distintas.
- **O · abierto/cerrado:** permite incorporar una política mediante una extensión sin reescribir el núcleo que las consume. No exige anticipar todos los cambios.
- **L · sustitución de Liskov:** respeta precondiciones, resultados y errores prometidos; una implementación que lanza en el caso en que el contrato ofrece ausencia no sustituye a otra.
- **I · segregación de interfaces:** no obligues al lector a depender de operaciones de escritura que no usa.
- **D · inversión de dependencias:** la política de negocio depende de abstracciones y no del SDK; el adaptador implementa el contrato. Inyectar una instancia ayuda, pero inyectar una clase concreta no corrige por sí solo la dirección de la dependencia.

**Estrategia** intercambia políticas de clasificación. **Adaptador** traduce el contrato de un proveedor. **Observador** informa a suscriptores de un cambio; si es asíncrono, el orden y garantía de entrega son decisiones explícitas. **Decorador** añade responsabilidad conservando el contrato visible. El patrón más útil suele ser el más pequeño que resuelve un cambio real; no todo cálculo necesita una jerarquía.

### Fuentes primarias

- [Control de flujo](https://docs.python.org/3/tutorial/controlflow.html)
- [Clases](https://docs.python.org/3/tutorial/classes.html)
- [Programación funcional](https://docs.python.org/3/howto/functional.html)
- [Tipado](https://docs.python.org/3/library/typing.html)
- [Estructuras](https://docs.python.org/3/tutorial/datastructures.html)
- [Excepciones](https://docs.python.org/3/tutorial/errors.html)
- [Tareas asíncronas](https://docs.python.org/3/library/asyncio-task.html)
- [Principios de arquitectura](https://learn.microsoft.com/en-us/dotnet/architecture/modern-web-apps-azure/architectural-principles)
- [Hilos](https://docs.python.org/3/library/threading.html)
- [Ejemplo de adaptación entre subsistemas](https://learn.microsoft.com/azure/architecture/patterns/anti-corruption-layer)
