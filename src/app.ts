/* Rumo ao B2: página do plano (semanas, ritmo, resumo, EF SET). A base comum está em core.ts. */

let sel = currentWeek();
let uid = 0;

/* ---------- topo: estatísticas e trilha de semanas ---------- */
function stats() {
  let v = 0, prak = 0, pod = 0;
  LESSON.forEach((_, id) => { if (state.done["v" + id]) v++; });
  for (const k in state.done) { if (!state.done[k]) continue; if (k.startsWith("p-")) prak++; if (k.startsWith("c-")) pod++; }
  const cw = currentWeek();
  $("stats").innerHTML =
    `<div class="stat"><b>${v}/${LESSON.size}</b><span>vídeos assistidos</span></div>
     <div class="stat"><b>${prak}</b><span>dias de Praktika</span></div>
     <div class="stat"><b>${pod}</b><span>podcasts</span></div>
     <div class="stat"><b>Sem. ${cw}/${numWeeks()}</b><span>${levelOfWeek(cw)}</span></div>`;
}

function checkpointWeeks(): Record<number, number[]> {
  const m: Record<number, number[]> = {};
  Object.keys(CHECKPOINTS).map(Number).forEach(w => { const wk = calWeekOf(w * 5 - 1); (m[wk] = m[wk] || []).push(w); });
  return m;
}

function track() {
  const cw = currentWeek(), n = numWeeks(), el = $("weeks"), cps = checkpointWeeks();
  el.style.setProperty("--n", String(n));
  el.innerHTML = "";
  for (let wk = 1; wk <= n; wk++) {
    const [d, t] = weekDone(wk), b = document.createElement("button");
    b.className = "wk" + (wk === cw ? " cur" : "") + (wk === sel ? " sel" : "");
    b.innerHTML = `<div class="fill" style="height:${t ? Math.round(d / t * 100) : 0}%"></div><span>${wk}</span>` + (cps[wk] ? `<i class="flag"></i>` : "");
    b.title = `Semana ${wk}: ${d}/${t} vídeos`;
    b.setAttribute("aria-label", b.title);
    b.onclick = () => { sel = wk; render(); };
    el.appendChild(b);
  }
  const ph = $("phases");
  const spans = PHASES.map(([a, z]) => [calWeekOf((a - 1) * 5), calWeekOf(z * 5 - 1)]);
  ph.style.gridTemplateColumns = spans.map(([a, z]) => `${z - a + 1}fr`).join(" ");
  ph.innerHTML = PHASES.map(([, , name], i) => `<div${i === 2 ? ' class="p3"' : ""}>Sem. ${spans[i][0]}–${spans[i][1]} · ${name}</div>`).join("");
}

/* ---------- a semana aberta ---------- */
function task(key: string, labelHtml: string, tagCls: string, tagTxt: string, extra?: string): string {
  const on = !!state.done[key], id = "t" + (uid++);
  return `<li class="task${on ? " on" : ""}"><input type="checkbox" id="${id}" data-k="${key}" ${on ? "checked" : ""}><label for="${id}">${labelHtml}${extra || ""}</label>${tagTxt ? `<span class="tag ${tagCls}">${tagTxt}</span>` : ""}</li>`;
}
/* link da aula (Nação Fluente) e, quando houver, a aula da Ronnie (engVid) sobre o mesmo assunto */
const vlink = (id: string) => ` <a class="vlink" href="${VIDEO(id)}" target="_blank" rel="noopener">assistir ↗</a>` +
  (RONNIE[id] ? ` <a class="vlink" href="https://www.youtube.com/watch?v=${RONNIE[id][0]}" target="_blank" rel="noopener" title="engVid Ronnie: ${esc(RONNIE[id][1])}">Ronnie ↗</a>` : "");
const lessonTask = (it: Lesson) => task("v" + it[2], it[0], it[1], CAT[it[1]], vlink(it[2]));

/* próximo dia de aula ainda não agendado até esta data */
function nextAdvance(dateIso: string): number {
  const diff = Math.round((parseDate(dateIso).getTime() - firstMonday().getTime()) / 86400000);
  let last = -1;
  if (diff >= 0) {
    const n = Math.floor(diff / 7) * 5 + Math.min(diff % 7, 4) - startOffset();
    if (n >= 0) last = state.pace === 3 ? 2 * n + 1 : state.pace === 6 ? n : Math.floor(n / 2);
  }
  Object.values(state.extra).forEach(l => l.forEach(e => { if (e.kind === "adv") last = Math.max(last, e.ref as number); }));
  return last + 1;
}

