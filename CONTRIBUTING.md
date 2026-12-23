# Cómo colaborar

## Regla principal

**No envíes contenido del examen real.** No se aceptan preguntas recordadas, fotos, capturas, transcripciones, traducciones ni versiones reformuladas. Quien se examina acepta un acuerdo de confidencialidad, y publicarlas puede costarle la credencial.

Tampoco envíes materiales internos de empresas ni copias de documentos oficiales. Enlaza la página original.

## Añadir una pregunta

1. Parte de un objetivo del temario público e inventa la situación.
2. Añádela en `questions.js` con el siguiente `id` libre de su dominio.
3. Escribe enunciado y opciones en inglés, y la explicación en español.
4. Si hay dos respuestas correctas, termina el enunciado con `(Select two.)`.
5. No menciones letras en la explicación: la web baraja las opciones.
6. Evita que la correcta sea siempre la más larga.
7. Ejecuta `node validate.js`.

Si la pregunta depende de una función de Claude, incluye en la pull request el enlace a la documentación oficial.
