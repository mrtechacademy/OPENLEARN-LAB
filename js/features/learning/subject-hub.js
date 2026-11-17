/* ==================== SUBJECT HUB: everything about each subject, exams, understanding reports, endless practice ====================
   • 📘 Overview — what the subject is (Wikipedia), facts, what you'll learn, videos, books
   • 🗺️ Syllabus — every unit and lesson, with your understanding of each unit
   • 💡 Key ideas — the "one new idea" of every lesson as a searchable, downloadable study guide
   • 📝 Exams — unit or whole-subject exams (10–50 questions, optional timer), graded, with a full answer review
   • 📊 My understanding — how much you understand each unit, weakest lessons, what to do next
   • ♾️ Endless practice — questions that never run out, adapted to your weakest units
   • ✏️ On every lesson: "Check your understanding" with 3 instant questions
   Questions are built from the lessons themselves (key ideas, fill-in-the-blank, which lesson), the quiz bank,
   and — for Mathematics — freshly generated number problems, so there is always something new. */

const HB = { k: null, tab: 'overview', exam: null, prac: null, wiki: {}, ideaQ: '' };
const HUB_WIKI = {
  history: 'History',
  science: 'Science',
  inventions: 'Invention',
  computers: 'Computer',
  languages: 'Language',
  general: 'General knowledge',
  arduino: 'Arduino',
  esp32: 'ESP32',
  blender: 'Blender (software)',
  webdev: 'Web development',
  gamedev: 'Video game development',
  roblox: 'Roblox',
  math: 'Mathematics',
};
const HUB_BOOKWORDS = {
  history: /histor|war|empire|king|queen|revolution|ancient|bangla|life of/i,
  science: /scien|nature|species|origin|cosmos|evolution|physics|discover/i,
  inventions: /invent|machine|engine|discover|science|time machine|wonder/i,
  computers: /computer|machine|robot|future|science fiction|algorithm/i,
  languages: /poem|poetry|words|language|tales|stories|letters/i,
  general: /world|travel|around|wisdom|ideas|culture|life/i,
  math: /math|number|flatland|logic|puzzle|geometry/i,
};
const HUB_LEVELS = [
  [90, 'Mastered', '🏆', 'text-emerald-700'],
  [75, 'Strong', '💪', 'text-emerald-600'],
  [50, 'Good', '👍', 'text-lime-700'],
  [25, 'Developing', '🌱', 'text-amber-600'],
  [0, 'Starting', '🚀', 'text-slate-500'],
];
const hubLevel = (p) => HUB_LEVELS.find((l) => p >= l[0]);
const hubR = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const hubPick = (a) => a[Math.floor(Math.random() * a.length)];
const hubShuffle = (a) => {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};
const hubUnits = (k) =>
  ((typeof UNIT_ORDER !== 'undefined' && UNIT_ORDER[k]) || ['Foundations']).filter((u) =>
    LIB[k].L.some((L) => (L.u || 'Foundations') === u),
  );
const hubPlain = (s) =>
  (typeof stripHTML === 'function' ? stripHTML(s) : String(s).replace(/<[^>]+>/g, ' '))
    .replace(/\s+/g, ' ')
    .trim();

/* ---------- saved results ---------- */
function hubData() {
  store.mastery = store.mastery || {};
  store.qa = store.qa || {};
  store.exams = store.exams || [];
  store.hubStats = store.hubStats || { answered: 0, correct: 0, bestStreak: 0 };
  return store;
}
function hubRecord(q, ok) {
  const s = hubData(),
    key = q.k + '|' + q.u,
    m = s.mastery[key] || [0, 0];
  m[0] += ok ? 1 : 0;
  m[1] += 1;
  if (m[1] > 40) {
    m[0] = (m[0] * 40) / m[1];
    m[1] = 40;
  } // recent answers count most
  s.mastery[key] = m;
  if (q.i >= 0) {
    const a = s.qa[q.k + '-' + q.i] || [0, 0];
    a[0] += ok ? 1 : 0;
    a[1] += 1;
    s.qa[q.k + '-' + q.i] = a;
  }
  s.hubStats.answered++;
  if (ok) s.hubStats.correct++;
}
// Understanding of one unit, 0–100: 30% from lessons read, 70% from answers (smoothed so a single answer can't swing it).
function hubUnitScore(k, u) {
  const items = LIB[k].L.map((L, i) => ({ L, i })).filter(({ L }) => (L.u || 'Foundations') === u);
  if (!items.length) return { p: 0, read: 0, tested: false, n: 0 };
  const read = items.filter(({ i }) => store.learned[k + '-' + i]).length / items.length;
  const m = hubData().mastery[k + '|' + u] || [0, 0];
  if (!m[1]) return { p: Math.round(read * 40), read, tested: false, n: 0 };
  const acc = (m[0] + 1) / (m[1] + 2);
  return { p: Math.round(30 * read + 70 * acc), read, tested: true, n: Math.round(m[1]), acc };
}
function hubSubjectScore(k) {
  const us = hubUnits(k);
  let tot = 0,
    w = 0;
  us.forEach((u) => {
    const n = LIB[k].L.filter((L) => (L.u || 'Foundations') === u).length;
    tot += hubUnitScore(k, u).p * n;
    w += n;
  });
  return w ? Math.round(tot / w) : 0;
}
function hubRing(p, size) {
  size = size || 88;
  const r = size / 2 - 7,
    c = 2 * Math.PI * r,
    lv = hubLevel(p);
  return `<div class="relative shrink-0" style="width:${size}px;height:${size}px"><svg width="${size}" height="${size}" class="-rotate-90"><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="currentColor" stroke-width="7" class="text-white/25"/><circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c * (1 - p / 100)}"/></svg>
    <div class="absolute inset-0 flex flex-col items-center justify-center"><span class="font-black text-xl leading-none">${p}%</span><span class="text-[10px] font-bold opacity-90">${lv[2]} ${lv[1]}</span></div></div>`;
}
const hubBar = (p, cls) =>
  `<div class="h-2 bg-slate-100 rounded-full overflow-hidden"><div class="h-full rounded-full ${cls || (p >= 75 ? 'bg-emerald-500' : p >= 50 ? 'bg-lime-500' : p >= 25 ? 'bg-amber-400' : 'bg-slate-300')}" style="width:${Math.max(2, p)}%"></div></div>`;

/* ---------- question makers ---------- */
function hubOpts(ans, wrong) {
  const w = [...new Set(wrong.map(String).filter((x) => x && x !== String(ans)))].slice(0, 3);
  return w.length >= 2 ? hubShuffle([String(ans), ...w]) : null;
}
function hubLessonsOf(k, u) {
  return LIB[k].L.map((L, i) => ({ L, i })).filter(({ L }) => !u || (L.u || 'Foundations') === u);
}
function qIdea(k, i) {
  const L = LIB[k].L[i];
  if (!L.i) return null;
  const pool = hubLessonsOf(k, L.u).filter((x) => x.i !== i && x.L.i && x.L.i !== L.i);
  const more = pool.length >= 3 ? pool : hubLessonsOf(k).filter((x) => x.i !== i && x.L.i);
  const opts = hubOpts(
    L.i,
    hubShuffle(more)
      .slice(0, 3)
      .map((x) => x.L.i),
  );
  if (!opts) return null;
  return {
    k,
    i,
    u: L.u || 'Foundations',
    type: 'idea',
    q: `What is the key idea of the lesson “${L.t}”?`,
    opts,
    ans: L.i,
    why: hubPlain(L.b).slice(0, 220),
  };
}
function qWhich(k, i) {
  const L = LIB[k].L[i],
    text = hubPlain(L.b);
  let s = (text.match(/[^.!?]+[.!?]/g) || [text])
    .map((x) => x.trim())
    .find((x) => x.length > 40 && x.length < 240);
  if (!s) return null;
  L.t
    .split(/\s+/)
    .filter((w) => w.length > 3)
    .forEach((w) => {
      s = s.replace(new RegExp('\\b' + w.replace(/[^\p{L}\p{N}]/gu, '') + '\\w*', 'giu'), '…');
    });
  const pool = hubLessonsOf(k, L.u).filter((x) => x.i !== i);
  const opts = hubOpts(
    L.t,
    hubShuffle(pool.length >= 3 ? pool : hubLessonsOf(k).filter((x) => x.i !== i))
      .slice(0, 3)
      .map((x) => x.L.t),
  );
  if (!opts) return null;
  return {
    k,
    i,
    u: L.u || 'Foundations',
    type: 'which',
    q: `Which lesson explains this? “${s}”`,
    opts,
    ans: L.t,
    why: `From the lesson “${L.t}”: ${L.i || ''}`,
  };
}
const HUB_WORDS = {};
function hubWordPool(k) {
  if (HUB_WORDS[k]) return HUB_WORDS[k];
  const p = { num: new Set(), cap: new Set(), long: new Set() };
  LIB[k].L.forEach((L) =>
    hubPlain(L.b)
      .split(/\s+/)
      .forEach((w, j) => {
        w = w.replace(/[^\p{L}\p{N}.-]/gu, '').replace(/\.$/, '');
        if (/^\d{2,4}$/.test(w)) p.num.add(w);
        else if (j > 0 && /^\p{Lu}\p{Ll}{3,}$/u.test(w)) p.cap.add(w);
        else if (w.length >= 8 && /^\p{Ll}+$/u.test(w)) p.long.add(w);
      }),
  );
  return (HUB_WORDS[k] = { num: [...p.num], cap: [...p.cap], long: [...p.long] });
}
function qCloze(k, i) {
  const L = LIB[k].L[i],
    sents = (hubPlain(L.b).match(/[^.!?]+[.!?]/g) || [])
      .map((x) => x.trim())
      .filter((x) => x.length > 40 && x.length < 240);
  if (!sents.length) return null;
  const pool = hubWordPool(k);
  for (const s of hubShuffle(sents)) {
    const words = s.split(/\s+/);
    const cands = words
      .map((w, j) => ({ w: w.replace(/[^\p{L}\p{N}.-]/gu, '').replace(/\.$/, ''), j }))
      .map((x) => ({
        ...x,
        kind: /^\d{2,4}$/.test(x.w)
          ? 'num'
          : x.j > 0 && /^\p{Lu}\p{Ll}{3,}$/u.test(x.w)
            ? 'cap'
            : x.w.length >= 8 && /^\p{Ll}+$/u.test(x.w)
              ? 'long'
              : null,
      }))
      .filter((x) => x.kind && pool[x.kind].length >= 4);
    if (!cands.length) continue;
    const c = hubPick(cands);
    const opts = hubOpts(
      c.w,
      hubShuffle(pool[c.kind].filter((w) => w !== c.w && !s.includes(w))).slice(0, 3),
    );
    if (!opts) continue;
    const shown = words.map((w, j) => (j === c.j ? w.replace(c.w, '_____') : w)).join(' ');
    return {
      k,
      i,
      u: L.u || 'Foundations',
      type: 'cloze',
      q: `Fill in the blank: “${shown}”`,
      opts,
      ans: c.w,
      why: `From “${L.t}”: ${s}`,
    };
  }
  return null;
}
function qBank(k) {
  const b = (typeof QUIZ_BANK !== 'undefined' && QUIZ_BANK[k]) || [];
  if (!b.length) return null;
  const x = hubPick(b),
    ans = x.a[x.c];
  return { k, i: -1, u: 'Quiz bank', type: 'bank', q: x.q, opts: hubShuffle(x.a), ans, why: '' };
}