function extrasHtml(dateIso: string, keys: string[]): string {
  const list = state.extra[dateIso] || [];
  let html = "";
  list.forEach((e, i) => {
    const rm = `<button class="rm" type="button" data-rm="${dateIso}:${i}" aria-label="Remover">×</button>`;
    if (e.kind === "adv") {
      const sd = DAYS[e.ref as number]; if (!sd) return;
      sd.items.forEach(it => keys.push("v" + it[2]));
      html += `<div class="extra"><div class="exhead"><span class="tag t">adiantado</span>${rm}</div><ul class="tasks">${sd.items.map(lessonTask).join("")}</ul></div>`;
    } else {
      const id = String(e.ref), l = LESSON.get(id); if (!l) return;
      const k = `rv-${dateIso}-${id}`; keys.push(k);
      html += `<div class="extra"><div class="exhead"><span class="tag v">revisão</span>${rm}</div><ul class="tasks">${task(k, l.title, l.cat, CAT[l.cat], vlink(id))}</ul></div>`;
    }
  });
  const nxt = nextAdvance(dateIso);
  const doneLessons: string[] = [];
  DAYS.forEach(sd => sd.items.forEach(it => { if (state.done["v" + it[2]]) doneLessons.push(`<option value="${it[2]}">${it[0]}</option>`); }));
  html += `<div class="addrow">` +
    (nxt < TOTAL ? `<button class="btn sm" type="button" data-add="adv" data-date="${dateIso}">+ Adiantar próxima aula</button>` : "") +
    (doneLessons.length ? `<select class="sm" data-add="rev" data-date="${dateIso}" aria-label="Revisar um tema já assistido"><option value="">+ Revisar tema já visto…</option>${doneLessons.join("")}</select>` : "") +
    `</div>`;
  return html;
}

