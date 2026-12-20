/* فكّة — التقارير: النهارده، الأسبوع، الشهر. بتترسم في الأبليكيشن وكصورة تتشارك. */
window.FakkaReports = function (ctx) {
  const { live, CAT, catIco, cycle, dayStart, MONTHS, DAYS, NF, esc, money, ic, sheet, toast, S } = ctx;
  const day = 864e5;
  const pct = r => r > 0 && r < .005 ? '<1%' : Math.round(r * 100) + '%';

  function range(kind) {
    const t0 = dayStart(Date.now());
    if (kind === 'today') return { a: t0, b: new Date(+t0 + day), pa: new Date(+t0 - day), pb: t0, title: 'ملخص النهارده', prevName: 'امبارح' };
    if (kind === 'week') return { a: new Date(+t0 - 6 * day), b: new Date(+t0 + day), pa: new Date(+t0 - 13 * day), pb: new Date(+t0 - 6 * day), title: 'تقرير الأسبوع', prevName: 'الأسبوع اللي قبله' };
    const c = cycle(), pc = cycle(new Date(+c.s - day));
    return { a: c.s, b: new Date(Math.min(+c.e, +t0 + day)), full: c.e, pa: pc.s, pb: c.s, title: 'تقرير الشهر', prevName: 'الشهر اللي فات' };
  }
  const fmtD = d => `${d.getDate()} ${MONTHS[d.getMonth()]}`;

  function stats(kind) {
    const r = range(kind), es = live().filter(e => e.ts >= +r.a && e.ts < +r.b);
    const ex = es.filter(e => e.type === 'expense'), inc = es.filter(e => e.type === 'income');
    const spent = ex.reduce((x, e) => x + e.amount, 0), income = inc.reduce((x, e) => x + e.amount, 0);
    const prev = live().filter(e => e.type === 'expense' && e.ts >= +r.pa && e.ts < +r.pb).reduce((x, e) => x + e.amount, 0);
    const by = {}; ex.forEach(e => by[e.cat] = (by[e.cat] || 0) + e.amount);
    const cats = Object.entries(by).sort((x, y) => y[1] - x[1]).map(([id, v]) => ({ id, v, c: CAT(id), p: spent ? v / spent : 0 }));
    const days = [];
    for (let d = new Date(r.a); d < r.b; d = new Date(+d + day)) days.push({ d, v: ex.filter(e => e.ts >= +d && e.ts < +d + day).reduce((x, e) => x + e.amount, 0) });
    const nDays = Math.max(1, days.length), top = [...ex].sort((x, y) => y.amount - x.amount).slice(0, kind === 'today' ? 50 : 5);
    const busiest = days.reduce((m, d) => d.v > (m?.v || 0) ? d : m, null);
    const change = prev ? (spent - prev) / prev : null;
    const to = new Date(+r.b - day);
    const sub = kind === 'today' ? `${DAYS[r.a.getDay()]} ${fmtD(r.a)}` : `من ${fmtD(r.a)} لـ ${fmtD(to)}`;
    let tip = '';
    if (!ex.length) tip = kind === 'today' ? 'لسه ما صرفتش حاجة النهارده.' : 'مفيش مصاريف متسجلة في الفترة دي.';
    else {
      const parts = [];
      if (cats[0]) parts.push(`أكتر حاجة رايح عليها فلوسك ${cats[0].c.name} بنسبة ${Math.round(cats[0].p * 100)}%.`);
      if (change !== null) parts.push(Math.abs(change) < .03 ? `صرفت قريب من ${r.prevName}.` : `صرفت ${change < 0 ? 'أقل' : 'أكتر'} من ${r.prevName} بـ ${Math.round(Math.abs(change) * 100)}%.`);
      if (kind !== 'today' && busiest?.v) parts.push(`أكتر يوم صرفت فيه ${DAYS[busiest.d.getDay()]} ${fmtD(busiest.d)}.`);
      tip = parts.join(' ');
    }
    return { kind, ...r, sub, ex, spent, income, net: income - spent, prev, change, cats, days, avg: spent / nDays, top, busiest, tip, count: ex.length };
  }

  /* ---------- النسخة اللي جوه الأبليكيشن ---------- */
  function html(R) {
    const mx = Math.max(1, ...R.days.map(d => d.v));
    const chg = R.change === null ? '' : `<span class="rchg ${R.change > 0 ? 'up' : 'down'}">${R.change > 0 ? '▲' : '▼'} ${Math.round(Math.abs(R.change) * 100)}% عن ${R.prevName}</span>`;
    return `<div class="rep">
      <div class="rhero"><svg class="rwave" viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true"><path d="M0 30 Q 50 10 100 30 T 200 30 T 300 30 T 400 30 V60 H0Z" fill="var(--lime2)"/><path d="M0 38 Q 50 18 100 38 T 200 38 T 300 38 T 400 38 V60 H0Z" fill="var(--lime)"/></svg>
        <small>${esc(R.sub)}</small><div class="rtot">${money(R.spent)}<em>جنيه</em></div>${chg}
        <div class="rgrid"><div><small>عدد المصاريف</small><b>${R.count}</b></div><div><small>${R.kind === 'today' ? 'دخلك النهارده' : 'دخلك'}</small><b>${money(R.income)}</b></div>${R.kind !== 'today' ? `<div><small>متوسط اليوم</small><b>${money(Math.round(R.avg))}</b></div>` : ''}</div>
      </div>
      ${R.tip ? `<p class="rtip">${esc(R.tip)}</p>` : ''}
      ${R.kind !== 'today' && R.spent ? `<h3>كل يوم صرفت قد إيه</h3><div class="card"><div class="spark rsp">${R.days.map(d => `<div><i class="${d.v ? 'has' : ''} ${d === R.busiest ? 't' : ''}" data-h="${d.v / mx * 100}"></i><small>${R.days.length <= 7 ? DAYS[d.d.getDay()].replace('ال', '') : (d.d.getDate() % 5 === 0 || d.d.getDate() === 1 ? d.d.getDate() : '')}</small></div>`).join('')}</div></div>` : ''}
      ${R.cats.length ? `<h3>على إيه</h3><div class="card cats">${R.cats.map(x => `<div class="crow"><span class="ico" style="background:${x.c.color}">${ic(x.c.icon)}</span><span><span class="nm">${esc(x.c.name)} <em>${pct(x.p)}</em></span><span class="bar"><i data-w="${x.v / R.cats[0].v * 100}" style="background:${x.c.color}"></i></span></span><span class="v">${money(x.v)}</span></div>`).join('')}</div>` : ''}
      ${R.top.length ? `<h3>${R.kind === 'today' ? 'صرفت في إيه' : 'أكبر 5 مصاريف'}</h3><div class="card list" style="padding:4px 12px">${R.top.map(e => `<div class="row"><span class="ico" style="background:${CAT(e.cat).color}">${ic(catIco(e.cat))}</span><span class="t"><b>${esc(e.note)}</b><small>${esc(CAT(e.cat).name)}${R.kind === 'today' ? '' : ' · ' + fmtD(new Date(e.ts))}</small></span><span class="a">${money(-e.amount, true)}</span></div>`).join('')}</div>` : ''}
      <div class="btns" style="margin-top:16px"><button class="btn pri" id="rShare" style="flex:1">${ic('share')} شارك التقرير صورة</button></div>
      <p class="note" style="text-align:center">فكّة · Powered by Mohamed Elmoghazy</p>
    </div>`;
  }

  /* ---------- الصورة ---------- */
  function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
  async function draw(R) {
    try { await document.fonts.ready; } catch (e) {}
    const W = 1080, P = 72, F = '"Readex Pro", sans-serif';
    const showDays = R.kind !== 'today' && R.spent, nCats = Math.min(8, R.cats.length), nTop = Math.min(R.kind === 'today' ? 10 : 5, R.top.length);
    const H = 4200;
    const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
    const c = cv.getContext('2d');
    const t = (s, x, y, size, color, w = 400, align = 'right', dir = 'rtl') => { c.font = `${w} ${size}px ${F}`; c.fillStyle = color; c.textAlign = align; c.direction = dir; c.fillText(s, x, y); };
    const n = v => NF.format(Math.round(v));
    c.fillStyle = '#EEEDE8'; c.fillRect(0, 0, W, H);
    // الجزء الغامق فوق
    c.fillStyle = '#121316'; c.fillRect(0, 0, W, 700);
    for (const [y0, col] of [[600, '#9CCB1F'], [628, '#C6F24E']]) { c.beginPath(); c.moveTo(0, 700); for (let x = 0; x <= W; x += 8) c.lineTo(x, y0 + 22 * Math.sin(x / W * Math.PI * 4)); c.lineTo(W, 700); c.closePath(); c.fillStyle = col; c.fill(); }
    c.fillStyle = '#EEEDE8'; c.fillRect(0, 700, W, 2);
    // الشعار
    rr(c, W - P - 64, P, 64, 64, 18); c.fillStyle = '#1E2124'; c.fill();
    c.beginPath(); c.arc(W - P - 32, P + 32, 14, 0, 7); c.fillStyle = '#C6F24E'; c.fill();
    t('فكّة', W - P - 88, P + 44, 38, '#F4F4F0', 600);
    t(R.title, W - P, P + 170, 64, '#F4F4F0', 600);
    t(R.sub, W - P, P + 228, 32, '#B8BAB3');
    t('صرفت', W - P, P + 320, 30, '#B8BAB3');
    t(n(R.spent), W - P, P + 440, 132, '#F4F4F0', 600, 'right', 'ltr');
    c.font = `600 132px ${F}`; const tw = c.measureText(n(R.spent)).width;
    t('جنيه', W - P - tw - 24, P + 440, 34, '#B8BAB3');
    if (R.change !== null) {
      const s = `${R.change > 0 ? '▲' : '▼'} ${Math.round(Math.abs(R.change) * 100)}% عن ${R.prevName}`;
      c.font = `500 28px ${F}`; const w = c.measureText(s).width + 44;
      rr(c, W - P - w, P + 476, w, 56, 28); c.fillStyle = R.change > 0 ? '#3A1E1A' : '#22300A'; c.fill();
      t(s, W - P - 22, P + 514, 28, R.change > 0 ? '#FFB4A6' : '#C6F24E', 500);
    }
    // مربعات صغيرة
    const boxes = [['عدد المصاريف', String(R.count)], [R.kind === 'today' ? 'دخلك النهارده' : 'دخلك', n(R.income)]].concat(R.kind !== 'today' ? [['متوسط اليوم', n(R.avg)]] : []);
    let y = 760;
    const bw = (W - 2 * P - (boxes.length - 1) * 20) / boxes.length;
    boxes.forEach((b, i) => { const x = W - P - (i + 1) * bw - i * 20; rr(c, x, y - 40, bw, 150, 28); c.fillStyle = '#FFFFFF'; c.fill(); t(b[0], x + bw - 28, y + 12, 26, '#5E6168'); t(b[1], x + bw - 28, y + 74, 44, '#121316', 600, 'right', 'ltr'); });
    y += 150;
    // الخلاصة
    if (R.tip) {
      c.font = `400 30px ${F}`; const words = R.tip.split(' '), lines = []; let ln = '';
      words.forEach(w => { const tt = ln ? ln + ' ' + w : w; if (c.measureText(tt).width > W - 2 * P - 40) { lines.push(ln); ln = w; } else ln = tt; }); if (ln) lines.push(ln);
      lines.slice(0, 3).forEach((l, i) => t(l, W - P - 8, y + 30 + i * 44, 30, '#121316'));
      y += 150;
    }
    const head = s => { t(s, W - P, y + 20, 36, '#121316', 600); y += 64; };
    if (showDays) {
      head('كل يوم صرفت قد إيه');
      rr(c, P, y, W - 2 * P, 330, 32); c.fillStyle = '#FFFFFF'; c.fill();
      const mx = Math.max(1, ...R.days.map(d => d.v)), cnt = R.days.length, gap = cnt > 10 ? 6 : 18, bwid = (W - 2 * P - 64 - gap * (cnt - 1)) / cnt;
      R.days.forEach((d, i) => {
        const x = W - P - 32 - (i + 1) * bwid - i * gap, h = Math.max(6, d.v / mx * 220);
        rr(c, x, y + 260 - h, bwid, h, Math.min(10, bwid / 2)); c.fillStyle = d === R.busiest ? '#9CCB1F' : d.v ? '#121316' : '#E8E6E0'; c.fill();
        if (cnt <= 7) t(DAYS[d.d.getDay()].replace('ال', ''), x + bwid / 2, y + 304, 24, '#5E6168', 400, 'center');
        else if (d.d.getDate() % 5 === 0 || d.d.getDate() === 1) t(String(d.d.getDate()), x + bwid / 2, y + 304, 22, '#5E6168', 400, 'center', 'ltr');
      });
      y += 370;
    }
    if (nCats) {
      head('على إيه');
      const ch = 60 + nCats * 92; rr(c, P, y, W - 2 * P, ch, 32); c.fillStyle = '#FFFFFF'; c.fill();
      R.cats.slice(0, nCats).forEach((x, i) => {
        const yy = y + 40 + i * 92;
        c.beginPath(); c.arc(W - P - 64, yy + 30, 26, 0, 7); c.fillStyle = x.c.color; c.fill();
        t(x.c.name, W - P - 110, yy + 26, 30, '#121316', 500);
        t(pct(x.p), W - P - 110 - 10 - (c.measureText(x.c.name).width + 14), yy + 26, 24, '#5E6168', 400, 'right', 'ltr');
        t(n(x.v), P + 36, yy + 26, 32, '#121316', 600, 'left', 'ltr');
        const bwMax = W - 2 * P - 186; rr(c, W - P - 110 - bwMax, yy + 44, bwMax, 12, 6); c.fillStyle = '#F0EEE8'; c.fill();
        const bl = Math.max(12, bwMax * x.v / R.cats[0].v); rr(c, W - P - 110 - bl, yy + 44, bl, 12, 6); c.fillStyle = x.c.color; c.fill();
      });
      y += ch + 40;
    }
    if (nTop) {
      head(R.kind === 'today' ? 'صرفت في إيه' : 'أكبر المصاريف');
      const ch = 40 + nTop * 96; rr(c, P, y, W - 2 * P, ch, 32); c.fillStyle = '#FFFFFF'; c.fill();
      R.top.slice(0, nTop).forEach((e, i) => {
        const yy = y + 30 + i * 96, cc = CAT(e.cat);
        if (i) { c.fillStyle = '#EEEDE8'; c.fillRect(P + 32, yy - 8, W - 2 * P - 64, 2); }
        c.beginPath(); c.arc(W - P - 64, yy + 40, 24, 0, 7); c.fillStyle = cc.color; c.fill();
        let nm = e.note; c.font = `500 30px ${F}`; while (c.measureText(nm).width > 520 && nm.length > 3) nm = nm.slice(0, -2);
        t(nm === e.note ? nm : nm + '…', W - P - 108, yy + 36, 30, '#121316', 500);
        t(cc.name + (R.kind === 'today' ? '' : ' · ' + fmtD(new Date(e.ts))), W - P - 108, yy + 72, 22, '#5E6168');
        t('−' + n(e.amount), P + 36, yy + 52, 32, '#121316', 600, 'left', 'ltr');
      });
      y += ch + 40;
    }
    y += 30;
    t('فكّة · دفتر فلوسك', W / 2, y + 20, 24, '#8A8F98', 400, 'center');
    t('Powered by Mohamed Elmoghazy', W / 2, y + 62, 26, '#5E6168', 500, 'center', 'ltr');
    const out = document.createElement('canvas'); out.width = W; out.height = Math.min(H, y + 120);
    out.getContext('2d').drawImage(cv, 0, 0);
    return out;
  }

  async function share(R) {
    const cv = await draw(R), url = cv.toDataURL('image/png'), b64 = url.split(',')[1];
    const name = `fakka-${R.kind}-${Date.now()}.png`;
    const Cap = window.Capacitor?.Plugins;
    if (window.Capacitor?.isNativePlatform?.() && Cap?.Filesystem && Cap?.Share) {
      try {
        const f = await Cap.Filesystem.writeFile({ path: name, data: b64, directory: 'CACHE' });
        await Cap.Share.share({ title: R.title, files: [f.uri], dialogTitle: 'شارك التقرير' });
      } catch (e) { if (!/cancel/i.test(String(e?.message))) toast('مقدرتش أشارك الصورة'); }
      return;
    }
    try {
      const blob = await (await fetch(url)).blob(), file = new File([blob], name, { type: 'image/png' });
      if (navigator.canShare?.({ files: [file] })) return await navigator.share({ files: [file], title: R.title });
    } catch (e) { if (e?.name === 'AbortError') return; }
    try { const a = document.createElement('a'); a.href = url; a.download = name; document.body.append(a); a.click(); a.remove(); } catch (e) {}
    sheet('الصورة', `<p class="note" style="margin:0 0 10px">دوس على الصورة مطولاً واحفظها أو ابعتها.</p><img src="${url}" alt="${esc(R.title)}" style="width:100%;border-radius:18px">`);
  }

  function open(kind) {
    const R = stats(kind);
    sheet(R.title, html(R), b => {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        b.querySelectorAll('[data-w]').forEach(i => i.style.width = i.dataset.w + '%');
        b.querySelectorAll('[data-h]').forEach(i => i.style.height = Math.max(4, i.dataset.h) + '%');
      }));
      b.querySelector('#rShare').onclick = async ev => { const btn = ev.currentTarget; btn.disabled = true; try { await share(R); } finally { btn.disabled = false; } };
    });
  }
  return { open, stats, draw };
};