/* ---------- Mathematics: fresh problems for every unit ---------- */
function mq(q, ans, wrong, why) {
  const opts = hubOpts(
    ans,
    wrong.concat(
      [ans + 1, ans - 1, ans + 2, ans * 2, ans + 10].map((x) =>
        typeof ans === 'number' ? +x.toFixed(2) : x,
      ),
    ),
  );
  return opts && { q, opts, ans: String(ans), why };
}
const MATH_GEN = {
  Foundations: [
    () => {
      const n = hubR(1000, 9999),
        d = String(n)[1];
      return mq(
        `What is the value of the digit ${d} in ${n.toLocaleString('en')}?`,
        +d * 100,
        [+d, +d * 10, +d * 1000],
        `The second digit of a 4-digit number is in the hundreds place: ${d} × 100 = ${d * 100}.`,
      );
    },
    () => {
      const n = hubR(101, 999);
      const r = Math.round(n / 10) * 10;
      return mq(
        `Round ${n} to the nearest 10.`,
        r,
        [r + 10, r - 10, Math.round(n / 100) * 100],
        `Look at the ones digit (${n % 10}): ${n % 10 >= 5 ? '5 or more rounds up' : 'less than 5 rounds down'} → ${r}.`,
      );
    },
  ],
  'Addition & Subtraction': [
    () => {
      const a = hubR(120, 899),
        b = hubR(120, 899);
      return mq(
        `${a} + ${b} = ?`,
        a + b,
        [a + b + 10, a + b - 10, a + b + 100],
        `Add column by column: ${a} + ${b} = ${a + b}.`,
      );
    },
    () => {
      const a = hubR(400, 999),
        b = hubR(101, 399);
      return mq(
        `${a} − ${b} = ?`,
        a - b,
        [a - b + 10, a - b - 10, a + b],
        `Subtract column by column, borrowing when needed: ${a} − ${b} = ${a - b}.`,
      );
    },
  ],
  'Multiplication & Division': [
    () => {
      const a = hubR(3, 12),
        b = hubR(3, 12);
      return mq(
        `${a} × ${b} = ?`,
        a * b,
        [a * b + a, a * b - b, a + b],
        `${a} groups of ${b} make ${a * b}.`,
      );
    },
    () => {
      const b = hubR(3, 12),
        a = b * hubR(3, 12);
      return mq(
        `${a} ÷ ${b} = ?`,
        a / b,
        [a / b + 1, a / b - 1, a - b],
        `${b} × ${a / b} = ${a}, so ${a} ÷ ${b} = ${a / b}.`,
      );
    },
  ],
  Fractions: [
    () => {
      const d = hubPick([4, 5, 6, 8, 10]),
        a = hubR(1, d - 2),
        b = hubR(1, d - a - 1);
      return mq(
        `${a}/${d} + ${b}/${d} = ?`,
        `${a + b}/${d}`,
        [`${a + b}/${d * 2}`, `${a * b}/${d}`, `${a + b + 1}/${d}`],
        `Same denominator: add the tops, keep the bottom → ${a + b}/${d}.`,
      );
    },
    () => {
      const d = hubPick([2, 3, 4, 5, 10]),
        n = d * hubR(2, 12);
      return mq(
        `What is 1/${d} of ${n}?`,
        n / d,
        [n * d, n - d, n / d + d],
        `Divide by the denominator: ${n} ÷ ${d} = ${n / d}.`,
      );
    },
  ],
  'Decimals & Percentages': [
    () => {
      const p = hubPick([10, 20, 25, 50, 75]),
        n = hubPick([40, 80, 120, 200, 360, 400]);
      return mq(
        `What is ${p}% of ${n}?`,
        (n * p) / 100,
        [(n * p) / 10, n / p, (n * p) / 100 + 10],
        `${p}% = ${p}/100, so ${n} × ${p}/100 = ${(n * p) / 100}.`,
      );
    },
    () => {
      const f = hubPick([
        [1, 2, 50],
        [1, 4, 25],
        [3, 4, 75],
        [1, 5, 20],
        [2, 5, 40],
        [1, 10, 10],
      ]);
      return mq(
        `Write ${f[0]}/${f[1]} as a percentage.`,
        `${f[2]}%`,
        [`${f[2] + 5}%`, `${f[0] * 10}%`, `${f[1] * 10}%`],
        `${f[0]} ÷ ${f[1]} = ${f[2] / 100} = ${f[2]}%.`,
      );
    },
  ],
  'Ratio, Proportion & Rates': [
    () => {
      const a = hubR(1, 4),
        b = hubR(1, 4),
        t = (a + b) * hubR(2, 10);
      return mq(
        `Share ${t} in the ratio ${a}:${b}. How much is the first share?`,
        (t / (a + b)) * a,
        [(t / (a + b)) * b, t / 2, t / (a + b)],
        `${a}+${b} = ${a + b} parts; one part = ${t / (a + b)}; first share = ${a} × ${t / (a + b)} = ${(t / (a + b)) * a}.`,
      );
    },
    () => {
      const u = hubR(2, 9),
        n = hubR(3, 8);
      return mq(
        `${n} pens cost ৳${u * n}. How much do ${n + 2} pens cost?`,
        u * (n + 2),
        [u * n + 2, u * (n + 1), u * (n + 3)],
        `One pen costs ${u * n} ÷ ${n} = ৳${u}; ${n + 2} pens cost ৳${u * (n + 2)}.`,
      );
    },
  ],
  'Integers, Powers & Roots': [
    () => {
      const a = -hubR(2, 15),
        b = hubR(2, 15);
      return mq(
        `${a} + ${b} = ?`,
        a + b,
        [a - b, -(a + b), b - a + 1],
        `Start at ${a} and move ${b} to the right → ${a + b}.`,
      );
    },
    () => {
      const n = hubR(2, 15);
      return mq(
        `What is ${n}²?`,
        n * n,
        [n * 2, n * n + n, (n + 1) * (n + 1)],
        `${n}² means ${n} × ${n} = ${n * n}.`,
      );
    },
    () => {
      const n = hubR(2, 13);
      return mq(
        `What is √${n * n}?`,
        n,
        [n * 2, n + 1, (n * n) / 2],
        `${n} × ${n} = ${n * n}, so √${n * n} = ${n}.`,
      );
    },
  ],
  'Algebra Basics': [
    () => {
      const x = hubR(2, 9),
        a = hubR(2, 6),
        b = hubR(1, 9);
      return mq(
        `If x = ${x}, what is ${a}x + ${b}?`,
        a * x + b,
        [a + x + b, a * (x + b), a * x - b],
        `Replace x with ${x}: ${a} × ${x} + ${b} = ${a * x + b}.`,
      );
    },
    () => {
      const a = hubR(2, 7),
        b = hubR(2, 7),
        c = hubR(1, 5);
      return mq(
        `Simplify: ${a}y + ${b}y − ${c}y`,
        `${a + b - c}y`,
        [`${a + b + c}y`, `${a * b - c}y`, `${a + b - c}y²`],
        `Collect like terms: ${a} + ${b} − ${c} = ${a + b - c}, so ${a + b - c}y.`,
      );
    },
  ],
  'Equations & Inequalities': [
    () => {
      const x = hubR(2, 12),
        a = hubR(2, 6),
        b = hubR(1, 15);
      return mq(
        `Solve: ${a}x + ${b} = ${a * x + b}`,
        `x = ${x}`,
        [`x = ${x + 1}`, `x = ${a * x}`, `x = ${x - 1}`],
        `Subtract ${b}: ${a}x = ${a * x}. Divide by ${a}: x = ${x}.`,
      );
    },
  ],
  'Graphs & Functions': [
    () => {
      const x1 = hubR(0, 4),
        y1 = hubR(0, 6),
        m = hubR(1, 5),
        dx = hubR(1, 4);
      return mq(
        `What is the gradient of the line through (${x1}, ${y1}) and (${x1 + dx}, ${y1 + m * dx})?`,
        m,
        [m + 1, dx, m * dx],
        `Gradient = change in y ÷ change in x = ${m * dx} ÷ ${dx} = ${m}.`,
      );
    },
    () => {
      const a = hubR(2, 5),
        b = hubR(1, 9),
        x = hubR(1, 6);
      return mq(
        `f(x) = ${a}x + ${b}. What is f(${x})?`,
        a * x + b,
        [a + x + b, a * x, a * (x + b)],
        `f(${x}) = ${a} × ${x} + ${b} = ${a * x + b}.`,
      );
    },
  ],
  'Geometry: Shapes & Angles': [
    () => {
      const a = hubR(30, 80),
        b = hubR(30, 80);
      return mq(
        `Two angles of a triangle are ${a}° and ${b}°. What is the third?`,
        180 - a - b,
        [360 - a - b, 90 - a + b, 180 - a],
        `Angles in a triangle add to 180°: 180 − ${a} − ${b} = ${180 - a - b}°.`,
      );
    },
    () => {
      const a = hubR(20, 160);
      return mq(
        `Angles on a straight line: one is ${a}°. What is the other?`,
        180 - a,
        [360 - a, 90 - a + 90 + 1, a],
        `Angles on a straight line add to 180°: 180 − ${a} = ${180 - a}°.`,
      );
    },
    () => {
      const n = hubPick([5, 6, 8, 10]);
      return mq(
        `What do the interior angles of a ${{ 5: 'pentagon', 6: 'hexagon', 8: 'octagon', 10: 'decagon' }[n]} add up to?`,
        (n - 2) * 180,
        [n * 180, (n - 1) * 180, 360],
        `(n − 2) × 180 = (${n} − 2) × 180 = ${(n - 2) * 180}°.`,
      );
    },
  ],
  'Measurement: Perimeter, Area & Volume': [
    () => {
      const l = hubR(3, 15),
        w = hubR(2, 10);
      return mq(
        `Area of a ${l} m × ${w} m rectangle?`,
        l * w,
        [2 * (l + w), l + w, l * w * 2],
        `Area = length × width = ${l} × ${w} = ${l * w} m².`,
      );
    },
    () => {
      const l = hubR(3, 15),
        w = hubR(2, 10);
      return mq(
        `Perimeter of a ${l} cm × ${w} cm rectangle?`,
        2 * (l + w),
        [l * w, l + w, 4 * l],
        `Perimeter = 2 × (${l} + ${w}) = ${2 * (l + w)} cm.`,
      );
    },
    () => {
      const a = hubR(2, 8),
        b = hubR(2, 8),
        c = hubR(2, 8);
      return mq(
        `Volume of a ${a} × ${b} × ${c} cm box?`,
        a * b * c,
        [a + b + c, a * b + c, 2 * (a * b + b * c + a * c)],
        `Volume = ${a} × ${b} × ${c} = ${a * b * c} cm³.`,
      );
    },
    () => {
      const b = 2 * hubR(2, 10),
        h = hubR(2, 12);
      return mq(
        `Area of a triangle with base ${b} and height ${h}?`,
        (b * h) / 2,
        [b * h, b + h, (b * h) / 2 + h],
        `½ × base × height = ½ × ${b} × ${h} = ${(b * h) / 2}.`,
      );
    },
  ],
  'Pythagoras & Trigonometry': [
    () => {
      const t = hubPick([
        [3, 4, 5],
        [5, 12, 13],
        [8, 15, 17],
        [7, 24, 25],
        [6, 8, 10],
        [9, 12, 15],
      ]);
      return mq(
        `A right triangle has legs ${t[0]} and ${t[1]}. How long is the hypotenuse?`,
        t[2],
        [t[0] + t[1], t[2] + 1, t[1] + 1],
        `c² = ${t[0]}² + ${t[1]}² = ${t[0] ** 2} + ${t[1] ** 2} = ${t[2] ** 2}, so c = ${t[2]}.`,
      );
    },
    () => {
      const h = hubPick([4, 6, 8, 10, 12, 20]);
      return mq(
        `A ramp ${h} m long rises at 30°. How high does it go? (sin 30° = ½)`,
        h / 2,
        [h, h * 2, h / 3],
        `Opposite = hypotenuse × sin 30° = ${h} × ½ = ${h / 2} m.`,
      );
    },
  ],
  'Statistics & Probability': [
    () => {
      const d = Array.from({ length: 4 }, () => hubR(2, 20));
      const s = d.reduce((a, b) => a + b, 0);
      return mq(
        `What is the mean of ${d.join(', ')}?`,
        +(s / 4).toFixed(2),
        [s, Math.max(...d) - Math.min(...d), +(s / 3).toFixed(2)],
        `Add them (${s}) and divide by 4 → ${+(s / 4).toFixed(2)}.`,
      );
    },
    () => {
      const d = Array.from({ length: 5 }, () => hubR(1, 30));
      const o = d.slice().sort((a, b) => a - b);
      return mq(
        `What is the median of ${d.join(', ')}?`,
        o[2],
        [d[2], o[1], o[3]],
        `Put them in order (${o.join(', ')}); the middle value is ${o[2]}.`,
      );
    },
    () => {
      const d = Array.from({ length: 5 }, () => hubR(1, 40));
      return mq(
        `What is the range of ${d.join(', ')}?`,
        Math.max(...d) - Math.min(...d),
        [Math.max(...d), Math.max(...d) + Math.min(...d), d.length],
        `Largest − smallest = ${Math.max(...d)} − ${Math.min(...d)} = ${Math.max(...d) - Math.min(...d)}.`,
      );
    },
    () => {
      const n = hubR(1, 3);
      return mq(
        `A fair dice is rolled. What is the probability of a number less than ${n + 2}?`,
        `${n + 1}/6`,
        [`${n}/6`, `1/${n + 1}`, `${n + 2}/6`],
        `${n + 1} of the 6 numbers are less than ${n + 2} → ${n + 1}/6.`,
      );
    },
  ],
  'Number Theory, Sequences & Problem Solving': [
    () => {
      const a = hubR(1, 9),
        d = hubR(2, 7);
      const s = [0, 1, 2, 3].map((i) => a + i * d);
      return mq(
        `What comes next: ${s.join(', ')}, …?`,
        a + 4 * d,
        [a + 5 * d, a + 4 * d + 1, s[3] * 2],
        `The sequence adds ${d} each time: ${s[3]} + ${d} = ${a + 4 * d}.`,
      );
    },
    () => {
      const d = hubR(2, 6),
        c = hubR(-3, 5);
      return mq(
        `The nth term is ${d}n ${c < 0 ? '− ' + -c : '+ ' + c}. What is the 10th term?`,
        d * 10 + c,
        [d + 10 + c, d * 11 + c, d * 10],
        `${d} × 10 ${c < 0 ? '− ' + -c : '+ ' + c} = ${d * 10 + c}.`,
      );
    },
    () => {
      const a = hubR(2, 5),
        b = hubR(2, 5);
      return mq(
        `You have ${a} shirts and ${b} pairs of trousers. How many different outfits?`,
        a * b,
        [a + b, a * b + 1, a * b * 2],
        `Counting principle: ${a} × ${b} = ${a * b}.`,
      );
    },
  ],
};
function qMath(u, i) {
  const gens = MATH_GEN[u] || Object.values(MATH_GEN).flat();
  const g = hubPick(Array.isArray(gens) ? gens : [gens]);
  const x = g();
  if (!x) return null;
  return {
    k: 'math',
    i: i == null ? -1 : i,
    u: MATH_GEN[u] ? u : 'Foundations',
    type: 'math',
    q: x.q,
    opts: x.opts,
    ans: x.ans,
    why: x.why,
  };
}
// One question about a given lesson (any subject).
function hubQuestionFor(k, i) {
  const L = LIB[k].L[i];
  const makers =
    k === 'math' && MATH_GEN[L.u]
      ? [() => qMath(L.u, i), () => qMath(L.u, i), qIdea, qCloze]
      : [qIdea, qCloze, qWhich, qCloze];
  for (const f of hubShuffle(makers)) {
    const q = f.length ? f(k, i) : f();
    if (q) return q;
  }
  return qIdea(k, i) || qWhich(k, i);
}
// Pick N questions for a scope: a subject (k), a unit (u), or every subject (k='all').
function hubBuildSet(k, u, n, adaptive) {
  const subjects = k === 'all' ? TOPIC_KEYS : [k],
    out = [],
    seen = new Set();
  for (let tries = 0; out.length < n && tries < n * 12; tries++) {
    const kk = k === 'all' ? subjects[out.length % subjects.length] : k;
    let units = u ? [u] : hubUnits(kk);
    let unit = hubPick(units);
    if (adaptive && !u) {
      // weaker units are asked more often
      const ws = units.map((x) => Math.max(5, 105 - hubUnitScore(kk, x).p));
      let r = Math.random() * ws.reduce((a, b) => a + b, 0);
      unit = units[ws.findIndex((w) => (r -= w) < 0)] || unit;
    }
    let q;
    if (!u && Math.random() < 0.12) q = qBank(kk);
    if (!q) {
      const ls = hubLessonsOf(kk, unit);
      if (!ls.length) continue;
      const pick = hubPick(ls);
      q = hubQuestionFor(kk, pick.i);
    }
    if (!q || seen.has(q.q)) continue;
    seen.add(q.q);
    out.push(q);
  }
  return out;
}

