/* ==================== BACKEND CONNECTION: accounts, progress sync, feedback, leaderboards, site AI ====================
   Works with server/server.ps1. When the site is opened without the backend (for example as plain files),
   everything keeps working in the browser exactly as before — the account features simply stay hidden. */

const OLAB = {
  staticSite: Boolean(document.querySelector('meta[name="openlearn-mode"][content="static"]')),
  on: false,
  ai: false,
  token: null,
  user: null,
  syncTimer: null,
  lastSync: null,
  syncing: false,
};
try {
  OLAB.token = localStorage.getItem('olab_token');
  OLAB.user = JSON.parse(localStorage.getItem('olab_user') || 'null');
} catch (e) {}
window.OLAB = OLAB;

async function api(path, opts) {
  opts = opts || {};
  const headers = Object.assign({ 'Content-Type': 'application/json' }, opts.headers || {});
  if (OLAB.token) headers.Authorization = 'Bearer ' + OLAB.token;
  const r = await fetch('/api' + path, {
    method: opts.method || 'GET',
    headers,
    body:
      opts.body !== undefined
        ? typeof opts.body === 'string'
          ? opts.body
          : JSON.stringify(opts.body)
        : undefined,
  });
  let data = null;
  try {
    data = await r.json();
  } catch (e) {}
  if (!r.ok) {
    const err = new Error((data && data.error) || 'Server error ' + r.status);
    err.status = r.status;
    throw err;
  }
  return data;
}

async function backendInit() {
  if (OLAB.staticSite) {
    OLAB.user = null;
    OLAB.token = null;
    acctButton();
    aiModeLabel();
    try {
      const response = await fetch('/api/session', { signal: AbortSignal.timeout(5000) });
      if (!response.ok) return;
      const { user } = await response.json();
      if (!OLAB.user) OLAB.user = user;
      acctButton();
    } catch {}
    return;
  }
  try {
    const h = await api('/health');
    OLAB.on = !!h.ok;
    OLAB.ai = !!h.ai;
    OLAB.google = h.googleClientId || null;
  } catch (e) {
    OLAB.on = false;
  }
  acctButton();
  if (!OLAB.on) return;
  if (OLAB.token) {
    try {
      const m = await api('/auth/me');
      OLAB.user = m.user;
      OLAB.pending = !!m.pending;
      localStorage.setItem('olab_user', JSON.stringify(m.user));
      if (OLAB.pending) {
        setTimeout(() => openAccount(), 600);
      } else {
        await syncDown();
        setTimeout(devCheckRequests, 3000);
        setInterval(devCheckRequests, 90000);
      }
    } catch (e) {
      if (e.status === 401) acctForget();
    }
  }
  acctButton();
  aiModeLabel();
  setTimeout(acctNudge, 60000);
}

/* ---------- progress sync ---------- */
const _saveBackend = save;
save = function () {
  store._updated = Date.now();
  _saveBackend.apply(this, arguments);
  if (OLAB.on && OLAB.token && !OLAB.pending) {
    clearTimeout(OLAB.syncTimer);
    OLAB.syncTimer = setTimeout(syncUp, 3000);
  } else if (OLAB.on && !OLAB.user) {
    clearTimeout(OLAB.nudgeT);
    OLAB.nudgeT = setTimeout(acctNudge, 4000);
  }
};
async function syncUp() {
  if (!OLAB.on || !OLAB.token || OLAB.syncing) return;
  OLAB.syncing = true;
  try {
    await api('/progress', { method: 'PUT', body: JSON.stringify(store) });
    OLAB.lastSync = Date.now();
    acctStatus('✅ Progress saved to your account');
  } catch (e) {
    acctStatus('⚠️ Could not sync: ' + e.message);
  }
  OLAB.syncing = false;
}
async function syncDown() {
  const data = await api('/progress');
  if (data && data._updated && (!store._updated || data._updated > store._updated)) {
    store = Object.assign(FRESH(), data, {
      prefs: Object.assign(FRESH().prefs, data.prefs || {}),
      read: Object.assign(FRESH().read, data.read || {}),
    });
    _saveBackend();
    try {
      applyPrefs();
      renderHome();
    } catch (e) {}
    acctStatus('⬇️ Loaded your progress from your account');
  } else if (!data || !data._updated || store._updated > data._updated) {
    await syncUp();
  }
  OLAB.lastSync = Date.now();
}

/* ---------- account UI: sign in, create account, forgot password, and the full account page ---------- */
const ACCT_AVATARS = [
  '🙂',
  '😎',
  '🤓',
  '🦊',
  '🐯',
  '🐼',
  '🐨',
  '🦁',
  '🐸',
  '🐙',
  '🦄',
  '🐲',
  '🚀',
  '⚡',
  '🌟',
  '🎮',
  '📚',
  '🎨',
  '⚽',
  '🤖',
];
let acctTab = 'login',
  acctAvatar = '🙂',
  acctNewCode = null,
  acctSection = '';
function acctSetUser(r) {
  if (r.token) {
    OLAB.token = r.token;
    OLAB.pending = !!r.pending;
    try {
      localStorage.setItem('olab_token', r.token);
    } catch (e) {}
  }
  if (r.user) {
    OLAB.user = r.user;
    try {
      localStorage.setItem('olab_user', JSON.stringify(r.user));
    } catch (e) {}
  }
  acctButton();
  aiModeLabel();
}
function acctButton() {
  const b = document.getElementById('acct-btn');
  if (!b) return;
  b.classList.remove('hidden');
  b.textContent = OLAB.user
    ? (OLAB.user.avatar || '👤') + ' ' + OLAB.user.name.split(' ')[0]
    : 'Sign in';
  b.title = OLAB.staticSite
    ? 'Sign in or view your account'
    : OLAB.user
      ? 'Your account — progress is synced'
      : 'Sign in to save your progress on any device';
}
function acctForget() {
  OLAB.token = null;
  OLAB.user = null;
  OLAB.pending = false;
  clearInterval(OLAB.verifyPoll);
  try {
    localStorage.removeItem('olab_token');
    localStorage.removeItem('olab_user');
  } catch (e) {}
  acctButton();
  aiModeLabel();
}
function acctStatus(t, ok) {
  const s = document.getElementById('acct-status');
  if (s) {
    s.textContent = t;
    s.className = 'text-sm mt-2 ' + (ok ? 'text-emerald-700' : 'text-rose-600');
  }
}
function openAccount(tab) {
  if (tab) acctTab = tab;
  acctSection = '';
  const dc = document.getElementById('devchoose-modal');
  if (dc) dc.classList.add('hidden');
  renderAccount();
  const m = document.getElementById('acct-modal');
  m.style.zIndex = '80';
  m.classList.remove('hidden');
  document.getElementById('acct-body').scrollTop = 0;
}
function closeAccount() {
  document.getElementById('acct-modal').classList.add('hidden');
  acctNewCode = null;
}