function week() {
  const wk = sel, today = new Date(), idxs = weekIdx(wk), items = idxs.flatMap(i => DAYS[i].items), cps = checkpointWeeks()[wk] || [];
  uid = 0;
  const [done, total] = weekDone(wk);
  $("wkEyebrow").textContent = `Semana ${wk} de ${numWeeks()} · ${levelOfWeek(wk)}`;
  const grams = [...new Set(items.filter(i => i[1] === "g").map(i => i[0]))];
  $("wkTitle").textContent = grams.slice(0, 4).join(" · ") + (grams.length > 4 ? " …" : "") || "Semana de revisão";
  $("wkDates").textContent = `${fmt.format(dayDate(wk, 0))} a ${fmt.format(dayDate(wk, 6))} · ${done}/${total} vídeos`;
  const tip = [...new Set(idxs.map(i => DAYS[i].w))].map(w => TIPS[w]).filter(Boolean)[0];
  $("focus").innerHTML = tip ? `<b>Foco:</b> ${tip}` : `<b>Foco:</b> assista, repita em voz alta e anote 5 frases úteis por dia.`;
  let html = "";
  const seenListen = new Set<string>();
  for (let d = 0; d < 7; d++) {
    const dt = dayDate(wk, d), di = iso(dt), isToday = iso(today) === di, keys: string[] = [];
    let body = "";
    if (d < 5 && weekdayN(wk, d) < 0) {
      html += `<article class="day off"><div class="dhead"><span class="dname">${DAYN[d]}</span><span class="ddate">${fmt.format(dt)}</span></div><p class="note">Antes do início do plano.</p></article>`;
      continue;
    }
    if (d < 5) {
      const sd = scheduled(weekdayN(wk, d)), lessons = sd.flatMap(i => DAYS[i].items);
      lessons.forEach(it => { keys.push("v" + it[2]); body += lessonTask(it); });
      if (lessons.length) body += `<hr class="sep">`;
      const kp = `p-${di}`, kc = `c-${di}`; keys.push(kp);
      body += task(kp, "Praktika (20–30 min)", "h", "app") + task(kc, "Podcast (opcional)", "h", "ouvir");
      const ls = listenFor(lessons, seenListen);
      if (ls.length) body += `<li class="listen"><span class="note">Listening do tema:</span>` + ls.map(v => `<div class="lrow"><a href="${v.url}" target="_blank" rel="noopener" title="${esc(v.title)}">${esc(short(v.title))} ↗</a> <span class="ch">${esc(v.ch)}</span> <button class="copy" type="button" data-copy="${v.url}">copiar link</button></div>`).join("") + `</li>`;
      body = `<ul class="tasks">${body}</ul>` + (lessons.length ? "" : `<p class="note">Dia sem aula nova neste ritmo. Use Praktika, revisão ou adiante uma aula.</p>`);
    } else if (d === 5) {
      const chips = items.map(it => `<span class="tag ${it[1]}">${it[0]}</span>`).join("");
      let list = "";
      REVIEW.forEach((t, i) => { const k = `r-${di}-${i}`; keys.push(k); list += task(k, t, "", ""); });
      body = `<div class="review chips">${chips}</div><ul class="tasks">${list}</ul>`;
    } else {
      let list = task(`c-${di}`, "Podcast ou série em inglês com legenda em inglês", "h", "livre");
      cps.forEach(w => { const k = `e-${w}`; keys.push(k); list += task(k, "EF SET de 90 min", "v", "teste"); });
      body = `<ul class="tasks">${list}</ul>` + (cps.length ? cps.map(w => `<div class="checkpoint"><b>Checkpoint:</b> ${CHECKPOINTS[w]} <a href="https://www.efset.org/" target="_blank" rel="noopener">efset.org ↗</a> · <a href="#efset">registrar resultado ↓</a></div>`).join("") : `<p class="note">Dia de descanso. Se quiser, adiante aulas ou revise um tema.</p>`);
    }
    body += extrasHtml(di, keys);
    const complete = keys.length > 0 && keys.every(k => state.done[k]);
    const title = d === 5 ? "Sábado · revisão" : d === 6 ? "Domingo" : DAYN[d];
    html += `<article class="day${isToday ? " today" : ""}${complete ? " complete" : ""}"><div class="dhead"><span class="dname">${title}${isToday ? '<span class="todaytag">HOJE</span>' : ""}</span><span class="ddate">${fmt.format(dt)}</span></div>${body}</article>`;
  }
  $("days").innerHTML = html;
}

/* ---------- resumo para o tutor ---------- */
function describe(k: string): Desc | null {
  const fallback = (m: RegExpMatchArray | null) => state.when[k] || (m ? m[1] : iso(new Date()));
  if (/^v\d+$/.test(k)) {
    const l = LESSON.get(k.slice(1)); if (!l) return null;
    return { cat: l.cat, text: l.title, date: state.when[k] || iso(plannedDate(l.idx)) };
  }
  let m = k.match(/^p-(\d{4}-\d\d-\d\d)$/); if (m) return { cat: "x", text: "Praktika", date: fallback(m) };
  m = k.match(/^c-(\d{4}-\d\d-\d\d)$/); if (m) return { cat: "x", text: "podcast", date: fallback(m) };
  m = k.match(/^r-(\d{4}-\d\d-\d\d)-(\d)$/); if (m) return { cat: "x", text: REVIEW[+m[2]] || "revisão", date: fallback(m) };
  m = k.match(/^rv-(\d{4}-\d\d-\d\d)-(\d+)$/);
  if (m) { const l = LESSON.get(m[2]); return { cat: "x", text: "revisão de " + (l ? l.title : "um tema"), date: fallback(m) }; }
  if (/^e-\d+$/.test(k)) return { cat: "x", text: "EF SET", date: fallback(null) };
  return null;
}

let smode: "pending" | "week" = "pending";
let summaryText = "";

function summaryKeys(): string[] {
  const lo = iso(dayDate(sel, 0)), hi = iso(dayDate(sel, 6));
  return Object.keys(state.done).filter(k => {
    if (!state.done[k]) return false;
    const d = describe(k); if (!d) return false;
    return smode === "week" ? d.date >= lo && d.date <= hi : !state.sent[k];
  });
}

