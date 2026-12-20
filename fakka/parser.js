/* فكّة — قارئ الرسايل بالمصري. بيشتغل على الجهاز بالكامل، مفيش أي حاجة بتتبعت برّه. */
(function (root) {
  'use strict';

  const CATS = [
    { id: 'food', name: 'أكل وشرب', color: '#FF8A3D', icon: 'food',
      kw: 'حاجه_ساقعه ساقعه فشار سحلب كابتشينو لاتيه موكا ازازه_ميه ازازه_مياه ميه_معدنيه وجبه وجبات اكله سحور فطار_رمضان كوباية قهوتي اتغديت اتعشيت فطرت شربت كلت اكلت اتسحرت سحور فطار_رمضان عشوه مكدونالدز بابا_جونز هرفي كوكو اكل أكل فطار فطور غدا غداء عشا عشاء قهوه كافيه كوفي نسكافيه شاي عصير كشري فول طعميه فلافل شاورما بيتزا برجر بيرجر ماك ماكدونالدز كنتاكي kfc طلبات talabat مطعم سندوتش سندوتشات ساندويتش حلويات حلو ايس ايسكريم بسبوسه كنافه مياه بيبسي كوكاكولا كانز سناكس شيبسي بسكوت دونتس كرواسون كبده حواوشي فطير مشويات كريب سوشي ستاربكس starbucks costa كوستا مشروب مشروبات زبادي باتيه مياه ميه' },
    { id: 'grocery', name: 'بقالة وسوبرماركت', color: '#E5B800', icon: 'cart',
      kw: 'اشتريت_خضار جبت_خضار سوبرماركت ماركت بقاله خضار خضروات فاكهه لحمه لحوم فراخ سمك عيش رز ارز مكرونه كارفور carrefour هايبر سبينيس تموين جبنه لبن بيض زيت سكر منظفات صابون شامبو معجون بقالات خزين طماطم بطاطس بصل خيار ليمون جزر كوسه باذنجان موز برتقال تفاح' },
    { id: 'transport', name: 'مواصلات', color: '#3E8BFF', icon: 'bus',
      kw: 'ركبت وصلني مشوار مشاوير اوبرين بلت مواصلات مواصله اوبر uber كريم careem ديدي didi اندرايف indrive تاكسي توكتوك تكتك ميكروباص مشروع اتوبيس باص مترو قطر قطار بنزين سولار ركنه جراج سكوتر عربيه موتوسيكل سواق' },
    { id: 'subs', name: 'اشتراكات', color: '#9B6BFF', icon: 'repeat',
      kw: 'اشتراك اشتراكات نتفليكس netflix شاهد spotify سبوتيفاي انغامي anghami يوتيوب youtube بريميوم premium chatgpt claude كلود gpt جيم gym watchit icloud اي كلاود جوجل ون canva كانفا' },
    { id: 'phone', name: 'موبايل ونت', color: '#00B3A4', icon: 'wifi',
      kw: 'شحنت فاتوره_الموبايل رصيد شحن كارت فودافون vodafone اورنج orange اتصالات وي we نت انترنت باقه باقات راوتر فكه_شحن' },
    { id: 'gameya', name: 'جمعيات', color: '#2FBF71', icon: 'circle',
      kw: 'جمعيه جمعيات قسط_جمعيه' },
    { id: 'bills', name: 'بيت وفواتير', color: '#7C8798', icon: 'home',
      kw: 'كهربا كهرباء غاز ايجار فاتوره فواتير نور صيانه سباك كهربائي نجار بواب زباله عداد' },
    { id: 'study', name: 'دراسة وكورسات', color: '#FF5C8A', icon: 'book',
      kw: 'اشتركت_في_كورس محاضره كورس كورسات كتاب كتب ملازم ملزمه جامعه كليه مصاريف_دراسيه كورسيرا coursera udemy يوديمي دروس درس سنتر طباعه تصوير مذكرات مذكره امتحان شيت شيتات ادوات كشكول اقلام قلم كراسه' },
    { id: 'health', name: 'صحة', color: '#FF4D4D', icon: 'heart',
      kw: 'كشفت دكتور دكتوره دوا دواء ادويه صيدليه كشف تحاليل تحليل اسنان مستشفي اشعه علاج نضاره عدسات' },
    { id: 'style', name: 'لبس وعناية', color: '#C77DFF', icon: 'shirt',
      kw: 'حلقت لبس هدوم تيشيرت تيشرت بنطلون جزمه كوتشي شوز هودي جاكيت قميص حلاق حلاقه برفان بارفان كريم_شعر ساعه شنطه شنط شراب_رجالي' },
    { id: 'fun', name: 'خروج وترفيه', color: '#FF7A59', icon: 'ticket',
      kw: 'خرجت اتفسحت قعده كافيه_مع خروجه خروج سينما بلايستيشن بلاي ps ماتش فسحه رحله سفر بولينج العاب لعبه جيمز ستيم steam بادل بلياردو شيشه' },
    { id: 'gifts', name: 'هدايا ومناسبات', color: '#F25CA2', icon: 'gift',
      kw: 'هديه هدايا عيديه فرح نقطه عيد ميلاد بوكيه ورد خطوبه عزومه' },
    { id: 'charity', name: 'صدقة وزكاة', color: '#36C2B4', icon: 'hand',
      kw: 'صدقه زكاه تبرع شحات' },
    { id: 'debt', name: 'سلف وديون', color: '#B08968', icon: 'swap',
      kw: 'سلفت سلفه سلف دين ديون رجعتله رجعتلها' },
    { id: 'work', name: 'شغل ومشاريع', color: '#5B7CFA', icon: 'brief',
      kw: 'دومين domain هوستنج hosting سيرفر server استضافه اعلان اعلانات ممول ads جيت github vps ابلكيشن تطبيق لابتوب لاب ماوس كيبورد شاحن سماعه سماعات' },
    { id: 'other', name: 'تانية', color: '#8A8F98', icon: 'dots', kw: '' }
  ];

  const INCOME_CATS = [
    { id: 'salary', name: 'مرتب', color: '#2FBF71', kw: 'مرتب راتب مرتبي ماهيه' },
    { id: 'freelance', name: 'شغل حر', color: '#3E8BFF', kw: 'فريلانس freelance مستقل upwork شغلانه مشروع_عميل عميل كلاينت client بيعت بعت_سيستم' },
    { id: 'gameya_in', name: 'قبض جمعية', color: '#2FBF71', kw: 'جمعيه' },
    { id: 'gift_in', name: 'هدية ومصروف', color: '#F25CA2', kw: 'عيديه مصروف هديه' },
    { id: 'other_in', name: 'دخل تاني', color: '#8A8F98', kw: '' }
  ];

  const INCOME_VERBS = ['قبضت', 'استلمت', 'جالي', 'جاني', 'جاتلي', 'جالى', 'اتحولي', 'اتحولتلي', 'حولولي', 'حولي', 'كسبت', 'دخلي', 'دخلت_فلوس', 'اخدت', 'خدت', 'لقيت', 'رجعولي', 'رجعلي', 'رجعتلي', 'اتسلفت', 'سلفوني', 'بيعت'];
  // أفعال ممكن تبقى دخل أو مصروف: «خدت 200 من بابا» دخل، «خدت تاكسي ب 60» مصروف
  const SOFT_INCOME = ['اخدت', 'خدت', 'لقيت'];
  const INCOME_NOUNS = ['مرتب', 'راتب', 'ماهيه', 'دخل', 'مكافاه', 'بونص'];
  const FILLER = new Set(['دفعت', 'صرفت', 'اشتريت', 'جبت', 'دفعنا', 'في', 'على', 'علي', 'عل', 'ع', 'ب', 'من', 'ل', 'لل', 'جنيه', 'جنية', 'جنيهات', 'ج', 'جم', 'egp', 'le', 'l.e', 'pound', 'بس', 'كمان', 'النهارده', 'انهارده', 'امبارح', 'اول', 'الصبح', 'بالليل', 'وانا', 'انا', 'حق', 'تمن', 'ثمن', 'يا', 'ده', 'دي', 'دول', 'حاجه', 'حوالي', 'تقريبا', 'و']);

  const AR_DIGITS = { '٠': 0, '١': 1, '٢': 2, '٣': 3, '٤': 4, '٥': 5, '٦': 6, '٧': 7, '٨': 8, '٩': 9, '۰': 0, '۱': 1, '۲': 2, '۳': 3, '۴': 4, '۵': 5, '۶': 6, '۷': 7, '۸': 8, '۹': 9 };

  function norm(s) {
    return String(s || '')
      .replace(/[٠-٩۰-۹]/g, d => AR_DIGITS[d])
      .replace(/[٫]/g, '.').replace(/[٬]/g, ',')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
      .toLowerCase();
  }

  // كلمات الأرقام بالمصري
  const UNITS = { 'واحد': 1, 'واحده': 1, 'اتنين': 2, 'اثنين': 2, 'تلاته': 3, 'ثلاثه': 3, 'تلات': 3, 'تلت': 3, 'اربعه': 4, 'اربع': 4, 'خمسه': 5, 'خمس': 5, 'سته': 6, 'ست': 6, 'سبعه': 7, 'سبع': 7, 'تمانيه': 8, 'تمنيه': 8, 'تسعه': 9, 'تسع': 9, 'عشره': 10, 'عشر': 10,
    'حداشر': 11, 'اتناشر': 12, 'تلتاشر': 13, 'اربعتاشر': 14, 'خمستاشر': 15, 'ستاشر': 16, 'سبعتاشر': 17, 'تمنتاشر': 18, 'تسعتاشر': 19,
    'عشرين': 20, 'تلاتين': 30, 'ثلاثين': 30, 'اربعين': 40, 'خمسين': 50, 'ستين': 60, 'سبعين': 70, 'تمانين': 80, 'ثمانين': 80, 'تسعين': 90 };
  const HUNDREDS = { 'ميه': 100, 'مية': 100, 'ميت': 100, 'مائه': 100, 'ميتين': 200, 'مييتين': 200, 'تلتميه': 300, 'تلاتميه': 300, 'ربعميه': 400, 'اربعميه': 400, 'خمسميه': 500, 'ستميه': 600, 'سبعميه': 700, 'تمنميه': 800, 'تسعميه': 900, 'تلتميت': 300, 'تلاتميت': 300, 'ربعميت': 400, 'خمسميت': 500, 'ستميت': 600, 'سبعميت': 700, 'تمنميت': 800, 'تسعميت': 900, 'ميتين_': 200 };
  const THOUS = { 'الف': 1000, 'الاف': 1000, 'الفين': 2000, 'تلاف': 1000, 'الوف': 1000 };
  const FRACT = { 'نص': 0.5, 'ربع': 0.25 };

  function stripPrefix(w) {
    // يشيل و/ب/ل/ف/ال من أول الكلمة عشان نقارنها بالقاموس
    const out = [w];
    let x = w;
    if (x.length >= 3 && x[0] === 'و') { x = x.slice(1); out.push(x); }
    const pre = ['بال', 'لل', 'فال', 'كال', 'ال', 'ب', 'ل', 'ف'];
    for (const p of pre) {
      if (x.startsWith(p) && x.length - p.length >= 2) { out.push(x.slice(p.length)); break; }
    }
    return out;
  }

  function wordNum(w) {
    const forms = stripPrefix(w);
    for (const f of forms) {
      if (f in UNITS) return { v: UNITS[f], k: 'u' };
      if (f in HUNDREDS) return { v: HUNDREDS[f], k: 'h' };
      if (f in THOUS) return { v: THOUS[f], k: 't' };
      if (f in FRACT) return { v: FRACT[f], k: 'f' };
    }
    return null;
  }

  function digitNum(w) {
    const m = w.match(/^و?(\d+(?:[.,]\d+)*)(k|ك|الاف|الف)?$/);
    if (!m) return null;
    let raw = m[1];
    // 1,500 أو 1.500 كألف وخمسمية — و 12.5 كعشري
    if (/^\d{1,3}([,.]\d{3})+$/.test(raw)) raw = raw.replace(/[,.]/g, '');
    else raw = raw.replace(',', '.');
    let v = parseFloat(raw);
    if (isNaN(v)) return null;
    if (m[2]) v *= 1000;
    return { v, k: 'd' };
  }

  // يحوّل الرسالة لكلمات، ويعلّم أماكن الأرقام
  function tokenize(text) {
    const t = norm(text)
      .replace(/(\d)\s*(ج\.?م|جنيه|ج)(?=\s|$|[,،+])/g, '$1 ')
      .replace(/(\d)([^\d\s.,k])/g, '$1 $2')
      .replace(/([^\d\s.,و])(\d)/g, '$1 $2')
      .replace(/[!؟?:"'()«»]/g, ' ');
    return t.split(/\s+/).filter(Boolean);
  }

  // يجمّع الأرقام المتتالية: "ميه وخمسين" = 150 ، "2 الف" = 2000 ، "الف وخمسميه" = 1500
  function findAmounts(tokens) {
    const spans = [];
    let i = 0;
    while (i < tokens.length) {
      const d = digitNum(tokens[i]);
      const w = d ? null : wordNum(tokens[i]);
      if (!d && !w) { i++; continue; }
      let start = i, total = 0, cur = 0;
      const apply = n => {
        if (n.k === 't') { total += (cur || 1) * n.v; cur = 0; }
        else if (n.k === 'h' && cur && cur < 10) { cur = cur * 100; }
        else if (n.k === 'f') { cur = cur >= 100 && cur % 100 === 0 ? cur + n.v * 100 : cur ? cur + n.v : (total ? n.v * 1000 : n.v); }
        else cur += n.v;
      };
      apply(d || w);
      i++;
      while (i < tokens.length) {
        let tk = tokens[i];
        let joined = false;
        if (tk === 'و' && i + 1 < tokens.length) { tk = tokens[i + 1]; joined = true; }
        const n = wordNum(tk) || (joined ? null : (tokens[i].match(/^(k|ك)$/) ? { v: 1000, k: 't' } : null));
        if (!n) {
          // "2 الف" مسموح بعد رقم، و"وخمسين" بعد كلمة رقم
          break;
        }
        // "عشرين وخمسه" لازم الصغير بعد الكبير
        apply(n);
        i += joined ? 2 : 1;
      }
      // «الف و500» أو «2 الف و300»: الرقم اللي بعد كلمة رقم بيكمّلها لو أصغر منها
      const sofar = total + cur, nx = (tokens[i] || '').match(/^و(\d+)$/);
      if (nx && (!d || total) && (start === 0 || !cleanWords(tokens.slice(i + 1)).length) && sofar >= 100 && sofar % 100 === 0 && +nx[1] < (sofar >= 1000 ? 1000 : 100)) { cur += +nx[1]; i++; }
      const value = Math.round((total + cur) * 100) / 100;
      if (value > 0) spans.push({ start, end: i, value, digit: !!d && !w });
    }
    // لو فيه أرقام مكتوبة بالأرقام، "ميه" لوحدها تبقى مية شرب مش رقم (ازازة ميه 10)
    if (spans.some(s => s.digit)) return spans.filter(s => s.digit || !(s.end - s.start === 1 && /^و?(ميه|مية|مياه)$/.test(tokens[s.start])));
    return spans;
  }

  function cleanWords(words) {
    return words.filter(w => !FILLER.has(w) && !(w[0] === 'و' && FILLER.has(w.slice(1))) && !/^[,،+\-.]+$/.test(w));
  }

  function splitParts(text) {
    return String(text).replace(/(\d)[,٬](?=\d{3}(?!\d))/g, '$1').split(/[\n,،+|؛;]+/).map(s => s.trim()).filter(Boolean);
  }

  function dayOffset(tokens) {
    const s = ' ' + tokens.join(' ') + ' ';
    if (/ اول امبارح /.test(s)) return -2;
    if (/ امبارح | امس /.test(s)) return -1;
    return 0;
  }

  function isIncome(words) {
    let soft = false;
    for (const w of words) for (const f of stripPrefix(w)) {
      if (SOFT_INCOME.includes(f)) { soft = true; continue; }
      if (INCOME_VERBS.includes(f) || INCOME_NOUNS.includes(f)) return true;
    }
    // «خدت» تبقى دخل بس لو مفيش حاجة في الرسالة شكلها مصروف
    return soft && !matchCat(cleanWords(words), CATS, null);
  }

  function matchCat(words, list, learned) {
    const forms = [];
    words.forEach(w => stripPrefix(w).forEach(f => forms.push(f)));
    if (learned) {
      for (const f of forms) if (learned[f]) {
        const c = list.find(x => x.id === learned[f]);
        if (c) return c.id;
      }
    }
    const joined = ' ' + forms.join(' ') + ' ';
    // الأول الجمل («كريم شعر») وبعدين الكلمة الواحدة («كريم»)
    for (const phrase of [true, false]) for (const c of list) {
      if (!c.kw) continue;
      for (const k of c.kw.split(' ')) {
        if (!k || k.includes('_') !== phrase) continue;
        if (phrase ? joined.includes(' ' + k.replace(/_/g, ' ') + ' ') : forms.includes(k)) return c.id;
      }
    }
    // مطابقة جزئية للكلمات الطويلة (مثلاً: "نتفليكسي" أو "كارفورr")
    for (const c of list) {
      if (!c.kw) continue;
      for (const k of c.kw.split(' ')) {
        if (k.length >= 4 && !k.includes('_') && forms.some(f => f.length > k.length && f.includes(k))) return c.id;
      }
    }
    return null;
  }

  // أسئلة: "باقي كام" "صرفت كام النهارده" "صرفت كام على الاكل الشهر ده"
  function parseQuery(text) {
    const n = norm(text);
    const asks = /كام|قد ايه|اد ايه|\?|؟|ملخص|تقرير|احصائيات/.test(n) || /^(باقي|الباقي|رصيدي|معايا)/.test(n);
    if (!asks) return null;
    let period = 'cycle';
    if (/النهارده|انهارده|اليوم/.test(n)) period = 'today';
    else if (/امبارح/.test(n)) period = 'yesterday';
    else if (/الاسبوع|اسبوع|الجمعه دي/.test(n)) period = 'week';
    else if (/الشهر|شهر/.test(n)) period = 'cycle';
    let kind = 'spent';
    if (/تقرير|ملخص/.test(n)) return { type: 'query', kind: 'report', period: period === 'cycle' && !/الشهر|شهر/.test(n) ? (/الاسبوع|اسبوع/.test(n) ? 'week' : 'today') : period, cat: null };
    if (/باقي|الباقي|رصيد|معايا|فاضل/.test(n)) kind = 'left';
    if (/قبضت|دخل|جالي/.test(n)) kind = 'income';
    const words = tokenize(text);
    const cat = matchCat(cleanWords(words), CATS, null);
    return { type: 'query', kind, period, cat };
  }

  function parseMessage(text, learned) {
    const raw = String(text || '').trim();
    if (!raw) return { type: 'empty' };
    const allTok = tokenize(raw);
    const anyAmount = findAmounts(allTok).length > 0;
    if (!anyAmount) {
      const q = parseQuery(raw);
      return q || { type: 'unknown' };
    }
    const offset = dayOffset(allTok);
    const msgIncome = isIncome(allTok);
    const items = [];
    // نقسم عند "و" اللي بتفصل بين حاجتين: "الكشري ب 150 ومواصلات 40"
    const segs = [];
    for (const part of splitParts(raw)) {
      const tk = tokenize(part); let cur = [];
      tk.forEach((w, i) => {
        const conn = w === 'و' || (/^و\d/.test(w) && !findAmounts(tk).some(sp => sp.start < i && sp.end === i + 1)) || (w.length >= 3 && w[0] === 'و' && !wordNum(w) && !digitNum(w));
        if (conn && cur.length && findAmounts(cur).length && findAmounts(tk.slice(i)).length) {
          segs.push(cur); cur = [];
          if (w === 'و') return;
          w = w.slice(1);
        }
        cur.push(w);
      });
      if (cur.length) segs.push(cur);
    }
    for (const tokens of segs) {
      let spans = findAmounts(tokens);
      // «2 قهوة ب 60»: الرقم الصغير في الأول عدد، والسعر هو اللي بعد «ب»
      if (spans.length === 2 && cleanWords(tokens.slice(0, spans[0].start)).length === 0 && spans[0].value <= 12 && Number.isInteger(spans[0].value) && spans[1].start > spans[0].end
          && (/^(ب|بـ|بس|بال|بحوالي)$/.test(tokens[spans[1].start - 1] || '') || (spans[1].end === tokens.length && cleanWords(tokens.slice(spans[0].end, spans[1].start)).length))) spans = [spans[1]];
      if (!spans.length) {
        // جزء من غير رقم: نضيف كلامه للبند اللي قبله
        if (items.length) items[items.length - 1].extra.push(...tokens);
        continue;
      }
      const numFirst = spans[0].start === 0 || cleanWords(tokens.slice(0, spans[0].start)).length === 0;
      spans.forEach((sp, idx) => {
        let words;
        if (numFirst) {
          const to = idx + 1 < spans.length ? spans[idx + 1].start : tokens.length;
          words = tokens.slice(sp.end, to);
          if (idx === 0) words = tokens.slice(0, sp.start).concat(words);
        } else {
          const from = idx === 0 ? 0 : spans[idx - 1].end;
          words = tokens.slice(from, sp.start);
          if (idx === spans.length - 1) words = words.concat(tokens.slice(sp.end));
        }
        items.push({ amount: sp.value, words, extra: [] });
      });
    }
    // نرجّع الكلام بنفس إملاء صاحبه (قهوة مش قهوه)
    const disp = {};
    const KW = new Set(CATS.concat(INCOME_CATS).flatMap(c => c.kw.split(' ')));
    const cut = w => (w[0] === 'و' && (w.length >= 5 || KW.has(norm(w.slice(1))))) ? w.slice(1) : w;
    raw.split(/[\s,،+|\n]+/).forEach(w => { const n = cut(norm(w)); if (n && !disp[n]) disp[n] = cut(w); });
    const show = w => { const n = cut(w); return disp[n] || n; };
    const out = items.map(it => {
      const words = it.words.concat(it.extra);
      const income = isIncome(words) || (msgIncome && items.length === 1);
      const clean = cleanWords(words).filter(w => !INCOME_VERBS.includes(w) && !INCOME_VERBS.includes(w.replace(/^و/, '')));
      let cat;
      if (income) cat = matchCat(clean, INCOME_CATS, null) || 'other_in';
      else cat = matchCat(clean, CATS, learned) || 'other';
      let note = clean.map(show).join(' ').trim();
      if (!note) note = income ? (cat === 'other_in' ? 'فلوس دخلت' : INCOME_CATS.find(c => c.id === cat).name) : CATS.find(c => c.id === cat).name;
      return { type: income ? 'income' : 'expense', amount: it.amount, cat, note, key: clean, dayOffset: offset };
    });
    return { type: 'entries', items: out };
  }

  const api = { CATS, INCOME_CATS, parseMessage, parseQuery, norm, stripPrefix, tokenize, findAmounts };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.FakkaParser = api;
})(typeof self !== 'undefined' ? self : this);
