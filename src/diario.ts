/* Rumo ao B2: diário de escrita. Uma entrada curta por dia, em inglês, guiada pelas aulas do dia.
   O roteiro segue a pesquisa de "writing to learn": perguntas que puxam da memória o que foi estudado,
   uma pergunta de reflexão, e menos roteiro conforme a prática aumenta. */

const FADE_AT = 15;          /* a partir de 15 entradas o roteiro fica recolhido */
const WMIN = 50, WMAX = 150;  /* textos curtos e frequentes rendem mais do que textos longos */

let cur = iso(new Date());

const words = (s: string) => (s.trim().match(/[A-Za-zÀ-ÿ'’-]+/g) || []).length;
const entries = () => Object.keys(state.journal).filter(d => state.journal[d].text.trim()).sort();

/* aulas do dia: as marcadas como feitas nessa data; sem nenhuma, as agendadas para ela */
function lessonsOn(day: string): Lesson[] {
  const done: Lesson[] = [];
  Object.keys(state.when).forEach(k => {
    if (!/^v\d+$/.test(k) || state.when[k] !== day || !state.done[k]) return;
    const l = LESSON.get(k.slice(1)); if (l) done.push([l.title, l.cat, k.slice(1)]);
  });
  if (done.length) return done;
  const diff = Math.round((parseDate(day).getTime() - firstMonday().getTime()) / 86400000), dow = ((diff % 7) + 7) % 7;
  const out: Lesson[] = [];
  if (diff >= 0 && dow < 5) scheduled(Math.floor(diff / 7) * 5 + dow - startOffset()).forEach(i => out.push(...DAYS[i].items));
  (state.extra[day] || []).forEach(e => { if (e.kind === "adv" && DAYS[e.ref as number]) out.push(...DAYS[e.ref as number].items); });
  return out;
}

function prompts(ls: Lesson[]): string[] {
  const of = (c: Cat) => ls.filter(l => l[1] === c).map(l => `<b>${esc(l[0])}</b>`).join(", ");
  const g = of("g"), v = of("v"), t = of("t");
  const p: string[] = [];
  p.push(ls.length
    ? "Sem olhar as anotações, explique em inglês o que você estudou hoje: a regra, um exemplo e quando usar."
    : "Conte em inglês como foi o seu dia: o que fez, com quem e o que achou.");
  if (g) p.push(`Escreva 3 frases suas, sobre a sua vida, usando ${g}.`);
  if (v) p.push(`Use pelo menos 3 palavras novas de ${v}.`);
  if (t) p.push(`Escreva como se estivesse numa conversa: ${t}.`);
  if (!g) p.push("Use pelo menos um verbo no passado e um no futuro.");
  p.push(`<span class="pt-pt">No fim, em 1 ou 2 frases (pode ser em português): o que foi difícil hoje e o que você vai revisar amanhã?</span>`);
  return p;
}

function streak(): number {
  const set = new Set(entries()), d = new Date();
  if (!set.has(iso(d))) d.setDate(d.getDate() - 1);
  let n = 0;
  while (set.has(iso(d))) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

function stats() {
  const es = entries(), last7 = es.slice(-7).map(d => words(state.journal[d].text));
  const avg = last7.length ? Math.round(last7.reduce((a, b) => a + b, 0) / last7.length) : 0;
  const total = es.reduce((a, d) => a + words(state.journal[d].text), 0);
  $("stats").innerHTML =
    `<div class="stat"><b>${es.length}</b><span>entradas</span></div>
     <div class="stat"><b>${streak()}</b><span>dias seguidos</span></div>
     <div class="stat"><b>${avg}</b><span>palavras/entrada (últimas 7)</span></div>
     <div class="stat"><b>${total}</b><span>palavras escritas</span></div>`;
}

function wordbar() {
  const n = words($<HTMLTextAreaElement>("jtext").value);
  $("wcount").textContent = `${n} ${n === 1 ? "palavra" : "palavras"} · meta ${WMIN}–${WMAX}`;
  ($("wbar").firstElementChild as HTMLElement).style.width = Math.min(100, n / WMIN * 100) + "%";
}

function head() {
  const dt = parseDate(cur), isToday = cur === iso(new Date());
  $("jdate").textContent = `${DAYN[(dt.getDay() + 6) % 7]}, ${fmt.format(dt)}` + (isToday ? " · hoje" : "");
  $<HTMLInputElement>("jpick").value = cur;
  const ls = lessonsOn(cur);
  $("jlessons").innerHTML = ls.length ? ls.map(l => `<span class="tag ${l[1]}">${esc(l[0])}</span>`).join("") : `<span class="note">Nenhuma aula neste dia.</span>`;
  const before = entries().filter(d => d < cur).length;
  const list = `<ol class="prompts">${prompts(ls).map(p => `<li>${p}</li>`).join("")}</ol>`;
  $("jprompts").innerHTML = before >= FADE_AT
    ? `<details><summary>Roteiro (opcional)</summary>${list}</details><p class="note">Você já tem ${before} entradas: escreva livremente e abra o roteiro só se travar.</p>`
    : list + `<p class="note">O roteiro fica recolhido depois da ${FADE_AT}ª entrada (faltam ${FADE_AT - before}).</p>`;
  /* erros anotados nas últimas entradas, para não repetir */
  const errs = entries().filter(d => d < cur && state.journal[d].fix.trim()).slice(-3).reverse();
  $("jerrs").innerHTML = errs.length
    ? `<ul class="errs">${errs.map(d => `<li><span class="hd">${fmt.format(parseDate(d))}:</span> ${esc(short(state.journal[d].fix.trim().replace(/\s+/g, " ")))}</li>`).join("")}</ul>`
    : `<p class="note">Quando o Claude corrigir um texto, cole a correção na caixa de correções. Os erros aparecem aqui nos dias seguintes.</p>`;
  const e = state.journal[cur];
  $("jsent").textContent = e && e.sent ? "Já enviado para correção." : "";
}

function histList() {
  const es = entries().reverse().slice(0, 60);
  $("jhist").innerHTML = es.length ? es.map(d => {
    const t = state.journal[d].text.trim().replace(/\s+/g, " ");
    return `<li><button type="button" data-day="${d}" class="${d === cur ? "sel" : ""}"><span class="hd">${fmt.format(parseDate(d))} · ${words(t)} palavras${state.journal[d].fix.trim() ? " · corrigido" : ""}</span><span class="hx">${esc(t)}</span></button></li>`;
  }).join("") : `<li class="note">Suas entradas aparecem aqui.</li>`;
}

function load() {
  const e = state.journal[cur];
  $<HTMLTextAreaElement>("jtext").value = e ? e.text : "";
  $<HTMLTextAreaElement>("jfix").value = e ? e.fix : "";
}

function render() { stats(); head(); histList(); wordbar(); }

function store() {
  const text = $<HTMLTextAreaElement>("jtext").value, fix = $<HTMLTextAreaElement>("jfix").value;
  if (!text.trim() && !fix.trim()) delete state.journal[cur];
  else state.journal[cur] = { text, fix, sent: state.journal[cur] ? state.journal[cur].sent : false };
  save();
}

function go(day: string) { cur = day; load(); render(); }
function shift(n: number) { const d = parseDate(cur); d.setDate(d.getDate() + n); go(iso(d)); }

/* ---------- eventos ---------- */
$("jtext").addEventListener("input", () => { store(); stats(); histList(); wordbar(); });
$("jfix").addEventListener("input", () => { store(); histList(); });
$("jprev").onclick = () => shift(-1);
$("jnext").onclick = () => shift(1);
$("jtoday").onclick = () => go(iso(new Date()));
$("jpick").addEventListener("change", e => { const v = (e.target as HTMLInputElement).value; if (v) go(v); });
$("jhist").addEventListener("click", e => { const b = (e.target as HTMLElement).closest("[data-day]") as HTMLElement | null; if (b) go(b.dataset.day!); });
$("jcopy").onclick = async () => {
  const text = $<HTMLTextAreaElement>("jtext").value.trim(), st = $("jstatus");
  if (!text) { st.textContent = "Escreva algo antes de copiar."; return; }
  const ls = lessonsOn(cur), lvl = ls.length ? LEVEL(DAYS[LESSON.get(ls[0][2])!.idx].w) : "A2–B1";
  const msg = `Please correct my English journal entry. I'm studying for B2 (current plan level: ${lvl}).` +
    (ls.length ? ` Today I studied: ${ls.map(l => l[0]).join(", ")}.` : "") +
    `\n\nHow to correct:\n1. Point out only the 2 or 3 most important error patterns, with a short explanation in Portuguese for each.\n2. Then show the corrected version, keeping my ideas and my style.\n3. Give me one tip for tomorrow.\n\nMy text:\n"""\n${text}\n"""`;
  try { await navigator.clipboard.writeText(msg); st.textContent = "Copiado! Cole no Claude e depois anote a correção abaixo."; }
  catch (err) { window.prompt("Copie o texto:", msg); }
  store();
  state.journal[cur].sent = true; save(); head();
};

load();
render();
startSync(() => { if (document.activeElement !== $("jtext") && document.activeElement !== $("jfix")) load(); render(); }, "sync");
