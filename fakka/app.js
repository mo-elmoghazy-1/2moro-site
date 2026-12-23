/* فكّة — التطبيق. كل البيانات في المتصفح على جهازك (localStorage)، مفيش سيرفر. */
{
const P = window.FakkaParser;
const $ = s => document.querySelector(s);
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- أيقونات ---------- */
const IC = {
  chat:'<path d="M4 5h16v11H9l-5 4z"/>', wallet:'<path d="M3 7h15a3 3 0 0 1 3 3v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3z"/><path d="M3 7l12-4v4"/><circle cx="16.5" cy="13.5" r="1.3"/>',
  repeat:'<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
  gear:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  send:'<path d="M5 12h14"/><path d="M13 6l6 6-6 6"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>', undo:'<path d="M9 14L4 9l5-5"/><path d="M4 9h11a5 5 0 0 1 0 10h-3"/>',
  eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>', eyeoff:'<path d="M3 3l18 18"/><path d="M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3 3.9M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>', trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>', download:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>', upload:'<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>', copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
  pencil:'<path d="M4 20h4L19 9l-4-4L4 16z"/>', cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>', bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  food:'<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10"/><path d="M17 21V3c-2 0-4 2-4 6v4h4"/>', cart:'<path d="M3 4h2l2.5 11h11L21 7H6.2"/><circle cx="9" cy="19.5" r="1.5"/><circle cx="17" cy="19.5" r="1.5"/>',
  bus:'<rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 21v-3M16 21v-3"/><circle cx="8" cy="14.5" r=".8"/><circle cx="16" cy="14.5" r=".8"/>', wifi:'<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1"/>',
  circle:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="4" r="2"/><circle cx="19" cy="15" r="2"/><circle cx="5" cy="15" r="2"/>', home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book:'<path d="M4 4h6a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h7z"/>', heart:'<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>',
  shirt:'<path d="M8 3l-5 3 2 5 3-1v11h8V10l3 1 2-5-5-3a4 4 0 0 1-8 0z"/>', ticket:'<path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 1 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 0 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/>',
  gift:'<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S10 3 7.5 4.5 9 8 12 8zm0 0s2-5 4.5-3.5S15 8 12 8z"/>', hand:'<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12M11 11V4.5a1.5 1.5 0 0 1 3 0V12M14 12V6.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-1a6 6 0 0 1-5-2.7L3 15a1.6 1.6 0 0 1 2.6-1.8L8 15"/>',
  swap:'<path d="M7 4l-4 4 4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>', brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/>', dots:'<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  report:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 17v-3M12 17v-6M15 17v-4"/>',
  mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
  coins:'<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v4c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 14v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-4c0-1.7-2.7-3-6-3"/>', up:'<path d="M12 19V5M5 12l7-7 7 7"/>'
};
const ic = (n, cls = 'i') => `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${IC[n] || IC.dots}</svg>`;
document.querySelectorAll('[data-ic]').forEach(e => e.outerHTML = ic(e.dataset.ic));
$('#send').innerHTML = ic('send'); $('#shX').innerHTML = ic('x');

/* ---------- البيانات ---------- */
const KEY = 'fakka.v1';
const fresh = () => ({ v: 1, name: '', start: null, entries: [], msgs: [], learned: {}, gameyas: [], subs: [],
  settings: { cycleDay: 1, budget: 0, hide: false, catBudgets: {}, remind: { on: true, every: 4, quiet: '23-9' } } });
let S, canStore = true;
try { S = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { canStore = false; }
if (!S) S = fresh();
S.settings = Object.assign(fresh().settings, S.settings || {});
S.settings.remind = Object.assign(fresh().settings.remind, S.settings.remind || {});
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { canStore = false; } };

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const NF = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const money = (v, sign) => `<span class="num m">${sign && v > 0 ? '+' : ''}${v < 0 ? '−' : ''}${NF.format(Math.abs(v))}</span>`;
// نسبة صغيرة جداً تتكتب «أقل من 1%» بدل «0%»
const pct = r => r > 0 && r < .005 ? '<1%' : Math.round(r * 100) + '%';
const CAT = id => P.CATS.find(c => c.id === id) || P.INCOME_CATS.find(c => c.id === id) || P.CATS.at(-1);
const catIco = id => ({ salary: 'coins', freelance: 'brief', gameya_in: 'circle', gift_in: 'gift', other_in: 'up', adjust: 'pencil' }[id] || CAT(id).icon || 'dots');

/* ---------- التواريخ والشهر ---------- */
const dayStart = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
const ym = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
const addMonths = (s, n) => { const [y, m] = s.split('-').map(Number); return ym(new Date(y, m - 1 + n, 1)); };
const MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
const DAYS = ['الحد', 'الاتنين', 'التلات', 'الأربع', 'الخميس', 'الجمعة', 'السبت'];
const mName = s => { const [y, m] = s.split('-').map(Number); return MONTHS[m - 1]; };
function clampDay(y, m, d) { return new Date(y, m, Math.min(d, new Date(y, m + 1, 0).getDate())); }
function cycle(now = new Date()) {
  const d = S.settings.cycleDay || 1;
  let s = clampDay(now.getFullYear(), now.getMonth(), d);
  if (now < s) s = clampDay(now.getFullYear(), now.getMonth() - 1, d);
  const e = clampDay(s.getFullYear(), s.getMonth() + 1, d);
  return { s, e, left: Math.max(1, Math.ceil((e - dayStart(now)) / 864e5)) };
}
const fmtTime = ts => new Date(ts).toLocaleTimeString('ar-EG-u-nu-latn', { hour: 'numeric', minute: '2-digit' });
function fmtDay(ts) {
  const d = dayStart(ts), t = dayStart(Date.now()), diff = Math.round((t - d) / 864e5);
  if (diff === 0) return 'النهارده'; if (diff === 1) return 'امبارح';
  return `${DAYS[d.getDay()]} ${d.getDate()} ${MONTHS[d.getMonth()]}`;
}

/* ---------- الحسابات ---------- */
const live = () => S.entries.filter(e => !e.del);
const signed = e => e.type === 'income' ? e.amount : e.type === 'adjust' ? e.amount : -e.amount;
const balance = () => (S.start?.amount || 0) + live().reduce((a, e) => a + signed(e), 0);
const inRange = (e, a, b) => e.ts >= +a && e.ts < +b;
function spent(a, b, cat) { return live().filter(e => e.type === 'expense' && inRange(e, a, b) && (!cat || e.cat === cat)).reduce((x, e) => x + e.amount, 0); }
function income(a, b) { return live().filter(e => e.type === 'income' && inRange(e, a, b)).reduce((x, e) => x + e.amount, 0); }
function nextDue(sub, from = new Date()) {
  if (sub.cycle === 'y') {
    let d = clampDay(from.getFullYear(), (sub.month || 1) - 1, sub.day);
    if (dayStart(d) < dayStart(from)) d = clampDay(from.getFullYear() + 1, (sub.month || 1) - 1, sub.day);
    return d;
  }
  let d = clampDay(from.getFullYear(), from.getMonth(), sub.day);
  if (dayStart(d) < dayStart(from)) d = clampDay(from.getFullYear(), from.getMonth() + 1, sub.day);
  return d;
}
function upcoming() {
  const { e } = cycle(), now = new Date(), out = [], cur = ym(now);
  S.subs.forEach(s => { const d = nextDue(s, now); if (d < e && s.lastLogged !== ym(d) + (s.cycle === 'y' ? 'y' : '')) out.push({ kind: 'sub', name: s.name, amount: s.amount, d, ref: s }); });
  S.gameyas.forEach(g => {
    const idx = monthsBetween(g.start, cur);
    if (idx >= 0 && idx < g.months && !g.paid.includes(cur)) out.push({ kind: 'gam', name: g.name, amount: g.amount, d: clampDay(now.getFullYear(), now.getMonth(), g.day || 1), ref: g });
  });
  return out.sort((a, b) => a.d - b.d);
}
function monthsBetween(a, b) { const [y1, m1] = a.split('-').map(Number), [y2, m2] = b.split('-').map(Number); return (y2 - y1) * 12 + (m2 - m1); }

/* ---------- إضافة وتعديل ---------- */
function addEntry(o) {
  const e = Object.assign({ id: uid(), ts: Date.now() }, o);
  S.entries.push(e); return e;
}
// بنتعلم الكلمات الجديدة بس، مش «اكلت» و«مواصلات» اللي ليها قسم معروف، عشان التصحيح ما يبوظش باقي الرسايل
const VERBS = new Set('اكلت كلت شربت اتغديت اتعشيت فطرت اتسحرت ركبت شحنت حلقت خرجت اتفسحت كشفت سلفت اشتركت اخدت خدت دفعت صرفت اشتريت جبت ادفع اديت'.split(' '));
const KNOWN = new Set(P.CATS.flatMap(c => c.kw.split(' ')).filter(Boolean));
// كلمات اتعلمت غلط في نسخ قديمة («اكلت»، «ركبت»…) بتبوظ التصنيف، فبنشيلها
Object.keys(S.learned || {}).forEach(k => { if (VERBS.has(k)) delete S.learned[k]; });
function learn(e) {
  if (e.type !== 'expense' || !e.key) return;
  const ws = e.key.filter(w => !/^\d/.test(w) && w.length >= 2);
  const nw = ws.filter(w => !P.stripPrefix(w).some(f => KNOWN.has(f) || VERBS.has(f)));
  // لو كل الكلمات معروفة، ناخد آخر اسم (مش الفعل): «اكلت سندوتش كبدة» نتعلم «كبده» مش «اكلت»
  const nouns = ws.filter(w => !VERBS.has(P.norm(w).replace(/^و/, '')));
  (nw.length ? nw : nouns.slice(-1)).forEach(w => { const f = P.stripPrefix(w); S.learned[f[f.length - 1]] = e.cat; });
}
function botSay(o) { const m = Object.assign({ id: uid(), who: 'bot', ts: Date.now() }, o); S.msgs.push(m); return m; }
function meSay(text) { const m = { id: uid(), who: 'me', ts: Date.now(), text }; S.msgs.push(m); return m; }
function trimMsgs() { if (S.msgs.length > 400) S.msgs = S.msgs.slice(-400); }

/* ---------- الاشتراكات التلقائية ---------- */
function autoLog() {
  const now = new Date(), logged = [];
  S.subs.forEach(s => {
    if (!s.auto) return;
    // نبدأ من تاريخ الإضافة ونسجل كل استحقاق عدّى ومتسجلش
    let from = new Date(s.addedAt || Date.now());
    for (let guard = 0; guard < 24; guard++) {
      const d = nextDue(s, from);
      if (d > now) break;
      const tag = ym(d) + (s.cycle === 'y' ? 'y' : '');
      if (!(s.log || []).includes(tag)) {
        const e = addEntry({ type: 'expense', amount: s.amount, cat: s.cat || 'subs', note: s.name, ts: +d + 9 * 36e5, src: 'auto', ref: s.id });
        (s.log ||= []).push(tag); s.lastLogged = tag; logged.push(e.id);
      }
      from = new Date(+d + 864e5);
    }
  });
  if (logged.length) botSay({ kind: 'entries', ids: logged, auto: true });
}

/* ---------- الشات ---------- */
const log = $('#log');
function renderLog() {
  let html = '', lastDay = '';
  S.msgs.forEach(m => {
    const day = fmtDay(m.ts);
    if (day !== lastDay) { html += `<div class="day">${day}</div>`; lastDay = day; }
    html += msgHTML(m);
  });
  log.innerHTML = html;
  log.scrollTop = log.scrollHeight;
}
function msgHTML(m) {
  const t = `<div class="time">${fmtTime(m.ts)}</div>`;
  if (m.who === 'me') return `<div class="msg me" data-id="${m.id}"><div class="bub">${esc(m.text)}</div>${t}</div>`;
  let body = '';
  if (m.kind === 'entries') {
    const es = m.ids.map(id => S.entries.find(e => e.id === id)).filter(Boolean);
    const allDel = es.every(e => e.del);
    body = `<div class="rcpt">${m.auto ? `<div class="rfoot">${ic('bolt')} سجلت الاشتراكات اللي ميعادها جه</div>` : ''}${es.map(rowHTML).join('')}
      <div class="rfoot">${allDel ? 'اتلغى' : `باقي معاك <b>${money(m.after ?? balance())}</b>`}<span class="sp"></span>
      ${allDel ? '' : `<button class="ghost" data-undo="${m.id}">${ic('undo')} تراجع</button>`}</div>${m.warn ? `<div class="warn">${esc(m.warn)}</div>` : ''}</div>`;
  } else body = `<div class="bub">${m.html || esc(m.text)}</div>`;
  return `<div class="msg bot" data-id="${m.id}">${body}${t}</div>`;
}
function rowHTML(e) {
  const c = e.type === 'adjust' ? { name: 'ظبط رصيد', color: '#7C8798' } : CAT(e.cat);
  const d = new Date(e.ts), dd = dayStart(Date.now()) - dayStart(d) >= 864e5 ? ` · ${fmtDay(e.ts)}` : '';
  return `<button class="row ${e.del ? 'undone' : ''}" data-edit="${e.id}">
    <span class="ico" style="background:${c.color}">${ic(e.type === 'adjust' ? 'pencil' : catIco(e.cat))}</span>
    <span class="t"><b>${esc(e.note)}</b><small>${e.note === c.name ? fmtTime(e.ts) : esc(c.name)}${dd} ${e.src === 'auto' ? ic('bolt') : ''}</small></span>
    <span class="a ${e.type !== 'expense' ? 'in' : ''}">${money(e.type === 'expense' ? -e.amount : e.amount, true)}</span></button>`;
}
function push(m) {
  trimMsgs(); save();
  const ds = log.querySelectorAll('.day'), last = ds[ds.length - 1];
  if (!last || last.textContent !== fmtDay(m.ts)) log.insertAdjacentHTML('beforeend', `<div class="day">${fmtDay(m.ts)}</div>`);
  log.insertAdjacentHTML('beforeend', msgHTML(m));
  requestAnimationFrame(() => log.scrollTo({ top: log.scrollHeight, behavior: RM ? 'auto' : 'smooth' }));
}

function handle(text) {
  const me = meSay(text); push(me);
  // أول مرة: الاسم
  if (!S.name) {
    const nm = text.replace(/^(انا|اسمي|أنا|إسمي)\s+/, '').replace(/[^\p{L}\s]/gu, ' ').trim().split(/\s+/).slice(0, 2).join(' ').slice(0, 24);
    if (!nm) return push(botSay({ text: 'اكتب اسمك الأول، بالحروف، وبعدين نكتب الفلوس.' }));
    S.name = nm;
    push(botSay({ html: `أهلاً يا <b>${esc(S.name)}</b>.\n\nمعاك كام فلوس دلوقتي؟ اكتب الرقم بس، مثلاً 4500` }));
    renderChips(); return refresh();
  }
  const r = P.parseMessage(text, S.learned);
  // أول مرة: رقم لوحده = الرصيد اللي معاك
  if (!S.start) {
    // «معايا 4000 و500 في المحفظة» = 4500، و«مفيش» أو 0 = صفر
    const zero = /^(0+|٠+|صفر|مفيش|مفيش فلوس|ولا حاجه|ولا حاجة|ولا مليم)$/.test(P.norm(text).replace(/[.!؟?]/g, '').trim());
    const amt = r.type === 'entries' ? r.items.reduce((x, i) => x + i.amount, 0) : zero ? 0 : null;
    if (amt != null) {
      S.start = { amount: amt, at: Date.now() };
      push(botSay({ html: `تمام، بدأنا بـ <b>${money(amt)}</b> جنيه.\n\nمن دلوقتي اكتبلي أي حاجة بتصرفها زي ما بتكلم صاحبك، وأنا هوزعها. ممكن أكتر من حاجة في رسالة واحدة:\n«اوبر 75 وطلبات 230»\n«قبضت 3000» للفلوس اللي بتدخل\n«باقي كام؟» أو «صرفت كام على الأكل؟»` }));
      if (LN) setTimeout(() => { push(botSay({ text: `وهفكّرك كل ${S.settings.remind.every} ساعات تسجّل اللي صرفته، ومفيش إشعارات بالليل. وافق على الإشعارات لو حابب، وتقدر تغيّرها من الإعدادات.` })); S.settings.remindAsked = true; save(); setTimeout(() => askNotif(), 900); }, 1200);
      return refresh(true);
    }
    return push(botSay({ text: 'قولي الأول معاك كام فلوس دلوقتي، اكتب الرقم بس، مثلاً 4500' }));
  }
  if (r.type === 'entries') {
    const before = balance();
    const base = dayStart(Date.now());
    const ids = r.items.map(it => {
      const ts = it.dayOffset ? +base + it.dayOffset * 864e5 + (Date.now() - base) : Date.now();
      const e = addEntry({ type: it.type, amount: it.amount, cat: it.cat, note: it.note, key: it.key, ts, src: 'chat' });
      if (it.cat === 'gameya') linkGameya(e);
      return e.id;
    });
    const after = balance();
    push(botSay({ kind: 'entries', ids, after, warn: warnFor(r.items) }));
    scheduleReminders(); // التذكير الجاي يبدأ يتحسب من آخر مرة سجّلت
    fly(); countTo(before, after);
    return refresh();
  }
  if (r.type === 'query' && r.kind === 'report') {
    const k = r.period === 'cycle' ? 'month' : r.period === 'yesterday' ? 'today' : r.period;
    push(botSay({ html: `فتحتلك ${k === 'today' ? 'ملخص النهارده' : k === 'week' ? 'تقرير الأسبوع' : 'تقرير الشهر'}. تقدر تشاركه صورة من تحت.` }));
    return setTimeout(() => REP.open(k), 350);
  }
  if (r.type === 'query') return push(botSay({ html: answer(r) }));
  push(botSay({ html: `مش لاقي مبلغ في الرسالة دي. اكتب الحاجة والرقم، زي:\n«مواصلات 20» أو «قبضت 1500»` }));
}

function linkGameya(e) {
  const cur = ym(new Date(e.ts));
  const g = S.gameyas.find(g => g.amount === e.amount && !g.paid.includes(cur)) || (S.gameyas.length === 1 && !S.gameyas[0].paid.includes(cur) ? S.gameyas[0] : null);
  if (g) { g.paid.push(cur); e.ref = g.id; e.note = g.name; }
}

function warnFor(items) {
  const { s, e } = cycle(), b = S.settings.budget, out = [];
  if (b > 0 && items.some(i => i.type === 'expense')) {
    const sp = spent(s, e);
    if (sp > b) out.push(`عديت ميزانية الشهر بـ ${NF.format(sp - b)} جنيه.`);
  }
  for (const i of items) {
    const cb = S.settings.catBudgets[i.cat];
    if (i.type === 'expense' && cb > 0) { const sp = spent(s, e, i.cat); if (sp > cb) out.push(`${CAT(i.cat).name}: عديت الحد اللي حاطه بـ ${NF.format(sp - cb)}.`); }
  }
  if (balance() < 0) out.push('الرصيد بقى بالسالب. لو فيه فلوس دخلت ونسيتها، اكتب «قبضت» والمبلغ.');
  return out.join('\n');
}

function answer(q) {
  const now = new Date(), t0 = dayStart(now);
  let a, b, label;
  if (q.period === 'today') { a = t0; b = new Date(+t0 + 864e5); label = 'النهارده'; }
  else if (q.period === 'yesterday') { a = new Date(+t0 - 864e5); b = t0; label = 'امبارح'; }
  else if (q.period === 'week') { a = new Date(+t0 - 6 * 864e5); b = new Date(+t0 + 864e5); label = 'آخر 7 أيام'; }
  else { const c = cycle(); a = c.s; b = c.e; label = 'الشهر ده'; }
  if (q.kind === 'left') {
    const free = balance() - upcoming().reduce((x, u) => x + u.amount, 0);
    return `<div class="qa"><small>باقي معاك</small><span class="big">${money(balance())}</span><small>بعد الالتزامات الجاية الشهر ده: ${money(free)} · تقدر تصرف في اليوم حوالي ${money(Math.max(0, Math.floor(daily())))}</small></div>`;
  }
  if (q.kind === 'income') return `<div class="qa"><small>دخلك ${label}</small><span class="big">${money(income(a, b))}</span></div>`;
  if (q.cat) return `<div class="qa"><small>صرفت على ${esc(CAT(q.cat).name)} ${label}</small><span class="big">${money(spent(a, b, q.cat))}</span></div>`;
  const by = {};
  live().filter(e => e.type === 'expense' && inRange(e, a, b)).forEach(e => by[e.cat] = (by[e.cat] || 0) + e.amount);
  const top = Object.entries(by).sort((x, y) => y[1] - x[1]).slice(0, 3);
  return `<div class="qa"><small>صرفت ${label}</small><span class="big">${money(spent(a, b))}</span>${top.length ? `<small>أكتر حاجات: ${top.map(([c, v]) => `${esc(CAT(c).name)} ${NF.format(v)}`).join(' · ')}</small>` : ''}</div>`;
}
function daily() {
  const c = cycle(), b = S.settings.budget;
  if (b > 0) return (b - spent(c.s, c.e) + spent(dayStart(Date.now()), new Date(+dayStart(Date.now()) + 864e5))) / c.left;
  return (balance() - upcoming().reduce((x, u) => x + u.amount, 0)) / c.left;
}

/* undo + edit من الشات */
log.addEventListener('click', ev => {
  const u = ev.target.closest('[data-undo]');
  if (u) {
    const m = S.msgs.find(x => x.id === u.dataset.undo);
    const before = balance();
    m.ids.forEach(id => { const e = S.entries.find(x => x.id === id); if (e) { e.del = true; unlinkGameya(e); } });
    countTo(before, balance()); save(); renderLog(); refresh(); renderChips(); return toast('اتشال');
  }
  const ed = ev.target.closest('[data-edit]');
  if (ed) editEntry(ed.dataset.edit);
});
function unlinkGameya(e) { if (e.ref) { const g = S.gameyas.find(g => g.id === e.ref); if (g && e.cat === 'gameya') g.paid = g.paid.filter(x => x !== ym(new Date(e.ts))); } }

/* composer */
const inp = $('#inp'), send = $('#send');
/* ---------- الصوت ---------- */
const NATIVE = !!window.Capacitor?.isNativePlatform?.();
const SRN = NATIVE ? window.Capacitor?.Plugins?.SpeechRecognition : null;
const WSR = window.SpeechRecognition || window.webkitSpeechRecognition;
const VOICE = !!(SRN || WSR);
let listening = false, wrec = null, vDone = false, vHandles = [];
function voiceUI(on) {
  listening = on;
  send.classList.toggle('rec', on); inp.classList.toggle('rec', on); $('#vbars').classList.toggle('on', on);
  grow();
}
async function startVoice() {
  vDone = false;
  if (SRN) {
    try {
      let p = await SRN.checkPermissions();
      if (p.speechRecognition !== 'granted') p = await SRN.requestPermissions();
      if (p.speechRecognition !== 'granted') return toast('محتاج إذن المايك من إعدادات الموبايل');
      const a = await SRN.available();
      if (!a.available) return toast('التعرف على الصوت مش متاح. نزّل أو حدّث تطبيق Google');
      vHandles.forEach(h => h.remove?.()); vHandles = [];
      vHandles.push(await SRN.addListener('partialResults', d => { if (d.matches?.[0]) { inp.value = d.matches[0]; grow(); } }));
      vHandles.push(await SRN.addListener('listeningState', d => { if (d.status === 'stopped') finishVoice(); }));
      inp.value = ''; voiceUI(true);
      await SRN.start({ language: 'ar-EG', maxResults: 1, partialResults: true, popup: false });
    } catch (e) { voiceUI(false); toast('مسمعتش كويس، جرّب تاني'); }
    return;
  }
  try {
    wrec = new WSR(); wrec.lang = 'ar-EG'; wrec.interimResults = true; wrec.continuous = false; wrec.maxAlternatives = 1;
    wrec.onresult = ev => { inp.value = [...ev.results].map(r => r[0].transcript).join(' '); grow(); };
    wrec.onerror = ev => { if (ev.error === 'not-allowed') toast('محتاج إذن المايك'); };
    wrec.onend = finishVoice;
    inp.value = ''; voiceUI(true); wrec.start();
  } catch (e) { voiceUI(false); toast('الصوت مش شغال هنا'); }
}
function stopVoice() { try { SRN ? SRN.stop() : wrec?.stop(); } catch (e) {} setTimeout(finishVoice, 1200); }
function finishVoice() {
  if (vDone) return; vDone = true;
  voiceUI(false);
  const v = inp.value.trim();
  if (v) setTimeout(() => $('#form').requestSubmit(), 250); else toast('مسمعتش حاجة، جرّب تاني');
}
const grow = () => {
  inp.style.height = 'auto'; inp.style.height = Math.min(120, inp.scrollHeight) + 'px';
  const has = !!inp.value.trim(), mic = VOICE && (!has || listening);
  send.disabled = !has && !VOICE;
  send.classList.toggle('mic', mic);
  send.innerHTML = ic(listening ? 'x' : mic ? 'mic' : 'send');
  send.setAttribute('aria-label', listening ? 'وقّف التسجيل' : mic ? 'سجّل بصوتك' : 'سجّل');
};
inp.addEventListener('input', grow);
inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); if (inp.value.trim()) $('#form').requestSubmit(); } });
inp.addEventListener('focus', () => matchMedia('(max-width:700px)').matches && document.body.classList.add('typing'));
inp.addEventListener('blur', () => setTimeout(() => document.body.classList.remove('typing'), 120));
$('#form').addEventListener('submit', e => {
  e.preventDefault();
  if (e.submitter === send || !e.submitter) {
    if (listening) return stopVoice();
    if (!inp.value.trim() && VOICE) return startVoice();
  }
  const v = inp.value.trim(); if (!v) return;
  inp.value = ''; grow(); handle(v); renderChips();
});
// خانة الكتابة بتقول المطلوب في كل خطوة: الاسم، بعدين المبلغ، بعدين المصاريف
function setPH() {
  inp.placeholder = !S.name ? 'اكتب اسمك هنا' : !S.start ? 'اكتب المبلغ اللي معاك دلوقتي، مثلاً 4500' : 'اكتب اللي صرفته… مثلاً: مواصلات 20 وقهوة 35';
  inp.inputMode = S.name && !S.start ? 'decimal' : 'text';
  inp.setAttribute('aria-label', !S.name ? 'اسمك' : !S.start ? 'المبلغ اللي معاك' : 'اكتب مصروف أو سؤال');
}
function renderChips() {
  setPH();
  const recent = [];
  [...live()].reverse().forEach(e => { if (e.type === 'expense' && e.src === 'chat' && e.note !== 'تانية' && !recent.includes(e.note) && recent.length < 5) recent.push(e.note); });
  const base = !S.name ? [] : S.start ? ['باقي كام؟', 'صرفت كام النهارده؟', ...recent.map(n => n + ' '), 'قبضت '] : ['1000', '2500', '5000'];
  $('#chips').innerHTML = base.map(c => `<button class="chip" type="button" data-c="${esc(c)}">${esc(c.trim())}</button>`).join('');
}
$('#chips').addEventListener('click', e => {
  const c = e.target.closest('[data-c]'); if (!c) return;
  const v = c.dataset.c;
  if (/[؟?]$/.test(v) || !S.start) { handle(v); renderChips(); return; }
  inp.value = v; grow(); inp.focus();
  inp.setSelectionRange(v.length, v.length);
});

