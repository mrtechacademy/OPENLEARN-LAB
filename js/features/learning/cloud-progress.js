/* Private, opt-in Neon saving. Account identity stays in a verified HttpOnly cookie. */
const LearningCloud = (() => {
  const coreFields = [
    'learned',
    'quizBest',
    'read',
    'prefs',
    'notes',
    'cards',
    'mastery',
    'qa',
    'exams',
    'hubStats',
    'journey',
    'electronicsProjects',
    '_updated',
  ];
  const displayKeys = [
    'olab-display-theme',
    'olab-reading-size',
    'olab-reading-spacing',
    'olab-reduce-motion',
  ];
  const builderKeys = ['olab-builder-v1-web', 'olab-builder-v1-app', 'olab-builder-v1-game'];
  let message = 'Progress is saved on this device.',
    owner = null,
    revision = 0,
    busy = false,
    conflict = false,
    configured = false,
    timer,
    changeVersion = 0;
  const read = (key, fallback = null) => {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null') ?? fallback;
    } catch {
      return fallback;
    }
  };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  function set(text) {
    message = text;
    paint();
  }
  function paint() {
    const status = document.getElementById('learning-cloud-status');
    if (status) status.textContent = message;
    const box = document.getElementById('cloud-conflict');
    if (box) box.hidden = !conflict;
  }
  function clean(value, depth = 0) {
    if (depth > 20) throw Error('This save contains too many nested items.');
    if (value === null || typeof value === 'boolean') return value;
    if (typeof value === 'number') return Number.isFinite(value) ? value : 0;
    if (typeof value === 'string') {
      if (value.length > 200000)
        throw Error(
          'A saved draft is too large to restore here. Keep the backup file and open that draft separately.',
        );
      return value;
    }
    if (Array.isArray(value)) return value.slice(0, 10000).map((v) => clean(v, depth + 1));
    if (value && typeof value === 'object')
      return Object.fromEntries(
        Object.entries(value)
          .filter(([k]) => !['__proto__', 'constructor', 'prototype'].includes(k))
          .slice(0, 12000)
          .map(([k, v]) => [k, clean(v, depth + 1)]),
      );
    return null;
  }
  function snapshot() {
    const core = Object.fromEntries(
      coreFields.filter((k) => store[k] !== undefined).map((k) => [k, store[k]]),
    );
    return {
      version: 1,
      core,
      portfolio: read('openlearn_portfolio_v1', []),
      academy: read('inclusive_code_course_v1'),
      builders: Object.fromEntries(builderKeys.map((k) => [k, read(k)])),
      display: Object.fromEntries(displayKeys.map((k) => [k, localStorage.getItem(k)])),
      savedAt: Date.now(),
    };
  }
  function valid(value) {
    return (
      value?.version === 1 &&
      value.core &&
      typeof value.core === 'object' &&
      !Array.isArray(value.core) &&
      value.core.learned &&
      typeof value.core.learned === 'object' &&
      !Array.isArray(value.core.learned)
    );
  }
  function apply(value) {
    if (!valid(value)) throw Error('This file does not contain a valid OpenLearn learning save.');
    const s = clean(value),
      base = FRESH();
    // A local rollback copy is made before applying a chosen cloud or imported save.
    write('openlearn_before_restore', snapshot());
    const core = Object.fromEntries(
      coreFields.filter((k) => s.core[k] !== undefined).map((k) => [k, s.core[k]]),
    );
    if (!core.read || Array.isArray(core.read) || typeof core.read !== 'object')
      core.read = base.read;
    if (!core.prefs || Array.isArray(core.prefs) || typeof core.prefs !== 'object')
      core.prefs = base.prefs;
    store = {
      ...base,
      ...core,
      read: { ...base.read, ...core.read },
      prefs: { ...base.prefs, ...core.prefs },
    };
    store.learned = Object.fromEntries(
      Object.entries(store.learned).filter(([id, time]) => {
        const m = id.match(/^([a-z0-9]+)-(\d+)$/);
        return m && LIB[m[1]]?.L?.[+m[2]] && Number.isFinite(time) && time > 0;
      }),
    );
    if (!Array.isArray(store.read.log)) store.read.log = [];
    if (!Array.isArray(store.read.recent)) store.read.recent = [];
    LearningModel.data(store);
    baseSave();
    if (Array.isArray(s.portfolio)) write('openlearn_portfolio_v1', s.portfolio.slice(0, 30));
    if (s.academy && typeof s.academy === 'object') write('inclusive_code_course_v1', s.academy);
    for (const key of builderKeys)
      if (s.builders?.[key] && typeof s.builders[key] === 'object') write(key, s.builders[key]);
    for (const key of displayKeys)
      if (typeof s.display?.[key] === 'string') localStorage.setItem(key, s.display[key]);
    window.dispatchEvent(
      new StorageEvent('storage', {
        key: 'olab-display-theme',
        newValue: localStorage.getItem('olab-display-theme'),
      }),
    );
    applyPrefs();
    renderHome();
    Journey.render();
  }
  async function request(method = 'GET', body) {
    const response = await fetch('/api/progress', {
      method,
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(15000),
    });
    const data = await response.json();
    if (!response.ok)
      throw Object.assign(Error(data.error || 'Cloud saving is unavailable.'), {
        status: response.status,
      });
    return data;
  }
  function consent() {
    return owner && read('openlearn_cloud_consent') === owner;
  }
  function changed() {
    changeVersion++;
    if (consent()) write('openlearn_cloud_dirty', owner);
    if (!consent() || !configured || conflict) return;
    clearTimeout(timer);
    timer = setTimeout(() => sync().catch((error) => set(error.message)), 3000);
  }
  async function refresh() {
    try {
      const [account, health] = await Promise.all([
        fetch('/api/session', { signal: AbortSignal.timeout(5000) }).then((r) =>
          r.ok ? r.json() : {},
        ),
        fetch('/api/progress?status=1', { signal: AbortSignal.timeout(5000) }).then((r) =>
          r.ok ? r.json() : {},
        ),
      ]);
      const before = owner;
      owner = account.user?.id || null;
      configured = !!health.configured;
      if (before !== owner) {
        revision = 0;
        conflict = false;
      }
      if (!configured) {
        set('Private cloud saving is not available yet. You can download a backup now.');
        return;
      }
      if (!owner) {
        set('Sign in, then enable private cloud saving.');
        return;
      }
      if (!consent()) {
        set('Signed in. Choose Enable private cloud saving to connect this device copy.');
        return;
      }
      const saved = await request();
      const marker = read('openlearn_cloud_revision', {});
      if (saved.snapshot && marker.owner === owner && marker.revision === saved.revision) {
        revision = saved.revision;
        if (read('openlearn_cloud_dirty') === owner) await sync();
        else set('Private cloud saving is on.');
      } else if (
        saved.snapshot &&
        marker.owner === owner &&
        read('openlearn_cloud_dirty') !== owner
      ) {
        apply(saved.snapshot);
        revision = saved.revision;
        write('openlearn_cloud_revision', { owner, revision });
        set('Your latest cloud learning was loaded automatically.');
      } else if (saved.snapshot) {
        conflict = true;
        set('A cloud save is available. Choose Load the cloud copy or save this device copy.');
      } else {
        revision = 0;
        await sync();
      }
    } catch {
      set('Cloud saving could not connect. Your device copy is still saved.');
    }
  }
  async function sync() {
    if (busy) return;
    if (!configured) {
      set('Private cloud saving is not available yet. Your device copy stays saved.');
      return;
    }
    if (!owner) {
      openAccount();
      set('Sign in before saving between devices.');
      return;
    }
    if (!consent()) {
      set('Choose Enable private cloud saving first.');
      return;
    }
    if (conflict) {
      paint();
      return;
    }
    busy = true;
    const version = changeVersion;
    set('Saving your learning privately…');
    try {
      const data = await request('PUT', { account: owner, revision, snapshot: snapshot() });
      revision = data.revision;
      if (version === changeVersion) localStorage.removeItem('openlearn_cloud_dirty');
      write('openlearn_cloud_revision', { owner, revision });
      set('Saved privately to your OpenLearn account.');
    } catch (error) {
      if (error.status === 409) conflict = true;
      if (error.status === 401) {
        owner = null;
        set('Sign in again to continue cloud saving.');
      } else set(error.message);
    } finally {
      busy = false;
      if (version !== changeVersion && !conflict) changed();
    }
  }
  async function action(name) {
    if (name === 'pause') {
      localStorage.removeItem('openlearn_cloud_consent');
      clearTimeout(timer);
      set('Cloud saving is paused. Your device copy stays saved.');
      return;
    }
    if (name === 'enable') {
      await refresh();
      if (!configured) return;
      if (!owner) {
        openAccount();
        return;
      }
      write('openlearn_cloud_consent', owner);
      const data = await request();
      revision = data.revision;
      if (data.snapshot) {
        conflict = true;
        set('You already have a cloud save. Choose which copy to use.');
        return;
      }
      conflict = false;
      await sync();
      return;
    }
    if (name === 'load') {
      const data = await request();
      if (!data.snapshot) {
        set('No cloud save is available yet.');
        return;
      }
      apply(data.snapshot);
      revision = data.revision;
      conflict = false;
      localStorage.removeItem('openlearn_cloud_dirty');
      write('openlearn_cloud_revision', { owner, revision });
      set('Loaded the cloud copy. Your previous copy is kept as a local restore backup.');
      return;
    }
    if (name === 'replace') {
      const data = await request();
      revision = data.revision;
      conflict = false;
      await sync();
      return;
    }
    if (name === 'sync') await sync();
  }
  function backup() {
    OfflinePacks.download(
      'openlearn-learning-backup.json',
      JSON.stringify(
        { format: 'openlearn-learning-backup', version: 1, snapshot: snapshot() },
        null,
        2,
      ),
      'application/json',
    );
  }
  async function importBackup(value) {
    if (
      value?.format !== 'openlearn-learning-backup' ||
      value.version !== 1 ||
      !valid(value.snapshot)
    )
      throw Error('Choose an OpenLearn learning backup file.');
    // Merge completed lessons when restoring a file, preserving device progress.
    const previous = { ...store.learned };
    apply(value.snapshot);
    store.learned = { ...previous, ...store.learned };
    baseSave();
    changed();
    Journey.render();
    set('Backup imported. Completed lessons from this device were kept.');
  }
  const baseSave = save;
  save = function () {
    baseSave.apply(this, arguments);
    changed();
  };
  window.addEventListener('openlearn:portfolio', changed);
  window.addEventListener('openlearn:session', () => refresh());
  window.addEventListener('online', () => refresh());
  window.addEventListener('storage', (event) => {
    if (event.key === 'openlearn_portfolio_v1') changed();
    if (event.key === 'openlearn_cloud_revision' && !busy) {
      const marker = read('openlearn_cloud_revision', {});
      if (marker.owner === owner && marker.source === 'portfolio' && marker.revision > revision)
        revision = marker.revision;
    }
  });
  setTimeout(refresh, 500);
  return {
    get message() {
      return message;
    },
    paint,
    changed,
    action,
    backup,
    importBackup,
    snapshot,
    refresh,
  };
})();
// The dashboard reads this shared status when it opens after account checks finish.
window.LearningCloud = LearningCloud;
