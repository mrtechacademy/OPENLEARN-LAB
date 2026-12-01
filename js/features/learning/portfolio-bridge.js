/* Save explicit snapshots from the builders and academy. Drafts remain in their original stores. */
(() => {
  const host =
    document.querySelector('.toolbar') || document.getElementById('save-status')?.parentElement;
  if (!host) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = 'Save to portfolio';
  button.id = 'portfolio-save';
  let cloudTimer;
  async function syncSavedDrafts() {
    let owner;
    try {
      owner = JSON.parse(localStorage.getItem('openlearn_cloud_consent') || 'null');
    } catch {
      return;
    }
    if (!owner) return;
    localStorage.setItem('openlearn_cloud_dirty', JSON.stringify(owner));
    try {
      const account = await fetch('/api/session', { signal: AbortSignal.timeout(6000) }).then(
        (r) => (r.ok ? r.json() : {}),
      );
      if (account.user?.id !== owner) return;
      const response = await fetch('/api/progress', { signal: AbortSignal.timeout(10000) });
      if (!response.ok) return;
      const remote = await response.json();
      const marker = JSON.parse(localStorage.getItem('openlearn_cloud_revision') || '{}');
      if (!remote.snapshot || marker.owner !== owner || marker.revision !== remote.revision) return;
      const snapshot = remote.snapshot;
      snapshot.portfolio = JSON.parse(localStorage.getItem('openlearn_portfolio_v1') || '[]');
      if (document.getElementById('raw-code'))
        snapshot.academy = JSON.parse(localStorage.getItem('inclusive_code_course_v1') || 'null');
      if (document.getElementById('html')) {
        const mode = new URLSearchParams(location.search).get('mode') || 'app';
        const key = 'olab-builder-v1-' + mode;
        snapshot.builders ||= {};
        snapshot.builders[key] = JSON.parse(localStorage.getItem(key) || 'null');
      }
      snapshot.savedAt = Date.now();
      const saved = await fetch('/api/progress', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ account: owner, revision: remote.revision, snapshot }),
        signal: AbortSignal.timeout(15000),
      });
      if (!saved.ok) return;
      const result = await saved.json();
      localStorage.setItem(
        'openlearn_cloud_revision',
        JSON.stringify({ owner, revision: result.revision, source: 'portfolio' }),
      );
    } catch {
      /* The draft stays local and My Learning retries private saving. */
    }
  }
  function queueCloudSave() {
    clearTimeout(cloudTimer);
    cloudTimer = setTimeout(syncSavedDrafts, 1500);
  }
  button.addEventListener('click', () => {
    const html = document.getElementById('html'),
      raw = document.getElementById('raw-code');
    const mode = new URLSearchParams(location.search).get('mode') || 'code';
    const content = html
      ? {
          html: html.value,
          css: document.getElementById('css').value,
          js: document.getElementById('js').value,
        }
      : { code: raw?.value || '' };
    if (JSON.stringify(content).length > 200000) {
      alert(
        'This project is too large for a portfolio snapshot. Download it from the editor instead.',
      );
      return;
    }
    try {
      const list = JSON.parse(localStorage.getItem('openlearn_portfolio_v1') || '[]');
      if (!Array.isArray(list)) throw Error();
      const time = Date.now();
      const title =
        html?.value.match(/<h1[^>]*>([^<]+)</i)?.[1] ||
        `${mode === 'web' ? 'Website' : mode === 'game' ? 'Game' : 'Code'} project`;
      list.unshift({
        id: crypto.randomUUID(),
        title: title.slice(0, 100),
        type: mode,
        content,
        created: time,
        updated: time,
      });
      localStorage.setItem('openlearn_portfolio_v1', JSON.stringify(list.slice(0, 30)));
      button.textContent = 'Saved to portfolio';
      window.dispatchEvent(new CustomEvent('openlearn:portfolio'));
      queueCloudSave();
      setTimeout(() => (button.textContent = 'Save to portfolio'), 2000);
    } catch {
      button.textContent = 'Could not save. Download your work.';
    }
  });
  host.append(button);
  const link = document.createElement('a');
  link.href = 'index.html?learning=portfolio';
  link.textContent = 'My portfolio';
  link.className = 'pbtn';
  host.append(link);
  document.getElementById('save')?.addEventListener('click', queueCloudSave);
  document.getElementById('raw-code')?.addEventListener('input', queueCloudSave);
  document.getElementById('complete-lesson')?.addEventListener('click', queueCloudSave);
})();