function switchAccountTab(tab) {
  acctTab = tab;
  renderAccount();
  document.getElementById('acct-body').scrollTop = 0;
}

const acctInput = (id, ph, type, ac, extra) =>
  `<input id="${id}" type="${type || 'text'}" ${ac ? `autocomplete="${ac}"` : ''} placeholder="${ph}" ${extra || ''} class="w-full border border-slate-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-violet-400">`;
const acctPass = (id, ph, ac) =>
  `<div class="relative">${acctInput(id, ph, 'password', ac, id === 'acct-pass' && acctTab !== 'login' ? 'oninput="acctStrength(this.value)"' : '')}<button type="button" onclick="const i=document.getElementById('${id}');i.type=i.type==='password'?'text':'password';this.textContent=i.type==='password'?'👁️':'🙈'" class="absolute right-2 top-1/2 -translate-y-1/2 text-sm" aria-label="Show password">👁️</button></div>`;
const acctBtn = (label, cls) =>
  `<button type="submit" class="acct-submit w-full ${cls || 'bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700'} text-white font-bold py-2.5 rounded-xl shadow-md disabled:opacity-60 disabled:cursor-wait">${label}</button>`;
function acctBusy(on) {
  document.querySelectorAll('#acct-body .acct-submit').forEach((b) => {
    if (on) {
      b.dataset.label = b.innerHTML;
      b.disabled = true;
      b.innerHTML =
        '<span class="inline-block w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin align-middle mr-2"></span>Please wait…';
    } else if (b.dataset.label) {
      b.disabled = false;
      b.innerHTML = b.dataset.label;
    }
  });
}
function acctAvatarPicker(cur) {
  return `<div class="flex flex-wrap gap-1.5" data-notr>${ACCT_AVATARS.map((a) => `<button type="button" onclick="acctAvatar='${a}';document.querySelectorAll('.acct-av').forEach(b=>b.classList.toggle('ring-2',b.dataset.a===acctAvatar))" data-a="${a}" class="acct-av w-9 h-9 rounded-lg bg-slate-100 hover:bg-violet-100 text-xl ring-violet-500 ${a === cur ? 'ring-2' : ''}">${a}</button>`).join('')}</div>`;
}
function acctStrength(pw) {
  const el = document.getElementById('acct-meter');
  if (!el) return;
  let s = 0;
  if (pw.length >= 6) s++;
  if (pw.length >= 10) s++;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  const lv = [
    ['Too short', 'bg-rose-500', 1],
    ['Weak', 'bg-rose-500', 2],
    ['Okay', 'bg-amber-500', 3],
    ['Good', 'bg-lime-500', 4],
    ['Strong', 'bg-emerald-500', 5],
    ['Very strong', 'bg-emerald-600', 5],
  ][pw.length < 6 ? 0 : s];
  el.innerHTML = `<div class="h-1.5 rounded-full bg-slate-100 overflow-hidden"><div class="h-full ${lv[1]}" style="width:${lv[2] * 20}%"></div></div><p class="text-[11px] text-slate-500 mt-0.5">Password strength: ${lv[0]}</p>`;
}
function acctCodeBox(code, title) {
  return `<div class="rounded-xl border-2 border-amber-300 bg-amber-50 p-4 text-center">
    <p class="font-extrabold text-amber-900">🔑 ${title}</p>
    <p class="text-xs text-amber-800 mt-1 mb-3">If you ever forget your password, this code lets you set a new one. Keep it somewhere safe — it is shown <b>only once</b>.</p>
    <div class="font-mono text-xl font-extrabold tracking-widest bg-white rounded-lg py-2 select-all" data-notr>${code}</div>
    <div class="grid grid-cols-2 gap-2 mt-3">
      <button onclick="navigator.clipboard&&navigator.clipboard.writeText('${code}');this.textContent='✅ Copied'" class="pbtn">📋 Copy</button>
      <button onclick="acctDownload('openlearn-recovery-code.txt','OPENLEARN LAB recovery code\\nName: '+(OLAB.user?OLAB.user.name:'')+'\\nCode: ${code}\\n')" class="pbtn">⬇️ Save as file</button>
    </div>
    <button onclick="acctNewCode=null;renderAccount()" class="w-full mt-3 bg-amber-500 hover:bg-amber-600 text-white font-bold py-2.5 rounded-xl">I saved it — continue</button></div>`;
}
function acctDownload(name, text) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