/* ---------- الكيبورد: خانة الكتابة لازم تفضل باينة فوقه ---------- */
const appEl = $('#app');
function fitVV() {
  const vv = window.visualViewport; if (!vv || kbPad) return;
  appEl.style.height = vv.height + 'px'; appEl.style.top = vv.offsetTop + 'px';
  if (document.activeElement === inp) log.scrollTop = log.scrollHeight;
}
let kbPad = 0, baseH = window.innerHeight;
window.visualViewport?.addEventListener('resize', fitVV);
window.visualViewport?.addEventListener('scroll', fitVV);
const KB = NATIVE ? window.Capacitor?.Plugins?.Keyboard : null;
if (KB) {
  // لو أندرويد ما صغّرش الشاشة لما الكيبورد فتح، نرفع الأبليكيشن بنفسنا بطول الكيبورد
  KB.addListener('keyboardDidShow', info => setTimeout(() => {
    if (window.innerHeight > baseH - 80 && info?.keyboardHeight > 50) {
      kbPad = info.keyboardHeight; appEl.style.height = ''; appEl.style.top = ''; appEl.style.paddingBottom = kbPad + 'px';
    }
    log.scrollTop = log.scrollHeight;
  }, 120));
  KB.addListener('keyboardDidHide', () => { kbPad = 0; appEl.style.paddingBottom = ''; baseH = window.innerHeight; fitVV(); });
}

