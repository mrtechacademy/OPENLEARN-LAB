/* ==================== SEARCH ANSWER CARDS: a picture, a summary, examples and maths ====================
   Whatever you search (Explore, or the search box on the home page), the top of the results shows an answer card:
   • Maths → the answer with worked steps: arithmetic, percentages, fractions, powers/roots, and equations like 2x + 3 = 11
   • Anything else → the main picture, a short summary, real examples and key facts from the article,
     the word's meaning with example sentences (for single words), and buttons to read, listen, or ask the AI. */

const SA = { seq: 0, cache: {} };

/* ---------- maths with steps ---------- */
function saGcd(a, b) {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}
function saFrac(n, d) {
  if (d < 0) {
    n = -n;
    d = -d;
  }
  const g = saGcd(n, d);
  return [n / g, d / g];
}
const saFracStr = ([n, d]) => (d === 1 ? String(n) : `${n}/${d}`);
const saNum = (v) =>
  Number.isInteger(v)
    ? v.toLocaleString('en')
    : (+v.toPrecision(10)).toLocaleString('en', { maximumFractionDigits: 8 });
function saMath(q) {
  const raw = String(q).trim(),
    s = raw
      .toLowerCase()
      .replace(/^(what is|what's|calculate|compute|evaluate|solve|find)\s+/, '')
      .replace(/\?$/, '')
      .trim();
  // linear equation in x:  2x + 3 = 11,  5(x - 2) = 15
  if (/x/.test(s) && /=/.test(s) && /^[\dx\s+\-*/().=]+$/.test(s.replace(/×/g, '*'))) {
    const [L, R] = s.replace(/×/g, '*').split('=');
    const f = (e) => {
      const js = e
        .replace(/(\d)\s*x/g, '$1*x')
        .replace(/(\d)\s*\(/g, '$1*(')
        .replace(/\)\s*\(/g, ')*(')
        .replace(/\)\s*x/g, ')*x');
      return (x) => Function('x', '"use strict";return (' + js + ')')(x);
    };
    try {
      const g = (x) => f(L)(x) - f(R)(x),
        b = g(0),
        a = g(1) - b;
      if (Math.abs(g(2) - (2 * a + b)) < 1e-9 && a !== 0) {
        const x = -b / a,
          fr = Number.isInteger(-b) && Number.isInteger(a) ? saFrac(-b, a) : null;
        const ans = fr && fr[1] !== 1 ? `${saFracStr(fr)} (≈ ${saNum(x)})` : saNum(x);
        const steps = [
          `Start: ${L.trim()} = ${R.trim()}`,
          `Collect the x terms on one side and the numbers on the other: ${saNum(a)}x = ${saNum(-b)}`,
          `Divide both sides by ${saNum(a)}: x = ${saNum(-b)} ÷ ${saNum(a)}`,
          `x = ${ans}`,
          `Check: put x = ${saNum(x)} back in → ${saNum(f(L)(x))} = ${saNum(f(R)(x))} ✓`,
        ];
        return { title: 'Solve for x', answer: 'x = ' + ans, steps };
      }
    } catch (e) {}
  }
  // fractions:  1/2 + 3/4,  2/3 * 3/5
  const fm = s.match(/^(-?\d+)\s*\/\s*(\d+)\s*([+\-*×÷/])\s*(-?\d+)\s*\/\s*(\d+)$/);
  if (fm) {
    const [, a, b, op, c, d] = fm.map((v, i) => (i === 3 ? v : +v));
    let r, step;
    if (op === '+' || op === '-') {
      const den = (b * d) / saGcd(b, d),
        n1 = (a * den) / b,
        n2 = (c * den) / d;
      r = saFrac(op === '+' ? n1 + n2 : n1 - n2, den);
      step = `Common denominator ${den}: ${n1}/${den} ${op} ${n2}/${den} = ${op === '+' ? n1 + n2 : n1 - n2}/${den}`;
    } else if (op === '*' || op === '×') {
      r = saFrac(a * c, b * d);
      step = `Multiply tops and bottoms: (${a}×${c})/(${b}×${d}) = ${a * c}/${b * d}`;
    } else {
      r = saFrac(a * d, b * c);
      step = `Dividing = multiplying by the flipped fraction: ${a}/${b} × ${d}/${c} = ${a * d}/${b * c}`;
    }
    return {
      title: 'Fractions',
      answer: `${saFracStr(r)}${r[1] !== 1 ? ' (≈ ' + saNum(r[0] / r[1]) + ')' : ''}`,
      steps: [step, `Simplify → ${saFracStr(r)}`],
    };
  }
  // percentages:  15% of 80,  what percent is 12 of 48
  let m = s.match(/^([\d.]+)\s*%\s*of\s*([\d.]+)$/);
  if (m) {
    const v = (+m[1] * +m[2]) / 100;
    return {
      title: 'Percentage',
      answer: saNum(v),
      steps: [
        `${m[1]}% means ${m[1]} out of 100 = ${+m[1] / 100}`,
        `${+m[1] / 100} × ${m[2]} = ${saNum(v)}`,
      ],
    };
  }
  m = s.match(/^(?:what )?(?:percent|percentage) (?:is )?([\d.]+) (?:of|out of) ([\d.]+)$/);
  if (m) {
    const v = (+m[1] / +m[2]) * 100;
    return {
      title: 'Percentage',
      answer: saNum(v) + '%',
      steps: [`${m[1]} ÷ ${m[2]} = ${saNum(+m[1] / +m[2])}`, `× 100 = ${saNum(v)}%`],
    };
  }
  // everything else the built-in calculator understands
  if (typeof libroMath === 'function') {
    const r = libroMath(raw);
    if (r) {
      const steps = [`Expression: ${r.expr.replace(/\*/g, '×').replace(/\//g, '÷')}`];
      if (/[+\-*/]/.test(r.expr) && /[+\-]/.test(r.expr) && /[*/]/.test(r.expr))
        steps.push('Order of operations: brackets, powers, × and ÷ first, then + and −.');
      if (/sqrt/.test(r.expr)) steps.push('√ means: which number times itself gives this?');
      steps.push(`= ${saNum(r.val)}`);
      return { title: 'Calculation', answer: saNum(r.val), steps };
    }
  }
  return null;
}
function saMathCard(m) {
  return `<div class="rounded-2xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-5 mb-4">
    <p class="text-[11px] font-bold uppercase tracking-wider text-blue-600">➗ ${escHtml(m.title)}</p>
    <p class="text-3xl font-extrabold text-slate-900 mt-1" data-notr>${escHtml(m.answer)}</p>
    <ol class="mt-3 space-y-1 text-sm text-slate-700 list-decimal list-inside">${m.steps.map((s) => `<li data-notr>${escHtml(s)}</li>`).join('')}</ol>
    <div class="flex flex-wrap gap-2 mt-4">${typeof openHub === 'function' ? `<button onclick="openHub('math','practice')" class="pbtn">♾️ Practise maths</button>` : ''}<button onclick="openTopic('math')" class="pbtn">📚 Maths lessons</button>${typeof openAIStudio === 'function' ? `<button onclick="openAIStudio({fresh:true,mode:'homework',ask:${JSON.stringify('Explain step by step: ' + m.title + ' — ' + m.answer).replace(/"/g, '&quot;')}})" class="pbtn">🤖 Explain it to me</button>` : ''}</div>
  </div>`;
}

/* ---------- knowledge card ---------- */
async function saKnowledge(q, title, lang) {
  const key = lang + '|' + title;
  if (SA.cache[key]) return SA.cache[key];
  const host = `https://${lang}.wikipedia.org`;
  const [sum, ext] = await Promise.all([
    fetch(`${host}/api/rest_v1/page/summary/${encodeURIComponent(title)}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null),
    fetch(
      `${host}/w/api.php?origin=*&format=json&action=query&prop=extracts&explaintext=1&exsectionformat=plain&redirects=1&titles=${encodeURIComponent(title)}`,
    )
      .then((r) => r.json())
      .then((d) => {
        const p = Object.values((d.query || {}).pages || {})[0];
        return (p && p.extract) || '';
      })
      .catch(() => ''),
  ]);
  const sentences = (ext.replace(/\n+/g, ' ').match(/[^.!?]+[.!?]/g) || [])
    .map((s) => s.trim())
    .filter((s) => s.length > 40 && s.length < 300);
  const exRe =
    /\b(for example|for instance|such as|e\.g\.|including|examples? (?:include|are|is)|like the)\b/i;
  const examples = [...new Set(sentences.filter((s) => exRe.test(s)))].slice(0, 4);
  const facts = [
    ...new Set(
      sentences.filter(
        (s) =>
          !exRe.test(s) &&
          /\b(1[0-9]{3}|20[0-9]{2}|\d+(?:\.\d+)?\s?(?:%|km|kilometres|metres|million|billion|years|°C|kg))\b/.test(
            s,
          ),
      ),
    ),
  ].slice(0, 3);
  return (SA.cache[key] = { sum, examples, facts, lang, title });
}
function saKnowCard(k, q, defHTML) {
  const s = k.sum || {},
    img = s.originalimage || s.thumbnail;
  const t = (s.title || k.title).replace(/'/g, "\\'");
  return `<div class="rounded-2xl border border-indigo-200 bg-white shadow-sm overflow-hidden mb-4">
    <div class="sm:flex">
      ${img ? `<button onclick="typeof picOpenList==='function'&&picOpenList([{src:'${img.source}',title:'${escHtml(s.title || '').replace(/'/g, '')}'}],0)" class="sm:w-60 shrink-0 bg-slate-100"><img src="${(s.thumbnail || img).source.replace(/\/\d+px-/, '/480px-')}" alt="${escHtml(s.title || '')}" class="w-full h-52 sm:h-full object-cover" onerror="this.src='${(s.thumbnail || img).source}'"></button>` : ''}
      <div class="p-5 flex-1 min-w-0">
        <p class="text-[11px] font-bold uppercase tracking-wider text-indigo-600">🔎 Answer</p>
        <h2 class="text-2xl font-extrabold text-slate-900 leading-tight">${escHtml(s.title || k.title)}</h2>
        ${s.description ? `<p class="text-sm text-slate-500">${escHtml(s.description)}</p>` : ''}
        <p class="text-sm text-slate-700 leading-relaxed mt-2">${escHtml(s.extract || '')}</p>
      </div>
    </div>
    <div class="px-5 pb-5">
      ${k.examples.length ? `<p class="font-extrabold text-slate-800 text-sm mt-1 mb-1">🧪 Examples</p><ul class="space-y-1.5">${k.examples.map((e) => `<li class="text-sm text-slate-700 bg-emerald-50 border border-emerald-100 rounded-lg px-3 py-2">${escHtml(e)}</li>`).join('')}</ul>` : ''}
      ${k.facts.length ? `<p class="font-extrabold text-slate-800 text-sm mt-3 mb-1">📌 Key facts</p><ul class="space-y-1.5">${k.facts.map((e) => `<li class="text-sm text-slate-700 bg-amber-50 border border-amber-100 rounded-lg px-3 py-2">${escHtml(e)}</li>`).join('')}</ul>` : ''}
      ${defHTML ? `<div class="mt-3 rounded-lg bg-violet-50 border border-violet-100 p-3 text-sm text-slate-700">${defHTML}</div>` : ''}
      <div class="flex flex-wrap gap-2 mt-4">
        <button onclick="openWikiArticle('${t}','${k.lang}')" class="pbtn">📖 Read the full article</button>
        ${typeof narrate === 'function' && s.extract ? `<button onclick="narrate([[SA.cache['${k.lang}|${escHtml(k.title).replace(/'/g, "\\'")}'].sum.extract,'${k.lang}']])" class="pbtn">🔊 Listen</button>` : ''}
        ${typeof openAIStudio === 'function' ? `<button onclick="openAIStudio({fresh:true,mode:'tutor',ask:${JSON.stringify('Explain ' + q + ' simply, with 3 everyday examples').replace(/"/g, '&quot;')}})" class="pbtn">🤖 Explain with more examples</button>` : ''}
        ${typeof openAICall === 'function' ? `<button onclick="openAICall()" class="pbtn">📞 Talk about it</button>` : ''}
      </div>
      <p class="text-[10px] text-slate-400 mt-2">From Wikipedia (CC BY-SA)${defHTML ? ' and Wiktionary' : ''}.</p>
    </div>
  </div>`;
}

/* ---------- Explore ---------- */
const _exploreSearchSA = exploreSearch;
exploreSearch = async function (q) {
  const id = ++SA.seq,
    query = String(q || '').trim();
  const math = saMath(query);
  const box = document.getElementById('explore-results');
  const card = document.createElement('div');
  card.id = 'sa-card';
  const run = _exploreSearchSA.apply(this, arguments); // clears the results synchronously, then searches
  if (math && box) {
    card.innerHTML = saMathCard(math);
    box.prepend(card);
  }
  try {
    await run;
  } catch (e) {}
  if (id !== SA.seq || !box) return;
  if (math) {
    if (!box.contains(card)) box.prepend(card);
    return;
  }
  const first = box.querySelector('button[onclick^="openWikiArticle("]');
  if (!first) return;
  const m = first
    .getAttribute('onclick')
    .match(/openWikiArticle\('((?:[^'\\]|\\.)*)','([\w-]+)'\)/);
  if (!m) return;
  card.innerHTML = `<div class="rounded-2xl border border-indigo-100 bg-indigo-50/50 p-5 mb-4 text-sm text-indigo-700"><span class="inline-block w-4 h-4 border-2 border-indigo-200 border-t-indigo-600 rounded-full animate-spin align-middle mr-2"></span>Preparing a picture, summary and examples…</div>`;
  box.prepend(card);
  const single = /^[\p{L}-]{2,30}$/u.test(query) && typeof libroDefine === 'function';
  const [k, def] = await Promise.all([
    saKnowledge(query, m[1].replace(/\\(.)/g, '$1'), m[2]),
    single ? libroDefine(query).catch(() => null) : null,
  ]);
  if (id !== SA.seq || !document.body.contains(card)) return;
  card.innerHTML = k && k.sum && k.sum.extract ? saKnowCard(k, query, def) : '';
};

/* ---------- home page search box ---------- */
let saHomeTimer = null;
const _renderHomeSA = renderHome;
renderHome = function () {
  _renderHomeSA.apply(this, arguments);
  const inp = document.getElementById('lib-search'),
    q = inp ? inp.value.trim() : '';
  let host = document.getElementById('lib-answer');
  const pics = document.getElementById('lib-pics') || document.getElementById('topics-grid');
  if (!host && pics) {
    host = document.createElement('div');
    host.id = 'lib-answer';
    host.className = 'max-w-5xl mx-auto w-full px-4';
    pics.parentNode.insertBefore(host, pics);
  }
  if (!host) return;
  clearTimeout(saHomeTimer);
  if (q.length < 2) {
    host.innerHTML = '';
    return;
  }
  const math = saMath(q);
  if (math) {
    host.innerHTML = saMathCard(math);
    return;
  }
  saHomeTimer = setTimeout(async () => {
    const id = ++SA.seq;
    try {
      const d = await fetch(
        `https://en.wikipedia.org/w/api.php?origin=*&format=json&action=query&list=search&srlimit=1&srsearch=${encodeURIComponent(q)}`,
      ).then((r) => r.json());
      const hit = d.query && d.query.search && d.query.search[0];
      if (!hit || id !== SA.seq) return;
      const single = /^[\p{L}-]{2,30}$/u.test(q) && typeof libroDefine === 'function';
      const [k, def] = await Promise.all([
        saKnowledge(q, hit.title, 'en'),
        single ? libroDefine(q).catch(() => null) : null,
      ]);
      const now = document.getElementById('lib-search');
      if (id !== SA.seq || !now || now.value.trim() !== q) return;
      host.innerHTML = k && k.sum && k.sum.extract ? saKnowCard(k, q, def) : '';
    } catch (e) {}
  }, 700);
};
