/* ==================== PICTURES IN SEARCH ====================
   Every search shows images: a strip of real photos from Wikimedia Commons (free to use, credited),
   and a picture next to each world-knowledge result. Click a photo to see it large with its source. */

const SIMG = { cache: {}, seq: 0 };
async function commonsImages(q, n) {
  const key = q.toLowerCase() + '|' + n;
  if (SIMG.cache[key]) return SIMG.cache[key];
  const qs = new URLSearchParams({
    action: 'query',
    format: 'json',
    origin: '*',
    generator: 'search',
    gsrsearch: 'filetype:bitmap ' + q,
    gsrnamespace: '6',
    gsrlimit: String(n * 2),
    prop: 'imageinfo',
    iiprop: 'url|extmetadata',
    iiurlwidth: '320',
  });
  const r = await fetch('https://commons.wikimedia.org/w/api.php?' + qs);
  const d = await r.json();
  const pages = Object.values((d.query && d.query.pages) || {}).sort(
    (a, b) => (a.index || 0) - (b.index || 0),
  );
  const out = pages
    .map((p) => {
      const ii = (p.imageinfo || [])[0];
      if (!ii || !ii.thumburl) return null;
      const md = ii.extmetadata || {};
      return {
        thumb: ii.thumburl,
        full: ii.url,
        page: ii.descriptionurl,
        title: p.title
          .replace(/^File:/, '')
          .replace(/\.[a-z0-9]+$/i, '')
          .replace(/_/g, ' '),
        author: stripTags((md.Artist || {}).value || '')
          .trim()
          .slice(0, 80),
        license: ((md.LicenseShortName || {}).value || '').slice(0, 40),
      };
    })
    .filter(Boolean)
    .filter((x) => !/\.(svg|tif|tiff|pdf|djvu)$/i.test(x.full))
    .slice(0, n);
  return (SIMG.cache[key] = out);
}
async function wikiThumbs(lang, titles) {
  if (!titles.length) return {};
  const d = await wikiApi(lang, {
    action: 'query',
    prop: 'pageimages',
    piprop: 'thumbnail',
    pithumbsize: '160',
    titles: titles.slice(0, 20).join('|'),
  });
  const map = {};
  Object.values((d.query && d.query.pages) || {}).forEach((p) => {
    if (p.thumbnail) map[p.title] = p.thumbnail.source;
  });
  ((d.query && d.query.normalized) || []).forEach((n) => {
    if (map[n.to]) map[n.from] = map[n.to];
  });
  return map;
}
function picStripHTML(q, imgs) {
  if (!imgs.length) return '';
  return `<div class="mb-3"><p class="text-[11px] font-bold uppercase tracking-wider text-fuchsia-600 mb-2">🖼️ Pictures of “${escHtml(q)}”</p>
    <div class="flex gap-2 overflow-x-auto pb-2 snap-x" data-notr>${imgs
      .map(
        (
          im,
          i,
        ) => `<button onclick="picOpen(${escHtml(JSON.stringify(q)).replace(/"/g, '&quot;')},${i})" class="shrink-0 snap-start rounded-xl overflow-hidden border border-slate-200 bg-slate-100 hover:ring-2 hover:ring-fuchsia-300" title="${escHtml(im.title)}">
      <img src="${im.thumb}" alt="${escHtml(im.title)}" loading="lazy" class="h-28 sm:h-32 w-auto max-w-[14rem] object-cover"></button>`,
      )
      .join('')}</div></div>`;
}
let picState = null;
function picOpen(q, i) {
  const imgs = SIMG.cache[q.toLowerCase() + '|12'] || SIMG.cache[q.toLowerCase() + '|8'] || [];
  if (!imgs[i]) return;
  picState = { imgs, i };
  picShow();
  document.getElementById('pic-modal').classList.remove('hidden');
}
function picShow() {
  const im = picState.imgs[picState.i];
  document.getElementById('pic-body').innerHTML = `
    <img src="${im.full}" alt="${escHtml(im.title)}" class="max-h-[70vh] w-auto mx-auto rounded-lg">
    <div class="flex items-center gap-2 mt-3 text-white">
      <button onclick="picStep(-1)" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 font-bold">◀</button>
      <div class="flex-1 min-w-0 text-center text-xs"><div class="font-bold truncate" data-notr>${escHtml(im.title)}</div><div class="text-white/70 truncate" data-notr>${im.author ? escHtml(im.author) + ' · ' : ''}${escHtml(im.license || 'Wikimedia Commons')} · <a href="${im.page}" target="_blank" rel="noopener" class="underline">source</a></div></div>
      <button onclick="picStep(1)" class="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 font-bold">▶</button>
    </div>`;
}
function picStep(d) {
  if (!picState) return;
  picState.i = (picState.i + d + picState.imgs.length) % picState.imgs.length;
  picShow();
}
function picClose() {
  document.getElementById('pic-modal').classList.add('hidden');
}
document.addEventListener('keydown', (e) => {
  const m = document.getElementById('pic-modal');
  if (!m || m.classList.contains('hidden')) return;
  if (e.key === 'Escape') picClose();
  if (e.key === 'ArrowRight') picStep(1);
  if (e.key === 'ArrowLeft') picStep(-1);
});

