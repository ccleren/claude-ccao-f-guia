const app = document.getElementById("app");
const KEY = "ccaof-progress-v1";
const EXAM_MS = 120 * 60 * 1000;
let session = null;
let timer = null;

// En GitHub Pages los .md no se muestran con formato: se enlaza a la vista de GitHub.
if (location.hostname.endsWith(".github.io")) {
  const owner = location.hostname.split(".")[0];
  const repo = location.pathname.split("/")[1];
  document.querySelectorAll("[data-doc]").forEach((a) => {
    a.href = `https://github.com/${owner}/${repo}/blob/HEAD/${a.dataset.doc}`;
  });
}

// Progreso: { id: { seen, right, last } }
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
}
function record(id, ok) {
  const p = load();
  const r = p[id] || { seen: 0, right: 0 };
  p[id] = { seen: r.seen + 1, right: r.right + (ok ? 1 : 0), last: ok };
  try { localStorage.setItem(KEY, JSON.stringify(p)); } catch { /* sin almacenamiento */ }
}

function shuffle(list) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const isRight = (item) => item.picked.length === item.q.a.length && item.picked.every((i) => item.q.a.includes(i));
const pct = (n, total) => (total ? Math.round((100 * n) / total) : 0);

function show(html) {
  app.innerHTML = html;
  window.scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
const on = (id, fn) => document.getElementById(id)?.addEventListener("click", fn);

function home() {
  clearInterval(timer);
  session = null;
  const p = load();
  const failed = QUESTIONS.filter((q) => p[q.id] && !p[q.id].last);
  const seen = QUESTIONS.filter((q) => p[q.id]).length;
  show(`
    <h1>Prepara la certificación Claude Certified Associate</h1>
    <p>${QUESTIONS.length} preguntas originales en inglés, con la explicación en español. Temario 1.1, en vigor desde el 7 de diciembre de 2026.</p>
    <div class="row">
      <button class="btn primary" id="random">10 preguntas aleatorias</button>
      <button class="btn" id="exam">Simulacro: 70 preguntas, 120 min</button>
      <button class="btn" id="failed" ${failed.length ? "" : "disabled"}>Repasar fallos (${failed.length})</button>
    </div>
    <h2>Practicar por dominio</h2>
    <ul class="domains">${Object.entries(DOMAINS).map(([d, info]) => {
      const qs = QUESTIONS.filter((q) => q.d === Number(d));
      const done = qs.filter((q) => p[q.id]);
      const right = done.filter((q) => p[q.id].last).length;
      return `<li><button data-d="${d}"><span>${d}. ${info.name}</span>
        <span class="num">${done.length ? `${right} de ${qs.length} bien` : `${info.weight} % del examen`}</span></button></li>`;
    }).join("")}</ul>
    ${seen ? `<p class="muted">Has respondido ${seen} de ${QUESTIONS.length} preguntas. El progreso se guarda solo en este navegador.</p>
      <button class="btn" id="reset">Borrar progreso</button>` : ""}`);
  on("random", () => start(shuffle(QUESTIONS).slice(0, 10)));
  on("failed", () => start(shuffle(failed)));
  on("exam", () => start(shuffle(Object.entries(DOMAINS).flatMap(([d, info]) =>
    shuffle(QUESTIONS.filter((q) => q.d === Number(d))).slice(0, info.exam))), true));
  on("reset", () => {
    if (confirm("¿Borrar todo el progreso guardado?")) { localStorage.removeItem(KEY); home(); }
  });
  app.querySelectorAll("[data-d]").forEach((b) =>
    b.addEventListener("click", () => start(shuffle(QUESTIONS.filter((q) => q.d === Number(b.dataset.d))))));
}

function start(questions, exam = false) {
  clearInterval(timer);
  session = {
    exam, pos: 0, end: exam ? Date.now() + EXAM_MS : null,
    items: questions.map((q) => ({ q, order: shuffle(q.o.map((_, i) => i)), picked: [], checked: false })),
  };
  if (exam) timer = setInterval(tick, 1000);
  question();
}

function timeLeft() {
  const s = Math.max(0, Math.ceil((session.end - Date.now()) / 1000));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}
function tick() {
  if (!session?.exam) return clearInterval(timer);
  if (Date.now() >= session.end) return finish();
  const el = document.getElementById("time");
  if (el) el.textContent = `Quedan ${timeLeft()}`;
}

function options(item, reveal, name) {
  const type = item.q.a.length > 1 ? "checkbox" : "radio";
  return item.order.map((i) => {
    const right = item.q.a.includes(i);
    const picked = item.picked.includes(i);
    const cls = reveal ? (right ? "ok" : picked ? "bad" : "") : "";
    const tag = reveal && (right || picked)
      ? `<span class="tag">${right ? (picked ? "Correcta, la marcaste" : "Correcta") : "Tu respuesta"}</span>` : "";
    return `<label class="opt ${cls}"><input type="${type}" name="${name}" value="${i}" ${picked ? "checked" : ""} ${reveal ? "disabled" : ""}>
      <span lang="en">${esc(item.q.o[i])}</span>${tag ? `<span></span>${tag}` : ""}</label>`;
  }).join("");
}

function question() {
  const { items, pos, exam } = session;
  const item = items[pos];
  const last = pos === items.length - 1;
  const reveal = item.checked;
  const ok = reveal && isRight(item);
  show(`
    <div class="status"><span>Pregunta ${pos + 1} de ${items.length}</span>
      <span id="time">${exam ? `Quedan ${timeLeft()}` : DOMAINS[item.q.d].name}</span></div>
    <progress max="${items.length}" value="${pos + 1}" aria-label="Avance"></progress>
    <fieldset><legend lang="en">${esc(item.q.q)}</legend>${options(item, reveal, "opt")}</fieldset>
    ${reveal ? `<div role="status"><p class="verdict ${ok ? "ok" : "bad"}">${ok ? "Correcto" : "Incorrecto"}</p><p>${esc(item.q.e)}</p></div>` : ""}
    <div class="row">
      ${exam && pos ? '<button class="btn" id="prev">Anterior</button>' : ""}
      ${!exam && !reveal ? '<button class="btn primary" id="check">Comprobar</button>' : ""}
      ${(exam || reveal) && !last ? '<button class="btn primary" id="next">Siguiente</button>' : ""}
      ${(exam || reveal) && last ? '<button class="btn primary" id="end">Ver resultado</button>' : ""}
      ${exam && !last ? '<button class="btn" id="end">Terminar</button>' : ""}
    </div>`);
  const check = document.getElementById("check");
  const need = item.q.a.length;
  const sync = () => { if (check) check.disabled = item.picked.length !== need; };
  sync();
  app.querySelectorAll("input").forEach((input) => input.addEventListener("change", () => {
    const chosen = [...app.querySelectorAll("input:checked")];
    if (chosen.length > need) { input.checked = false; return; }
    item.picked = chosen.map((c) => Number(c.value));
    sync();
  }));
  on("check", () => {
    item.checked = true;
    record(item.q.id, isRight(item));
    question();
  });
  on("prev", () => { session.pos--; question(); });
  on("next", () => { session.pos++; question(); });
  on("end", () => {
    const blank = items.filter((i) => i.picked.length !== i.q.a.length).length;
    if (exam && blank && !confirm(`Quedan ${blank} preguntas sin completar. ¿Terminar?`)) return;
    finish();
  });
}

function finish() {
  clearInterval(timer);
  const { items, exam } = session;
  if (exam) items.forEach((i) => { if (i.picked.length) record(i.q.id, isRight(i)); });
  const right = items.filter(isRight).length;
  const byDomain = Object.entries(DOMAINS).map(([d, info]) => {
    const qs = items.filter((i) => i.q.d === Number(d));
    return qs.length ? `<li><div class="line"><span>${d}. ${info.name}</span>
      <span class="num">${qs.filter(isRight).length} de ${qs.length}</span></div></li>` : "";
  }).join("");
  const wrong = items.filter((i) => !isRight(i));
  show(`
    <h1>${right} de ${items.length} correctas (${pct(right, items.length)} %)</h1>
    ${exam ? '<p class="muted">El examen oficial usa una puntuación escalada: 720 no equivale a un 72 % de aciertos. Toma este resultado como orientación.</p>' : ""}
    <div class="row"><button class="btn primary" id="back">Volver al inicio</button>
      ${wrong.length ? '<button class="btn" id="again">Repetir los fallos</button>' : ""}</div>
    <h2>Resultado por dominio</h2><ul class="domains">${byDomain}</ul>
    ${wrong.length ? `<h2>Para repasar</h2>${wrong.map((i, n) => `<details><summary lang="en">${esc(i.q.q)}</summary>
      <p></p>${options(i, true, `r${n}`)}<p>${esc(i.q.e)}</p></details>`).join("")}` : ""}`);
  on("back", home);
  on("again", () => start(shuffle(wrong.map((i) => i.q))));
}

document.getElementById("home").addEventListener("click", () => {
  if (session?.exam && document.getElementById("time") && !confirm("¿Salir del simulacro? Se perderán las respuestas.")) return;
  home();
});
home();
