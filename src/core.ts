/* Rumo ao B2: base comum do plano e do diário. O plano é uma fila de 130 "dias de aula" (2 vídeos cada);
   o ritmo (3, 6 ou 12 meses) só decide quantos dias de aula cabem em cada dia útil. */

type Pace = 3 | 6 | 12;
type Kind = "adv" | "rev";
/* adv: ref = índice do dia de aula adiantado; rev: ref = id do vídeo revisado */
interface Extra { kind: Kind; ref: number | string }
interface State {
  start: string;
  pace: Pace;
  done: Record<string, boolean>;
  when: Record<string, string>;
  sent: Record<string, boolean>;
  note: string;
  extra: Record<string, Extra[]>;
  efset: EfResult[];
  journal: Record<string, Entry>;
}
/* resultado de um EF SET: nota geral e, se houver, as parciais (0–100) */
interface EfResult { date: string; score: number; reading?: number; listening?: number }
/* entrada do diário: texto do dia, versão corrigida/erros anotados e se já foi enviada para correção */
interface Entry { text: string; fix: string; sent?: boolean }
interface StudyDay { w: number; items: Lesson[] }
interface Desc { cat: Cat | "x"; text: string; date: string }

const CAT: Record<Cat, string> = { g: "gramática", v: "vocabulário", t: "tópico" };
const VIDEO = (id: string) => "https://www.nacaofluente.com/blog/como-aprender-ingles-no-youtube/?video=" + id;
const PLAYLIST_ID = "PLhNRdHEdUQexUblCTMd1ATwOd5J4SxtNM";
const YT = (id: string) => `https://www.youtube.com/watch?v=${id}&list=${PLAYLIST_ID}`;
const DAYN = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta", "Sábado", "Domingo"];
const CHECKPOINTS: Record<number, string> = { 8: "Faça o EF SET de 90 min para ver seu nível de partida.", 16: "EF SET de novo: a meta é B1 firme.", 20: "EF SET: se der B2 com folga, marque o B2 First.", 26: "Último EF SET antes da prova." };
const TIPS: Record<number, string> = { 5: "Past simple está aqui: é um dos seus pontos fracos, não pule.", 16: "Past simple vs Present perfect: foco total, cai muito na prova.", 17: "Second conditional: é o \"I would…\" que você trocava por \"I will\".", 11: "Past continuous e Present perfect juntos: faça frases sobre o seu último emprego.", 22: "Revise todos os passados: Past simple, continuous e perfect." };
const REVIEW = ["Reler anotações da semana", "Anki com o vocabulário da semana", "Escrever 5 frases com a gramática nova e mandar ao Claude", "Conversa de 10 min com o Claude sobre os temas"];
const PHASES: [number, number, string][] = [[1, 8, "Revisão A1–A2"], [9, 16, "A2–B1"], [17, 20, "B2"], [21, 26, "C1 + prova"]];
const PACE_LABEL: Record<Pace, string> = { 3: "3 meses", 6: "6 meses", 12: "12 meses" };
const LEVEL = (w: number) => w <= 8 ? "Revisão A1–A2" : w <= 16 ? "A2–B1" : w <= 20 ? "B2" : "C1 · reforço para a prova";
const DEFAULT_START = "2026-11-02";
const LSKEY = "rumo-b2-v1";