/* ---------- Explore: picture strip + a picture on every result ---------- */
const _exploreSearchImg = exploreSearch;
exploreSearch = async function (q) {
  const id = ++SIMG.seq;
  const imgsP = commonsImages(String(q || '').trim(), 12).catch(() => []);
  await _exploreSearchImg.apply(this, arguments);
  if (id !== SIMG.seq) return;
  const box = document.getElementById('explore-results');
  if (!box || !box.innerHTML) return;
  const btns = [...box.querySelectorAll('button[onclick^="openWikiArticle("]')];
  const titles = btns
    .map((b) => {
      const m = b
        .getAttribute('onclick')
        .match(/openWikiArticle\('((?:[^'\\]|\\.)*)','([\w-]+)'\)/);
      return m ? { b, t: m[1].replace(/\\(.)/g, '$1'), l: m[2] } : null;
    })
    .filter(Boolean);
  const [imgs, thumbs] = await Promise.all([
    imgsP,
    titles.length
      ? wikiThumbs(
          titles[0].l,
          titles.map((x) => x.t),
        ).catch(() => ({}))
      : {},
  ]);
  if (id !== SIMG.seq) return;
  titles.forEach(({ b, t }) => {
    const src = thumbs[t];
    b.classList.add('flex', 'items-start', 'gap-3');
    const wrap = document.createElement('span');
    wrap.className = 'flex-1 min-w-0';
    while (b.firstChild) wrap.appendChild(b.firstChild);
    if (src) {
      const im = document.createElement('img');
      im.src = src;
      im.alt = '';
      im.loading = 'lazy';
      im.className = 'w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover shrink-0 bg-slate-100';
      b.appendChild(im);
    } else {
      const ph = document.createElement('span');
      ph.className =
        'w-16 h-16 sm:w-20 sm:h-20 rounded-lg shrink-0 bg-indigo-50 flex items-center justify-center text-2xl';
      ph.textContent = '🌍';
      b.appendChild(ph);
    }
    b.appendChild(wrap);
  });
  if (imgs.length) {
    const strip = document.createElement('div');
    strip.innerHTML = picStripHTML(String(q).trim(), imgs);
    box.prepend(strip);
  }
};

/* ---------- Library search on the home page: a picture strip above the results ---------- */
let libPicTimer = null;
const _renderHomeImg = renderHome;
renderHome = function () {
  _renderHomeImg.apply(this, arguments);
  const inp = document.getElementById('lib-search'),
    q = inp ? inp.value.trim() : '';
  let host = document.getElementById('lib-pics');
  const grid = document.getElementById('topics-grid');
  if (!host && grid) {
    host = document.createElement('div');
    host.id = 'lib-pics';
    host.className = 'max-w-5xl mx-auto w-full px-4';
    grid.parentNode.insertBefore(host, grid);
  }
  if (!host) return;
  clearTimeout(libPicTimer);
  if (q.length < 3) {
    host.innerHTML = '';
    return;
  }
  libPicTimer = setTimeout(async () => {
    const imgs = await commonsImages(q, 8).catch(() => []);
    if (document.getElementById('lib-search').value.trim() !== q) return;
    host.innerHTML = picStripHTML(q, imgs);
  }, 500);
};
// Open the picture viewer with any list of pictures: [{ src, title, license?, page? }]
function picOpenList(list, i) {
  const imgs = (list || [])
    .filter((x) => x && (x.full || x.src))
    .map((x) => ({
      full: x.full || x.src,
      title: x.title || '',
      author: x.author || '',
      license: x.license || 'Public domain',
      page: x.page || x.full || x.src,
    }));
  if (!imgs.length) return;
  picState = { imgs, i: Math.max(0, Math.min(i || 0, imgs.length - 1)) };
  picShow();
  document.getElementById('pic-modal').classList.remove('hidden');
}