/* ---------- the hub screen ---------- */
function openHub(k, tab) {
  HB.k = k || HB.k || 'all';
  HB.tab = tab || (HB.k === 'all' ? 'report' : 'overview');
  if (HB.tab !== 'exam') HB.exam = HB.exam && HB.exam.done ? null : HB.exam;
  showScreen('hub');
}
function hubTab(t) {
  HB.tab = t;
  renderHub();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}
function renderHub() {
  if (!HB.k || (HB.k !== 'all' && !LIB[HB.k])) {
    HB.k = 'all';
    if (!['report', 'exam', 'practice'].includes(HB.tab)) HB.tab = 'report';
  }
  const el = document.getElementById('screen-hub'),
    k = HB.k,
    all = k === 'all';
  const T = all
    ? {
        n: 'All subjects',
        i: '🎓',
        tag: 'Exams, reviews and endless practice across all 18 subjects.',
      }
    : LIB[k];
  const S = all ? { grad: 'from-violet-600 to-indigo-800' } : TOPIC_STYLE[k];
  const p = all
    ? Math.round(TOPIC_KEYS.reduce((s, x) => s + hubSubjectScore(x), 0) / TOPIC_KEYS.length)
    : hubSubjectScore(k);
  const tabs = all
    ? [
        ['report', '📊 My understanding'],
        ['exam', '📝 Exams'],
        ['practice', '♾️ Endless practice'],
      ]
    : [
        ['overview', '📘 Everything about it'],
        ['syllabus', '🗺️ Syllabus'],
        ['ideas', '💡 Key ideas'],
        ['exam', '📝 Exams'],
        ['report', '📊 My understanding'],
        ['practice', '♾️ Endless practice'],
      ];
  el.innerHTML = `
    <div class="bg-gradient-to-br ${S.grad} text-white">
      <div class="max-w-5xl mx-auto px-4 pt-6 pb-5">
        <button onclick="${all ? "showScreen('library')" : `openTopic('${k}')`}" class="text-white/80 hover:text-white text-sm font-bold">← ${all ? 'Home' : 'Back to the lessons'}</button>
        <div class="flex items-center gap-4 mt-3">
          <div class="text-5xl">${all ? moduleIcon('graduation-cap', 'lg') : topicBannerIcon(k)}</div>
          <div class="flex-1 min-w-0"><h1 class="text-2xl md:text-3xl font-extrabold">${all ? 'Exams & understanding' : 'Everything about ' + escHtml(T.n)}</h1><p class="text-white/85 text-sm mt-1">${escHtml(T.tag)}</p></div>
          ${hubRing(p)}
        </div>
        <select onchange="openHub(this.value)" class="mt-4 bg-white/15 border border-white/30 rounded-lg px-2 py-1.5 text-sm font-bold text-white">
          <option value="all" class="text-slate-900" ${all ? 'selected' : ''}>🎓 All subjects</option>
          ${TOPIC_KEYS.map((x) => `<option value="${x}" class="text-slate-900" ${x === k ? 'selected' : ''}>${escHtml(LIB[x].n)}</option>`).join('')}
        </select>
      </div>
      <div class="max-w-5xl mx-auto px-2 flex gap-1 overflow-x-auto">${tabs.map(([t, l]) => `<button onclick="hubTab('${t}')" class="shrink-0 px-3 py-2.5 text-sm font-bold rounded-t-xl ${HB.tab === t ? 'bg-slate-50 text-slate-900' : 'text-white/85 hover:bg-white/10'}">${l}</button>`).join('')}</div>
    </div>
    <div id="hub-body" class="max-w-5xl mx-auto px-4 py-6"></div>`;
  const body = document.getElementById('hub-body');
  ({
    overview: hubOverview,
    syllabus: hubSyllabus,
    ideas: hubIdeas,
    exam: hubExam,
    report: hubReport,
    practice: hubPractice,
  })[HB.tab](body);
  if (typeof refreshIcons === 'function') refreshIcons();
}
const hubCard = (inner, cls) =>
  `<div class="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm ${cls || ''}">${inner}</div>`;
