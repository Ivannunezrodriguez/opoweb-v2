# Tema 26 · Desarrollo de aplicaciones web

**Técnico/a Especialista TIC C1, Ayuntamiento de Toledo, Anexo I.** Ejemplos ficticios y criterios de práctica, no normativa municipal. El [tema 25](../../../index.html#toledo-especialista-tic-c1-2026/tema-25) explica cómo separar responsabilidades; aquí se aplican al navegador y al servidor.

## 1. HTML, CSS y JavaScript/TypeScript

HTML aporta estructura y semántica. Usa encabezados jerárquicos, un elemento principal, enlaces para navegar y botones para actuar. Vincula cada etiqueta a su campo; agrupa opciones con fieldset y legend. El placeholder no sustituye a la etiqueta. Un formulario nativo puede enviar datos al servidor sin JavaScript y recibir errores o confirmación.

CSS controla la presentación. Flexbox es útil para una dimensión, Grid para filas y columnas; la cascada decide qué reglas se aplican. Un diseño responsivo combina unidades flexibles, medios adaptables y puntos de ruptura según el contenido. Empieza por una columna y añade otras si caben; no fijes el ancho de un formulario a la pantalla de un único dispositivo.

JavaScript implementa comportamiento, trata eventos y puede consultar recursos con fetch. Renderiza también los estados de espera, error y vacío. Distingue error HTTP de fallo de conexión: recibir una respuesta no implica éxito; comprueba el estado. TypeScript añade comprobaciones estáticas y sus anotaciones se eliminan al generar JavaScript; un tipo no valida JSON recibido en tiempo de ejecución. Comprueba los datos en cada frontera relevante.

## 2. Cliente, servidor y marcos de trabajo

Un cliente como React organiza la interfaz con componentes, propiedades y estado; el servidor (por ejemplo Express) asocia método y ruta con procesamiento, valida datos, aplica permisos y persiste cambios. No es obligatorio usar un framework para un trámite sencillo. Una página generada en el servidor puede mostrar su contenido inicial sin esperar a descargar e iniciar toda una aplicación cliente; una interfaz rica puede añadir interacción posterior sin suprimir funciones básicas. Elige por complejidad, mantenibilidad y tiempo de respuesta medido, no por moda.

## 3. Accesibilidad y diseño responsivo

WCAG 2.2 agrupa criterios bajo perceptible, operable, comprensible y robusto. La accesibilidad no se reduce a anchura: comprueba orden y visibilidad de foco, uso completo con teclado, rótulos, identificación de errores y alternativas al color. En reflujo, el contenido vertical debe poder usarse a un ancho equivalente a 320 píxeles CSS sin desplazamiento bidimensional, salvo partes que lo requieran por uso o significado (por ejemplo ciertas tablas). Cuando una validación falla, indica qué campo corregir, preserva los datos y facilita llegar al error; lo importante es que se localice y entienda, también con tecnología de apoyo. Un escáner no reemplaza recorrido manual por teclado ni revisión con lector de pantalla.

## 4. Seguridad defensiva

La interfaz puede mejorar la experiencia con validación inmediata, pero **el servidor** debe comprobar tipo, longitud, rango y reglas de negocio. Inicio de sesión identifica; autorización decide qué acciones permite esa identidad sobre cada recurso, en cada solicitud. Ocultar un botón no impone el permiso. Para datos que se muestran, usa texto o mecanismos de codificación contextual del framework; para consultas, usa parámetros, no concatenación de datos. Usa HTTPS, guarda credenciales fuera del cliente y registra fallos sin difundir datos personales. No devuelvas éxito antes de confirmar el guardado ni errores con detalles internos innecesarios.

## 5. Rendimiento y compatibilidad

LCP mide la aparición del mayor bloque de contenido elegible visible; INP resume la capacidad de respuesta a interacciones y CLS mide inestabilidad visual inesperada. Optimiza según el síntoma: prioriza el contenido principal, reduce trabajo de JavaScript y reserva dimensiones para imágenes. No retrases por defecto la imagen principal con carga diferida. Mide con laboratorio para diagnosticar y con datos de campo cuando existan para conocer las condiciones de uso; no confundas una sola medición con todo el tráfico.

Define navegadores soportados y verifica con pruebas reales. Baseline ayuda a consultar disponibilidad en navegadores principales; no sustituye la matriz de dispositivos propia. Con mejora progresiva, conserva una base funcional y añade CSS mediante @supports cuando proceda. Prueba interacción, no solo el aspecto: formulario con teclado, red lenta, anchura reducida y confirmación de servidor.

## Fuentes de contraste

- [WHATWG · Formularios](https://html.spec.whatwg.org/multipage/forms.html)
- [W3C · WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- [TypeScript · Tipos y compilación](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)
- [Google · Web Vitals](https://web.dev/articles/vitals)
- [Web Platform DX · Baseline](https://web.dev/baseline)
- [W3C · Condicionales CSS](https://www.w3.org/TR/css-conditional-3/)
- [OWASP · Validación defensiva](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
- [React · Componentes](https://react.dev/learn)
- [Express · Rutas](https://expressjs.com/en/guide/routing.html)
- [OWASP · Comprobación de permisos en cada petición](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