function summary() {
  const keys = summaryKeys(), groups: Record<string, Desc[]> = {};
  keys.forEach(k => { const x = describe(k)!; (groups[x.date] = groups[x.date] || []).push(x); });
  const dates = Object.keys(groups).sort();
  const has = dates.length > 0, pre = $("spreview");
  $("sempty").hidden = has;
  pre.hidden = $("sactions").hidden = !has;
  $("ssent").hidden = smode === "week";
  if (!has) { summaryText = ""; return; }
  const CATN: Record<Cat, string> = { g: "gramática", v: "vocabulário", t: "tópico de conversa" };
  const lines = dates.map(ds => {
    const dt = parseDate(ds), xs = groups[ds];
    const parts = (["g", "v", "t"] as Cat[]).map(c => { const t = xs.filter(x => x.cat === c).map(x => x.text); return t.length ? `${CATN[c]}: ${t.join(", ")}` : ""; }).filter(Boolean);
    xs.filter(x => x.cat === "x").forEach(x => parts.push(x.text));
    return `- ${DAYN[(dt.getDay() + 6) % 7]} (${fmt.format(dt)}): ${parts.join("; ")}`;
  });
  const maxW = Math.max(0, ...keys.filter(k => /^v\d+$/.test(k)).map(k => DAYS[LESSON.get(k.slice(1))!.idx].w));
  summaryText = `Olá! Estou estudando para o B2 (nível atual do plano: ${maxW ? LEVEL(maxW) : levelOfWeek(sel)}). Este é o resumo do que estudei:\n\n${lines.join("\n")}\n` +
    (state.note.trim() ? `\nMinhas anotações: ${state.note.trim()}\n` : "") +
    `\nQuero praticar com você: faça uma conversa curta em inglês sobre esses temas (uma pergunta por vez), corrija meus erros no final e me peça 5 frases com a gramática nova.`;
  pre.textContent = summaryText;
}

function render() {
  if (sel > numWeeks()) sel = numWeeks();
  stats(); track(); week(); summary(); efset();
  $<HTMLInputElement>("start").value = state.start;
  $<HTMLSelectElement>("pace").value = String(state.pace);
  $<HTMLTextAreaElement>("snote").value = state.note;
}

/* ---------- eventos ---------- */
const daysEl = $("days");
daysEl.addEventListener("change", e => {
  const t = e.target as HTMLInputElement | HTMLSelectElement;
  if (t instanceof HTMLSelectElement) {
    if (t.dataset.add === "rev" && t.value) { (state.extra[t.dataset.date!] = state.extra[t.dataset.date!] || []).push({ kind: "rev", ref: t.value }); save(); render(); }
    return;
  }
  const k = t.dataset.k; if (!k) return;
  if (t.checked) { state.done[k] = true; state.when[k] = iso(new Date()); } else { delete state.done[k]; delete state.when[k]; }
  save(); render();
});
daysEl.addEventListener("click", e => {
  const b = (e.target as HTMLElement).closest("button") as HTMLButtonElement | null; if (!b) return;
  if (b.dataset.add === "adv") {
    const di = b.dataset.date!, nxt = nextAdvance(di);
    if (nxt < TOTAL) { (state.extra[di] = state.extra[di] || []).push({ kind: "adv", ref: nxt }); save(); render(); }
  } else if (b.dataset.rm) {
    const [di, i] = b.dataset.rm.split(":"), list = state.extra[di] || [], e0 = list[+i];
    if (!e0) return;
    if (e0.kind === "rev") { const k = `rv-${di}-${e0.ref}`; delete state.done[k]; delete state.when[k]; }
    list.splice(+i, 1); if (!list.length) delete state.extra[di];
    save(); render();
  }
});
$("start").addEventListener("change", e => { const v = (e.target as HTMLInputElement).value; if (v) { state.start = v; sel = currentWeek(); save(); render(); } });
$("pace").addEventListener("change", e => { state.pace = Number((e.target as HTMLSelectElement).value) as Pace; sel = currentWeek(); save(); render(); });
$("prev").onclick = () => { if (sel > 1) { sel--; render(); } };
$("next").onclick = () => { if (sel < numWeeks()) { sel++; render(); } };
$("todayBtn").onclick = () => { sel = currentWeek(); render(); };