const hubH = (t) => `<h2 class="font-extrabold text-slate-900 text-lg mb-3">${t}</h2>`;

/* ---- 📘 Overview ---- */
function hubOverview(body) {
  const k = HB.k,
    T = LIB[k],
    units = hubUnits(k),
    mins = T.L.reduce((s, L) => s + (L.m || 2), 0);
  const examples = T.L.filter((L) => L.x || /Example:/.test(L.b)).length,
    read = T.L.filter((_, i) => store.learned[k + '-' + i]).length;
  const exams = hubData().exams.filter((e) => e.k === k),
    best = exams.length ? Math.max(...exams.map((e) => e.pct)) : null;
  const fact = (v, l, e) =>
    `<div class="bg-white rounded-2xl border border-slate-200 p-4 text-center"><div class="text-2xl">${e}</div><div class="text-xl font-extrabold text-slate-900">${v}</div><div class="text-[11px] text-slate-500">${l}</div></div>`;
  const vids = (typeof VIDEO_LIB !== 'undefined' && VIDEO_LIB.topics && VIDEO_LIB.topics[k]) || [];
  const bw = HUB_BOOKWORDS[k],
    books =
      bw && typeof BOOKS !== 'undefined'
        ? BOOKS.filter((b) => bw.test(b.t + ' ' + b.s + ' ' + b.g)).slice(0, 6)
        : [];
  body.innerHTML = `
    <div class="grid md:grid-cols-3 gap-4">
      <div class="md:col-span-2" id="hub-wiki">${hubCard('<p class="text-sm text-slate-400">Loading an introduction to ' + escHtml(T.n) + '…</p>')}</div>
      ${hubCard(`${hubH('🚀 Start here')}
        <button onclick="continueTopicFor('${k}')" class="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-sm">▶ Continue learning</button>
        <button onclick="hubTab('exam')" class="w-full mt-2 bg-violet-600 hover:bg-violet-700 text-white font-bold py-2.5 rounded-xl text-sm">📝 Take an exam</button>
        <button onclick="hubTab('practice')" class="w-full mt-2 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl text-sm">♾️ Endless practice</button>
        <button onclick="hubAskAI('plan')" class="w-full mt-2 pbtn">🤖 Ask AI for a study plan</button>`)}
    </div>
    <div class="grid grid-cols-2 md:grid-cols-6 gap-3 mt-4">
      ${fact(T.L.length, 'lessons', '📚')}${fact(units.length, 'units', '🗺️')}${fact(Math.round(mins / 60) + ' h', 'to learn it all', '⏱')}${fact(examples, 'worked examples', '🧪')}${fact(read, 'lessons you read', '✓')}${fact(best == null ? '—' : best + '%', 'best exam', '🏅')}
    </div>
    <div class="mt-4">${hubCard(`${hubH('🗺️ What you will learn')}
      <div class="grid sm:grid-cols-2 gap-3">${units
        .map((u, ui) => {
          const ls = hubLessonsOf(k, u),
            sc = hubUnitScore(k, u);
          return `<button onclick="HB.unitOpen='${escHtml(u)}';hubTab('syllabus')" class="text-left rounded-xl border border-slate-200 hover:border-emerald-300 p-3">
          <div class="flex items-center gap-2"><span class="w-7 h-7 rounded-lg bg-slate-900 text-white text-xs font-black flex items-center justify-center">${ui + 1}</span><span class="font-bold text-sm text-slate-900 flex-1">${escHtml(u)}</span><span class="text-[11px] text-slate-400">${ls.length} lessons</span></div>
          <p class="text-xs text-slate-500 mt-1.5 line-clamp-2">${ls
            .slice(0, 4)
            .map((x) => escHtml(x.L.t))
            .join(' · ')}…</p><div class="mt-2">${hubBar(sc.p)}</div></button>`;
        })
        .join('')}</div>`)}</div>
    ${vids.length ? `<div class="mt-4">${hubCard(`${hubH('📺 Videos')}<div class="grid sm:grid-cols-2 md:grid-cols-3 gap-2">${vids.map((v) => `<a href="${v.u}" target="_blank" rel="noopener" class="flex items-center gap-2 rounded-xl border border-slate-200 hover:border-rose-300 p-3 text-sm font-bold text-slate-800"><span class="text-xl">${v.e || '▶'}</span>${escHtml(v.t)}</a>`).join('')}</div>`)}</div>` : ''}
    ${books.length ? `<div class="mt-4">${hubCard(`${hubH('📖 Books to read')}<div class="grid sm:grid-cols-2 md:grid-cols-3 gap-2">${books.map((b) => `<button onclick="openBook('${b.id}')" class="text-left rounded-xl border border-slate-200 hover:border-amber-300 p-3"><p class="font-bold text-sm text-slate-900">${escHtml(b.t)}</p><p class="text-xs text-slate-500">${escHtml(b.a)}${b.pg ? ' · 📖 read on the site' : ''}</p></button>`).join('')}</div>`)}</div>` : ''}
    <div class="mt-4">${hubCard(`${hubH('♾️ Never stop learning')}<p class="text-sm text-slate-600">The lessons are only the start. Go deeper with endless reading about ${escHtml(T.n)} from the world's encyclopedia, or practise forever — the questions never run out.</p>
      <div class="flex flex-wrap gap-2 mt-3"><button onclick="openTopic('${k}');setTimeout(()=>{const f=document.getElementById('subject-feed')||document.querySelector('[id*=feed]');f&&f.scrollIntoView({behavior:'smooth'})},400)" class="pbtn">📰 Endless reading</button><button onclick="openExplore('${escHtml(HUB_WIKI[k] || T.n)}')" class="pbtn">🔎 Explore ${escHtml(T.n)}</button><button onclick="hubTab('practice')" class="pbtn">♾️ Endless practice</button></div>`)}</div>`;
  hubLoadWiki(k);
}
function continueTopicFor(k) {
  state.topic = k;
  continueTopic();
}
async function hubLoadWiki(k) {
  const box = () => document.getElementById('hub-wiki');
  let w = HB.wiki[k];
  if (!w) {
    try {
      const r = await fetch(
        'https://en.wikipedia.org/api/rest_v1/page/summary/' +
          encodeURIComponent(HUB_WIKI[k] || LIB[k].n),
      );
      w = await r.json();
      HB.wiki[k] = w;
    } catch (e) {
      w = null;
    }
  }
  if (!box() || HB.k !== k || HB.tab !== 'overview') return;
  const T = LIB[k];
  box().innerHTML = hubCard(`${hubH('📘 What is ' + escHtml(T.n) + '?')}
    <div class="flex gap-4 items-start">${w && w.thumbnail ? `<img src="${w.thumbnail.source}" alt="" class="w-28 h-28 object-cover rounded-xl shrink-0 cursor-pointer" onclick="typeof picOpenList==='function'&&picOpenList([{src:'${(w.originalimage || w.thumbnail).source}',title:'${escHtml(T.n).replace(/'/g, '')}'}],0)">` : `<div class="text-6xl">${topicIcon(k, 'lg')}</div>`}
    <div class="text-sm text-slate-700 leading-relaxed">${w && w.extract ? escHtml(w.extract) : escHtml(T.tag)}</div></div>
    <div class="flex flex-wrap gap-2 mt-3"><button onclick="openExplore('${escHtml(HUB_WIKI[k] || T.n).replace(/'/g, '')}')" class="pbtn">📖 Read the full article</button>${typeof narrate === 'function' && w && w.extract ? `<button onclick="narrate([[HB.wiki['${k}'].extract,'en']])" class="pbtn">🔊 Listen</button>` : ''}</div>
    <p class="text-[11px] text-slate-400 mt-2">From Wikipedia (CC BY-SA).</p>`);
}

