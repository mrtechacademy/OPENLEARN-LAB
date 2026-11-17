/* ==================== BOOK ORIGINALS: original pages and original pictures, inside the site ====================
   For every book in the Book Library:
   • 📜 Original pages — the scanned printed book (real pages, original illustrations and typography) from the
     Internet Archive, read right here in an embedded book viewer. Public-domain scans only; for books still under
     copyright the site shows Open Library's free borrowing link instead.
   • 🖼️ Pictures — the original illustrations of Project Gutenberg's illustrated edition, as a gallery …
   • … and placed inside the text reader at the point in the story where they appear.
   Picture lists come from the site server (/api/book-pics/{id}), which reads Project Gutenberg once and caches it. */

const BO = { pics: {}, scans: {}, picsBusy: {}, scanBusy: {} };
RD.mode = 'text';

async function boPics(pg) {
  if (BO.pics[pg] !== undefined) return BO.pics[pg];
  if (!/^https?:$/.test(location.protocol)) return (BO.pics[pg] = null);
  if (BO.picsBusy[pg]) return BO.picsBusy[pg];
  return (BO.picsBusy[pg] = fetch('/api/book-pics/' + pg)
    .then((r) => (r.ok ? r.json() : null))
    .then((d) => (BO.pics[pg] = d))
    .catch(() => (BO.pics[pg] = null)));
}
// Scanned editions on the Internet Archive (via Open Library search).
async function boScans(b) {
  if (BO.scans[b.id] !== undefined) return BO.scans[b.id];
  if (BO.scanBusy[b.id]) return BO.scanBusy[b.id];
  return (BO.scanBusy[b.id] = bookFindRecords(b, true)
    .then((docs) => {
      const publicScans = docs
        .filter((record) => record.ebook_access === 'public' && Array.isArray(record.ia))
        .flatMap((record) => record.ia.filter((id) => /^[a-zA-Z0-9_.-]+$/.test(id)));
      const result = {
        ia: [...new Set(publicScans)].slice(0, 10),
        borrow: docs.find((record) => record.ebook_access === 'borrowable')?.key || null,
      };
      if (docs.length) BO.scans[b.id] = result;
      return result;
    })
    .catch(() => ({ ia: [], borrow: null }))
    .finally(() => { delete BO.scanBusy[b.id]; }));
}

/* ---------- reader modes ---------- */
function boSetMode(m) {
  RD.mode = m;
  renderReader();
  window.scrollTo({ top: 0 });
}
function boToolbar() {
  const bar = document.getElementById('reader-speak');
  if (!bar) return;
  let seg = document.getElementById('bo-modes');
  if (!seg) {
    seg = document.createElement('div');
    seg.id = 'bo-modes';
    seg.className = 'w-full flex gap-1 order-last';
    bar.parentNode.appendChild(seg);
  }
  const b = RD.book,
    p = b && b.pg ? BO.pics[b.pg] : null,
    n = p && p.pics ? p.pics.length : 0;
  const btn = (m, label) =>
    `<button onclick="boSetMode('${m}')" class="flex-1 py-1.5 rounded-lg text-xs font-bold ${RD.mode === m ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${label}</button>`;
  seg.innerHTML =
    (b && b.pg ? btn('text', '📄 Text') : '') +
    btn('scan', '📜 Original pages') +
    (b && b.pg ? btn('pics', '🖼️ Pictures' + (n ? ' (' + n + ')' : '')) : '');
  const textOnly = ['reader-chapters', 'reader-speak', 'reader-tr'];
  textOnly.forEach((id) => {
    const e = document.getElementById(id);
    if (e) e.style.display = RD.mode === 'text' ? '' : 'none';
  });
  document
    .querySelectorAll(
      '#screen-reader [aria-label="Smaller text"], #screen-reader [aria-label="Bigger text"]',
    )
    .forEach((e) => (e.style.display = RD.mode === 'text' ? '' : 'none'));
  const nav = document.getElementById('reader-prev');
  if (nav) nav.parentNode.style.display = RD.mode === 'text' ? '' : 'none';
}
const _renderReaderBO = renderReader;
renderReader = function () {
  if (document.getElementById('screen-reader').classList.contains('hidden') || !RD.book) return;
  const b = RD.book;
  if (!b.pg && RD.mode === 'text') RD.mode = 'scan';
  if (RD.mode === 'scan') {
    document.getElementById('reader-title').textContent = b.t;
    boToolbar();
    return boScanView();
  }
  if (RD.mode === 'pics') {
    document.getElementById('reader-title').textContent = b.t;
    boToolbar();
    return boPicsView();
  }
  _renderReaderBO.apply(this, arguments);
  boToolbar();
  boInlinePics();
};