/* ---------- الحركة ---------- */
function fly() {
  if (RM) return bump();
  const a = send.getBoundingClientRect(), b = $('#pill .dot').getBoundingClientRect();
  const c = document.createElement('div'); c.className = 'coin'; document.body.append(c);
  const x0 = a.left + a.width / 2 - 11, y0 = a.top + a.height / 2 - 11, x1 = b.left + b.width / 2 - 11, y1 = b.top + b.height / 2 - 11;
  const mx = (x0 + x1) / 2 + 60, my = Math.min(y0, y1) + (y0 - y1) * .35;
  c.animate([{ transform: `translate(${x0}px,${y0}px) scale(.6)` }, { transform: `translate(${mx}px,${my}px) scale(1.15)`, offset: .45 }, { transform: `translate(${x1}px,${y1}px) scale(.5)`, opacity: .8 }],
    { duration: 720, easing: 'cubic-bezier(.4,0,.2,1)' }).onfinish = () => { c.remove(); bump(); };
}
function bump() { const p = $('#pill'); p.classList.add('bump'); setTimeout(() => p.classList.remove('bump'), 260); }
let shownBal = null;
function countTo(from, to) {
  const el = $('#pillAmt');
  if (RM) { el.textContent = NF.format(Math.round(to)); return; }
  const t0 = performance.now(), dur = 900;
  const step = t => { const k = Math.max(0, Math.min(1, (t - t0) / dur)), e = 1 - Math.pow(1 - k, 3); el.textContent = NF.format(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
  shownBal = to;
}

/* ---------- التنقل ---------- */
let view = 'chat', catP = 'cycle';
function go(v) {
  view = v;
  // الصفحات المستخبية ما تتقريش لقارئ الشاشة (TalkBack) ولا تاخد لمس
  document.querySelectorAll('.view').forEach(s => { const on = s.id === 'v-' + v; s.classList.toggle('on', on); s.inert = !on; s.setAttribute('aria-hidden', on ? 'false' : 'true'); });
  document.querySelectorAll('#tabs button').forEach(b => b.classList.toggle('on', b.dataset.v === v));
  if (v === 'dash') renderDash(); if (v === 'fixed') renderFixed(); if (v === 'set') { renderSet(); if (LN) Promise.all([notifState(), powerState()]).then(() => view === 'set' && renderSet()); }
  if (v === 'chat') requestAnimationFrame(() => log.scrollTop = log.scrollHeight);
}
$('#tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) go(b.dataset.v); });
$('#pill').addEventListener('click', () => go('dash'));

/* ---------- فلوسي ---------- */
function tankSVG(level) {
  // الموجة مرسومة بعرض الضعف عشان تلف من غير قطع
  const w = 'M0 30 Q 50 10 100 30 T 200 30 T 300 30 T 400 30 V 400 H 0 Z';
  // السائل بيقف تحت الرقم الكبير عشان الكلام يفضل مقروء
  const y = 385 - Math.max(.05, Math.min(1, level)) * 205;
  return `<svg class="liq" viewBox="0 0 200 400" preserveAspectRatio="none" aria-hidden="true">
    <g id="lvl" data-y="${y}" style="transform:translateY(${RM ? y : 400}px)">
      <path class="wave b" d="${w}" fill="var(--lime2)"/>
      <g transform="translate(0 7)"><path class="wave" d="${w}" fill="var(--lime)"/></g>
    </g></svg>`;
}
function renderDash() {
  const v = $('#v-dash'), c = cycle(), bal = balance(), up = upcoming(), upT = up.reduce((x, u) => x + u.amount, 0);
  const sp = spent(c.s, c.e), inc = income(c.s, c.e), b = S.settings.budget, t0 = dayStart(Date.now());
  // الخزان: اللي باقي مقارنة باللي كان معاك أول الشهر
  const level = bal <= 0 ? 0 : bal / Math.max(1, bal + sp);
  const days = [...Array(14)].map((_, i) => { const a = new Date(+t0 - (13 - i) * 864e5); return { a, v: spent(a, new Date(+a + 864e5)) }; });
  const mx = Math.max(1, ...days.map(d => d.v));
  const pa = catP === 'week' ? new Date(+t0 - 6 * 864e5) : catP === 'all' ? new Date(0) : c.s, pb = catP === 'cycle' ? c.e : new Date(+t0 + 864e5);
  const by = {}; live().filter(e => e.type === 'expense' && inRange(e, pa, pb)).forEach(e => by[e.cat] = (by[e.cat] || 0) + e.amount);
  const cats = Object.entries(by).sort((x, y) => y[1] - x[1]), catTot = cats.reduce((x, y) => x + y[1], 0);
  const todayE = live().filter(e => e.type === 'expense' && inRange(e, t0, new Date(+t0 + 864e5))).sort((a, b) => b.ts - a.ts), todayT = todayE.reduce((x, e) => x + e.amount, 0);
  const cmax = Math.max(1, ...cats.map(x => x[1]));
  const recent = [...live()].sort((a, b) => b.ts - a.ts).slice(0, 6);
  const hide = S.settings.hide;
  v.innerHTML = `${updHTML()}
  <div class="tank ${bal < 0 || (S.start && bal < (S.start.amount || 0) * .1) ? 'low' : ''}">${tankSVG(level)}
    <div class="lab">باقي معاك <button id="hideBtn" aria-label="${hide ? 'اظهر الأرقام' : 'اخفي الأرقام'}">${ic(hide ? 'eyeoff' : 'eye')}</button></div>
    <div class="amt">${money(bal)}<small>جنيه</small></div>
    <div class="foot">
      <div class="stat"><small>بعد الالتزامات الجاية</small><b>${money(bal - upT)}</b></div>
      <div class="stat"><small>تقدر تصرف في اليوم</small><b>${money(Math.max(0, Math.floor(daily())))}</b></div>
    </div>
  </div>
  <div class="grid2">
    <div class="card kpi"><small>صرفت الشهر ده</small><b>${money(sp)}</b>
      ${b > 0 ? `<div class="bar ${sp > b ? 'over' : ''}"><i data-w="${Math.min(100, sp / b * 100)}"></i></div><div class="d">من ميزانية ${NF.format(b)}</div>` : `<div class="d">من ${c.s.getDate()} ${MONTHS[c.s.getMonth()]} · فاضل ${c.left} يوم</div>`}</div>
    <div class="card kpi"><small>دخلك الشهر ده</small><b style="color:var(--ok)">${money(inc)}</b><div class="d">${inc ? 'مرتب وشغل وجمعيات' : 'اكتب «قبضت» والمبلغ'}</div></div>
  </div>
  ${up.length ? `<h2>جاي قريب <button data-go="fixed">الثابت</button></h2><div class="upc">${up.map(u => `<div class="card"><small>${u.d < dayStart(Date.now()) ? 'ميعاده كان ' : ''}${u.d.getDate()} ${MONTHS[u.d.getMonth()]}</small><b>${esc(u.name)}</b>${money(u.amount)}</div>`).join('')}</div>` : ''}
  <h2>النهارده <button data-rep="today">الملخص</button></h2>
  <div class="card today"><div class="tt"><small>صرفت النهارده</small><b>${money(todayT)}</b></div>
    ${todayE.length ? `<div class="tchips">${todayE.slice(0, 6).map(e => `<button data-edit="${e.id}"><i style="background:${CAT(e.cat).color}"></i>${esc(e.note)} <span class="num m">${NF.format(e.amount)}</span></button>`).join('')}${todayE.length > 6 ? `<span class="more">+${todayE.length - 6}</span>` : ''}</div>` : '<div class="note" style="margin:6px 0 0">لسه ما سجلتش حاجة النهارده.</div>'}</div>
  <div class="reps"><button data-rep="today">${ic('report')}<span>ملخص<br>النهارده</span></button><button data-rep="week">${ic('report')}<span>تقرير<br>الأسبوع</span></button><button data-rep="month">${ic('report')}<span>تقرير<br>الشهر</span></button></div>
  <h2>صرفت على كل قسم</h2>
  <div class="seg seg3" id="catSeg"><button data-p="week" class="${catP === 'week' ? 'on' : ''}">الأسبوع</button><button data-p="cycle" class="${catP === 'cycle' ? 'on' : ''}">الشهر ده</button><button data-p="all" class="${catP === 'all' ? 'on' : ''}">من الأول</button></div>
  <div class="card cats" style="margin-top:10px">${cats.length ? cats.map(([id, val]) => { const cc = CAT(id), cb = catP === 'cycle' && S.settings.catBudgets[id];
      return `<button class="crow" data-cat="${id}"><span class="ico" style="background:${cc.color}">${ic(cc.icon)}</span>
      <span><span class="nm">${esc(cc.name)} <em>${pct(val / catTot)}${cb ? ` · الحد ${NF.format(cb)}` : ''}</em></span><span class="bar ${cb && val > cb ? 'over' : ''}"><i data-w="${val / cmax * 100}" style="background:${cc.color}"></i></span></span>
      <span class="v">${money(val)}</span></button>`; }).join('') : '<div class="empty">مفيش مصاريف في الفترة دي. سجّل من الشات.</div>'}</div>
  ${cats.length ? `<p class="note">الإجمالي ${money(catTot)} جنيه</p>` : ''}
  <h2>آخر أسبوعين</h2>
  <div class="card"><div class="spark">${days.map((d, i) => `<div><i class="${i === 13 ? 't' : d.v ? 'has' : ''}" data-h="${d.v / mx * 100}" title="${NF.format(d.v)}"></i><small>${i % 2 === 1 ? d.a.getDate() : ''}</small></div>`).join('')}</div>
  <div class="note" style="margin:10px 0 0">أكبر يوم: ${money(mx === 1 && !days.some(d => d.v) ? 0 : mx)} جنيه · متوسط اليوم ${money(Math.round(days.reduce((x, d) => x + d.v, 0) / 14))}</div></div>
  <h2>آخر حاجات <button id="allBtn">كل العمليات</button></h2>
  <div class="card list" style="padding:4px 12px">${recent.length ? recent.map(rowHTML).join('') : '<div class="empty">مفيش عمليات لسه</div>'}</div>`;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    v.querySelectorAll('[data-w]').forEach(i => i.style.width = i.dataset.w + '%');
    v.querySelectorAll('[data-h]').forEach(i => i.style.height = Math.max(4, i.dataset.h) + '%');
    const l = v.querySelector('#lvl'); if (l) l.style.transform = `translateY(${l.dataset.y}px)`;
  }));
}
$('#v-dash').addEventListener('click', e => {
  if (e.target.closest('#hideBtn')) { S.settings.hide = !S.settings.hide; save(); applyHide(); return renderDash(); }
  if (e.target.closest('#allBtn')) return history();
  const rp = e.target.closest('[data-rep]'); if (rp) return REP.open(rp.dataset.rep);
  const sg = e.target.closest('#catSeg [data-p]'); if (sg) { catP = sg.dataset.p; return renderDash(); }
  const g = e.target.closest('[data-go]'); if (g) return go(g.dataset.go);
  const c = e.target.closest('[data-cat]'); if (c) return history(c.dataset.cat);
  const ed = e.target.closest('[data-edit]'); if (ed) editEntry(ed.dataset.edit);
});
const applyHide = () => document.body.classList.toggle('hidden-amt', !!S.settings.hide);