/* ---- 🗺️ Syllabus ---- */
function hubSyllabus(body) {
  const k = HB.k;
  body.innerHTML = hubUnits(k)
    .map((u, ui) => {
      const ls = hubLessonsOf(k, u),
        sc = hubUnitScore(k, u),
        done = ls.filter((x) => store.learned[k + '-' + x.i]).length,
        lv = hubLevel(sc.p);
      return `<details class="bg-white rounded-2xl border border-slate-200 mb-3 overflow-hidden" ${HB.unitOpen === u ? 'open' : ''}>
      <summary class="cursor-pointer list-none px-4 py-3.5 hover:bg-slate-50">
        <div class="flex items-center gap-3"><span class="w-9 h-9 rounded-xl bg-slate-900 text-white text-xs font-black flex items-center justify-center shrink-0">${ui + 1}</span>
          <div class="flex-1 min-w-0"><p class="font-extrabold text-slate-900 text-sm">${escHtml(u)}</p><p class="text-[11px] text-slate-500">${done}/${ls.length} read · understanding ${sc.p}% <span class="${lv[3]} font-bold">${lv[2]} ${lv[1]}</span>${sc.tested ? '' : ' · not tested yet'}</p><div class="mt-1.5">${hubBar(sc.p)}</div></div></div>
      </summary>
      <div class="px-4 pb-4">
        <div class="flex flex-wrap gap-2 mb-3"><button onclick="hubStartExam('${k}',${JSON.stringify(u).replace(/"/g, '&quot;')},10,false)" class="pbtn">📝 Unit exam (10)</button><button onclick="HB.pracUnit=${JSON.stringify(u).replace(/"/g, '&quot;')};HB.prac=null;hubTab('practice')" class="pbtn">♾️ Practise this unit</button></div>
        <ol class="space-y-1">${ls
          .map(({ L, i }) => {
            const a = hubData().qa[k + '-' + i];
            return `<li><button onclick="openLesson('${k}',${i})" class="w-full flex items-center gap-2 text-left text-sm rounded-lg px-2 py-1.5 hover:bg-slate-50"><span class="w-6 text-center text-xs ${store.learned[k + '-' + i] ? 'text-emerald-600 font-bold' : 'text-slate-400'}">${store.learned[k + '-' + i] ? '✓' : i + 1}</span><span class="flex-1 text-slate-800">${escHtml(L.t)}</span>${a ? `<span class="text-[11px] ${a[0] / a[1] >= 0.7 ? 'text-emerald-600' : 'text-rose-600'} font-bold">${Math.round((a[0] / a[1]) * 100)}%</span>` : ''}</button></li>`;
          })
          .join('')}</ol>
      </div></details>`;
    })
    .join('');
}

/* ---- 💡 Key ideas (study guide) ---- */
function hubIdeas(body) {
  const k = HB.k,
    q = HB.ideaQ.toLowerCase();
  const groups = hubUnits(k)
    .map((u) => ({
      u,
      ls: hubLessonsOf(k, u).filter(
        ({ L }) => !q || (L.t + ' ' + (L.i || '')).toLowerCase().includes(q),
      ),
    }))
    .filter((g) => g.ls.length);
  body.innerHTML =
    hubCard(`<div class="flex flex-wrap gap-2 items-center mb-3"><h2 class="font-extrabold text-slate-900 text-lg flex-1">💡 Every key idea in ${escHtml(LIB[k].n)}</h2>
      <button onclick="hubStudyGuide()" class="pbtn">⬇️ Download study guide</button></div>
    <input id="hub-idea-q" value="${escHtml(HB.ideaQ)}" oninput="HB.ideaQ=this.value;hubIdeas(document.getElementById('hub-body'));const f=document.getElementById('hub-idea-q');f.focus();f.setSelectionRange(f.value.length,f.value.length)" placeholder="Search the key ideas…" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-4 outline-none focus:border-violet-400">
    ${groups.map((g) => `<h3 class="font-extrabold text-slate-800 text-sm mt-4 mb-2">${escHtml(g.u)}</h3><ul class="space-y-1.5">${g.ls.map(({ L, i }) => `<li class="text-sm"><button onclick="openLesson('${k}',${i})" class="font-bold text-slate-900 hover:text-emerald-700 text-left">${escHtml(L.t)}</button> — <span class="text-slate-600">${escHtml(L.i || '')}</span></li>`).join('')}</ul>`).join('') || '<p class="text-sm text-slate-400">Nothing matches.</p>'}`);
}
function hubStudyGuide() {
  const k = HB.k,
    T = LIB[k];
  const txt =
    `${T.n} — study guide (OPENLEARN LAB)\n${'='.repeat(40)}\n${T.tag}\n\n` +
    hubUnits(k)
      .map(
        (u, ui) =>
          `${ui + 1}. ${u}\n` +
          hubLessonsOf(k, u)
            .map(({ L }) => `   • ${L.t}: ${L.i || ''}`)
            .join('\n'),
      )
      .join('\n\n') +
    '\n';
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type: 'text/plain' }));
  a.download = `${T.n.replace(/\W+/g, '-').toLowerCase()}-study-guide.txt`;
  a.click();
}

