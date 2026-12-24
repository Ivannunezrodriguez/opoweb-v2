# Tema 32 · Calidad del software

**Programa oficial** · Calidad del software. Estrategia y niveles de prueba, pruebas unitarias, integración, sistema, aceptación, rendimiento y seguridad. Automatización, análisis estático y dinámico, cobertura, accesibilidad y criterios de aceptación.

## 1. Estrategia: qué probar y cuándo parar
Parte del riesgo e impacto: una reserva duplicada o una fuga de expedientes pesan más que una errata decorativa. Vincula requisito y riesgo con casos, datos, entorno, responsables, criterios de salida y evidencia. Define entradas normales, límites y negativas. Registra alcance y defectos residuales: aprobar un conjunto de pruebas no certifica ausencia de errores.


> ⚠️ **¡Foco Examen!:** Un objetivo de cobertura no sustituye los criterios de aceptación; el riesgo residual sigue existiendo aunque una suite esté en verde.

## 2. Niveles y tipos de prueba
El programa oficial reúne cuatro familias funcionales. ISTQB CTFL v4.0.1 (§ 2.2.1) distingue **cinco niveles** al separar dos escalas de integración:

| Nivel | Objeto de prueba | Ejemplo en un portal municipal |
|---|---|---|
| Unitarias o de componente | Una pieza aislada, con dependencias controladas si procede | Función que calcula la hora de una cita |
| Integración de componentes | Interfaces y colaboración entre piezas del mismo sistema | Servicio de reservas y su base de datos |
| Sistema | Producto integrado frente a sus especificaciones | Confirmar, consultar y anular una cita |
| Integración de sistemas | Interfaz con otro sistema o servicio externo | Intercambio de confirmación con un servicio corporativo de avisos |
| Aceptación | Necesidades de usuarios, negocio y preparación operativa | Validar con atención ciudadana que una solicitud válida crea una única reserva y devuelve su identificador |

Un recorrido de extremo a extremo es una técnica útil, no convierte por sí solo la prueba en aceptación. Los niveles pueden solaparse en el tiempo; no exigen siempre una secuencia rígida.

- **Rendimiento y seguridad** son objetivos, no niveles fijos. Define carga, duración, entorno, datos, latencia (p95), volumen y errores. Distingue carga esperada de estrés más allá de lo esperado y de una carga sostenida que puede revelar degradación. Para seguridad usa entornos y datos controlados: prueba, por ejemplo, que una cuenta autorizada accede a sus datos sintéticos y que una cuenta sin permiso recibe una denegación sin información privada. Verificar el canal HTTPS no comprueba autorización. Para un percentil 95 (p95), el objetivo se refiere a la distribución de los tiempos observados en la población y ventana especificadas, no al mejor tiempo ni a la media.

> ⚠️ **¡Foco Examen!:** La integración incluye tanto componentes como sistemas; rendimiento y seguridad son tipos u objetivos de prueba, no niveles adicionales.

## 3. Automatización y cobertura
El análisis estático revisa el objeto sin ejecutarlo: revisiones, sintaxis, reglas o análisis del código. El dinámico observa el comportamiento en ejecución. Combina controles rápidos y frecuentes con recorridos más costosos cuando aporten valor. Haz las pruebas deterministas cuando sea razonable: datos reiniciables, reloj controlado, aislamiento y evidencia frente al fallo. Un reintento puede confirmar ruido, pero no sustituye arreglar su causa. Confirma la corrección del defecto y realiza regresión sobre áreas que podrían verse afectadas.

| Medida | Cálculo | Qué no demuestra |
|---|---|---|
| Sentencias | Sentencias ejecutadas / sentencias totales × 100 | Que todas las decisiones se evaluaron en todos sus resultados |
| Ramas | Ramas recorridas / ramas totales × 100 | Que todos los caminos, combinaciones y defectos posibles se han comprobado |

Según ISTQB (§§ 4.3.1–4.3.2), una rama es una transferencia del flujo de control; incluye tanto transferencias sin condición como resultados de decisiones. En este marco, **100 % de cobertura de ramas implica 100 % de cobertura de sentencias, pero no al revés**. Por ejemplo, en un condicional sin else, ejecutar el cuerpo con la condición verdadera puede cubrir todas las sentencias sin haber recorrido el resultado falso.

Una cifra alta no valida las aserciones ni garantiza que se hayan probado los requisitos o el riesgo relevante.

> ⚠️ **¡Foco Examen!:** No confundas cobertura de ramas con cobertura de caminos ni con garantía de ausencia de defectos. Las pruebas de confirmación comprueban que se corrigió el defecto; las de regresión buscan efectos adversos del cambio.

## 4. Accesibilidad y aceptación verificable
En WCAG 2.2 examina, entre otros, teclado (2.1.1), ausencia de trampas de teclado (2.1.2), foco visible (2.4.7), foco no totalmente oculto por contenido del autor (2.4.11, **AA**) y reflujo (1.4.10). Para contenido vertical comprueba ancho equivalente a **320 píxeles CSS**, sin pérdida de información o funcionalidad ni desplazamiento bidimensional, salvo contenido que lo necesita por su uso o significado. Recorre formularios con teclado, prueba orden y foco, comprueba etiquetas y mensajes y evalúa con tecnologías de apoyo cuando proceda. Una auditoría automática no cubre por sí sola el uso real, y probar algunos criterios no acredita conformidad general. WCAG 2.2 se emplea aquí como referencia técnica de prueba. Para distinguir sus criterios de la versión armonizada y el marco jurídico aplicable a la Administración pública, revisa el **tema 15**; una edición técnica nueva no implica automáticamente un cambio de obligación jurídica.

Una aceptación debe especificar condición previa, acción y resultado observable. Para atributos de calidad formula población, ventana, carga y umbral. Registra versión, entorno, resultado y evidencia para poder volver a comprobarlo (T31).

> ⚠️ **¡Foco Examen!:** Foco visible y foco no oculto son criterios distintos. El nivel AA de WCAG 2.2 exige que el elemento enfocado no quede completamente tapado; el criterio 2.4.12 AAA es más exigente.

## Fuentes primarias
- [ISTQB · Foundation Level Syllabus v4.0.1](https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf)
- [W3C · WCAG 2.2 (recomendación vigente)](https://www.w3.org/TR/WCAG22/); [edición 2023](https://www.w3.org/TR/2023/REC-WCAG22-20231005/)
- [NIST · Secure Software Development Framework](https://csrc.nist.gov/pubs/sp/800/218/final)