/* tema da aula -> vídeo de listening do mesmo assunto */
const LISTEN_RULES: [RegExp, string][] = [
  [/travel|tourism|holiday|hotel/i, "gOMypAhVaXE"], [/sport|hobbies|leisure|interests/i, "xL3jQzi7q_M"],
  [/book|reading/i, "DTvgAxi5mVA"], [/season|weather|climate/i, "GH7x5w7mtjE"],
  [/cloth|fashion|appearance|accessor/i, "audbOVSuCds"], [/animal|pets/i, "2Yk1M6URsCU"],
  [/geography/i, "MX5DVYoggxY"], [/feel|emotion|hopes/i, "QQlen7x2aFs"],
  [/\bcars?\b|transport|driv/i, "uvkY-UGeCmk"], [/education|school/i, "r1ZZn-vgwVc"],
  [/learning/i, "Z-GfkjPXCwc"], [/festival|celebration/i, "LJRJ7IoAvls"],
  [/wedding|relationship/i, "AR1fMdWGUPk"], [/health|illness/i, "irGnL5nzR0Y"],
  [/\bjobs?\b|work|career|interview/i, "qu66xCXhxy4"], [/food|meal|cooking|restaurant/i, "Hi8Z1aQT3Lw"],
  [/buildings|shops|places|directions/i, "LZUM9y0qF3I"], [/personality|character/i, "eFkAqeY0zaM"],
  [/experience|life changes|biographical/i, "F1S8TBRNIU0"], [/routine|daily/i, "56wTC4fQj5k"],
  [/complain|faulty/i, "AlJ5w1oP1Gc"], [/apolog|manners|refus|thank/i, "xoqX3VYD8No"],
  [/greeting|introducing|countries|personal information/i, "_Y4NVXuPAfc"]
];
interface Listen { url: string; title: string; ch: string }
/* cada aula tem o seu vídeo (TOPIC_VIDEOS); sem ele, cai na playlist pelo tema. "seen" evita repetir na mesma semana */
function listenFor(items: Lesson[], seen: Set<string>): Listen[] {
  const out: Listen[] = [];
  items.forEach(it => {
    const tv = TOPIC_VIDEOS[it[2]];
    if (tv && !seen.has(tv[0])) { seen.add(tv[0]); out.push({ url: "https://www.youtube.com/watch?v=" + tv[0], title: tv[1], ch: tv[2] }); return; }
    const r = LISTEN_RULES.find(x => x[0].test(it[0])), pl = r && LISTEN.find(x => x[0] === r[1]);
    if (pl && !seen.has(pl[0])) { seen.add(pl[0]); out.push({ url: YT(pl[0]), title: pl[1], ch: "Listening Time" }); }
  });
  return out.slice(0, 3);
}
const esc = (s: string) => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]!));
const short = (s: string) => s.length > 70 ? s.slice(0, 67).trimEnd() + "…" : s;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

/* ---------- estado ---------- */
function blank(): State { return { start: DEFAULT_START, pace: 6, done: {}, when: {}, sent: {}, note: "", extra: {}, efset: [], journal: {} }; }
function normalize(d: any): State {
  const b = blank();
  if (!d) return b;
  return { start: d.start || b.start, pace: ([3, 6, 12].includes(d.pace) ? d.pace : 6) as Pace, done: d.done || {}, when: d.when || {}, sent: d.sent || {}, note: d.note || "", extra: d.extra || {}, efset: Array.isArray(d.efset) ? d.efset : [], journal: d.journal || {} };
}
const sig = (s: State) => JSON.stringify([s.start, s.pace, s.done, s.when, s.sent, s.extra, s.efset, s.journal]);

let state: State = blank();
try { state = normalize(JSON.parse(localStorage.getItem(LSKEY) || "null")); } catch (e) { /* sem armazenamento */ }

/* ---------- a fila de aulas ---------- */
const DAYS: StudyDay[] = [];
const LESSON = new Map<string, { title: string; cat: Cat; idx: number }>();
WEEKS.forEach((_, i) => plan(i + 1).forEach(items => {
  const idx = DAYS.length; DAYS.push({ w: i + 1, items });
  items.forEach(it => LESSON.set(it[2], { title: it[0], cat: it[1], idx }));
}));
const TOTAL = DAYS.length;

/* distribui as 10 aulas em 5 dias, intercalando gramática, vocabulário e tópicos */
function plan(w: number): Lesson[][] {
  const items = WEEKS[w - 1], by: Record<Cat, Lesson[]> = { g: [], v: [], t: [] };
  items.forEach(it => by[it[1]].push(it));
  const order: Lesson[] = []; let i = 0;
  while (order.length < items.length) { for (const c of ["g", "v", "t"] as Cat[]) if (by[c][i]) order.push(by[c][i]); i++; }
  return [0, 1, 2, 3, 4].map(d => order.slice(d * 2, d * 2 + 2));
}