/* ---- 📝 Exams ---- */
function hubExam(body) {
  const k = HB.k,
    E = HB.exam;
  if (E && !E.done) return hubExamQuestion(body);
  if (E && E.done) return hubExamResult(body);
  const units = k === 'all' ? [] : hubUnits(k),
    hist = hubData()
      .exams.filter((e) => k === 'all' || e.k === k)
      .slice(-12)
      .reverse();
  body.innerHTML = `<div class="grid md:grid-cols-2 gap-4">
    ${hubCard(`${hubH('📝 Start an exam')}
      <p class="text-sm text-slate-500 mb-3">A real test: no hints until the end. Then you get your grade, how well you understand each unit, and a review of every answer.</p>
      <label class="block text-xs font-bold text-slate-500 mb-1">What to test</label>
      <select id="hub-ex-scope" class="w-full border border-slate-200 rounded-xl px-3 py-2 text-sm mb-3">${k === 'all' ? '<option value="">All 18 subjects (mixed)</option>' : `<option value="">The whole subject</option>${units.map((u) => `<option>${escHtml(u)}</option>`).join('')}`}</select>
      <label class="block text-xs font-bold text-slate-500 mb-1">Questions</label>
      <div class="grid grid-cols-4 gap-2 mb-3" id="hub-ex-n">${[10, 20, 30, 50].map((n, j) => `<button onclick="document.querySelectorAll('#hub-ex-n button').forEach(b=>b.classList.remove('bg-slate-900','text-white'));this.classList.add('bg-slate-900','text-white');HB.exN=${n}" class="py-2 rounded-xl border border-slate-200 text-sm font-bold ${(HB.exN || 20) === n ? 'bg-slate-900 text-white' : ''}">${n}</button>`).join('')}</div>
      <label class="flex items-center gap-2 text-sm text-slate-600 mb-4"><input id="hub-ex-timed" type="checkbox"> ⏱ Timed (1 minute per question)</label>
      <button onclick="hubStartExam(HB.k, document.getElementById('hub-ex-scope').value, HB.exN||20, document.getElementById('hub-ex-timed').checked)" class="w-full bg-violet-600 hover:bg-violet-700 text-white font-bold py-3 rounded-xl">Start the exam →</button>`)}
    ${hubCard(`${hubH('🏅 Your past exams')}${hist.length ? `<ul class="divide-y divide-slate-100">${hist.map((e) => `<li class="py-2 flex items-center gap-3 text-sm"><span class="w-12 text-center font-black ${e.pct >= 75 ? 'text-emerald-600' : e.pct >= 50 ? 'text-amber-600' : 'text-rose-600'}">${e.grade}</span><span class="flex-1 min-w-0"><b class="text-slate-800">${escHtml(e.title)}</b><br><span class="text-xs text-slate-500">${new Date(e.t).toLocaleDateString()} · ${e.c}/${e.n} correct · ${Math.round(e.secs / 60)} min</span></span><span class="font-bold text-slate-700">${e.pct}%</span></li>`).join('')}</ul>` : '<p class="text-sm text-slate-400">No exams yet. Your results will appear here.</p>'}`)}
  </div>`;
}
function hubStartExam(k, u, n, timed) {
  const qs = hubBuildSet(k, u || null, n, false);
  if (!qs.length) {
    alert('Not enough lessons to make an exam here yet.');
    return;
  }
  HB.k = k;
  HB.tab = 'exam';
  HB.exam = {
    k,
    u: u || null,
    qs,
    i: 0,
    picks: [],
    start: Date.now(),
    timed,
    limit: timed ? qs.length * 60 : 0,
    done: false,
    title:
      (k === 'all' ? 'All subjects' : LIB[k].n) +
      (u ? ' — ' + u : '') +
      ` (${qs.length} questions)`,
  };
  if (document.getElementById('screen-hub').classList.contains('hidden')) showScreen('hub');
  else renderHub();
}
function hubExamQuestion(body) {
  const E = HB.exam,
    q = E.qs[E.i],
    left = E.limit ? Math.max(0, E.limit - Math.round((Date.now() - E.start) / 1000)) : 0;
  body.innerHTML = `<div class="max-w-2xl mx-auto">${hubCard(`
    <div class="flex items-center gap-3 text-xs font-bold text-slate-500 mb-2"><span class="flex-1">${escHtml(E.title)}</span>${E.limit ? `<span id="hub-timer" class="${left < 60 ? 'text-rose-600' : ''}">⏱ ${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}</span>` : ''}<span>${E.i + 1} / ${E.qs.length}</span></div>
    ${hubBar((E.i / E.qs.length) * 100, 'bg-violet-500')}
    <p class="text-[11px] uppercase tracking-wider text-slate-400 font-bold mt-4">${q.k !== 'all' && LIB[q.k] ? topicIcon(q.k, 'sm') + ' ' + escHtml(LIB[q.k].n) + ' · ' : ''}${escHtml(q.u)}</p>
    <p class="text-lg font-extrabold text-slate-900 mt-1 leading-snug">${escHtml(q.q)}</p>
    <div class="grid gap-2 mt-4">${q.opts.map((o, j) => `<button onclick="hubExamPick(${j})" class="text-left rounded-xl border-2 ${E.picks[E.i] === j ? 'border-violet-500 bg-violet-50' : 'border-slate-200 hover:border-violet-300'} px-4 py-3 text-sm font-semibold text-slate-800"><span class="inline-block w-6 font-black text-violet-600">${'ABCD'[j]}</span>${escHtml(o)}</button>`).join('')}</div>
    <div class="flex gap-2 mt-5"><button onclick="if(HB.exam.i>0){HB.exam.i--;renderHub()}" class="pbtn" ${E.i ? '' : 'disabled'}>← Back</button><span class="flex-1"></span>
      ${E.i < E.qs.length - 1 ? `<button onclick="HB.exam.i++;renderHub()" class="bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-sm">${E.picks[E.i] == null ? 'Skip' : 'Next'} →</button>` : ''}
      <button onclick="hubFinishExam()" class="bg-violet-600 hover:bg-violet-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm">Finish ✓</button></div>`)}</div>`;
  clearInterval(HB.timer);
  if (E.limit)
    HB.timer = setInterval(() => {
      const t = document.getElementById('hub-timer');
      if (!t || !HB.exam || HB.exam.done) {
        clearInterval(HB.timer);
        return;
      }
      const l = Math.max(0, E.limit - Math.round((Date.now() - E.start) / 1000));
      t.textContent = '⏱ ' + Math.floor(l / 60) + ':' + String(l % 60).padStart(2, '0');
      if (l < 60) t.classList.add('text-rose-600');
      if (!l) hubFinishExam(true);
    }, 1000);
}
function hubExamPick(j) {
  const E = HB.exam;
  E.picks[E.i] = j;
  if (E.i < E.qs.length - 1) {
    E.i++;
  }
  renderHub();
}
function hubFinishExam(timeUp) {
  const E = HB.exam;
  if (!E || E.done) return;
  const unanswered = E.qs.filter((_, j) => E.picks[j] == null).length;
  if (
    !timeUp &&
    unanswered &&
    !confirm(
      `You left ${unanswered} question${unanswered > 1 ? 's' : ''} unanswered. Finish anyway?`,
    )
  )
    return;
  clearInterval(HB.timer);
  E.done = true;
  E.secs = Math.round((Date.now() - E.start) / 1000);
  E.c = E.qs.filter((q, j) => E.picks[j] != null && q.opts[E.picks[j]] === q.ans).length;
  E.pct = Math.round((E.c / E.qs.length) * 100);
  E.grade =
    E.pct >= 90
      ? 'A+'
      : E.pct >= 80
        ? 'A'
        : E.pct >= 70
          ? 'B'
          : E.pct >= 60
            ? 'C'
            : E.pct >= 50
              ? 'D'
              : 'F';
  E.qs.forEach((q, j) => hubRecord(q, E.picks[j] != null && q.opts[E.picks[j]] === q.ans));
  const s = hubData();
  s.exams.push({
    k: E.k,
    u: E.u,
    title: E.title,
    n: E.qs.length,
    c: E.c,
    pct: E.pct,
    grade: E.grade,
    secs: E.secs,
    t: Date.now(),
  });
  if (s.exams.length > 100) s.exams = s.exams.slice(-100);
  save();
  renderHub();
  try {
    if (E.pct >= 70 && typeof beep === 'function') beep(880, 0.12, 'triangle');
  } catch (e) {}
}
function hubExamResult(body) {
  const E = HB.exam,
    lv = hubLevel(E.pct);
  const byUnit = {};
  E.qs.forEach((q, j) => {
    const key = (q.k !== E.k ? LIB[q.k].n + ' · ' : '') + q.u,
      b = byUnit[key] || (byUnit[key] = [0, 0]);
    b[1]++;
    if (E.picks[j] != null && q.opts[E.picks[j]] === q.ans) b[0]++;
  });
  const msg =
    E.pct >= 90
      ? 'Outstanding — you really understand this. Try a longer or timed exam to prove it again!'
      : E.pct >= 75
        ? 'Strong understanding. Review the few mistakes below and you will master it.'
        : E.pct >= 50
          ? 'Good start — you understand the basics. Re-read the lessons you missed, then try again.'
          : 'This topic is still new for you. That is fine! Read the lessons below, use endless practice, then retake the exam.';
  body.innerHTML = `<div class="max-w-3xl mx-auto space-y-4">
    ${hubCard(`<div class="flex flex-wrap items-center gap-5"><div class="text-center"><div class="text-6xl font-black ${E.pct >= 75 ? 'text-emerald-600' : E.pct >= 50 ? 'text-amber-600' : 'text-rose-600'}">${E.grade}</div><div class="text-xs text-slate-500">grade</div></div>
      <div class="flex-1 min-w-[12rem]"><p class="text-xs font-bold text-slate-400 uppercase tracking-wider">${escHtml(E.title)}</p><p class="text-3xl font-extrabold text-slate-900">${E.pct}% <span class="text-base ${lv[3]}">${lv[2]} ${lv[1]}</span></p><p class="text-sm text-slate-600">${E.c} of ${E.qs.length} correct · ${Math.floor(E.secs / 60)} min ${E.secs % 60} s</p><p class="text-sm text-slate-700 mt-2">${msg}</p></div></div>
      <div class="flex flex-wrap gap-2 mt-4"><button onclick="hubStartExam('${E.k}',${E.u ? JSON.stringify(E.u).replace(/"/g, '&quot;') : 'null'},${E.qs.length},${!!E.limit})" class="pbtn">↻ New exam, same topic</button><button onclick="HB.exam=null;hubTab('report')" class="pbtn">📊 My understanding</button><button onclick="HB.exam=null;HB.prac=null;hubTab('practice')" class="pbtn">♾️ Practise my weak spots</button><button onclick="hubAskAI('exam')" class="pbtn">🤖 AI review of my answers</button></div>`)}
    ${hubCard(
      `${hubH('📊 How well you understand each part')}<div class="space-y-2">${Object.entries(
        byUnit,
      )
        .map(
          ([u, [c, n]]) =>
            `<div><div class="flex justify-between text-sm"><span class="font-bold text-slate-800">${escHtml(u)}</span><span class="text-slate-500">${c}/${n}</span></div>${hubBar(Math.round((c / n) * 100))}</div>`,
        )
        .join('')}</div>`,
    )}
    ${hubCard(
      `${hubH('🔍 Review every answer')}<ol class="space-y-3">${E.qs
        .map((q, j) => {
          const p = E.picks[j],
            ok = p != null && q.opts[p] === q.ans;
          return `<li class="rounded-xl border ${ok ? 'border-emerald-200 bg-emerald-50/50' : 'border-rose-200 bg-rose-50/50'} p-3"><p class="text-sm font-bold text-slate-900">${ok ? '✅' : '❌'} ${j + 1}. ${escHtml(q.q)}</p>
        ${ok ? `<p class="text-sm text-emerald-800 mt-1">Your answer: <b>${escHtml(q.ans)}</b></p>` : `<p class="text-sm text-rose-800 mt-1">Your answer: <b>${p == null ? '(no answer)' : escHtml(q.opts[p])}</b></p><p class="text-sm text-emerald-800">Correct answer: <b>${escHtml(q.ans)}</b></p>`}
        ${q.why ? `<p class="text-xs text-slate-600 mt-1">💡 ${escHtml(q.why)}</p>` : ''}
        ${q.i >= 0 ? `<button onclick="openLesson('${q.k}',${q.i})" class="text-xs font-bold text-violet-700 underline mt-1">Read the lesson “${escHtml(LIB[q.k].L[q.i].t)}” →</button>` : ''}</li>`;
        })
        .join('')}</ol>`,
    )}
  </div>`;
}

/* ---- 📊 My understanding ---- */
function hubReport(body) {
  const k = HB.k;
  if (k === 'all') {
    const rows = TOPIC_KEYS.map((x) => ({
      x,
      p: hubSubjectScore(x),
      read: countTopic(x),
      n: LIB[x].L.length,
    })).sort((a, b) => b.p - a.p);
    const st = hubData().hubStats,
      acc = st.answered ? Math.round((st.correct / st.answered) * 100) : 0;
    body.innerHTML = `<div class="grid md:grid-cols-3 gap-4 mb-4">
      ${hubCard(`<p class="text-xs font-bold text-slate-400 uppercase">Questions answered</p><p class="text-3xl font-extrabold text-slate-900">${st.answered}</p><p class="text-sm text-slate-500">${acc}% correct</p>`)}
      ${hubCard(`<p class="text-xs font-bold text-slate-400 uppercase">Exams taken</p><p class="text-3xl font-extrabold text-slate-900">${hubData().exams.length}</p><p class="text-sm text-slate-500">${hubData().exams.length ? 'average ' + Math.round(hubData().exams.reduce((s, e) => s + e.pct, 0) / hubData().exams.length) + '%' : 'take your first one!'}</p>`)}
      ${hubCard(`<p class="text-xs font-bold text-slate-400 uppercase">Best practice streak</p><p class="text-3xl font-extrabold text-slate-900">🔥 ${st.bestStreak || 0}</p><p class="text-sm text-slate-500">correct in a row</p>`)}
    </div>
    ${hubCard(`${hubH('📊 How much you understand each subject')}<div class="space-y-3">${rows
      .map((r) => {
        const lv = hubLevel(r.p);
        return `<button onclick="openHub('${r.x}','report')" class="w-full text-left"><div class="flex items-center gap-2 text-sm"><span class="w-6">${topicIcon(r.x, 'sm')}</span><span class="font-bold text-slate-800 flex-1">${escHtml(LIB[r.x].n)}</span><span class="text-xs text-slate-500">${r.read}/${r.n} read</span><span class="w-28 text-right text-xs font-bold ${lv[3]}">${r.p}% ${lv[2]} ${lv[1]}</span></div><div class="mt-1">${hubBar(r.p)}</div></button>`;
      })
      .join('')}</div>
      <p class="text-xs text-slate-400 mt-4">Understanding = 30% lessons read + 70% correct answers in exams, practice and lesson checks (recent answers count most).</p>
      <div class="flex flex-wrap gap-2 mt-3"><button onclick="hubTab('exam')" class="pbtn">📝 Mixed exam</button><button onclick="hubTab('practice')" class="pbtn">♾️ Mixed endless practice</button><button onclick="hubAskAI('report')" class="pbtn">🤖 Ask AI to review my progress</button></div>`)}`;
    return;
  }
  const units = hubUnits(k).map((u) => ({ u, ...hubUnitScore(k, u) }));
  const tested = units.filter((x) => x.tested),
    strong = tested
      .slice()
      .sort((a, b) => b.p - a.p)
      .slice(0, 3),
    weak = units
      .slice()
      .sort((a, b) => a.p - b.p)
      .slice(0, 3);
  const weakLessons = Object.entries(hubData().qa)
    .filter(([id, a]) => id.startsWith(k + '-') && a[1] >= 1 && a[0] / a[1] < 0.67)
    .map(([id, a]) => ({ i: +id.split('-').pop(), acc: a[0] / a[1] }))
    .sort((a, b) => a.acc - b.acc)
    .slice(0, 8);
  const p = hubSubjectScore(k),
    lv = hubLevel(p);
  const advice = !tested.length
    ? `You haven't been tested on ${LIB[k].n} yet, so this score only counts lessons read. Take a short exam to find out how much you really understand.`
    : p >= 90
      ? `Excellent — you have mastered ${LIB[k].n}! Keep it fresh with endless practice, or teach a friend.`
      : p >= 75
        ? `Strong! Focus on ${weak
            .map((w) => w.u)
            .slice(0, 2)
            .join(' and ')} to reach mastery.`
        : p >= 50
          ? `Good progress. Your weakest areas are ${weak
              .map((w) => w.u)
              .slice(0, 2)
              .join(' and ')} — read those lessons again, then practise them.`
          : `You are just getting started. Read the lessons in ${weak[0].u} first, then use the unit exam to check.`;
  body.innerHTML = `<div class="grid md:grid-cols-3 gap-4">
    ${hubCard(`<p class="text-xs font-bold text-slate-400 uppercase">Your understanding</p><p class="text-4xl font-extrabold text-slate-900">${p}%</p><p class="font-bold ${lv[3]}">${lv[2]} ${lv[1]}</p><p class="text-sm text-slate-600 mt-2">${advice}</p>`, 'md:col-span-2')}
    ${hubCard(`<p class="text-xs font-bold text-slate-400 uppercase mb-2">Next steps</p><button onclick="hubStartExam('${k}',null,10,false)" class="w-full pbtn mb-2">📝 Quick exam (10)</button><button onclick="HB.prac=null;HB.pracUnit='';hubTab('practice')" class="w-full pbtn mb-2">♾️ Practise weak spots</button><button onclick="hubAskAI('report')" class="w-full pbtn">🤖 AI review</button>`)}
  </div>
  <div class="mt-4">${hubCard(
    `${hubH('🗺️ Understanding of each unit')}<div class="space-y-3">${units
      .map((x) => {
        const l = hubLevel(x.p);
        return `<div><div class="flex items-center gap-2 text-sm"><span class="font-bold text-slate-800 flex-1">${escHtml(x.u)}</span><span class="text-xs text-slate-500">${Math.round(x.read * 100)}% read${x.tested ? ' · ' + Math.round((x.acc || 0) * 100) + '% correct (' + x.n + ' answers)' : ' · not tested'}</span><span class="w-24 text-right text-xs font-bold ${l[3]}">${x.p}% ${l[2]}</span></div><div class="mt-1">${hubBar(x.p)}</div></div>`;
      })
      .join('')}</div>`,
  )}</div>
  <div class="grid md:grid-cols-2 gap-4 mt-4">
    ${hubCard(`${hubH('💪 Strongest')}${strong.length ? strong.map((x) => `<p class="text-sm"><b>${escHtml(x.u)}</b> — ${x.p}%</p>`).join('') : '<p class="text-sm text-slate-400">Answer some questions to see your strengths.</p>'}`)}
    ${hubCard(`${hubH('📌 Lessons to review')}${weakLessons.length ? weakLessons.map((w) => `<button onclick="openLesson('${k}',${w.i})" class="block text-left text-sm font-bold text-violet-700 hover:underline">${escHtml(LIB[k].L[w.i].t)} <span class="text-xs text-rose-600">(${Math.round(w.acc * 100)}% correct)</span></button>`).join('') : '<p class="text-sm text-slate-400">No weak lessons found yet — great, or take an exam to find them.</p>'}`)}
  </div>`;
}