/* ---------- الثابت: جمعيات واشتراكات ---------- */
function renderFixed() {
  const cur = ym(new Date());
  $('#v-fixed').innerHTML = `
  <h2>الجمعيات <button data-add="gam">${'+ جمعية جديدة'}</button></h2>
  <div class="gm">${S.gameyas.length ? S.gameyas.map(g => {
      const idx = monthsBetween(g.start, cur), turnYM = addMonths(g.start, g.turn - 1), total = g.amount * g.months;
      const paidN = g.paid.length, myTurn = cur === turnYM, done = idx >= g.months;
      return `<div class="card"><div class="head"><span class="ico" style="background:#2FBF71">${ic('circle')}</span><b>${esc(g.name)}</b>${money(g.amount)}<small style="color:var(--soft)">/شهر</small></div>
        <div class="dots">${[...Array(g.months)].map((_, i) => { const m = addMonths(g.start, i); return `<i role="button" tabindex="0" data-gdot="${g.id}|${m}" class="${g.paid.includes(m) ? 'p' : ''} ${i === g.turn - 1 ? 'turn' : ''} ${m === cur ? 'now' : ''}" title="${mName(m)}">${i + 1}</i>`; }).join('')}</div>
        <div class="note" style="margin:0 0 12px">دوس على أي دايرة تعلّمها مدفوعة · دفعت ${paidN} من ${g.months} · دورك تقبض في ${mName(turnYM)} ${turnYM.slice(0, 4)} <b>${money(total)}</b>${g.received ? ' · قبضتها' : ''}</div>
        <div class="btns">${!done && idx >= 0 && !g.paid.includes(cur) ? `<button class="btn pri" data-gpay="${g.id}">${ic('check')} دفعت قسط ${mName(cur)}</button>` : ''}
        ${myTurn && !g.received ? `<button class="btn lime" data-grecv="${g.id}">${ic('coins')} قبضت الجمعية</button>` : ''}
        <button class="btn" data-gedit="${g.id}">${ic('pencil')} تعديل</button></div></div>`; }).join('') : '<div class="card empty">ضيف جمعيتك وهتابع الأقساط ودورك في القبض، والقسط هيتحسب من «بعد الالتزامات».</div>'}</div>
  <h2>اشتراكات ومصاريف ثابتة <button data-add="sub">+ ضيف</button></h2>
  <div class="card list" style="padding:4px 14px">${S.subs.length ? S.subs.map(s => { const d = nextDue(s), c = CAT(s.cat || 'subs');
      return `<button class="row" data-sedit="${s.id}"><span class="ico" style="background:${c.color}">${ic(c.icon)}</span><span class="t"><b>${esc(s.name)}</b><small>${s.cycle === 'y' ? 'كل سنة' : 'كل شهر'} يوم ${s.day} · الجاي ${d.getDate()} ${MONTHS[d.getMonth()]} ${s.auto ? '· بيتسجل لوحده' : ''}</small></span><span class="a">${money(s.amount)}</span></button>`; }).join('') : '<div class="empty">نتفليكس، باقة النت، الجيم، الإيجار… ضيفها مرة وهي تتسجل لوحدها في ميعادها.</div>'}</div>
  ${S.subs.length ? `<p class="note">إجمالي الثابت الشهري: ${money(S.subs.reduce((x, s) => x + (s.cycle === 'y' ? s.amount / 12 : s.amount), 0) + S.gameyas.filter(g => { const i = monthsBetween(g.start, cur); return i >= 0 && i < g.months; }).reduce((x, g) => x + g.amount, 0))} جنيه</p>` : ''}`;
}
$('#v-fixed').addEventListener('click', e => {
  const dot = e.target.closest('[data-gdot]');
  if (dot) {
    const [gid, m] = dot.dataset.gdot.split('|'), g = S.gameyas.find(x => x.id === gid);
    if (g) { g.paid = g.paid.includes(m) ? g.paid.filter(x => x !== m) : g.paid.concat(m); save(); renderFixed(); refresh(); toast(g.paid.includes(m) ? `علّمت ${mName(m)} مدفوع` : `شلت علامة ${mName(m)}`); }
    return;
  }
  const t = e.target.closest('button'); if (!t) return;
  const d = t.dataset;
  if (d.add === 'gam') return gamForm();
  if (d.add === 'sub') return subForm();
  if (d.gedit) return gamForm(d.gedit);
  if (d.sedit) return subForm(d.sedit);
  if (d.gpay) { const g = S.gameyas.find(x => x.id === d.gpay), before = balance(); const en = addEntry({ type: 'expense', amount: g.amount, cat: 'gameya', note: g.name, src: 'gameya', ref: g.id }); g.paid.push(ym(new Date())); push(botSay({ kind: 'entries', ids: [en.id], after: balance() })); countTo(before, balance()); save(); renderFixed(); refresh(); return toast('اتسجل القسط'); }
  if (d.grecv) { const g = S.gameyas.find(x => x.id === d.grecv), before = balance(); const en = addEntry({ type: 'income', amount: g.amount * g.months, cat: 'gameya_in', note: 'قبض ' + g.name, src: 'gameya', ref: g.id }); g.received = true; push(botSay({ kind: 'entries', ids: [en.id], after: balance() })); countTo(before, balance()); save(); renderFixed(); refresh(); return toast('مبروك، الجمعية دخلت'); }
});