function renderAccount() {
  const body = document.getElementById('acct-body');
  if (OLAB.staticSite) {
    renderPublicAccount(body);
    return;
  }
  if (!OLAB.on) {
    body.innerHTML = `<div class="text-center"><div class="text-5xl mb-2">🔌</div><h2 class="text-xl font-extrabold text-slate-900">Sign in needs the site server</h2><p class="text-sm text-slate-600 mt-2">This page was opened without OPENLEARN LAB's server, so accounts can't work here. Your progress is still saved in this browser.</p><ol class="text-left text-sm text-slate-700 mt-3 space-y-1 list-decimal list-inside"><li>Double-click <b>start-server.bat</b> in the website folder.</li><li>Then open the site at the address below.</li></ol><a href="http://localhost:8080/" class="block mt-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white font-bold py-2.5 rounded-xl">Open http://localhost:8080</a><button onclick="backendInit().then(()=>renderAccount())" class="pbtn w-full mt-2">↻ I started it — try again</button></div>`;
    return;
  }
  if (OLAB.user && acctNewCode) {
    body.innerHTML = acctCodeBox(
      acctNewCode,
      acctTab === 'register' ? 'Welcome! Here is your recovery code' : 'Your new recovery code',
    );
    return;
  }
  if (OLAB.user && OLAB.pending) return renderVerify(body);
  if (OLAB.user) return renderAccountPage(body);
  const tabs = [
    ['login', 'Sign in'],
    ['register', 'Create account'],
    ['forgot', 'Forgot?'],
  ];
  const head = `<div class="flex gap-1.5 mb-4">${tabs.map(([k, l]) => `<button onclick="switchAccountTab('${k}')" class="flex-1 py-2 rounded-lg text-sm font-bold ${acctTab === k ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600'}">${l}</button>`).join('')}</div>`;
  let form = '';
  if (acctTab === 'register')
    form = `
    <p class="text-sm text-slate-500 mb-3">Free. Your progress, notes and game scores are saved to your account so you can learn on any device.</p>
    <form onsubmit="event.preventDefault();acctSubmit()" class="space-y-2" data-notr>
      ${acctInput('acct-name', 'Your name (3–30 letters or numbers)', 'text', 'username', 'maxlength="30"')}
      <p class="text-xs font-bold text-slate-500 pt-1">Pick your picture</p>${acctAvatarPicker(acctAvatar)}
      ${acctPass('acct-pass', 'Password (at least 6 characters)', 'new-password')}<div id="acct-meter"></div>
      ${acctPass('acct-pass2', 'Type the password again', 'new-password')}
      ${typeof devChoiceButtons === 'function' ? `<p class="text-xs font-bold text-slate-500 pt-1">I'm using a…</p><div id="acct-devpick">${devChoiceButtons("devRepaint('acct-devpick',true)", true)}</div>` : ''}
      <label class="flex items-start gap-2 text-xs text-slate-500"><input id="acct-agree" type="checkbox" class="mt-0.5"> <span>I agree to the <a href="terms.html" target="_blank" class="underline">terms</a> and <a href="privacy.html" target="_blank" class="underline">privacy policy</a>.</span></label>
      ${acctBtn('Create my account')}
    </form>`;
  else if (acctTab === 'forgot')
    form = `
    <p class="text-sm text-slate-500 mb-3">Enter your name and the <b>recovery code</b> you saved when you made your account, then choose a new password. No code? Ask the site admin to reset your password.</p>
    <form onsubmit="event.preventDefault();acctRecover()" class="space-y-2" data-notr>
      ${acctInput('acct-name', 'Your name', 'text', 'username')}
      ${acctInput('acct-code', 'Recovery code (XXXX-XXXX-XXXX-XXXX)', 'text', 'one-time-code', 'spellcheck="false"')}
      ${acctPass('acct-pass', 'New password (at least 6 characters)', 'new-password')}<div id="acct-meter"></div>
      ${acctBtn('Set my new password', 'bg-amber-500 hover:bg-amber-600')}
    </form>`;
  else
    form = `
    <p class="text-sm text-slate-500 mb-3">Welcome back! Sign in to load your progress.</p>
    <form onsubmit="event.preventDefault();acctSubmit()" class="space-y-2" data-notr>
      ${acctInput('acct-name', 'Your name', 'text', 'username')}
      ${acctPass('acct-pass', 'Password', 'current-password')}
      ${acctBtn('Sign in')}
    </form>
    <button onclick="switchAccountTab('forgot')" class="text-xs text-violet-700 underline mt-2">Forgot your password?</button>`;
  const google =
    acctTab !== 'forgot'
      ? `<div class="flex items-center gap-2 my-3 text-xs text-slate-400"><span class="flex-1 h-px bg-slate-200"></span>or<span class="flex-1 h-px bg-slate-200"></span></div><div id="acct-google" class="flex justify-center min-h-[44px]">${OLAB.google ? '' : `<div class="text-center"><button type="button" disabled class="w-full border border-slate-300 rounded-full px-6 py-3 bg-slate-50 text-slate-500 font-bold" aria-describedby="google-setup-note">${ACCT_G} Sign in with Google</button><p id="google-setup-note" class="text-xs text-slate-500 mt-2">Google sign-in is not available yet. The site owner needs to connect Google in the admin dashboard.</p></div>`}</div>`
      : '';
  body.innerHTML =
    head +
    form +
    google +
    `<p id="acct-status" class="text-sm text-rose-600 mt-2"></p>
    <p class="text-[11px] text-slate-400 mt-3">🔒 Passwords are stored securely hashed on this site's server — nobody can read them. Don't reuse a password from another website.${OLAB.google ? ' With Google, we only receive your name, email and a Google account number — never your Google password.' : ''}</p>`;
  if (google) acctGoogleRender();
  setTimeout(() => {
    const n = document.getElementById('acct-name');
    if (n) n.focus();
  }, 50);
}

async function renderPublicAccount(body) {
  const localProgress =
    '<p class="text-sm text-slate-600 mt-3">Your progress is saved on this device. Open My Learning, then Save &amp; sync to enable private cloud saving or download a backup.</p>';
  if (OLAB.user) {
    body.innerHTML = `<h2 class="text-xl font-extrabold text-slate-900">Signed in as ${escHtml(OLAB.user.name)}</h2>${localProgress}
      <button type="button" onclick="publicAccountLogout()" class="pbtn mt-4">Sign out</button><p id="public-account-status" role="status"></p>`;
    return;
  }
  body.innerHTML = `<h2 class="text-xl font-extrabold text-slate-900">Sign in to OpenLearn Lab</h2>${localProgress}
    <div id="public-google" class="my-4 min-h-[44px] flex justify-center"></div>
    <p id="public-account-status" role="status" class="text-sm text-slate-600">Loading Google sign-in…</p>`;
  const button = body.querySelector('#public-google');
  const status = body.querySelector('#public-account-status');
  try {
    const response = await fetch('/api/session?start=1', { signal: AbortSignal.timeout(8000) });
    if (!response.ok)
      throw new Error('Sign-in is temporarily unavailable. Close this window and try again.');
    const data = await response.json();
    if (!button.isConnected) return;
    if (data.user) {
      OLAB.user = data.user;
      acctButton();
      renderPublicAccount(body);
      return;
    }
    await acctGoogleLoad();
    if (!button.isConnected) return;
    window.google.accounts.id.initialize({
      client_id: data.clientId,
      nonce: data.nonce,
      callback: async ({ credential }) => {
        if (!button.isConnected || !credential) return;
        status.textContent = 'Checking your Google account…';
        try {
          const user = await publicAccountPost({ credential });
          OLAB.user = user;
          window.dispatchEvent(new Event('openlearn:session'));
          acctButton();
          if (button.isConnected) renderPublicAccount(body);
        } catch (error) {
          if (button.isConnected) status.textContent = error.message;
        }
      },
    });
    window.google.accounts.id.renderButton(button, {
      theme: 'outline',
      size: 'large',
      text: 'signin_with',
      locale: 'en',
    });
    status.textContent = '';
  } catch (error) {
    if (button.isConnected) status.textContent = error.message || 'Google sign-in could not load.';
  }
}

async function publicAccountPost(body) {
  const response = await fetch('/api/session', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || 'Sign-in failed. Try again.');
  return data.user;
}

async function publicAccountLogout() {
  const status = document.getElementById('public-account-status');
  try {
    OLAB.user = await publicAccountPost({ action: 'logout' });
    window.dispatchEvent(new Event('openlearn:session'));
    window.google?.accounts.id.disableAutoSelect();
    acctButton();
    renderAccount();
  } catch (error) {
    if (status) status.textContent = error.message;
  }
}
async function acctSubmit() {
  const name = document.getElementById('acct-name').value.trim(),
    password = document.getElementById('acct-pass').value;
  const reg = acctTab === 'register';
  if (reg) {
    if (name.length < 3) return acctStatus('⚠️ Your name needs at least 3 letters.');
    if (password.length < 6) return acctStatus('⚠️ Your password needs at least 6 characters.');
    if (password !== document.getElementById('acct-pass2').value)
      return acctStatus('⚠️ The two passwords are different.');
    if (!document.getElementById('acct-agree').checked)
      return acctStatus('⚠️ Please tick the box to agree to the terms.');
  }
  acctStatus(reg ? 'Creating your account…' : 'Signing you in…', true);
  acctBusy(true);
  try {
    const r = await api(reg ? '/auth/register' : '/auth/login', {
      method: 'POST',
      body: reg
        ? { name, password, avatar: acctAvatar, device: devInfo() }
        : { name, password, device: devInfo() },
    });
    acctSetUser(r);
    if (r.recovery) acctNewCode = r.recovery;
    if (!OLAB.pending) await syncDown().catch(() => {});
    renderAccount();
    try {
      beep(880, 0.1, 'triangle');
    } catch (e) {}
  } catch (e) {
    acctBusy(false);
    acctStatus(
      '⚠️ ' +
        (e.status === 429
          ? e.message
          : e.message === 'Failed to fetch'
            ? 'Cannot reach the site server. Is it still running?'
            : e.message),
    );
  }
}
async function acctRecover() {
  const name = document.getElementById('acct-name').value.trim(),
    code = document.getElementById('acct-code').value.trim(),
    password = document.getElementById('acct-pass').value;
  if (!name || !code) return acctStatus('⚠️ Enter your name and recovery code.');
  if (password.length < 6) return acctStatus('⚠️ Your new password needs at least 6 characters.');
  acctStatus('Please wait…', true);
  acctBusy(true);
  try {
    const r = await api('/auth/recover', {
      method: 'POST',
      body: { name, code, password, device: devInfo() },
    });
    acctSetUser(r);
    acctNewCode = r.recovery;
    await syncDown().catch(() => {});
    renderAccount();
  } catch (e) {
    acctBusy(false);
    acctStatus('⚠️ ' + e.message);
  }
}
async function acctLogout() {
  try {
    await syncUp();
    await api('/auth/logout', { method: 'POST' });
  } catch (e) {}
  acctForget();
  acctTab = 'login';
  renderAccount();
}

/* ---- the signed-in account page ---- */
function renderAccountPage(body) {
  const u = OLAB.user,
    done = typeof totalCount === 'function' ? totalCount() : 0;
  const sec = (k, icon, title, html) =>
    `<details ${acctSection === k ? 'open' : ''} ontoggle="if(this.open)acctSection='${k}'" class="rounded-xl border border-slate-200 bg-white"><summary class="cursor-pointer px-3 py-2.5 font-bold text-sm text-slate-800">${icon} ${title}</summary><div class="px-3 pb-3 space-y-2">${html}</div></details>`;
  body.innerHTML = `
    <div class="text-center"><div class="text-5xl mb-1">${u.avatar || '👤'}</div><h2 class="text-xl font-extrabold text-slate-900" data-notr>${escHtml(u.name)}</h2>
    <p class="text-xs text-slate-500">${u.role === 'admin' ? '🛡️ Site admin' : 'Learner'} · member since ${new Date(u.created).toLocaleDateString()} · ${done} lessons learned</p></div>
    <div class="mt-3 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900">☁️ Your progress, notes, scores and settings are saved to your account automatically. Sign in on another device to continue there.</div>
    <p id="acct-status" class="text-xs text-slate-500 mt-2 text-center">${OLAB.lastSync ? 'Last synced ' + new Date(OLAB.lastSync).toLocaleTimeString() : ''}</p>
    <div class="grid grid-cols-2 gap-2 mt-2"><button onclick="syncUp()" class="pbtn">⬆️ Sync now</button><button onclick="acctLogout()" class="pbtn">🚪 Sign out</button></div>
    ${u.role === 'admin' ? '<a href="admin.html" class="block mt-2 text-center bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-2.5 rounded-xl">🛡️ Open the admin dashboard</a>' : ''}
    <div class="space-y-2 mt-3">
      ${sec('profile', '✏️', 'Edit profile', `<form onsubmit="event.preventDefault();acctProfile()" class="space-y-2" data-notr>${acctInput('acct-newname', 'Your name', 'text', 'username', `value="${escHtml(u.name)}" maxlength="30"`)}${acctAvatarPicker((acctAvatar = u.avatar || '🙂'))}${acctBtn('Save profile')}</form>`)}
      ${sec('password', '🔒', u.hasPassword === false ? 'Set a password' : 'Change password', `<form onsubmit="event.preventDefault();acctChangePass()" class="space-y-2" data-notr><input type="text" autocomplete="username" value="${escHtml(u.name)}" class="hidden">${u.hasPassword === false ? '<p class="text-xs text-slate-500">You signed up with Google. Add a password to also sign in with your name.</p>' : acctPass('acct-cur', 'Current password', 'current-password')}${acctPass('acct-pass', 'New password (at least 6 characters)', 'new-password')}<div id="acct-meter"></div>${acctBtn(u.hasPassword === false ? 'Set password' : 'Change password')}<p class="text-[11px] text-slate-400">You stay signed in here; other devices are signed out.</p></form>`)}
      ${
        OLAB.google || u.google
          ? sec(
              'google',
              '<span class="inline-block align-[-3px]">' + ACCT_G + '</span>',
              'Google sign-in',
              u.google
                ? `<p class="text-xs text-slate-600">✅ Linked to <b>${escHtml(u.googleEmail || 'your Google account')}</b>. You can sign in with the Google button on any device.</p>${u.hasPassword === false ? '<p class="text-[11px] text-slate-400">To remove Google, set a password first.</p>' : '<button onclick="acctGoogleUnlink()" class="pbtn w-full">Remove Google sign-in</button>'}`
                : `<p class="text-xs text-slate-500">Link your Google account to sign in with one tap.</p><div id="acct-google" class="flex justify-center"></div>`,
            )
          : ''
      }
      ${sec('recovery', '🔑', 'Recovery code', `<p class="text-xs text-slate-500">${u.hasRecovery ? 'You have a recovery code. Lost it? Make a new one (the old one stops working).' : 'You have no recovery code yet — make one so you can reset a forgotten password.'}</p><form onsubmit="event.preventDefault();acctRecoveryCode()" class="space-y-2" data-notr>${acctOwnerField('acct-cur2')}${acctBtn('Make a new recovery code', 'bg-amber-500 hover:bg-amber-600')}</form>`)}
      ${sec('devices', '📱', 'My devices', `<p class="text-xs text-slate-500">Every phone, tablet, computer or digital board that signs in to your account. A new device must be verified from one of these first.</p><div id="acct-devlist" class="space-y-2"><p class="text-xs text-slate-400">Loading…</p></div><button onclick="acctLogoutAll()" class="pbtn w-full">🚪 Sign out on every device</button>`)}
      ${sec(
        'data',
        '📦',
        'Your data',
        `<p class="text-xs text-slate-500">Download everything this site stores about you, or delete your account for good.</p><button onclick="acctExport()" class="pbtn w-full">⬇️ Download my data</button>
        <form onsubmit="event.preventDefault();acctDelete()" class="space-y-2 pt-2 border-t border-slate-100" data-notr><p class="text-xs font-bold text-rose-700">Delete account</p>${acctOwnerField('acct-cur3')}${acctBtn('Delete my account forever', 'bg-rose-600 hover:bg-rose-700')}</form>`,
      )}
    </div>
    <p class="text-[11px] text-slate-400 mt-3 text-center">Site AI: ${OLAB.ai ? '🟢 available to signed-in learners' : '⚪ not set up on this server'} · <a href="privacy.html" target="_blank" class="underline">Privacy</a></p>`;
  acctGoogleRender();
  devList();
}
async function acctDo(fn, okMsg) {
  acctStatus('Please wait…', true);
  acctBusy(true);
  try {
    const r = await fn();
    acctBusy(false);
    if (okMsg) acctStatus(okMsg, true);
    return r;
  } catch (e) {
    acctBusy(false);
    acctStatus('⚠️ ' + e.message);
    return null;
  }
}
async function acctProfile() {
  const name = document.getElementById('acct-newname').value.trim();
  const r = await acctDo(() =>
    api('/auth/profile', { method: 'POST', body: { name, avatar: acctAvatar } }),
  );
  if (r) {
    acctSetUser(r);
    acctSection = 'profile';
    renderAccount();
    acctStatus('✅ Profile saved', true);
  }
}
async function acctChangePass() {
  const cur = document.getElementById('acct-cur'),
    current = cur ? cur.value : '',
    password = document.getElementById('acct-pass').value;
  if (password.length < 6) return acctStatus('⚠️ Your new password needs at least 6 characters.');
  const r = await acctDo(() =>
    api('/auth/password', { method: 'POST', body: { current, password } }),
  );
  if (r) {
    if (r.user) acctSetUser({ user: r.user });
    acctSection = '';
    renderAccount();
    acctStatus(
      cur
        ? '✅ Password changed. Other devices were signed out.'
        : '✅ Password set. You can now also sign in with your name and password.',
      true,
    );
  }
}
// Accounts made with Google may have no password: they confirm by typing their account name instead.
function acctOwnerField(id) {
  return OLAB.user && OLAB.user.hasPassword === false
    ? acctInput(id, `Type your account name (${escHtml(OLAB.user.name)}) to confirm`, 'text', 'off')
    : acctPass(id, 'Your password', 'current-password');
}
const acctOwnerBody = (id) => {
  const v = document.getElementById(id).value;
  return OLAB.user && OLAB.user.hasPassword === false ? { confirmName: v } : { password: v };
};
async function acctRecoveryCode() {
  const r = await acctDo(() =>
    api('/auth/recovery-code', { method: 'POST', body: acctOwnerBody('acct-cur2') }),
  );
  if (r) {
    OLAB.user.hasRecovery = true;
    acctSetUser({ user: OLAB.user });
    acctTab = 'page';
    acctNewCode = r.recovery;
    renderAccount();
  }
}
async function acctLogoutAll() {
  if (!confirm('Sign out on every device, including this one?')) return;
  await acctDo(() => api('/auth/logout-all', { method: 'POST' }));
  acctForget();
  acctTab = 'login';
  renderAccount();
  acctStatus('✅ Signed out everywhere. Sign in again to continue.', true);
}
async function acctExport() {
  const r = await acctDo(() => api('/auth/export'), '✅ Download started');
  if (r)
    acctDownload(
      'openlearn-my-data-' + new Date().toISOString().slice(0, 10) + '.json',
      JSON.stringify(r, null, 2),
    );
}
async function acctDelete() {
  if (!document.getElementById('acct-cur3').value)
    return acctStatus(
      OLAB.user && OLAB.user.hasPassword === false
        ? '⚠️ Type your account name to confirm.'
        : '⚠️ Type your password to delete your account.',
    );
  if (
    !confirm(
      'Delete your account and all its saved progress on the server? This cannot be undone. (Progress in this browser stays.)',
    )
  )
    return;
  const r = await acctDo(() =>
    api('/auth/delete', { method: 'POST', body: acctOwnerBody('acct-cur3') }),
  );
  if (r) {
    acctForget();
    acctTab = 'login';
    renderAccount();
    acctStatus('Your account was deleted. Goodbye! 👋', true);
  }
}

/* ---- Sign in with Google (Google Identity Services) ----
   The button appears once the site owner has saved a Google OAuth Client ID (admin dashboard → Google sign-in).
   Google gives the page a signed ID token; the server checks it with Google before signing anyone in. */
const ACCT_G =
  '<svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 38.5 44 33 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>';
let acctGoogleReady = null;
function acctGoogleLoad() {
  if (acctGoogleReady) return acctGoogleReady;
  return (acctGoogleReady = new Promise((resolve, reject) => {
    if (window.google && google.accounts && google.accounts.id) return resolve();
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client?hl=en';
    s.async = true;
    s.onload = () => resolve();
    s.onerror = () => {
      acctGoogleReady = null;
      reject(new Error('Google sign-in could not load. Check your internet connection.'));
    };
    document.head.appendChild(s);
  }));
}
async function acctGoogleRender() {
  const el = document.getElementById('acct-google');
  if (!el || !OLAB.google) return;
  try {
    await acctGoogleLoad();
    if (!document.body.contains(el)) return;
    google.accounts.id.initialize({
      client_id: OLAB.google,
      callback: acctGoogle,
      ux_mode: 'popup',
      auto_select: false,
      context: OLAB.user ? 'use' : acctTab === 'register' ? 'signup' : 'signin',
    });
    el.innerHTML = '';
    google.accounts.id.renderButton(el, {
      type: 'standard',
      theme: 'outline',
      size: 'large',
      shape: 'pill',
      text: OLAB.user ? 'continue_with' : acctTab === 'register' ? 'signup_with' : 'signin_with',
      width: Math.min(320, el.clientWidth || 300),
      locale: (typeof TR !== 'undefined' && TR.lang) || 'en',
    });
  } catch (e) {
    el.innerHTML = `<p class="text-xs text-rose-600 text-center">${escHtml(e.message)}</p>`;
  }
}
async function acctGoogle(resp) {
  const linking = !!OLAB.user;
  acctStatus(linking ? 'Linking your Google account…' : 'Signing in with Google…', true);
  try {
    const r = await api('/auth/google', {
      method: 'POST',
      body: { credential: resp.credential, device: devInfo() },
    });
    acctSetUser(r);
    if (r.recovery) {
      acctTab = 'register';
      acctNewCode = r.recovery;
    }
    if (!linking && !OLAB.pending) await syncDown().catch(() => {});
    renderAccount();
    if (linking) acctStatus('✅ Google is linked. Next time you can sign in with one tap.', true);
    try {
      beep(880, 0.1, 'triangle');
    } catch (e) {}
  } catch (e) {
    acctStatus('⚠️ ' + e.message);
  }
}
async function acctGoogleUnlink() {
  if (
    !confirm(
      'Remove Google sign-in from this account? You will sign in with your name and password.',
    )
  )
    return;
  const r = await acctDo(
    () => api('/auth/google-unlink', { method: 'POST' }),
    '✅ Google sign-in removed.',
  );
  if (r) {
    acctSetUser(r);
    renderAccount();
    acctStatus('✅ Google sign-in removed.', true);
  }
}

/* ---- DEVICES: every phone, tablet, computer or digital board must be verified before it can use the account ---- */
const DEV_TYPES = {
  iphone: ['📱', 'iPhone'],
  android: ['🤖', 'Android phone'],
  ipad: ['📲', 'iPad'],
  tablet: ['📲', 'Tablet'],
  computer: ['💻', 'Computer'],
  board: ['🖥️', 'Digital board'],
};
function devId() {
  let id = null;
  try {
    id = localStorage.getItem('olab_device');
  } catch (e) {}
  if (!/^[0-9a-f]{32}$/.test(id || '')) {
    const b = new Uint8Array(16);
    crypto.getRandomValues(b);
    id = [...b].map((x) => x.toString(16).padStart(2, '0')).join('');
    try {
      localStorage.setItem('olab_device', id);
    } catch (e) {}
  }
  return id;
}
// What kind of device is this? (iPhone, Android phone, iPad, tablet, computer or digital board)
function devDetect() {
  const ua = navigator.userAgent,
    touch = navigator.maxTouchPoints || 0;
  const coarse = window.matchMedia && matchMedia('(pointer: coarse)').matches;
  const big = Math.max(screen.width, screen.height);
  let type = 'computer';
  if (/iPhone|iPod/.test(ua)) type = 'iphone';
  else if (/iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1)) type = 'ipad';
  else if (/Android/.test(ua) && /Mobile/.test(ua)) type = 'android';
  else if (coarse && touch >= 2 && big >= 1800)
    type = 'board'; // large touch screen: interactive / smart board
  else if (/Android|Tablet|Silk|Kindle|PlayBook/.test(ua) || (coarse && touch >= 2))
    type = 'tablet';
  const os = /Windows/.test(ua)
    ? 'Windows'
    : /CrOS/.test(ua)
      ? 'ChromeOS'
      : type === 'iphone' || type === 'ipad'
        ? type === 'ipad'
          ? 'iPadOS'
          : 'iOS'
        : /Android/.test(ua)
          ? 'Android'
          : /Mac OS X/.test(ua)
            ? 'macOS'
            : /Linux/.test(ua)
              ? 'Linux'
              : '';
  const browser = /Edg\//.test(ua)
    ? 'Edge'
    : /OPR\//.test(ua)
      ? 'Opera'
      : /SamsungBrowser/.test(ua)
        ? 'Samsung Internet'
        : /Firefox|FxiOS/.test(ua)
          ? 'Firefox'
          : /Chrome|CriOS/.test(ua)
            ? 'Chrome'
            : /Safari/.test(ua)
              ? 'Safari'
              : 'Browser';
  return { type, os, browser };
}
function devInfo() {
  const d = devDetect();
  let saved = null;
  try {
    saved = JSON.parse(localStorage.getItem('olab_device_info') || 'null');
  } catch (e) {}
  const type = saved && DEV_TYPES[saved.type] ? saved.type : d.type;
  const name =
    (saved && saved.name) ||
    `${DEV_TYPES[type][1]}${d.os && !DEV_TYPES[type][1].includes(d.os.replace('OS', '')) ? ' (' + d.os + ')' : ''} · ${d.browser}`;
  return { id: devId(), type, name, os: d.os, browser: d.browser };
}
const devLabel = (d) =>
  `${(DEV_TYPES[d.type] || DEV_TYPES.computer)[0]} ${escHtml(d.name || (DEV_TYPES[d.type] || DEV_TYPES.computer)[1])}`;
const devAgo = (t) => {
  if (!t) return '';
  const m = (Date.now() - new Date(t)) / 60000;
  return m < 2
    ? 'just now'
    : m < 60
      ? Math.round(m) + ' min ago'
      : m < 1440
        ? Math.round(m / 60) + ' h ago'
        : Math.round(m / 1440) + ' days ago';
};
const DEV_SUPPORTED =
  'Works on 📱 iPhone · 🤖 Android · 📲 iPad & tablets · 💻 computers · 🖥️ digital boards';

// The screen a new device sees until it is verified.
function renderVerify(body) {
  const d = devInfo();
  body.innerHTML = `
    <div class="text-center"><div class="text-5xl mb-1">🔐</div><h2 class="text-xl font-extrabold text-slate-900">Verify this device</h2>
    <p class="text-sm text-slate-500 mt-1">For your safety, <b>${escHtml(OLAB.user.name)}</b>, a new device must be verified before it can open your account.</p>
    <p class="mt-2 inline-block rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700">${devLabel(d)}</p></div>
    <p class="mt-3 mb-1 text-xs font-bold text-slate-500">Which device is this?</p>${typeof devChoiceButtons === 'function' ? devChoiceButtons('renderAccount();', true) : ''}
    <div class="mt-4 rounded-xl bg-violet-50 border border-violet-200 p-3 text-sm text-violet-900">
      <p class="font-bold">1️⃣ On a device where you're already signed in</p>
      <p class="text-xs mt-1">Open 👤 Account → <b>My devices</b>, then tap <b>✅ Approve</b> — or type the 6-digit code it shows here:</p>
      <form onsubmit="event.preventDefault();devVerify()" class="flex gap-2 mt-2" data-notr><input id="dev-code" inputmode="numeric" autocomplete="one-time-code" maxlength="7" placeholder="123456" class="flex-1 min-w-0 border border-violet-200 rounded-xl px-3 py-2 text-lg font-mono tracking-[0.3em] text-center"><button class="bg-violet-600 hover:bg-violet-700 text-white font-bold px-4 rounded-xl">Verify</button></form>
      <button onclick="devResend()" class="text-xs underline mt-2">Codes last 15 minutes — get a new code</button>
    </div>
    <div class="mt-3 rounded-xl bg-amber-50 border border-amber-200 p-3 text-sm text-amber-900">
      <p class="font-bold">2️⃣ No other device? Use your recovery code</p>
      <form onsubmit="event.preventDefault();devRecover()" class="flex gap-2 mt-2" data-notr><input id="dev-rec" placeholder="XXXX-XXXX-XXXX-XXXX" spellcheck="false" class="flex-1 min-w-0 border border-amber-200 rounded-xl px-3 py-2 text-sm font-mono"><button class="bg-amber-500 hover:bg-amber-600 text-white font-bold px-4 rounded-xl">Verify</button></form>
    </div>
    <p id="acct-status" class="text-sm text-center mt-3 text-slate-500"><span class="inline-block w-3 h-3 border-2 border-violet-200 border-t-violet-600 rounded-full animate-spin align-middle mr-1"></span>Waiting for approval…</p>
    <button onclick="acctLogout()" class="w-full mt-2 text-xs text-slate-500 underline">Not you? Cancel and sign out</button>
    <p class="text-[11px] text-slate-400 mt-3 text-center">${DEV_SUPPORTED}</p>`;
  clearInterval(OLAB.verifyPoll);
  OLAB.verifyPoll = setInterval(async () => {
    if (!OLAB.pending) {
      clearInterval(OLAB.verifyPoll);
      return;
    }
    try {
      const m = await api('/auth/device/status');
      if (!m.pending) devVerified(m.user);
    } catch (e) {
      if (e.status === 401) {
        clearInterval(OLAB.verifyPoll);
        acctForget();
        renderAccount();
        acctStatus('This device was denied or removed. Sign in again if it was you.');
      }
    }
  }, 4000);
}
function devSetType(type) {
  const d = devInfo();
  try {
    localStorage.setItem(
      'olab_device_info',
      JSON.stringify({ type, name: `${DEV_TYPES[type][1]} · ${devDetect().browser}` }),
    );
  } catch (e) {}
  renderAccount();
}
async function devVerified(user) {
  clearInterval(OLAB.verifyPoll);
  OLAB.pending = false;
  if (user) acctSetUser({ user });
  await syncDown().catch(() => {});
  renderAccount();
  acctStatus('✅ This device is verified. Welcome!', true);
  try {
    beep(880, 0.1, 'triangle');
  } catch (e) {}
  setInterval(devCheckRequests, 90000);
}
async function devVerify() {
  const code = document.getElementById('dev-code').value.replace(/\D/g, '');
  if (code.length !== 6) return acctStatus('⚠️ Type the 6-digit code from your other device.');
  try {
    const r = await api('/auth/device/verify', { method: 'POST', body: { code } });
    devVerified(r.user);
  } catch (e) {
    acctStatus('⚠️ ' + e.message);
  }
}
async function devRecover() {
  const code = document.getElementById('dev-rec').value.trim();
  if (!code) return acctStatus('⚠️ Type your recovery code.');
  try {
    const r = await api('/auth/device/recover', { method: 'POST', body: { code } });
    devVerified(r.user);
  } catch (e) {
    acctStatus('⚠️ ' + e.message);
  }
}
async function devResend() {
  try {
    await api('/auth/device/resend', { method: 'POST' });
    acctStatus('🔄 A new code is ready — check My devices on your other device.', true);
  } catch (e) {
    acctStatus('⚠️ ' + e.message);
  }
}

// The device list on the account page (trusted devices), with Approve / Deny for new ones.
async function devList() {
  const box = document.getElementById('acct-devlist');
  if (!box) return;
  let d;
  try {
    d = await api('/auth/devices');
  } catch (e) {
    box.innerHTML = `<p class="text-xs text-rose-600">${escHtml(e.message)}</p>`;
    return;
  }
  box.innerHTML =
    d.devices
      .map(
        (
          x,
        ) => `<div class="rounded-xl border ${x.trusted ? 'border-slate-200' : 'border-amber-300 bg-amber-50'} p-2.5">
    <div class="flex items-center gap-2"><span class="text-sm font-bold text-slate-800 flex-1 min-w-0 truncate" data-notr>${devLabel(x)}</span>${x.current ? '<span class="text-[10px] font-bold bg-emerald-100 text-emerald-700 rounded px-1.5 py-0.5">This device</span>' : ''}${x.trusted ? '' : '<span class="text-[10px] font-bold bg-amber-200 text-amber-800 rounded px-1.5 py-0.5">Waiting</span>'}</div>
    <p class="text-[11px] text-slate-500">${escHtml([x.os, x.browser].filter(Boolean).join(' · '))} · ${x.trusted ? 'last used ' + devAgo(x.lastSeen) : 'asked ' + devAgo(x.lastSeen)}</p>
    ${
      x.trusted
        ? `<div class="flex gap-2 mt-1.5"><button onclick="devRename('${x.id}')" class="text-[11px] font-bold text-violet-700 underline">Rename</button><button onclick="devAct('${x.id}','remove')" class="text-[11px] font-bold text-rose-600 underline">${x.current ? 'Remove & sign out' : 'Remove'}</button></div>`
        : `<p class="text-xs text-amber-900 mt-1">Code for this device: <b class="font-mono text-base tracking-widest" data-notr>${x.code || 'expired'}</b></p><div class="flex gap-2 mt-1.5"><button onclick="devAct('${x.id}','approve')" class="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-1.5 rounded-lg">✅ Approve</button><button onclick="devAct('${x.id}','deny')" class="flex-1 bg-rose-100 hover:bg-rose-200 text-rose-700 text-xs font-bold py-1.5 rounded-lg">⛔ Not me — deny</button></div>`
    }
  </div>`,
      )
      .join('') || '<p class="text-xs text-slate-400">No devices yet.</p>';
}
async function devAct(id, action) {
  if (
    action === 'remove' &&
    !confirm('Remove this device? It will be signed out and must be verified again next time.')
  )
    return;
  try {
    const r = await api('/auth/devices/' + id, { method: 'POST', body: { action } });
    if (r.signedOut) {
      acctForget();
      renderAccount();
      return;
    }
    acctStatus(
      action === 'approve'
        ? '✅ Device approved — it can use your account now.'
        : action === 'deny'
          ? '⛔ Denied. If it wasn’t you, change your password.'
          : 'Device removed.',
      true,
    );
    devList();
    devCheckRequests();
  } catch (e) {
    acctStatus('⚠️ ' + e.message);
  }
}
async function devRename(id) {
  const name = prompt('Name this device (for example "Class 5 smartboard" or "Mum’s iPad"):');
  if (!name) return;
  const lc = name.toLowerCase(),
    type = /board|smart|panel|display/.test(lc)
      ? 'board'
      : /ipad/.test(lc)
        ? 'ipad'
        : /iphone/.test(lc)
          ? 'iphone'
          : /tablet|tab\b/.test(lc)
            ? 'tablet'
            : /android|phone|samsung|pixel/.test(lc)
              ? 'android'
              : /pc|laptop|computer|mac|desktop/.test(lc)
                ? 'computer'
                : '';
  try {
    await api('/auth/devices/' + id, { method: 'POST', body: { action: 'rename', name, type } });
    devList();
  } catch (e) {
    acctStatus('⚠️ ' + e.message);
  }
}
// On trusted devices: tell the learner when a new device is asking to sign in.
async function devCheckRequests() {
  if (!OLAB.on || !OLAB.token || OLAB.pending) return;
  let d;
  try {
    d = await api('/auth/devices');
  } catch (e) {
    return;
  }
  const waiting = d.devices.filter((x) => !x.trusted && x.code);
  let t = document.getElementById('dev-toast');
  if (!waiting.length) {
    if (t) t.remove();
    return;
  }
  const x = waiting[0];
  if (!t) {
    t = document.createElement('div');
    t.id = 'dev-toast';
    t.className =
      'fixed right-3 bottom-3 z-[69] max-w-xs bg-white border-2 border-amber-300 shadow-2xl rounded-2xl p-4 text-sm';
    document.body.appendChild(t);
  }
  t.innerHTML = `<p class="font-extrabold text-slate-900">🔔 New device wants to sign in</p><p class="text-slate-600 text-xs mt-1" data-notr>${devLabel(x)}</p><p class="text-xs text-slate-500 mt-1">Code: <b class="font-mono tracking-widest text-slate-800" data-notr>${x.code}</b></p>
    <div class="flex gap-2 mt-3"><button onclick="devAct('${x.id}','approve')" class="flex-1 bg-emerald-600 text-white font-bold py-2 rounded-xl text-xs">✅ It's me</button><button onclick="devAct('${x.id}','deny')" class="flex-1 bg-rose-100 text-rose-700 font-bold py-2 rounded-xl text-xs">⛔ Not me</button></div>`;
}