/* ---- ♾️ Endless practice ---- */
function hubPractice(body) {
  const k = HB.k;
  if (!HB.prac || HB.prac.k !== k) HB.prac = { k, q: null, picked: null, streak: 0, n: 0, c: 0 };
  const P = HB.prac;
  if (!P.q) P.q = hubBuildSet(k, HB.pracUnit || null, 1, true)[0] || null;
  const q = P.q,
    units = k === 'all' ? [] : hubUnits(k);
  if (!q) {
    body.innerHTML = hubCard(
      '<p class="text-sm text-slate-500">No questions available here yet.</p>',
    );
    return;
  }
  const ok = P.picked != null && q.opts[P.picked] === q.ans;
  body.innerHTML = `<div class="max-w-2xl mx-auto">
    <div class="flex flex-wrap items-center gap-2 mb-3 text-sm">
      ${k !== 'all' ? `<select onchange="HB.pracUnit=this.value;HB.prac.q=null;HB.prac.picked=null;renderHub()" class="border border-slate-200 rounded-lg px-2 py-1.5 text-sm"><option value="">🎯 Adaptive (my weak spots)</option>${units.map((u) => `<option ${HB.pracUnit === u ? 'selected' : ''}>${escHtml(u)}</option>`).join('')}</select>` : ''}
      <span class="flex-1"></span><span class="font-bold text-slate-700">🔥 ${P.streak}</span><span class="text-slate-500">· ${P.c}/${P.n} correct</span>
    </div>
    ${hubCard(`<p class="text-[11px] uppercase tracking-wider text-slate-400 font-bold">${LIB[q.k] ? topicIcon(q.k, 'sm') + ' ' + escHtml(LIB[q.k].n) + ' · ' : ''}${escHtml(q.u)} · question ${P.n + (P.picked == null ? 1 : 0)}</p>
      <p class="text-lg font-extrabold text-slate-900 mt-1 leading-snug">${escHtml(q.q)}</p>
      <div class="grid gap-2 mt-4">${q.opts
        .map((o, j) => {
          const st =
            P.picked == null
              ? 'border-slate-200 hover:border-violet-300'
              : o === q.ans
                ? 'border-emerald-500 bg-emerald-50'
                : j === P.picked
                  ? 'border-rose-400 bg-rose-50'
                  : 'border-slate-200 opacity-60';
          return `<button ${P.picked == null ? `onclick="hubPracPick(${j})"` : 'disabled'} class="text-left rounded-xl border-2 ${st} px-4 py-3 text-sm font-semibold text-slate-800"><span class="inline-block w-6 font-black text-violet-600">${'ABCD'[j]}</span>${escHtml(o)}</button>`;
        })
        .join('')}</div>
      ${
        P.picked != null
          ? `<div class="mt-4 rounded-xl ${ok ? 'bg-emerald-50 text-emerald-900' : 'bg-rose-50 text-rose-900'} p-3 text-sm"><b>${ok ? '✅ Correct!' : '❌ Not quite.'}</b> ${ok ? '' : 'The answer is <b>' + escHtml(q.ans) + '</b>.'} ${q.why ? '<br><span class="text-slate-700">💡 ' + escHtml(q.why) + '</span>' : ''}</div>
        <div class="flex gap-2 mt-3">${q.i >= 0 ? `<button onclick="openLesson('${q.k}',${q.i})" class="pbtn">📖 Read the lesson</button>` : ''}<span class="flex-1"></span><button id="hub-next" onclick="HB.prac.q=null;HB.prac.picked=null;renderHub()" class="bg-violet-600 hover:bg-violet-700 text-white font-bold px-5 py-2.5 rounded-xl text-sm">Next question →</button></div>`
          : ''
      }`)}
    <p class="text-xs text-slate-400 text-center mt-3">♾️ The questions never run out. Each answer updates how much you understand ${k === 'all' ? 'each subject' : escHtml(LIB[k].n)}.</p></div>`;
  if (P.picked != null) {
    const n = document.getElementById('hub-next');
    if (n) n.focus();
  }
}
function hubPracPick(j) {
  const P = HB.prac,
    ok = P.q.opts[j] === P.q.ans;
  P.picked = j;
  P.n++;
  if (ok) {
    P.c++;
    P.streak++;
  } else P.streak = 0;
  hubRecord(P.q, ok);
  const st = hubData().hubStats;
  st.bestStreak = Math.max(st.bestStreak || 0, P.streak);
  save();
  renderHub();
  try {
    if (typeof beep === 'function') beep(ok ? 880 : 220, 0.08, ok ? 'triangle' : 'sawtooth');
  } catch (e) {}
}