/* ---------- الإعدادات ---------- */
function renderSet() {
  const s = S.settings;
  const iosHint = !NATIVE && /iphone|ipad|ipod/i.test(navigator.userAgent) && !navigator.standalone
    ? `<div class="privacy" style="margin-bottom:10px"><span class="shield">${ic('plus')}</span><div><b>خليه أبليكيشن على الآيفون</b><small>من Safari دوس على زرار المشاركة تحت، واختار «إضافة إلى الشاشة الرئيسية». هيفتح لوحده زي أي أبليكيشن.</small></div></div>` : '';
  $('#v-set').innerHTML = `${updHTML()}${iosHint}
  <div class="privacy"><span class="shield">${ic('shield')}</span><div><b>فلوسك ما بتطلعش من موبايلك</b><small>مفيش حساب ولا سيرفر ولا ربط ببنك. كل حاجة متخزنة على الجهاز ده بس، فاعمل نسخة احتياطية كل فترة.${canStore ? '' : ' تنبيه: المتصفح هنا مش سامح بالحفظ، البيانات هتروح لو قفلت الصفحة.'}</small></div></div>
  <h2>حسابك</h2>
  <div class="card set">
    <label><span class="k">اسمك</span><input type="text" id="sName" value="${esc(S.name)}"></label>
    <div class="li"><span class="k">ظبط الرصيد<small>عدّ الفلوس اللي معاك فعلاً وصحّح الرقم</small></span><button class="btn" id="sFix">${ic('pencil')} ظبط</button></div>
    <label><span class="k">يوم القبض<small>الشهر عندك بيبدأ اليوم ده</small></span><input type="number" id="sDay" min="1" max="28" inputmode="numeric" value="${s.cycleDay}"></label>
    <label><span class="k">ميزانية الشهر<small>سيبها 0 لو مش عايز حد</small></span><input type="number" id="sBud" min="0" inputmode="numeric" value="${s.budget || 0}"></label>
    <div class="li"><span class="k">حدود للأقسام<small>مثلاً الأكل ما يعديش 2000</small></span><button class="btn" id="sCats">تعديل</button></div>
    <label><span class="k">اخفي الأرقام<small>لو بتفتحه قدام حد</small></span><input type="checkbox" class="sw" id="sHide" ${s.hide ? 'checked' : ''}></label>
  </div>
  <h2>التذكير</h2>
  <div class="card set">${remindHTML()}</div>
  <h2>بياناتك</h2>
  <div class="card set">
    <div class="li"><span class="k">نسخة احتياطية<small>ملف فيه كل حاجة، احفظه في درايف أو ابعته لنفسك</small></span><button class="btn" id="sExp">${ic('download')} نزّل</button></div>
    <div class="li"><span class="k">رجّع من نسخة<small>من ملف أو نص منسوخ</small></span><button class="btn" id="sImp">${ic('upload')} رجّع</button></div>
    <div class="li"><span class="k">تصدير Excel<small>كل العمليات في ملف CSV</small></span><button class="btn" id="sCsv">${ic('download')} CSV</button></div>
    <div class="li"><span class="k">الكلمات اللي اتعلمتها<small>${Object.keys(S.learned).length} كلمة بتصنفها على طريقتك</small></span><button class="btn" id="sLearn">عرض</button></div>
    <div class="li"><span class="k">امسح كل حاجة</span><button class="btn dan" id="sWipe">${ic('trash')} امسح</button></div>
  </div>
  <div class="credit"><span class="logo" aria-hidden="true"><img src="logo-96.png" alt=""></span><div><b>Powered by Mohamed Elmoghazy</b><small>فكّة من تصميم وتطوير محمد المغازي · نسخة ${window.FAKKA_BUILD ? '1.' + window.FAKKA_BUILD : 'ويب'}</small></div></div>`;
}
$('#v-set').addEventListener('change', e => {
  const id = e.target.id, s = S.settings;
  if (id === 'sName') { S.name = e.target.value.trim().slice(0, 24); refresh(); }
  if (id === 'sDay') s.cycleDay = Math.min(28, Math.max(1, +e.target.value || 1));
  if (id === 'sBud') s.budget = Math.max(0, +e.target.value || 0);
  if (id === 'sHide') { s.hide = e.target.checked; applyHide(); }
  if (id === 'sRem') { s.remind.on = e.target.checked; save(); if (s.remind.on) return askNotif(true); scheduleReminders(); renderSet(); toast('وقفت التذكير'); }
  if (id === 'sRemE') { s.remind.every = +e.target.value || 4; save(); scheduleReminders(); toast(`هفكّرك كل ${s.remind.every} ساعات`); }
  if (id === 'sRemQ') { s.remind.quiet = e.target.value; save(); scheduleReminders(); }
  save(); refresh();
});
$('#v-set').addEventListener('click', e => {
  const id = e.target.closest('button')?.id;
  if (id === 'sFix') fixBalance(); if (id === 'sExp') exportData(); if (id === 'sImp') importData();
  if (id === 'sPow') powerSheet(); if (id === 'sNot') PW?.openAppSettings();
  if (id === 'sCsv') exportCSV(); if (id === 'sCats') catBudgets(); if (id === 'sLearn') learned(); if (id === 'sWipe') wipe();
});

/* ---------- الشيت ---------- */
let onClose = null;
function sheet(title, html, after) {
  $('#shT').textContent = title; $('#shB').innerHTML = html;
  $('#sheet').classList.add('on'); $('#scrim').classList.add('on'); $('#sheet').inert = false;
  after && after($('#shB'));
  setTimeout(() => $('#shB').querySelector('[autofocus]')?.focus(), 350);
}
function closeSheet() { $('#sheet').classList.remove('on'); $('#scrim').classList.remove('on'); $('#sheet').inert = true; onClose && onClose(); onClose = null; }
$('#sheet').inert = true;
$('#shX').addEventListener('click', closeSheet); $('#scrim').addEventListener('click', closeSheet);
addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

function catGrid(list, sel) { return `<div class="cgrid" id="cg">${list.map(c => `<button type="button" data-c="${c.id}" class="${c.id === sel ? 'on' : ''}"><span class="ico" style="background:${c.color}">${ic(catIco(c.id))}</span>${esc(c.name)}</button>`).join('')}</div>`; }
const toLocalInput = ts => { const d = new Date(ts); d.setMinutes(d.getMinutes() - d.getTimezoneOffset()); return d.toISOString().slice(0, 16); };