// Original illustrations inside the text, at the place in the story where the printed book has them.
function boInlinePics() {
  const b = RD.book;
  if (!b || !b.pg) return;
  const p = BO.pics[b.pg];
  if (p === undefined) {
    boPics(b.pg).then(() => {
      if (RD.book === b && RD.mode === 'text') {
        boToolbar();
        boInlinePics();
      }
    });
    return;
  }
  if (!p || !p.pics || !p.pics.length) return;
  const n = RD.pages.length,
    lo = RD.page / n,
    hi = (RD.page + 1) / n;
  const here = p.pics
    .map((x, i) => ({ ...x, i }))
    .filter((x) => x.at != null && x.at >= lo && x.at < hi)
    .slice(0, 6);
  const body = document.getElementById('reader-body');
  if (!body || body.querySelector('.bo-inline')) return;
  if (RD.page === 0 && p.cover) {
    const c = document.createElement('figure');
    c.className = 'bo-inline my-6 text-center';
    c.innerHTML = `<img src="${p.cover}" alt="Original cover" loading="lazy" class="mx-auto max-h-96 rounded-lg shadow-lg cursor-zoom-in" onclick="boZoom(-1)"><figcaption class="text-xs opacity-70 mt-2">Cover · ${escHtml(b.t)}</figcaption>`;
    body.prepend(c);
  }
  if (!here.length) return;
  const paras = [...body.querySelectorAll('p, h2')];
  here.forEach((x, j) => {
    const f = document.createElement('figure');
    f.className = 'bo-inline my-8 text-center';
    f.innerHTML = `<img src="${x.src}" alt="${escHtml(x.alt || 'Illustration')}" loading="lazy" class="mx-auto max-h-[28rem] max-w-full rounded-md shadow cursor-zoom-in" onclick="boZoom(${x.i})">${x.alt ? `<figcaption class="text-sm italic opacity-80 mt-2">${escHtml(x.alt)}</figcaption>` : ''}`;
    const k = Math.min(
      paras.length - 1,
      Math.max(0, Math.round(((x.at - lo) / (hi - lo)) * paras.length)),
    );
    if (paras[k]) paras[k].after(f);
    else body.appendChild(f);
  });
}
function boZoom(i) {
  const p = BO.pics[RD.book.pg];
  if (!p || typeof picOpenList !== 'function') return;
  const list = (p.cover ? [{ src: p.cover, title: 'Cover' }] : []).concat(
    p.pics.map((x) => ({ src: x.src, title: x.alt || RD.book.t })),
  );
  picOpenList(
    list.map((x) => ({ ...x, license: 'Public domain · Project Gutenberg', page: p.source })),
    i < 0 ? 0 : i + (p.cover ? 1 : 0),
  );
}

/* ---- 🖼️ gallery ---- */
async function boPicsView() {
  const body = document.getElementById('reader-body'),
    b = RD.book;
  body.innerHTML = '<p class="text-center opacity-70 py-12">Loading the original pictures…</p>';
  const p = await boPics(b.pg);
  if (RD.book !== b || RD.mode !== 'pics') return;
  if (!p) {
    body.innerHTML = `<p class="text-center opacity-80 py-12">Pictures need the site server (open the site at http://localhost:8080). You can still read the 📜 Original pages.</p>`;
    return;
  }
  const all = (p.cover ? [{ src: p.cover, alt: 'Cover', i: -1 }] : []).concat(
    p.pics.map((x, i) => ({ ...x, i })),
  );
  body.innerHTML = `<p class="text-sm opacity-80 mb-4">${p.pics.length ? `${p.pics.length} original illustration${p.pics.length > 1 ? 's' : ''} from the illustrated edition, in story order. Tap one to see it large.` : 'This edition has no illustrations — only the cover. Try 📜 Original pages to see a scanned printed copy.'}</p>
    <div class="grid grid-cols-2 sm:grid-cols-3 gap-3">${all.map((x) => `<figure class="rounded-xl overflow-hidden bg-white/60 border border-black/10"><button onclick="boZoom(${x.i})" class="block w-full bg-slate-100"><img src="${x.src}" alt="${escHtml(x.alt || '')}" loading="lazy" class="w-full h-44 object-contain"></button>${x.alt ? `<figcaption class="text-[11px] p-2 leading-snug" style="font-family:system-ui">${escHtml(x.alt)}</figcaption>` : ''}</figure>`).join('')}</div>
    <p class="text-[11px] opacity-60 mt-4" style="font-family:system-ui">Pictures: <a href="${p.source}" target="_blank" rel="noopener" class="underline">Project Gutenberg illustrated edition</a> (public domain).</p>`;
}