/* ---- 🤖 AI review ---- */
function hubAskAI(kind) {
  const k = HB.k,
    all = k === 'all';
  let ask;
  if (kind === 'exam' && HB.exam) {
    const E = HB.exam,
      wrong = E.qs
        .map((q, j) => ({ q, p: E.picks[j] }))
        .filter((x) => x.p == null || x.q.opts[x.p] !== x.q.ans)
        .slice(0, 12);
    ask =
      `I just took an exam: ${E.title}. I scored ${E.pct}% (${E.c}/${E.qs.length}). These are the questions I got wrong:\n` +
      wrong
        .map(
          (x) =>
            `- ${x.q.q} (my answer: ${x.p == null ? 'none' : x.q.opts[x.p]}; correct: ${x.q.ans})`,
        )
        .join('\n') +
      `\nPlease review how much I understand, explain my mistakes simply, and give me a short plan to improve.`;
  } else if (kind === 'plan')
    ask = `Make me a 2-week study plan for ${LIB[k].n}. My understanding is ${hubSubjectScore(k)}%. Units: ${hubUnits(
      k,
    )
      .map((u) => u + ' (' + hubUnitScore(k, u).p + '%)')
      .join(', ')}.`;
  else
    ask = all
      ? `Review my learning progress. My understanding per subject: ${TOPIC_KEYS.map((x) => LIB[x].n + ' ' + hubSubjectScore(x) + '%').join(', ')}. What should I focus on next and why?`
      : `Review how much I understand ${LIB[k].n}. My understanding per unit: ${hubUnits(k)
          .map((u) => u + ' ' + hubUnitScore(k, u).p + '%')
          .join(', ')}. Tell me my strengths, weaknesses and exactly what to study next.`;
  if (typeof openAIStudio === 'function') openAIStudio({ fresh: true, mode: 'revise', ask });
}

/* ---------- ✏️ "Check your understanding" on every lesson ---------- */
const LC = { qs: [], picks: [] };
function renderLessonCheck() {
  const host =
    document.getElementById('lesson-check') ||
    (() => {
      const lp = document.getElementById('lesson-plus');
      if (!lp) return null;
      const d = document.createElement('div');
      d.id = 'lesson-check';
      d.className = 'mt-6';
      lp.parentNode.insertBefore(d, lp);
      return d;
    })();
  if (!host || !LIB[state.topic] || !LIB[state.topic].L[state.idx]) return;
  const k = state.topic,
    i = state.idx,
    L = LIB[k].L[i];
  if (LC.key !== k + '-' + i) {
    LC.key = k + '-' + i;
    LC.picks = [];
    const qs = [],
      seen = new Set(),
      makers =
        k === 'math' && MATH_GEN[L.u]
          ? [() => qMath(L.u, i), () => qMath(L.u, i), () => qIdea(k, i)]
          : [() => qIdea(k, i), () => qCloze(k, i), () => qWhich(k, i)];
    makers.forEach((f) => {
      for (let t = 0; t < 4; t++) {
        const q = f();
        if (q && !seen.has(q.q)) {
          seen.add(q.q);
          qs.push(q);
          break;
        }
      }
    });
    LC.qs = qs;
  }
  if (!LC.qs.length) {
    host.innerHTML = '';
    return;
  }
  const done = LC.picks.filter((x) => x != null).length,
    right = LC.qs.filter((q, j) => LC.picks[j] != null && q.opts[LC.picks[j]] === q.ans).length;
  host.innerHTML = `<div class="rounded-2xl border-2 border-violet-200 bg-violet-50/40 p-5">
    <div class="flex items-center gap-2 mb-1"><p class="font-extrabold text-violet-900 flex-1">✏️ Check your understanding</p><button onclick="LC.key=null;renderLessonCheck()" class="text-xs font-bold text-violet-700 underline">New questions</button></div>
    <p class="text-xs text-violet-600 mb-4">${k === 'math' ? 'Solve these — new numbers every time.' : 'Three quick questions about this lesson.'} Your answers update your <button onclick="openHub('${k}','report')" class="underline font-bold">understanding report</button>.</p>
    ${LC.qs
      .map((q, j) => {
        const p = LC.picks[j];
        return `<div class="mb-4"><p class="text-sm font-bold text-slate-800 mb-2">${j + 1}. ${escHtml(q.q)}</p><div class="grid sm:grid-cols-2 gap-2">${q.opts
          .map((o, m) => {
            const st =
              p == null
                ? 'border-slate-200 bg-white hover:border-violet-300'
                : o === q.ans
                  ? 'border-emerald-500 bg-emerald-50'
                  : m === p
                    ? 'border-rose-400 bg-rose-50'
                    : 'border-slate-200 bg-white opacity-60';
            return `<button ${p == null ? `onclick="lcPick(${j},${m})"` : 'disabled'} class="text-left rounded-xl border-2 ${st} px-3 py-2 text-sm">${escHtml(o)}</button>`;
          })
          .join(
            '',
          )}</div>${p != null && q.why ? `<p class="text-xs text-slate-600 mt-1.5">💡 ${escHtml(q.why)}</p>` : ''}</div>`;
      })
      .join('')}
    ${
      done === LC.qs.length
        ? `<div class="rounded-xl ${right === LC.qs.length ? 'bg-emerald-100 text-emerald-900' : 'bg-amber-100 text-amber-900'} p-3 text-sm font-bold">${right === LC.qs.length ? '🎉 Perfect — you understand this lesson!' : `You got ${right} of ${LC.qs.length}. Read the lesson again, then try new questions.`}</div>
      <div class="flex flex-wrap gap-2 mt-3"><button onclick="openHub('${k}','practice')" class="pbtn">♾️ Endless practice</button><button onclick="hubStartExam('${k}',${JSON.stringify(L.u || 'Foundations').replace(/"/g, '&quot;')},10,false)" class="pbtn">📝 Unit exam</button></div>`
        : ''
    }
  </div>`;
}
function lcPick(j, m) {
  LC.picks[j] = m;
  hubRecord(LC.qs[j], LC.qs[j].opts[m] === LC.qs[j].ans);
  save();
  renderLessonCheck();
}

/* ---------- wiring: screen, topic page buttons, lesson check, home card, guide ---------- */
SCREENS.hub = 'screen-hub';
if (typeof NAV_FOR !== 'undefined') NAV_FOR.hub = 'hub';
const _showScreenHub = showScreen;
showScreen = function (name) {
  if (name !== 'hub') clearInterval(HB.timer);
  _showScreenHub.apply(this, arguments);
  if (name === 'hub') renderHub();
};
const _renderTopicHub = renderTopic;
renderTopic = function () {
  _renderTopicHub.apply(this, arguments);
  let bar = document.getElementById('hub-bar');
  if (!bar) {
    const d = document.getElementById('topic-desc');
    if (!d) return;
    bar = document.createElement('div');
    bar.id = 'hub-bar';
    bar.className = 'flex flex-wrap justify-center gap-2 mt-4';
    d.parentNode.insertBefore(bar, d.nextSibling);
  }
  const k = state.topic,
    p = hubSubjectScore(k),
    b = (t, l, c) =>
      `<button onclick="openHub('${k}','${t}')" class="${c || 'bg-white/20 hover:bg-white/30'} border border-white/40 text-white font-bold text-xs px-3 py-2 rounded-xl">${l}</button>`;
  bar.innerHTML =
    b('overview', '📘 Everything about ' + escHtml(LIB[k].n), 'bg-white/30 hover:bg-white/40') +
    b('exam', '📝 Exams') +
    b('report', '📊 My understanding: ' + p + '%') +
    b('practice', '♾️ Endless practice');
};
const _renderLessonHub = renderLesson;
renderLesson = function () {
  const r = _renderLessonHub.apply(this, arguments);
  try {
    renderLessonCheck();
  } catch (e) {}
  return r;
};
if (typeof GUIDE !== 'undefined')
  GUIDE.splice(Math.min(3, GUIDE.length), 0, {
    id: 'hub',
    icon: '🎓',
    title: 'Exams, understanding & endless practice',
    screen: 'hub',
    what: 'Every subject has its own hub: 📘 everything about the subject (what it is, facts, all units, videos, books), 🗺️ the full syllabus, 💡 every key idea as a study guide, 📝 graded exams with a review of every answer, 📊 a report of how much you understand each unit, and ♾️ endless practice that never runs out and focuses on your weak spots. Every lesson also ends with ✏️ Check your understanding.',
    steps: [
      'Open any subject and tap 📘 Everything about…, 📝 Exams, 📊 My understanding or ♾️ Endless practice.',
      'Exams: choose the whole subject or one unit, 10–50 questions, timed or not. You get a grade, a unit-by-unit breakdown and every answer explained, with a link to the lesson.',
      'My understanding = 30% lessons read + 70% correct answers. It shows your strongest units and the lessons to review.',
      'Endless practice asks about your weakest units most. Mathematics gives brand-new number problems every time.',
      '🎓 Exams in the top bar shows all 18 subjects together, with mixed exams and mixed practice.',
      '🤖 AI review sends your results to the AI Studio for a personal explanation and study plan.',
    ],
    example:
      'Mathematics → 📝 Exams → "Fractions", 10 questions → 80% (A) → review shows 1/4 of 36 = 9 → ♾️ practise Fractions until it is 100%.',
  });