function editEntry(id) {
  const e = S.entries.find(x => x.id === id); if (!e) return;
  if (e.type === 'adjust') return sheet('ظبط رصيد', `<p>${money(e.amount, true)} جنيه اتظبطوا يوم ${fmtDay(e.ts)}.</p><button class="btn dan wide" id="del">${ic('trash')} امسح التظبيط</button>`, b => b.querySelector('#del').onclick = () => { const bf = balance(); e.del = true; countTo(bf, balance()); save(); closeSheet(); refreshAll(); });
  let type = e.type, cat = e.cat;
  const draw = b => {
    b.innerHTML = `
    <div class="fld"><input class="bigamt" id="eA" type="text" inputmode="decimal" value="${e.amount}" aria-label="المبلغ"></div>
    <div class="fld"><div class="seg"><button type="button" data-t="expense" class="${type === 'expense' ? 'on' : ''}">مصروف</button><button type="button" data-t="income" class="${type === 'income' ? 'on' : ''}">فلوس دخلت</button></div></div>
    <label class="fld"><span>الوصف</span><input id="eN" value="${esc(e.note)}"></label>
    <div class="fld"><span>القسم</span>${catGrid(type === 'income' ? P.INCOME_CATS : P.CATS, cat)}</div>
    <label class="fld"><span>الوقت</span><input id="eD" type="datetime-local" value="${toLocalInput(e.ts)}"></label>
    ${e.del ? '' : `<div class="btns"><button class="btn pri" id="eS" style="flex:1">${ic('check')} احفظ</button><button class="btn dan" id="eX">${ic('trash')} امسح</button></div>`}
    ${e.del ? `<button class="btn wide" id="eR">${ic('undo')} رجّعها</button>` : ''}`;
    b.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { type = x.dataset.t; cat = type === 'income' ? 'other_in' : 'other'; e.amount = +b.querySelector('#eA').value || e.amount; draw(b); });
    b.querySelector('#cg').onclick = ev => { const c = ev.target.closest('[data-c]'); if (!c) return; cat = c.dataset.c; b.querySelectorAll('#cg button').forEach(x => x.classList.toggle('on', x === c)); };
    b.querySelector('#eS')?.addEventListener('click', () => {
      const amt = parseFloat(P.norm(b.querySelector('#eA').value).replace(/,/g, ''));
      if (!(amt > 0)) return toast('اكتب مبلغ صحيح');
      const bf = balance(), changedCat = cat !== e.cat;
      Object.assign(e, { amount: amt, type, cat, note: b.querySelector('#eN').value.trim() || CAT(cat).name, ts: +new Date(b.querySelector('#eD').value) || e.ts });
      if (changedCat) { learn(e); toast('اتعلمت، المرة الجاية هصنفها كده'); }
      countTo(bf, balance()); save(); closeSheet(); refreshAll();
    });
    b.querySelector('#eX')?.addEventListener('click', () => { const bf = balance(); e.del = true; unlinkGameya(e); countTo(bf, balance()); save(); closeSheet(); refreshAll(); toast('اتمسحت'); });
    b.querySelector('#eR')?.addEventListener('click', () => { const bf = balance(); e.del = false; countTo(bf, balance()); save(); closeSheet(); refreshAll(); });
  };
  sheet('تعديل', '', draw);
}

function history(catFilter) {
  let q = '', f = catFilter || 'all';
  sheet('كل العمليات', `<div class="srch"><input id="hq" placeholder="دوّر… اوبر، قهوة، 150" aria-label="بحث"></div><div class="fchips" id="hf"></div><div id="hl" class="list"></div>`, b => {
    const used = [...new Set(live().map(e => e.cat))];
    const fl = b.querySelector('#hf');
    const drawF = () => fl.innerHTML = [['all', 'الكل'], ['income', 'الداخل'], ...used.filter(c => CAT(c) && P.CATS.some(x => x.id === c)).map(c => [c, CAT(c).name])].map(([k, n]) => `<button data-f="${k}" class="${f === k ? 'on' : ''}">${esc(n)}</button>`).join('');
    const draw = () => {
      const nq = P.norm(q.trim());
      const rows = [...S.entries].filter(e => !e.del || q).filter(e => f === 'all' || (f === 'income' ? e.type === 'income' : e.cat === f))
        .filter(e => !nq || P.norm(e.note).includes(nq) || String(e.amount).includes(nq) || P.norm(CAT(e.cat).name).includes(nq)).sort((a, b) => b.ts - a.ts);
      let h = '', last = '', tot = 0;
      rows.slice(0, 400).forEach(e => { const d = fmtDay(e.ts); if (d !== last) { h += `<div class="day" style="margin:12px auto 4px;display:table">${d}</div>`; last = d; } h += rowHTML(e); if (!e.del && e.type === 'expense') tot += e.amount; });
      b.querySelector('#hl').innerHTML = (rows.length ? `<p class="note" style="margin:0 0 6px">${rows.length} عملية · مصاريف ${money(tot)} جنيه</p>` : '') + (h || '<div class="empty">مفيش نتايج</div>');
    };
    drawF(); draw();
    b.querySelector('#hq').oninput = e => { q = e.target.value; draw(); };
    fl.onclick = e => { const x = e.target.closest('[data-f]'); if (!x) return; f = x.dataset.f; drawF(); draw(); };
    b.querySelector('#hl').onclick = e => { const x = e.target.closest('[data-edit]'); if (x) { closeSheet(); setTimeout(() => editEntry(x.dataset.edit), 300); } };
  });
}

function gamForm(id) {
  const g = S.gameyas.find(x => x.id === id) || { name: 'الجمعية', amount: 1000, months: 10, start: ym(new Date()), turn: 1, day: 1, paid: [] };
  const opts = [...Array(25)].map((_, i) => addMonths(ym(new Date()), i - 12));
  sheet(id ? 'تعديل الجمعية' : 'جمعية جديدة', `
    <label class="fld"><span>اسمها</span><input id="gN" value="${esc(g.name)}" placeholder="جمعية الشغل"></label>
    <label class="fld"><span>القسط الشهري</span><input id="gA" type="number" inputmode="numeric" value="${g.amount}"></label>
    <label class="fld"><span>عدد الشهور</span><input id="gM" type="number" inputmode="numeric" min="2" max="36" value="${g.months}"></label>
    <label class="fld"><span>بدأت شهر</span><select id="gS">${opts.map(o => `<option value="${o}" ${o === g.start ? 'selected' : ''}>${mName(o)} ${o.slice(0, 4)}</option>`).join('')}</select></label>
    <label class="fld"><span>دورك رقم كام في القبض</span><input id="gT" type="number" inputmode="numeric" min="1" value="${g.turn}"></label>
    <label class="fld"><span>بتدفع يوم كام في الشهر</span><input id="gD" type="number" inputmode="numeric" min="1" max="28" value="${g.day || 1}"></label>
    <div class="btns"><button class="btn pri" id="gOk" style="flex:1">${ic('check')} احفظ</button>${id ? `<button class="btn dan" id="gDel">${ic('trash')} امسح</button>` : ''}</div>`, b => {
    b.querySelector('#gOk').onclick = () => {
      const n = { name: b.querySelector('#gN').value.trim() || 'الجمعية', amount: +b.querySelector('#gA').value || 0, months: Math.max(2, +b.querySelector('#gM').value || 10), start: b.querySelector('#gS').value, day: Math.min(28, +b.querySelector('#gD').value || 1) };
      n.turn = Math.min(n.months, Math.max(1, +b.querySelector('#gT').value || 1));
      if (!(n.amount > 0)) return toast('اكتب القسط');
      // جمعية بدأت من شهور: الشهور اللي فاتت نعتبرها مدفوعة (من غير ما نخصمها تاني من الرصيد)، وتقدر تعدلها بالدوس على الدواير
      const past = []; for (let i = 0; i < n.months && addMonths(n.start, i) < ym(new Date()); i++) past.push(addMonths(n.start, i));
      if (id) { Object.assign(g, n); g.paid = g.paid.filter(m => monthsBetween(n.start, m) >= 0 && monthsBetween(n.start, m) < n.months); }
      else S.gameyas.push(Object.assign({ id: uid(), paid: past, received: n.turn - 1 < past.length }, n));
      save(); closeSheet(); refreshAll();
    };
    b.querySelector('#gDel')?.addEventListener('click', () => { S.gameyas = S.gameyas.filter(x => x.id !== id); save(); closeSheet(); refreshAll(); });
  });
}

function subForm(id) {
  const s = S.subs.find(x => x.id === id) || { name: '', amount: '', day: new Date().getDate(), cycle: 'm', month: new Date().getMonth() + 1, cat: 'subs', auto: true };
  const cats = P.CATS.filter(c => ['subs', 'phone', 'bills', 'study', 'work', 'other', 'transport', 'debt'].includes(c.id));
  sheet(id ? 'تعديل' : 'مصروف ثابت', `
    <label class="fld"><span>الاسم</span><input id="sN" value="${esc(s.name)}" placeholder="نتفليكس، باقة النت، الإيجار" autofocus></label>
    <label class="fld"><span>المبلغ</span><input id="sA" type="number" inputmode="decimal" value="${s.amount}"></label>
    <div class="fld"><div class="seg"><button type="button" data-cy="m" class="${s.cycle !== 'y' ? 'on' : ''}">كل شهر</button><button type="button" data-cy="y" class="${s.cycle === 'y' ? 'on' : ''}">كل سنة</button></div></div>
    <label class="fld"><span>يوم التجديد</span><input id="sD" type="number" inputmode="numeric" min="1" max="31" value="${s.day}"></label>
    <label class="fld" id="sMw" style="${s.cycle === 'y' ? '' : 'display:none'}"><span>شهر التجديد</span><select id="sM">${MONTHS.map((m, i) => `<option value="${i + 1}" ${i + 1 === s.month ? 'selected' : ''}>${m}</option>`).join('')}</select></label>
    <div class="fld"><span>القسم</span>${catGrid(cats, s.cat)}</div>
    <label class="fld" style="display:flex;align-items:center;gap:12px"><span style="flex:1;color:var(--ink);font-size:15px">سجّله لوحده في ميعاده</span><input type="checkbox" class="sw" id="sAu" ${s.auto ? 'checked' : ''}></label>
    <div class="btns"><button class="btn pri" id="sOk" style="flex:1">${ic('check')} احفظ</button>${id ? `<button class="btn dan" id="sDel">${ic('trash')} امسح</button>` : ''}</div>`, b => {
    let cy = s.cycle || 'm', cat = s.cat || 'subs';
    b.querySelectorAll('[data-cy]').forEach(x => x.onclick = () => { cy = x.dataset.cy; b.querySelectorAll('[data-cy]').forEach(y => y.classList.toggle('on', y === x)); b.querySelector('#sMw').style.display = cy === 'y' ? '' : 'none'; });
    b.querySelector('#cg').onclick = ev => { const c = ev.target.closest('[data-c]'); if (!c) return; cat = c.dataset.c; b.querySelectorAll('#cg button').forEach(x => x.classList.toggle('on', x === c)); };
    b.querySelector('#sOk').onclick = () => {
      const n = { name: b.querySelector('#sN').value.trim(), amount: +b.querySelector('#sA').value || 0, day: Math.min(31, Math.max(1, +b.querySelector('#sD').value || 1)), cycle: cy, month: +b.querySelector('#sM').value, cat, auto: b.querySelector('#sAu').checked };
      if (!n.name || !(n.amount > 0)) return toast('اكتب الاسم والمبلغ');
      if (id) Object.assign(s, n); else S.subs.push(Object.assign({ id: uid(), addedAt: Date.now(), log: [] }, n));
      save(); closeSheet(); autoLog(); save(); refreshAll(true);
    };
    b.querySelector('#sDel')?.addEventListener('click', () => { S.subs = S.subs.filter(x => x.id !== id); save(); closeSheet(); refreshAll(); });
  });
}

