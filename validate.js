// Comprueba la estructura del banco: node validate.js
const { DOMAINS, QUESTIONS } = require("./questions.js");
const errors = [];
const ids = new Set();
const texts = new Set();
const count = {};
let longest = 0;

for (const x of QUESTIONS) {
  const fail = (m) => errors.push(`${x.id}: ${m}`);
  if (ids.has(x.id)) fail("id repetido");
  if (texts.has(x.q)) fail("enunciado repetido");
  ids.add(x.id);
  texts.add(x.q);
  if (!DOMAINS[x.d]) fail("dominio desconocido");
  if (!x.id.startsWith(`d${x.d}-`)) fail("el id no coincide con el dominio");
  if (x.o.length < 4 || new Set(x.o).size !== x.o.length) fail("opciones insuficientes o repetidas");
  if (!x.a.length || x.a.some((i) => !(i in x.o)) || new Set(x.a).size !== x.a.length) fail("respuesta no válida");
  if ((x.a.length === 2) !== x.q.includes("(Select two.)")) fail("el enunciado no indica cuántas marcar");
  if (!x.e) fail("falta la explicación");
  count[x.d] = (count[x.d] || 0) + 1;
  const max = Math.max(...x.o.map((o) => o.length));
  if (x.a.length === 1 && x.o[x.a[0]].length === max) longest++;
}
for (const d in DOMAINS) {
  if ((count[d] || 0) < DOMAINS[d].exam) errors.push(`dominio ${d}: faltan preguntas para el simulacro`);
}
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log(`OK: ${QUESTIONS.length} preguntas`, count, `· correcta = opción más larga en ${longest}`);