/* ritmo: quantos dias de aula por dia útil (3 meses = 2, 6 meses = 1, 12 meses = 1 a cada 2 dias úteis) */
function scheduled(n: number): number[] {
  const r = state.pace === 3 ? [2 * n, 2 * n + 1] : state.pace === 6 ? [n] : n % 2 === 0 ? [n / 2] : [];
  return r.filter(i => i >= 0 && i < TOTAL);
}
function weekdayOf(idx: number): number { return state.pace === 3 ? Math.floor(idx / 2) : state.pace === 6 ? idx : idx * 2; }
/* o início pode cair em qualquer dia: a grade começa na segunda daquela semana (fim de semana passa para a segunda seguinte) */
function startDow(): number { return (parseDate(state.start).getDay() + 6) % 7; }
const startOffset = () => startDow() < 5 ? startDow() : 0;
function firstMonday(): Date { const x = parseDate(state.start), dow = startDow(); x.setDate(x.getDate() + (dow < 5 ? -dow : 7 - dow)); return x; }
/* n-ésimo dia útil do plano para uma célula da grade; negativo = antes do início */
const weekdayN = (wk: number, d: number) => (wk - 1) * 5 + d - startOffset();
const calWeekOf = (idx: number) => Math.floor((weekdayOf(idx) + startOffset()) / 5) + 1;
const numWeeks = () => calWeekOf(TOTAL - 1);
function weekIdx(wk: number): number[] { return [0, 1, 2, 3, 4].flatMap(d => scheduled(weekdayN(wk, d))); }
function weekDone(wk: number): [number, number] {
  const vids = weekIdx(wk).flatMap(i => DAYS[i].items);
  return [vids.filter(it => state.done["v" + it[2]]).length, vids.length];
}
/* semana de estudo (1–26) dos vídeos desta semana do calendário */
function levelOfWeek(wk: number): string { const i = weekIdx(wk)[0]; return LEVEL(i === undefined ? 26 : DAYS[i].w); }

/* ---------- datas ---------- */
function parseDate(s: string): Date { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d); }
function iso(dt: Date): string { return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`; }
function dayDate(wk: number, d: number): Date { const x = firstMonday(); x.setDate(x.getDate() + (wk - 1) * 7 + d); return x; }
function plannedDate(idx: number): Date { const n = weekdayOf(idx) + startOffset(); return dayDate(Math.floor(n / 5) + 1, n % 5); }
const fmt = new Intl.DateTimeFormat("pt-PT", { day: "numeric", month: "short" });
function currentWeek(): number {
  const diff = Math.round((new Date().setHours(0, 0, 0, 0) - firstMonday().getTime()) / 86400000);
  return Math.min(numWeeks(), Math.max(1, Math.floor(diff / 7) + 1));
}

/* ---------- guardar: no navegador e, quando disponível, na conta ---------- */
let docRef: any = null, saveTimer: number | undefined, syncEl: HTMLElement | null = null;
function save() {
  try { localStorage.setItem(LSKEY, JSON.stringify(state)); } catch (e) { /* sem armazenamento */ }
  if (!docRef) return;
  clearTimeout(saveTimer);
  saveTimer = window.setTimeout(async () => {
    try { await docRef.set(state); if (syncEl) syncEl.textContent = "Progresso salvo na sua conta"; }
    catch (e) { if (syncEl) syncEl.textContent = "Salvo só neste navegador"; }
  }, 600);
}

/* une o que está na conta com o local; EF SET por data (a conta vence), diário por dia */
function merge(local: State, r: State): State {
  const ef: Record<string, EfResult> = {};
  local.efset.concat(r.efset).forEach(x => { ef[x.date] = x; });
  return { start: r.start, pace: r.pace, done: Object.assign({}, local.done, r.done), when: Object.assign({}, local.when, r.when), sent: Object.assign({}, local.sent, r.sent), note: r.note || local.note, extra: Object.assign({}, local.extra, r.extra), efset: Object.values(ef).sort((a, b) => a.date < b.date ? -1 : 1), journal: Object.assign({}, local.journal, r.journal) };
}

/* liga o salvamento: outra aba (plano ou diário) e a conta avisam quando o estado muda */
function startSync(rerender: () => void, statusId: string) {
  syncEl = document.getElementById(statusId);
  window.addEventListener("storage", e => {
    if (e.key !== LSKEY || !e.newValue) return;
    try { const r = normalize(JSON.parse(e.newValue)); if (sig(r) !== sig(state)) { state = r; rerender(); } } catch (err) { /* ignora */ }
  });
  (async () => {
    if (syncEl) syncEl.textContent = "Salvo neste navegador";
    try {
      const cl = (window as any).claude;
      if (!cl || !cl.use) return;
      const [db, user] = await Promise.all([cl.use("db"), cl.use("user")]);
      if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      docRef = db.collection("data/users/" + id).doc("progresso");
      const snap = await docRef.get();
      if (snap.exists) state = merge(state, normalize(snap.data()));
      if (syncEl) syncEl.textContent = "Progresso salvo na sua conta";
      save(); rerender();
      docRef.onSnapshot((s: any) => {
        if (!s.exists) return;
        const r = normalize(s.data());
        if (sig(r) !== sig(state)) { state = r; try { localStorage.setItem(LSKEY, JSON.stringify(state)); } catch (e) { /* ok */ } rerender(); }
      });
    } catch (e) { if (syncEl) syncEl.textContent = "Salvo só neste navegador"; }
  })();
}