function fixBalance() {
  sheet('ظبط الرصيد', `<p class="note" style="margin:0 0 12px">التطبيق شايف إن معاك ${money(balance())}. عدّ اللي في محفظتك وحسابك واكتب الرقم الحقيقي، وأنا هسجل الفرق.</p>
    <div class="fld"><input class="bigamt" id="fA" type="text" inputmode="decimal" placeholder="0" autofocus aria-label="الرصيد الحقيقي"></div>
    <button class="btn pri wide" id="fOk">${ic('check')} ظبط</button>`, b => {
    b.querySelector('#fOk').onclick = () => {
      const v = parseFloat(P.norm(b.querySelector('#fA').value).replace(/,/g, ''));
      if (isNaN(v)) return toast('اكتب رقم');
      const bf = balance(), diff = Math.round((v - bf) * 100) / 100;
      if (!S.start) S.start = { amount: v, at: Date.now() };
      else if (diff) { const e = addEntry({ type: 'adjust', amount: diff, note: 'ظبط رصيد', cat: 'adjust' }); push(botSay({ kind: 'entries', ids: [e.id], after: balance() })); }
      countTo(bf, balance()); save(); closeSheet(); refreshAll(); toast('الرصيد اتظبط');
    };
  });
}
function catBudgets() {
  const cb = S.settings.catBudgets;
  sheet('حدود الأقسام', `<p class="note" style="margin:0 0 10px">حط حد شهري لأي قسم، ولما تعديه هقولك بهدوء. سيب الخانة فاضية لو مش محتاج.</p>
    <div class="card set">${P.CATS.filter(c => c.id !== 'other').map(c => `<label><span class="ico" style="background:${c.color}">${ic(c.icon)}</span><span class="k">${esc(c.name)}</span><input type="number" inputmode="numeric" min="0" data-cb="${c.id}" value="${cb[c.id] || ''}" placeholder="—"></label>`).join('')}</div>`, b => {
    b.addEventListener('change', e => { const k = e.target.dataset.cb; if (!k) return; const v = +e.target.value; if (v > 0) cb[k] = v; else delete cb[k]; save(); });
  });
}
function learned() {
  const ent = Object.entries(S.learned);
  sheet('الكلمات اللي اتعلمتها', ent.length ? `<p class="note" style="margin:0 0 10px">لما بتغير قسم حاجة، بفتكر الكلمة. دوس على أي واحدة عشان أنساها.</p><div class="fchips" style="flex-wrap:wrap">${ent.map(([w, c]) => `<button data-w="${esc(w)}">${esc(w)} ← ${esc(CAT(c).name)}</button>`).join('')}</div>` : '<div class="empty">لسه ما اتعلمتش حاجة. لما تغير قسم مصروف من الشات، هفتكره.</div>', b => {
    b.onclick = e => { const x = e.target.closest('[data-w]'); if (!x) return; delete S.learned[x.dataset.w]; save(); x.remove(); };
  });
}
function download(name, text, type) {
  // على أندرويد: نحفظ الملف ونفتح قايمة المشاركة (درايف، واتساب، الملفات…)
  const Cap = window.Capacitor?.Plugins;
  if (NATIVE && Cap?.Filesystem && Cap?.Share) {
    Cap.Filesystem.writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' })
      .then(f => Cap.Share.share({ title: name, files: [f.uri], dialogTitle: 'احفظ الملف أو ابعته' }))
      .catch(e => { if (!/cancel/i.test(String(e?.message))) toast('مقدرتش أفتح المشاركة، انسخ النص بدالها'); });
    return;
  }
  try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type })); a.download = name; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500); } catch (e) {}
}
function exportData() {
  const txt = JSON.stringify(S);
  const name = `fakka-backup-${ym(new Date())}-${new Date().getDate()}.json`;
  download(name, txt, 'application/json');
  sheet('نسخة احتياطية', `<p class="note" style="margin:0 0 10px">لو الملف ما نزلش، انسخ النص ده واحفظه في أي مكان (رسالة لنفسك أو ملاحظات).</p>
    <div class="fld"><textarea class="mono" readonly id="bx">${esc(txt)}</textarea></div><button class="btn pri wide" id="cp">${ic('copy')} انسخ</button>`, b => {
    b.querySelector('#cp').onclick = async () => { try { await navigator.clipboard.writeText(txt); toast('اتنسخ'); } catch (e) { b.querySelector('#bx').select(); toast('حدد النص وانسخه'); } };
  });
}
function exportCSV() {
  const rows = [['التاريخ', 'النوع', 'القسم', 'الوصف', 'المبلغ']].concat([...live()].sort((a, b) => a.ts - b.ts).map(e => [new Date(e.ts).toLocaleString('en-GB'), e.type === 'income' ? 'دخل' : e.type === 'adjust' ? 'ظبط' : 'مصروف', e.type === 'adjust' ? 'ظبط رصيد' : CAT(e.cat).name, e.note, signed(e)]));
  const csv = '\ufeff' + rows.map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n');
  download(`fakka-${ym(new Date())}.csv`, csv, 'text/csv');
  sheet('تصدير CSV', `<p class="note" style="margin:0 0 10px">لو الملف ما نزلش، انسخ النص وحطه في ملف .csv</p><div class="fld"><textarea class="mono" readonly>${esc(csv)}</textarea></div><button class="btn pri wide" id="cp">${ic('copy')} انسخ</button>`, b => b.querySelector('#cp').onclick = async () => { try { await navigator.clipboard.writeText(csv); toast('اتنسخ'); } catch (e) { toast('حدد النص وانسخه'); } });
}
function importData() {
  sheet('رجّع من نسخة', `<label class="fld"><span>اختار ملف النسخة</span><input type="file" id="iF" accept=".json,application/json"></label>
    <label class="fld"><span>أو الزق النص</span><textarea class="mono" id="iT" placeholder="{...}"></textarea></label>
    <p class="note" style="margin:0 0 12px">البيانات الحالية هتتبدل باللي في النسخة.</p><button class="btn pri wide" id="iOk">${ic('upload')} رجّع</button>`, b => {
    b.querySelector('#iF').onchange = async e => { const f = e.target.files[0]; if (f) b.querySelector('#iT').value = await f.text(); };
    b.querySelector('#iOk').onclick = () => {
      try { const d = JSON.parse(b.querySelector('#iT').value); if (!d || !Array.isArray(d.entries)) throw 0; S = Object.assign(fresh(), d); S.settings = Object.assign(fresh().settings, d.settings || {}); save(); closeSheet(); renderLog(); refreshAll(); toast('رجعت كل حاجة'); }
      catch (e) { toast('النص ده مش نسخة من فكّة'); }
    };
  });
}
function wipe() {
  sheet('امسح كل حاجة؟', `<p>هيتمسح الرصيد والعمليات والجمعيات والاشتراكات من الجهاز ده. مفيش رجوع غير لو عندك نسخة احتياطية.</p><div class="btns"><button class="btn" id="wN" style="flex:1">لا</button><button class="btn dan" id="wY" style="flex:1">${ic('trash')} امسح</button></div>`, b => {
    b.querySelector('#wN').onclick = closeSheet;
    b.querySelector('#wY').onclick = () => { const n = S.name; S = fresh(); S.name = n; save(); closeSheet(); boot(); toast('اتمسح'); };
  });
}

/* ---------- عام ---------- */
let tt;
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => el.classList.remove('on'), 2000); }
function greet() {
  const h = new Date().getHours();
  $('#hi').textContent = `${h < 12 ? 'صباح الخير' : h < 18 ? 'أهلاً' : 'مساء الخير'}${S.name ? ' يا ' + S.name : ''}`;
  const c = cycle();
  $('#hiSub').textContent = S.start ? `فاضل ${c.left} يوم على يوم القبض` : 'دفترك الشخصي';
}
function refresh(anim) {
  const b = balance();
  if (anim || shownBal === null) { if (anim && shownBal !== null) countTo(shownBal, b); else { $('#pillAmt').textContent = NF.format(Math.round(b)); shownBal = b; } }
  $('#pill').classList.toggle('neg', b < 0);
  greet(); applyHide();
  if (view === 'dash') renderDash(); if (view === 'fixed') renderFixed();
}
function refreshAll(withLog) { if (withLog) renderLog(); else renderLog(); refresh(); if (view === 'set') renderSet(); renderChips(); }
document.addEventListener('visibilitychange', () => { if (!document.hidden) { scheduleReminders(); if (PW && $('#sheet').classList.contains('on') && powerSheet.redraw) powerState().then(() => powerSheet.redraw()); const n = S.entries.length; autoLog(); if (S.entries.length !== n) { save(); refreshAll(); } greet(); } });