/* ---- a friendly nudge to save progress (once per session, after a few lessons) ---- */
function acctNudge() {
  try {
    if (
      !OLAB.on ||
      OLAB.user ||
      sessionStorage.getItem('olab_nudged') ||
      (typeof totalCount === 'function' && totalCount() < 3)
    )
      return;
    sessionStorage.setItem('olab_nudged', '1');
  } catch (e) {
    return;
  }
  const n = document.createElement('div');
  n.className =
    'fixed left-3 bottom-3 z-[60] max-w-xs bg-white border border-violet-200 shadow-2xl rounded-2xl p-4 text-sm';
  n.innerHTML = `<p class="font-extrabold text-slate-900">☁️ Save your progress</p><p class="text-slate-500 text-xs mt-1">Create a free account so your lessons, notes and scores are kept safe and work on every device.</p>
    <div class="flex gap-2 mt-3"><button class="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold py-2 rounded-xl text-xs" onclick="this.closest('div.fixed').remove();openAccount('register')">Create account</button><button class="px-3 rounded-xl bg-slate-100 text-slate-600 text-xs font-bold" onclick="this.closest('div.fixed').remove()">Later</button></div>`;
  document.body.appendChild(n);
}

/* ---------- feedback goes to the site team ---------- */
if (typeof fbSubmit === 'function') {
  const _fbSubmitB = fbSubmit;
  fbSubmit = function () {
    const before = fbStore().length;
    _fbSubmitB.apply(this, arguments);
    const list = fbStore();
    if (list.length === before || !OLAB.on) return;
    const r = list[list.length - 1];
    api('/feedback', {
      method: 'POST',
      body: { kind: r.kind, where: r.where, text: r.text, stars: r.stars, diag: r.diag },
    })
      .then(() => {
        r.sent = true;
        save();
        const m = document.getElementById('fb-msg');
        if (m) m.textContent += ' 📨 Sent to the site team.';
      })
      .catch(() => {});
  };
}

