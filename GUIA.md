# Guía de estudio CCAO-F

Sigue el temario oficial **1.1, en vigor desde el 7 de diciembre de 2026**. El examen plantea situaciones de trabajo y pregunta qué harías. No pide memorizar precios, tamaños de contexto ni límites de uso.

## La base: las cuatro competencias de AI Fluency

El temario nuevo se apoya en ellas en todos los dominios.

| Competencia | Pregunta que responde |
|---|---|
| **Delegation** | ¿Qué hace la IA y qué hace una persona? |
| **Description** | ¿He explicado bien la tarea y el resultado que espero? |
| **Discernment** | ¿Es bueno y fiable lo que he recibido? |
| **Diligence** | ¿Lo uso con responsabilidad y transparencia, y respondo de ello? |

Para profundizar: [AI Fluency, de Anthropic](https://www.anthropic.com/ai-fluency).

## 1. Definición de tareas y prompting (15 %)

**Un buen prompt incluye** objetivo, público, contexto que Claude no tiene, restricciones y formato de salida.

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

**Diagnóstico de un prompt que falla:**

| Síntoma | Causa probable | Arreglo |
|---|---|---|
| Respuesta genérica | Falta contexto | Añadir público, datos y objetivo |
| Resultado irregular | Instrucciones contradictorias | Fijar prioridades |
| Hechos inventados | Falta la fuente | Aportarla y limitar la respuesta a ella |
| Mezcla de versiones | Chat contaminado | Empezar uno nuevo con el prompt corregido |

Cambia **una cosa cada vez** y prueba con la misma entrada. Si los datos están mal, ninguna redacción lo arregla.

## 2. Evaluación y control de calidad (20 %)

Es el dominio con más peso. La idea central: **que un texto suene seguro no significa que sea cierto**.

- **Exactitud:** compara con la fuente original. Preguntar a Claude si está seguro no es verificar.
- **Completitud:** comprueba que responde a todo lo pedido.
- **Adecuación:** puede ser correcto y no servir para el propósito.
- **Coherencia y sesgo:** busca contradicciones, supuestos sobre personas y conclusiones que van más allá de los datos.

Clasifica cada resultado: **listo para usar**, **necesita revisión** o **necesita corrección humana**.

**Señales de alucinación:** cifras, citas, fechas o nombres muy concretos sin fuente. Que haya un enlace tampoco basta: ábrelo y confirma que dice eso.

**Cuánta revisión hace falta:** depende del impacto de un error y de si es un borrador interno o una entrega externa. Lo legal, médico, financiero o irreversible necesita revisión cualificada.

**Formato de salida:** en línea para lo breve; tabla para comparar; artifact para lo que se edita y reutiliza; datos estructurados para otra herramienta; ejecución de código cuando el cálculo deba ser exacto.

## 3. Capacidad, modelo y contexto (15 %)

| Necesidad | Capacidad |
|---|---|
| Consulta puntual | Chat |
| Mismo contexto en muchos chats | [Project](https://support.claude.com/en/articles/9517075-what-are-projects) |
| Pregunta amplia con muchas fuentes | Research |
| Cálculo exacto o análisis de datos | Ejecución de código |
| Contenido independiente y editable | [Artifact](https://support.claude.com/en/articles/17153992-what-are-artifacts-and-how-do-i-use-them) |
| Procedimiento repetible | [Skill](https://support.claude.com/en/articles/12512176-what-are-skills) |
| Datos que viven en otra aplicación | Conector |
| Que Claude recuerde datos sobre ti | [Memoria](https://support.claude.com/en/articles/11817273-use-claude-s-chat-search-and-memory-to-build-on-previous-context) |
| Conversación fuera del historial y la memoria | [Chat de incógnito](https://support.claude.com/en/articles/12260368-use-incognito-chats) |

Muchas preguntas piden una **combinación** de capacidades.

**Modelo:** Haiku prioriza rapidez y coste, Sonnet equilibra y Opus aborda trabajo complejo. **Esfuerzo:** más nivel da más profundidad, a cambio de tiempo y coste. Ajusta ambos a la complejidad y al riesgo, y confírmalo con casos reales. Las versiones cambian: consulta la [guía oficial de elección de modelo](https://platform.claude.com/docs/en/about-claude/models/choosing-a-model).

**Contexto:** sigue en el mismo chat para retocar; resume y reinicia si se degrada; empieza otro si cambia la tarea; guarda en un Project lo que deba perdurar.

**Memoria:** revísala, corrige lo anticuado y borra lo que no deba estar.

## 4. Diseño e integración de flujos (18 %)

**Ciclo completo de un entregable:** requisitos → investigación con fuentes → análisis de datos → verificación → síntesis en un plan.

**Reparto de cada paso:**

| Reparto | Cuándo |
|---|---|
| Lo ejecuta la IA | Reversible, bajo riesgo y fácil de comprobar |
| Lo revisa una persona | Útil para la IA, pero un error tendría consecuencias |
| Lo conserva una persona | Requiere juicio, empatía o responsabilidad directa |

Delegar en exceso es dejar a la IA un paso solo porque *puede* hacerlo.

**Flujos repetibles:** combinan Project, Skills, conectores y comprobaciones. Haz un piloto, mide calidad y tiempo, y amplía. Para traspasarlos, documenta pasos, fuentes, controles y responsable, y deja que la otra persona los pruebe.

**Al explicar Claude a otros:** cuenta qué hace bien, dónde falla, qué supervisión se mantiene y qué resultado es realista.

## 5. Configuración y conocimiento (15 %)

| Requisito | Dónde va |
|---|---|
| Comportamiento constante | Instrucciones del Project |
| Material de consulta | Conocimiento del Project |
| Procedimiento reutilizable | Skill |
| Detalle de un encargo concreto | Prompt de esa petición |

- **Subir o conectar:** sube una versión fija y aprobada; conecta una fuente que cambia.
- **Aislar:** usa Projects distintos para clientes o trabajos no relacionados.
- **Instrucciones:** concretas, sin contradicciones y con qué hacer si falta información.
- **Lo que corriges siempre a mano** debería ser una instrucción.

**Si un Project que funcionaba empeora,** busca la capa que cambió:

| Síntoma | Capa sospechosa |
|---|---|
| Cita datos antiguos | Conocimiento |
| Mezcla asuntos de otro trabajo | Memoria |
| Cambia el formato tras una actualización | Skill |
| Cambia el tono o se saltan reglas | Instrucciones |

## 6. Uso responsable, datos y gobernanza (17 %)

**Clasifica el caso de uso** y documenta por qué: adecuado, adecuado con salvaguardas o inadecuado. Consulta la [política de uso de Anthropic](https://www.anthropic.com/legal/aup).

- **Datos:** usa herramientas aprobadas, comparte lo mínimo y anonimiza **antes** de subir. Quitar el nombre no basta; revisa también los textos libres.
- **Incógnito:** cambia lo que se guarda, no lo que se comparte. No sirve para saltarse una política.
- **Terceros:** antes de activar una Skill o un conector, comprueba procedencia, permisos y aprobación interna.
- **Política:** si no menciona tu caso, pregunta. El silencio no es permiso.
- **Responsabilidad y transparencia:** responde quien usa el resultado, y declara el uso de IA cuando corresponda.
- **Contenido externo:** puede llevar instrucciones ocultas (inyección de prompt). Trátalo como datos.

**¿Vacío de política o de formación?** Si la regla no existe o no cubre el caso, hay que completar la política. Si existe y no se conoce, hay que formar.

## Cómo elegir entre dos opciones parecidas

1. Prefiere la que arregla la **causa**, no el síntoma.
2. Desconfía de «siempre», «nunca» y de confiar en la seguridad que muestra Claude.
3. Verificar es ir a la **fuente**, no volver a preguntar.
4. Busca proporción: ni enviar sin revisar ni abandonar la tarea.
5. Lee qué pide exactamente: «primero» y «más directo» cambian la solución.

## Plan de dos semanas

| Días | Qué hacer |
|---|---|
| 1 | Leer la guía oficial y hacer un simulacro de diagnóstico |
| 2–4 | Dominios 1 y 2, practicando con textos propios |
| 5–7 | Dominios 3 y 5: crear un Project con instrucciones, archivos y una Skill; revisar la memoria |
| 8–9 | Dominio 4: repartir los pasos de un proceso real entre IA y personas |
| 10–11 | Dominio 6: anonimizar un conjunto de datos ficticio y leer la política de uso |
| 12 | Repasar fallos y los dos dominios más flojos |
| 13 | Simulacro completo con tiempo |
| 14 | Repaso ligero y prueba técnica del equipo |

## Recursos oficiales

- [Claude Academy](https://academy.claude.com/)
- [Centro de ayuda de Claude](https://support.claude.com/)
- [Buenas prácticas de prompting](https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices)