/* ---------- التذكير: إشعارات على الموبايل نفسه، من غير سيرفر ---------- */
const LN = NATIVE ? window.Capacitor?.Plugins?.LocalNotifications : null;
const RID = 7000, RMAX = 42; // أرقام الإشعارات بتاعتنا عشان نلغيها ونعيدها كل مرة
const QUIET = { '23-9': 'من 11 بالليل لـ 9 الصبح', '0-8': 'من 12 بالليل لـ 8 الصبح', '22-10': 'من 10 بالليل لـ 10 الصبح', '1-7': 'من 1 بالليل لـ 7 الصبح' };
let notifPerm = null, power = null;
const PW = NATIVE ? window.Capacitor?.Plugins?.FakkaPower : null;
async function powerState() { if (!PW) return null; try { power = await PW.status(); } catch (e) { power = null; } return power; }
// بعد إذن الإشعارات: نطلب نعدّي من توفير البطارية، وعلى شاومي نفتح التشغيل التلقائي، عشان التذكير ما يتأخرش
async function powerSheet(auto) {
  const st = await powerState(); if (!st) return;
  if (auto && st.ignoring && !st.xiaomi) return;
  S.settings.powerAsked = true; save();
  const draw = b => {
    b.innerHTML = `<p class="note" style="margin:0 0 14px">أندرويد ساعات بيوقف الأبليكيشنز عشان يوفّر البطارية، فالتذكير ممكن يتأخر. ${power.xiaomi ? 'خطوتين صغيرين' : 'خطوة صغيرة'} وهيوصل في ميعاده.</p>
      <div class="card set">
        <div class="li"><span class="k">1. شغّلها في الخلفية<small>${power.ignoring ? 'تمام، اتظبطت' : 'هيطلعلك سؤال، اختار «السماح»'}</small></span>${power.ignoring ? `<span class="okb">${ic('check')}</span>` : `<button class="btn pri" id="pwB">اسمح</button>`}</div>
        ${power.xiaomi ? `<div class="li"><span class="k">2. التشغيل التلقائي<small>هتفتح صفحة شاومي، فعّل «فكّة» وارجع</small></span><button class="btn" id="pwA">افتحها</button></div>` : ''}
      </div>
      <button class="btn wide" id="pwX" style="margin-top:12px">خلاص</button>`;
    b.querySelector('#pwB')?.addEventListener('click', () => PW.requestIgnore());
    b.querySelector('#pwA')?.addEventListener('click', () => { S.settings.autostartOpened = true; save(); PW.openAutostart(); });
    b.querySelector('#pwX').onclick = () => { closeSheet(); if (view === 'set') renderSet(); };
  };
  sheet('خلّي التذكير يوصل في ميعاده', '', b => { draw(b); powerSheet.redraw = () => draw(b); });
  onClose = () => { powerSheet.redraw = null; };
}
function remindTimes(now = new Date()) {
  const r = S.settings.remind, [qs, qe] = r.quiet.split('-').map(Number), out = [];
  const isQuiet = d => { const h = d.getHours() + d.getMinutes() / 60; return qs > qe ? (h >= qs || h < qe) : (h >= qs && h < qe); };
  let t = new Date(+now + r.every * 36e5);
  while (out.length < RMAX && t - now < 7 * 864e5) {
    let morning = false;
    if (isQuiet(t)) {
      // نأجل لأول الصبح، بعد ساعات الهدوء
      const m = new Date(t); m.setHours(qe, 0, 0, 0); if (m <= t) m.setDate(m.getDate() + 1);
      t = m; morning = true;
    }
    const next = new Date(+t + r.every * 36e5);
    out.push({ d: t, morning, last: isQuiet(next) });
    t = next;
  }
  return out;
}
function remindText(x, i) {
  const nm = S.name ? ` يا ${S.name}` : '';
  if (x.morning) return { title: `صباح الخير${nm}`, body: 'لو صرفت حاجة بدري أو نسيت حاجة امبارح، سجّلها دلوقتي في ثانية.' };
  if (x.last) return { title: 'قبل ما اليوم يخلص', body: 'سجّلت كل اللي صرفته واللي دخلك النهارده؟ اكتبه أو قوله بصوتك.' };
  const list = [
    { title: `صرفت حاجة من شوية${nm}؟`, body: 'اكتبها زي ما بتكلم صاحبك: «مواصلات 20 وقهوة 35».' },
    { title: 'فيه فلوس دخلت أو خرجت؟', body: 'سجّلها دلوقتي عشان تعرف باقي معاك كام بالظبط.' },
    { title: 'ثانية واحدة من وقتك', body: 'افتح فكّة وقول اللي صرفته بصوتك، وأنا أوزعه.' },
    { title: 'الفكّة بتجري', body: 'المصاريف الصغيرة هي اللي بتخلّص الشهر. سجّلها أول بأول.' }
  ];
  return list[i % list.length];
}
async function notifState() {
  if (!LN) return 'none';
  try { notifPerm = (await LN.checkPermissions()).display; } catch (e) { notifPerm = 'denied'; }
  return notifPerm;
}
async function scheduleReminders() {
  if (!LN) return;
  try {
    const pend = (await LN.getPending()).notifications.filter(n => n.id >= RID && n.id < RID + 100);
    if (pend.length) await LN.cancel({ notifications: pend.map(n => ({ id: n.id })) });
    if (!S.settings.remind.on || !S.start || (await notifState()) !== 'granted') return;
    await LN.createChannel({ id: 'remind', name: 'تذكير التسجيل', description: 'يفكّرك تسجّل مصاريفك', importance: 3, visibility: 0 }).catch(() => {});
    const times = remindTimes();
    await LN.schedule({ notifications: times.map((x, i) => Object.assign({ id: RID + i, channelId: 'remind', schedule: { at: x.d, allowWhileIdle: true }, extra: { go: 'chat' } }, remindText(x, i))) });
  } catch (e) {}
}
async function askNotif(fromSettings) {
  if (!LN) return;
  let st = await notifState();
  if (st !== 'granted' && st !== 'denied') { try { st = (await LN.requestPermissions()).display; } catch (e) {} }
  notifPerm = st;
  if (st === 'granted') {
    S.settings.remind.on = true; save(); scheduleReminders();
    if (fromSettings) toast(`تمام، هفكّرك كل ${S.settings.remind.every} ساعات`);
    if (!S.settings.powerAsked) setTimeout(() => powerSheet(true), 700);
  } else if (fromSettings) { toast('الإشعارات مقفولة، هفتحلك إعدادات فكّة تفعّلها'); PW?.openAppSettings(); }
  if (view === 'set') renderSet();
}
if (LN) {
  LN.addListener('localNotificationActionPerformed', () => { closeSheet(); go('chat'); setTimeout(() => inp.focus(), 400); });
}
function remindHTML() {
  const r = S.settings.remind;
  if (!NATIVE) return `<div class="li"><span class="k">فكّرني أسجّل<small>التذكير بيشتغل في أبليكيشن الأندرويد بس</small></span></div>`;
  const off = notifPerm === 'denied';
  return `<label><span class="k">فكّرني أسجّل<small>${off ? 'الإشعارات مقفولة من إعدادات الموبايل، افتحها لفكّة' : 'إشعار يفكّرك تسجّل اللي صرفته أو اللي دخلك'}</small></span><input type="checkbox" class="sw" id="sRem" ${r.on && !off ? 'checked' : ''}></label>
    ${r.on && !off ? `<label><span class="k">كل قد إيه</span><select id="sRemE" class="sel">${[2, 3, 4, 6, 8].map(h => `<option value="${h}" ${r.every === h ? 'selected' : ''}>كل ${h} ساعات</option>`).join('')}</select></label>
    <label><span class="k">ما تبعتش<small>في الوقت ده مفيش إشعارات</small></span><select id="sRemQ" class="sel">${Object.entries(QUIET).map(([k, v]) => `<option value="${k}" ${r.quiet === k ? 'selected' : ''}>${v}</option>`).join('')}</select></label>
    ${PW ? `<div class="li"><span class="k">يوصل في ميعاده<small>${power?.ignoring ? 'شغّال في الخلفية' : 'اسمح لفكّة تشتغل في الخلفية عشان التذكير ما يتأخرش'}</small></span><button class="btn" id="sPow">${power?.ignoring ? 'راجع' : 'ظبّط'}</button></div>` : ''}` : ''}
    ${off && PW ? `<div class="li"><span class="k">فعّل الإشعارات<small>هتفتح صفحة فكّة في إعدادات الموبايل</small></span><button class="btn" id="sNot">افتح</button></div>` : ''}`;
}

const REP = window.FakkaReports({ live, CAT, catIco, cycle, dayStart, MONTHS, DAYS, NF, esc, money, ic, sheet, toast, S: () => S });
function boot() {
  if (!S.msgs.length) {
    botSay({ html: `أهلاً${S.name ? ' يا ' + esc(S.name) : ''}، أنا <b>فكّة</b>، دفتر فلوسك.\n\nإنت بتكتب أو بتقول اللي صرفته بالمصري، وأنا بوزعه على الأقسام وأقولك باقي معاك كام. كله على موبايلك، مفيش حساب ولا سيرفر.\n\n${S.name ? 'نبدأ: معاك كام فلوس دلوقتي؟ اكتب الرقم بس.' : 'نبدأ: اسمك إيه؟'}` });
  }
  autoLog(); save();
  shownBal = null; renderLog(); refresh(); renderChips(); grow(); go(view);
  if (!canStore) setTimeout(() => toast('المتصفح هنا مش سامح بالحفظ'), 800);
  // اللي كانوا مستخدمين قبل التذكير: نسألهم مرة واحدة
  if (LN && S.start && !S.settings.remindAsked) setTimeout(() => { S.settings.remindAsked = true; push(botSay({ text: `جديد في فكّة: هفكّرك كل ${S.settings.remind.every} ساعات تسجّل اللي صرفته أو اللي دخلك، ومفيش إشعارات من 11 بالليل لـ 9 الصبح. وافق على الإشعارات لو حابب، وتقدر تغيّر ده أو تقفله من الإعدادات.` })); askNotif(); }, 1800);
  else scheduleReminders();
}
boot();

/* PWA: يشتغل من غير نت ويتثبت على الشاشة الرئيسية */
try { if (!NATIVE && 'serviceWorker' in navigator && location.protocol === 'https:' && !/claude|claudeusercontent/.test(location.host)) navigator.serviceWorker.register('sw.js').catch(() => {}); } catch (e) {}

/* نسخة جديدة؟ بيقرا رقم النسخة بس من الموقع، ومفيش أي بيانات بتطلع */
const SITE = 'https://mo-elmoghazy-1.github.io/2moro-site/fakka/';
var newer = null;
async function checkUpdate() {
  if (!NATIVE || !navigator.onLine) return;
  try {
    const r = await fetch(SITE + 'version.json?t=' + Date.now(), { cache: 'no-store' });
    const v = await r.json();
    if (+v.build > (window.FAKKA_BUILD || 0) && /^[a-z0-9.-]+\.apk$/i.test(v.apk || '')) {
      newer = { build: +v.build, url: SITE + v.apk };
      if (view === 'dash') renderDash(); if (view === 'set') renderSet();
      toast('فيه نسخة جديدة من فكّة، هتلاقيها في الإعدادات');
    }
  } catch (e) {}
}
function updHTML() { return newer ? `<button class="upd" id="updBtn">${ic('download')}<span class="sp"><b>فيه نسخة جديدة من فكّة</b><small>نزّلها وثبّتها فوق القديمة، بياناتك مش هتتمسح</small></span></button>` : ''; }
document.addEventListener('click', e => { if (e.target.closest('#updBtn') && newer) location.href = newer.url; });
setTimeout(checkUpdate, 2500);

/* أندرويد: زرار الرجوع ولون شريط الحالة */
if (NATIVE) {
  const A = window.Capacitor.Plugins.App, SB = window.Capacitor.Plugins.StatusBar;
  A?.addListener('backButton', () => {
    if (listening) return stopVoice();
    if ($('#sheet').classList.contains('on')) return closeSheet();
    if (view !== 'chat') return go('chat');
    A.exitApp();
  });
  const paint = () => { const d = matchMedia('(prefers-color-scheme: dark)').matches; try { SB?.setBackgroundColor({ color: d ? '#0D0E10' : '#EEEDE8' }); SB?.setStyle({ style: d ? 'DARK' : 'LIGHT' }); } catch (e) {} };
  paint(); matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', paint);
}
}