/* ---------- game leaderboards ---------- */
if (typeof glScore === 'function') {
  const _glScoreB = glScore;
  glScore = function (n) {
    _glScoreB.apply(this, arguments);
    if (OLAB.on && OLAB.token && isFinite(n)) {
      api('/scores', { method: 'POST', body: { game: glGame().id, score: n } })
        .then(() => glLeaders())
        .catch(() => {});
    }
  };
}
async function glLeaders() {
  if (!OLAB.on) return;
  let box = document.getElementById('gl-leader');
  if (!box) {
    const st = document.getElementById('gl-stage');
    if (!st) return;
    box = document.createElement('div');
    box.id = 'gl-leader';
    box.className = 'bg-white rounded-2xl border border-slate-200 p-4';
    st.parentNode.insertBefore(box, st.nextSibling);
  }
  const id = glGame().id;
  try {
    const d = await api('/scores/' + id);
    if (glGame().id !== id) return;
    box.innerHTML =
      `<p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">🏆 Top players — ${escHtml(glGame().n)}</p>` +
      (d.top.length
        ? `<ol class="space-y-1 text-sm">${d.top.map((t, i) => `<li class="flex justify-between ${OLAB.user && t.name === OLAB.user.name ? 'font-bold text-violet-700' : ''}"><span>${['🥇', '🥈', '🥉'][i] || i + 1 + '.'} ${escHtml(t.name)}</span><span>${t.score}</span></li>`).join('')}</ol>`
        : `<p class="text-sm text-slate-500">No scores yet — ${OLAB.user ? 'be the first!' : '<button onclick="openAccount()" class="underline text-violet-700 font-bold">sign in</button> to get on the board!'}</p>`);
  } catch (e) {
    box.innerHTML = '';
  }
}
if (typeof glLoad === 'function') {
  const _glLoadL = glLoad;
  glLoad = function () {
    _glLoadL.apply(this, arguments);
    glLeaders();
  };
}

/* ---------- site AI label ---------- */
function aiModeLabel() {
  const m = document.getElementById('libro-mode');
  if (!m) return;
  if (window.ViloxAI && ViloxAI.enabled()) {
    const c = ViloxAI.config();
    m.textContent = c.model + ' · local';
  }
}

backendInit();
