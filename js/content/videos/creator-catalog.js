/* Extend the existing catalog without duplicating channel collections. */
(() => {
  const binocs = VIDEO_LIB.featured.find((c) => c.t === 'Dr. Binocs');
  if (binocs) {
    binocs.u = 'https://www.youtube.com/watch?v=w36yxLgwUOc';
    binocs.btn = '▶ Solar System';
    binocs.u2 = 'https://www.youtube.com/@Peekaboo_Kidz';
    binocs.tag = 'Animated science';
  }
  const rober = VIDEO_LIB.featured.find((c) => c.t === 'Mark Rober');
  if (rober) {
    rober.u = 'https://www.youtube.com/watch?v=hFZFjoX2cGg';
    rober.btn = '▶ Squirrel Maze';
    rober.u2 = 'https://www.youtube.com/@MarkRober';
    rober.btn2 = 'Open channel';
  }
  const zack = {
    t: 'Zack D. Films',
    ch: 'Zack D. Films',
    tag: 'Short animated explainers',
    alias: 'Zach D. Films Zach D Films',
    e: '🎞️',
    grad: 'from-indigo-500 to-violet-700',
    d: 'Short animated explainers about unusual facts. Some videos include injury or medical imagery; preview individual videos for younger viewers.',
    u: 'https://www.youtube.com/@zackdfilms/shorts',
    btn: '▶ Browse Shorts',
    u2: 'https://www.youtube.com/@zackdfilms',
    btn2: 'Open channel',
  };
  if (!VIDEO_LIB.featured.some((c) => c.t === zack.t)) VIDEO_LIB.featured.push(zack);
  for (const name of [
    'SciShow',
    'The Coding Train',
    'Kurzgesagt',
    'Veritasium',
    'SciShow Kids',
    'TED-Ed',
    'Nat Geo Kids',
  ]) {
    const channel = Object.values(VIDEO_LIB.channels)
      .flat()
      .find((c) => c.t === name);
    if (channel && !VIDEO_LIB.featured.some((c) => c.t === name))
      VIDEO_LIB.featured.push({
        ...channel,
        ch: name,
        tag: 'Learn and discover',
        grad: 'from-emerald-500 to-teal-600',
        u: channel.u,
        btn: '▶ Browse videos',
        u2: channel.u,
        btn2: 'Open channel',
      });
  }
})();
function filterVideoSystem(query) {
  const q = String(query || '')
    .trim()
    .toLowerCase();
  const root = document.getElementById('screen-videos');
  if (!root) return;
  const cards = Array.from(root.querySelectorAll('[data-video-card]'));
  let matches = 0;
  for (const card of cards) {
    const text = (card.dataset.search || card.textContent || '').toLowerCase();
    const show = !q || text.includes(q);
    card.hidden = !show;
    if (show) matches++;
  }
  for (const group of root.querySelectorAll('#video-channels > div, #video-topics > div')) {
    group.hidden = !Array.from(group.querySelectorAll('[data-video-card]')).some(
      (card) => !card.hidden,
    );
  }
  const status = document.getElementById('video-filter-status');
  if (status)
    status.textContent = q
      ? matches
        ? `${matches} matching video or creator listings.`
        : 'No matches yet. Try another creator name or topic.'
      : `${cards.length} video and creator listings. Search to narrow the list.`;
}
function playLearningVideo(id, title) {
  if (!/^[A-Za-z0-9_-]{11}$/.test(id)) return;
  const player = document.getElementById('learning-video-player');
  document.getElementById('learning-video-frame').hidden = false;
  player.src = 'https://www.youtube-nocookie.com/embed/' + id;
  player.title = title;
  document.getElementById('learning-video-title').textContent = title;
  const link = document.getElementById('learning-video-link');
  link.href = 'https://www.youtube.com/watch?v=' + id;
  player.scrollIntoView({ behavior: 'smooth', block: 'center' });
}