/* ---- 📜 scanned original ---- */
async function boScanView() {
  const body = document.getElementById('reader-body'),
    b = RD.book;
  body.innerHTML =
    '<p class="text-center opacity-70 py-12" style="font-family:system-ui">Looking for a scanned original edition…</p>';
  const s = await boScans(b);
  if (RD.book !== b || RD.mode !== 'scan') return;
  if (!s.ia.length) {
    body.innerHTML = `<div class="text-center py-10" style="font-family:system-ui"><div class="text-5xl mb-3">📚</div><p class="font-bold">No free scanned copy was found for this book.</p>
      <p class="text-sm opacity-80 mt-1">${b.pg ? 'You can read the full text with 📄 Text.' : 'Check the library record for reading or borrowing options.'}</p>
      <a href="${escHtml(s.borrow ? 'https://openlibrary.org' + s.borrow : bookOpenLibraryURL(b))}" target="_blank" rel="noopener noreferrer" class="inline-block mt-4 bg-emerald-600 text-white font-bold text-sm px-5 py-2.5 rounded-xl">Open Library record ↗</a></div>`;
    return;
  }
  RD.scanIdx = Math.min(RD.scanIdx || 0, s.ia.length - 1);
  const ia = s.ia[RD.scanIdx];
  body.className = body.className.replace('max-w-2xl', 'max-w-5xl');
  body.innerHTML = `<div style="font-family:system-ui">
    <div class="flex flex-wrap items-center gap-2 mb-3 text-sm"><span class="opacity-80 flex-1">A scanned printed copy from the Internet Archive — the real pages and pictures. Use the viewer's arrows, zoom and 🔍 search.</span>
      ${s.ia.length > 1 ? `<label class="text-xs">Edition <select onchange="RD.scanIdx=+this.value;boScanView()" class="border border-slate-300 rounded-lg px-2 py-1 text-xs bg-white text-slate-800">${s.ia.map((x, i) => `<option value="${i}" ${i === RD.scanIdx ? 'selected' : ''}>${i + 1}. ${escHtml(x).slice(0, 40)}</option>`).join('')}</select></label>` : ''}
      <a href="https://archive.org/details/${encodeURIComponent(ia)}" target="_blank" rel="noopener" class="text-xs underline">Open full screen ↗</a></div>
    <iframe src="https://archive.org/embed/${encodeURIComponent(ia)}" title="${escHtml(b.t)} — scanned original" class="w-full rounded-xl border border-black/10 bg-slate-100" style="height:78vh" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
    <p class="text-[11px] opacity-60 mt-2">Scans from the Internet Archive via Open Library. Edition and availability can vary.</p></div>`;
}
// Restore the normal width when leaving scan mode
const _renderReaderBO2 = renderReader;
renderReader = function () {
  const body = document.getElementById('reader-body');
  if (body && RD.mode !== 'scan') body.className = body.className.replace('max-w-5xl', 'max-w-2xl');
  return _renderReaderBO2.apply(this, arguments);
};

/* ---------- opening a book ---------- */
const _openReaderBO = openReader;
openReader = function (id, mode) {
  RD.mode = mode || 'text';
  RD.scanIdx = 0;
  return _openReaderBO.apply(this, [id]);
};
// Books without a bundled text (still in copyright, or not bundled): the scan viewer / borrowing page.
function openScanReader(id) {
  const b = bookById(id);
  if (!b) return;
  if (b.pg) return openReader(id, 'scan');
  closeBook();
  readerStopSpeech();
  RD.id = id;
  RD.book = b;
  RD.pages = [];
  RD.chapters = [];
  RD.page = 0;
  RD.mode = 'scan';
  RD.scanIdx = 0;
  showScreen('reader');
  renderReader();
}
const _openBookBO = openBook;
openBook = function (id) {
  _openBookBO.apply(this, arguments);
  const b = bookById(id);
  if (!b) return;
  const row = document.querySelector('#book-modal-body .flex.flex-wrap.gap-2.mt-4');
  if (!row) return;
  const add = (html) => {
    const d = document.createElement('span');
    d.innerHTML = html;
    row.appendChild(d.firstElementChild);
  };
  if (b.pg) {
    add(`<button onclick="openReader('${b.id}','scan')" class="pbtn">📜 Original pages</button>`);
    add(
      `<button onclick="openReader('${b.id}','pics')" class="pbtn">🖼️ Original pictures</button>`,
    );
  } else {
    add(
      `<button id="bo-scan-btn" class="pbtn opacity-60" disabled>⏳ Checking for a free copy…</button>`,
    );
    const btn = row.querySelector('#bo-scan-btn');
    boScans(b).then((s) => {
      if (!btn?.isConnected) return;
      if (s.ia.length) {
        btn.outerHTML = `<button onclick="openScanReader('${b.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-bold px-5 py-2.5 rounded-xl">📜 Read the scanned book here</button>`;
      } else if (s.borrow) {
        btn.outerHTML = `<a href="https://openlibrary.org${s.borrow}" target="_blank" rel="noopener noreferrer" class="pbtn">Check lending on Open Library ↗</a>`;
      } else btn.remove();
    });
  }
};
if (typeof GUIDE !== 'undefined') {
  const g = GUIDE.find((x) => x.id === 'books');
  if (g && g.steps)
    g.steps.push(
      '📜 Original pages shows a scanned printed copy of the book (real pages and pictures); 🖼️ Original pictures shows every illustration, and the text reader places them where they appear in the story.',
    );
}