document.querySelectorAll<HTMLInputElement>('input[name="smode"]').forEach(r => r.addEventListener("change", () => { smode = r.value as "pending" | "week"; summary(); }));
$("snote").addEventListener("input", e => { state.note = (e.target as HTMLTextAreaElement).value; save(); summary(); });
$("scopy").onclick = async () => {
  const st = $("sstatus");
  try { await navigator.clipboard.writeText(summaryText); st.textContent = "Copiado! Cole no Claude."; }
  catch (e) { const r = document.createRange(); r.selectNodeContents($("spreview")); const s = getSelection(); if (s) { s.removeAllRanges(); s.addRange(r); } st.textContent = "Selecionado: use Ctrl+C."; }
};
$("ssent").onclick = () => {
  summaryKeys().forEach(k => { state.sent[k] = true; });
  state.note = ""; $("sstatus").textContent = "";
  save(); render();
};

$("lcount").textContent = `Todos os vídeos (${LISTEN.length})`;
$("vlist").innerHTML = LISTEN.map(v => `<li><a href="${YT(v[0])}" target="_blank" rel="noopener">${v[1]} ↗</a> <button class="copy" type="button" data-copy="${YT(v[0])}">copiar link</button></li>`).join("");
document.addEventListener("click", async e => {
  const b = (e.target as HTMLElement).closest("[data-copy]") as HTMLElement | null; if (!b) return;
  const old = b.textContent;
  try { await navigator.clipboard.writeText(b.dataset.copy!); b.textContent = "copiado!"; }
  catch (err) { window.prompt("Copie o link:", b.dataset.copy); }
  setTimeout(() => { b.textContent = old; }, 1500);
});

/* ---------- EF SET: resultados e evolução ---------- */
/* faixas do EF SET (0–100) para o CEFR, conforme a tabela do efset.org */
const CEFR: [number, string][] = [[0, "pré-A1"], [21, "A1"], [31, "A2"], [41, "B1"], [51, "B2"], [61, "C1"], [71, "C2"]];
const cefr = (s: number) => CEFR.filter(b => s >= b[0]).pop()![1];
const B2_MIN = 51;

function efVerdict(list: EfResult[]): string {
  if (!list.length) return "Nenhum resultado ainda. O primeiro EF SET mostra seu ponto de partida.";
  const last = list[list.length - 1], gap = B2_MIN - last.score;
  const goal = gap > 0 ? ` Faltam <b>${gap} pontos</b> para o B2 (${B2_MIN}).` : ` <b>Você já está na faixa B2 ou acima.</b>`;
  if (list.length === 1) return `Ponto de partida: <b>${last.score}</b> (${cefr(last.score)}).${goal}`;
  const prev = list[list.length - 2], first = list[0], d = last.score - prev.score, dt = last.score - first.score;
  const lv = cefr(prev.score) !== cefr(last.score) ? ` (${cefr(prev.score)} → ${cefr(last.score)})` : ` (${cefr(last.score)})`;
  const sign = (n: number) => n > 0 ? "+" + n : String(n);
  const head = d > 0 ? `<b class="up">Subiu ${d} pontos</b> desde o último teste${lv}.`
    : d < 0 ? `<b class="down">Caiu ${-d} pontos</b> desde o último teste${lv}. Uma queda pequena pode ser variação do dia; compare com o próximo teste.`
    : `Mesma nota do último teste${lv}.`;
  return `${head} Desde o primeiro: ${sign(dt)}.${goal}`;
}

