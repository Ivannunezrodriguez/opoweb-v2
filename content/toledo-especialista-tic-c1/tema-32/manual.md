# Tema 32 · Calidad del software

Calidad del software. Estrategia y niveles de prueba, pruebas unitarias, integración, sistema, aceptación, rendimiento y seguridad. Automatización, análisis estático y dinámico, cobertura, accesibilidad y criterios de aceptación.

## 1. Estrategia: qué probar y cuándo parar
Parte del riesgo e impacto: una reserva duplicada o una fuga de expedientes pesan más que una errata decorativa. Vincula requisito y riesgo con casos, datos, entorno, responsables, criterios de salida y evidencia. Define entradas normales, límites y negativas. Registra alcance y defectos residuales: aprobar un conjunto de pruebas no certifica ausencia de errores.

## 2. Niveles y tipos de prueba
- **Unitarias o de componente:** comportamiento de una pieza pequeña, con dependencias controladas si procede.
- **Integración:** interfaces y colaboraciones entre componentes o entre sistemas. Comprueba contratos, datos y transacciones.
- **Sistema:** producto integrado según sus especificaciones. Un recorrido de extremo a extremo es una técnica útil, no el único tipo de prueba del sistema.
- **Aceptación:** evidencia respecto de necesidades y preparación operativa, con criterios acordados, como «dada una franja libre, al confirmar una petición válida se crea una reserva y se devuelve un identificador».
- **Rendimiento y seguridad** son objetivos, no niveles fijos. Define carga, duración, entorno, datos, latencia (p95), volumen y errores. Distingue carga esperada de estrés más allá de lo esperado y de una carga sostenida que puede revelar degradación. Para seguridad usa entornos y datos controlados: prueba, por ejemplo, que una cuenta autorizada accede a sus datos sintéticos y que una cuenta sin permiso recibe una denegación sin información privada. Verificar el canal HTTPS no comprueba autorización.

## 3. Automatización y cobertura
El análisis estático revisa el objeto sin ejecutarlo: revisiones, sintaxis, reglas o análisis del código. El dinámico observa el comportamiento en ejecución. Combina controles rápidos y frecuentes con recorridos más costosos cuando aporten valor. Haz las pruebas deterministas cuando sea razonable: datos reiniciables, reloj controlado, aislamiento y evidencia frente al fallo. Un reintento puede confirmar ruido, pero no sustituye arreglar su causa. Confirma la corrección del defecto y realiza regresión sobre áreas que podrían verse afectadas.

La cobertura de sentencias indica qué instrucciones se ejecutaron; la de ramas, qué alternativas de decisión se recorrieron. Puedes recorrer todas las sentencias de un condicional sin else sin haber probado el resultado falso de la decisión. Una cifra alta no valida las aserciones ni garantiza que se hayan probado los requisitos o el riesgo relevante.

## 4. Accesibilidad y aceptación verificable
En WCAG 2.2 examina, entre otros, teclado (2.1.1), ausencia de trampas de teclado (2.1.2), foco visible (2.4.7) y reflujo (1.4.10). Para contenido vertical comprueba ancho equivalente a 320 píxeles CSS, sin pérdida de información o funcionalidad ni desplazamiento bidimensional, salvo contenido que lo necesita por su uso o significado. Recorre formularios con teclado, prueba orden y foco, comprueba etiquetas y mensajes y evalúa con tecnologías de apoyo cuando proceda. Una auditoría automática no cubre por sí sola el uso real, y probar algunos criterios no acredita conformidad general.

Una aceptación debe especificar condición previa, acción y resultado observable. Para atributos de calidad formula población, ventana, carga y umbral. Registra versión, entorno, resultado y evidencia para poder volver a comprobarlo (T31).

## Fuentes primarias
- [ISTQB · Foundation Level Syllabus v4.0.1](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)
- [W3C · WCAG 2.2](https://www.w3.org/TR/2023/REC-WCAG22-20231005/)
- [NIST · Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final)
