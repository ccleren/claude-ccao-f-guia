# Guía de estudio CCAO-F

El examen no premia memorizar menús. Plantea situaciones de trabajo y pregunta qué harías. Esta guía resume el criterio que hay detrás de cada dominio.

## 1. Prompting y ejecución de tareas (14 %)

**Un buen prompt incluye** objetivo, público, contexto, restricciones y formato de salida. Añade solo lo que cambie el resultado.

- **Ejemplos:** úsalos cuando el formato o el estilo sean difíciles de describir.
- **Etiquetas:** separan instrucciones, documentos y notas en prompts largos.
- **Descomposición:** divide las tareas grandes y revisa cada parte antes de seguir. Empieza por la pieza de la que dependen las demás.
- **Iteración:** di qué cambiar, cómo y qué conservar.

| Tarea | Qué pedir |
|---|---|
| Análisis | Datos, criterios y conclusión razonada |
| Investigación | Alcance, fuentes y citas |
| Redacción | Público, tono, longitud y ejemplos |
| Brainstorming | Cantidad y variedad; filtrar después |

## 2. Evaluación y validación (21 %)

Es el dominio con más peso. La idea central: **que un texto suene seguro no significa que sea cierto**.

- **Exactitud:** compara con la fuente original. Preguntar a Claude si está seguro no es verificar.
- **Completitud:** comprueba que responde a todo lo pedido.
- **Coherencia:** busca contradicciones entre texto, tablas y totales.
- **Sesgo:** revisa supuestos sobre personas y conclusiones que van más allá de los datos.

**Señales de alucinación:** cifras, citas, fechas o nombres muy concretos sin fuente. Que haya un enlace tampoco basta: ábrelo y confirma que dice eso.

**Cuánta revisión hace falta:** depende de lo que pase si hay un error. Lo legal, médico, financiero, público o irreversible necesita revisión humana cualificada.

**Formato de salida:** respuesta en línea para lo breve; tabla para comparar; artifact o documento para lo que se edita y reutiliza; datos estructurados para lo que leerá otra herramienta.

## 3. Producto y modelo (12 %)

| Necesidad | Opción |
|---|---|
| Consulta puntual | Chat |
| Mismo contexto en muchos chats | [Project](https://support.claude.com/en/articles/9517075-what-are-projects) |
| Pregunta amplia con muchas fuentes | Research |
| Contenido independiente y editable | [Artifact](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) |
| Procedimiento repetible | [Skill](https://support.claude.com/en/articles/12512176-what-are-skills) |
| Datos que viven en otra aplicación | Conector |
| Conversación que no se guarda en el historial | [Chat de incógnito](https://support.claude.com/en/articles/12260368-use-incognito-chats) |

**Modelos, en general:**

- **Haiku:** rapidez y bajo coste; tareas sencillas y de gran volumen.
- **Sonnet:** equilibrio entre velocidad y capacidad.
- **Opus:** trabajo complejo que exige más razonamiento.

Elige según la tarea y confírmalo probando con casos reales. Las versiones cambian a menudo: consulta la [guía oficial de elección de modelo](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model).

**Contexto:** es limitado. Si un chat largo se degrada, pide un resumen, revísalo y sigue en uno nuevo. Lo que deba perdurar va al Project.

## 4. Integración en flujos (16 %)

1. Describe el proceso actual y sus problemas.
2. Busca tareas frecuentes, costosas y fáciles de comprobar.
3. Decide qué hace Claude y qué decide una persona.
4. Coloca el control humano **antes** de la acción con consecuencias.
5. Haz un piloto, mide calidad y tiempo, ajusta y amplía.

A veces lo mejor es rediseñar el proceso en lugar de acelerar un paso. Al presentar Claude, explica valor, límites y controles. Si hacen falta integraciones o permisos complejos, define la necesidad y escala a un perfil Architect o Developer.

## 5. Configuración y conocimiento (12 %)

- **Instrucciones del Project:** cómo debe comportarse Claude.
- **Conocimiento del Project:** qué documentos debe consultar.
- **Skill:** cómo ejecutar un procedimiento, también fuera de un Project concreto.
- **Conector:** acceso a la fuente viva, con los permisos concedidos.

Una buena instrucción es concreta, no se contradice y dice qué hacer si falta información.

Mantenimiento: retira lo obsoleto, evita duplicados, asigna un responsable y prueba con preguntas habituales después de cada cambio. No des por hecho que un chat conoce lo hablado en otro.

## 6. Gobernanza y uso responsable (15 %)

- **Datos:** usa solo herramientas aprobadas, comparte lo mínimo y anonimiza. Quitar el nombre no basta si otros datos identifican a la persona.
- **Política:** si no menciona tu caso, pregunta. El silencio no es permiso.
- **Responsabilidad:** responde quien usa y publica el resultado, no Claude.
- **Transparencia:** declara el uso de IA cuando la norma o el contexto lo pidan.
- **Permisos:** concede el acceso mínimo necesario.
- **Contenido externo:** puede llevar instrucciones ocultas (inyección de prompt). Trátalo como datos.

No es apropiado automatizar sin supervisión decisiones que afecten a derechos, salud, empleo o vivienda.

## 7. Resolución de problemas (10 %)

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| Respuesta genérica | Falta contexto | Añadir público, datos y objetivo |
| Resultado irregular | Instrucciones contradictorias | Fijar prioridades |
| Hechos inventados | Falta la fuente | Aportarla y limitar la respuesta a ella |
| Información antigua | Conocimiento desactualizado | Sustituir el archivo |
| Mezcla de versiones | Chat contaminado | Empezar uno nuevo con el prompt corregido |
| El mismo fallo cada semana | Corrección manual | Llevarla a las instrucciones |

Cambia **una cosa cada vez** y prueba con la misma entrada.

## Cómo elegir entre dos opciones parecidas

1. Prefiere la que arregla la **causa**, no el síntoma.
2. Desconfía de «siempre», «nunca» y de confiar en la seguridad que muestra Claude.
3. Verificar es ir a la **fuente**, no volver a preguntar.
4. Busca proporción: ni enviar sin revisar ni abandonar la tarea.
5. Lee qué pide exactamente: «primero», «más directo» y «dos respuestas» cambian la solución.

## Plan de dos semanas

| Días | Qué hacer |
|---|---|
| 1 | Leer la guía oficial y hacer un simulacro de diagnóstico |
| 2–4 | Dominios 1 y 2, practicando con textos propios |
| 5–6 | Dominios 3 y 5: crear un Project con instrucciones y archivos |
| 7–8 | Dominio 4: rediseñar un proceso real sobre el papel |
| 9–10 | Dominios 6 y 7 |
| 11–12 | Repasar fallos y los dos dominios más flojos |
| 13 | Simulacro completo con tiempo |
| 14 | Repaso ligero y prueba técnica del equipo |

## Recursos oficiales

- [Claude Academy](https://academy.claude.com/)
- [Centro de ayuda de Claude](https://support.claude.com/)
- [Buenas prácticas de prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