function efChart(list: EfResult[]): string {
  if (!list.length) return "";
  const W = 640, H = 220, L = 34, R = 56, T = 12, B = 26;
  const scores = list.map(x => x.score);
  const lo = Math.max(0, Math.floor((Math.min(...scores, B2_MIN) - 10) / 10) * 10);
  const hi = Math.min(100, Math.ceil((Math.max(...scores, B2_MIN) + 10) / 10) * 10);
  const y = (v: number) => T + (hi - v) / (hi - lo) * (H - T - B);
  const t0 = parseDate(list[0].date).getTime(), t1 = parseDate(list[list.length - 1].date).getTime();
  const x = (d: string) => list.length === 1 ? (L + W - R) / 2 : L + (parseDate(d).getTime() - t0) / (t1 - t0) * (W - L - R);
  let s = "";
  /* faixas do CEFR ao fundo, alternadas */
  CEFR.forEach(([min, name], i) => {
    const max = i + 1 < CEFR.length ? CEFR[i + 1][0] : 101;
    const a = Math.max(min, lo), z = Math.min(max, hi);
    if (z <= a) return;
    if (i % 2 === 0) s += `<rect class="band" x="${L}" y="${y(z)}" width="${W - L - R}" height="${y(a) - y(z)}"/>`;
    s += `<text class="bandlbl" x="${W - R + 6}" y="${(y(a) + y(z)) / 2 + 4}">${name}</text>`;
  });
  for (let v = lo; v <= hi; v += 10) s += `<text class="axis" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
  s += `<line class="target" x1="${L}" x2="${W - R}" y1="${y(B2_MIN)}" y2="${y(B2_MIN)}"/><text class="targetlbl" x="${L + 4}" y="${y(B2_MIN) - 5}">meta B2</text>`;
  if (list.length > 1) s += `<polyline class="line" points="${list.map(r => `${x(r.date)},${y(r.score)}`).join(" ")}"/>`;
  list.forEach((r, i) => {
    const tip = `${fmt.format(parseDate(r.date))}: ${r.score} (${cefr(r.score)})` + (r.reading != null ? ` · leitura ${r.reading}` : "") + (r.listening != null ? ` · listening ${r.listening}` : "");
    s += `<g><circle class="hit" cx="${x(r.date)}" cy="${y(r.score)}" r="14"><title>${tip}</title></circle><circle class="pt" cx="${x(r.date)}" cy="${y(r.score)}" r="5"/></g>`;
    if (i === list.length - 1) s += `<text class="val" x="${x(r.date)}" y="${y(r.score) - 12}" text-anchor="middle">${r.score}</text>`;
  });
  s += `<text class="axis" x="${x(list[0].date)}" y="${H - 6}" text-anchor="${list.length === 1 ? "middle" : "start"}">${fmt.format(parseDate(list[0].date))}</text>`;
  if (list.length > 1) s += `<text class="axis" x="${x(list[list.length - 1].date)}" y="${H - 6}" text-anchor="end">${fmt.format(parseDate(list[list.length - 1].date))}</text>`;
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Evolução da nota do EF SET">${s}</svg>`;
}

function efset() {
  const list = state.efset;
  $("efverdict").innerHTML = efVerdict(list);
  $("efchart").innerHTML = efChart(list);
  const opt = (n?: number) => n == null ? "–" : String(n);
  $("eftable").innerHTML = list.length ? `<thead><tr><th>Data</th><th>Nota</th><th>Nível</th><th>Leitura</th><th>Listening</th><th>Variação</th><th></th></tr></thead><tbody>` +
    list.map((r, i) => {
      const d = i ? r.score - list[i - 1].score : 0;
      return `<tr><td>${fmt.format(parseDate(r.date))}</td><td>${r.score}</td><td>${cefr(r.score)}</td><td>${opt(r.reading)}</td><td>${opt(r.listening)}</td><td class="${d > 0 ? "up" : d < 0 ? "down" : ""}">${i ? (d > 0 ? "+" : "") + d : "–"}</td><td><button class="rm" type="button" data-efrm="${r.date}" aria-label="Remover resultado de ${r.date}">×</button></td></tr>`;
    }).join("") + `</tbody>` : "";
  const dEl = $<HTMLInputElement>("efdate"); if (!dEl.value) dEl.value = iso(new Date());
}

$("efform").addEventListener("submit", e => {
  e.preventDefault();
  const num = (id: string) => { const v = $<HTMLInputElement>(id).value; return v === "" ? undefined : Math.max(0, Math.min(100, Math.round(Number(v)))); };
  const date = $<HTMLInputElement>("efdate").value, score = num("efscore");
  if (!date || score === undefined) return;
  const r: EfResult = { date, score }, rd = num("efread"), ls = num("eflist");
  if (rd !== undefined) r.reading = rd;
  if (ls !== undefined) r.listening = ls;
  state.efset = state.efset.filter(x => x.date !== date).concat(r).sort((a, b) => a.date < b.date ? -1 : 1);
  ["efscore", "efread", "eflist"].forEach(id => { $<HTMLInputElement>(id).value = ""; });
  save(); render();
});
$("eftable").addEventListener("click", e => {
  const b = (e.target as HTMLElement).closest("[data-efrm]") as HTMLElement | null; if (!b) return;
  state.efset = state.efset.filter(x => x.date !== b.dataset.efrm); save(); render();
});

render();

startSync(render, "sync");
