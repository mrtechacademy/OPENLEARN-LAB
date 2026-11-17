/* ==================== ANY DEVICE: iPhone, Android, iPad & tablets, computers, digital boards ====================
   • "📱 Use it on any device" — how to install the site as an app on each kind of device
   • 🖥️ Board mode — everything bigger, for interactive / smart boards and projectors (offered automatically on large touch screens) */

const DEV_GUIDE = [
  [
    'iphone',
    '📱',
    'iPhone',
    'Open the site in Safari → tap the Share button (□↑) → “Add to Home Screen”. It opens full-screen like an app.',
  ],
  [
    'android',
    '🤖',
    'Android phone',
    'Open the site in Chrome → tap ⋮ → “Install app” (or “Add to Home screen”).',
  ],
  [
    'ipad',
    '📲',
    'iPad',
    'Open the site in Safari → Share (□↑) → “Add to Home Screen”. Turn the iPad sideways for two-column lessons.',
  ],
  [
    'tablet',
    '📲',
    'Android tablet',
    'Open the site in Chrome → ⋮ → “Install app”. Works with a keyboard or stylus too.',
  ],
  [
    'computer',
    '💻',
    'Computer (Windows, Mac, Chromebook, Linux)',
    'Open the site in Chrome or Edge → click the install icon (⊕) in the address bar, or menu → “Install OPENLEARN LAB”.',
  ],
  [
    'board',
    '🖥️',
    'Digital board / smart board',
    'Open the board’s browser and go to the site → turn on 🖥️ Board mode below for big text and big buttons that are easy to tap from a distance.',
  ],
];
/* ---------- "Which device are you using?" — big buttons ---------- */
const DEV_CHOICES = [
  ['smartphone', '📱', 'Smartphone', 'iPhone or Android phone'],
  ['ipad', '📲', 'iPad', 'Apple tablet'],
  ['tablet', '📲', 'Tablet', 'Android or other tablet'],
  ['computer', '💻', 'Computer', 'Windows, Mac, Chromebook, Linux'],
  ['board', '🖥️', 'Digital board', 'Smart board / interactive display'],
];
function devCurrentChoice() {
  const t = typeof devInfo === 'function' ? devInfo().type : 'computer';
  return t === 'iphone' || t === 'android' ? 'smartphone' : t;
}
function devChoiceButtons(onPick, small) {
  const cur = devCurrentChoice();
  return `<div class="grid ${small ? 'grid-cols-5 gap-1.5' : 'grid-cols-2 sm:grid-cols-5 gap-2'}" role="radiogroup" aria-label="Which device are you using?">${DEV_CHOICES.map(
    ([
      k,
      i,
      n,
      s,
    ]) => `<button type="button" role="radio" aria-checked="${k === cur}" onclick="devChoose('${k}');${onPick || ''}" class="rounded-xl border-2 ${k === cur ? 'border-violet-500 bg-violet-50 text-violet-900' : 'border-slate-200 bg-white hover:border-violet-300 text-slate-700'} ${small ? 'p-1.5' : 'p-3'} text-center transition">
    <span class="block ${small ? 'text-xl' : 'text-3xl'}">${i}</span><span class="block ${small ? 'text-[10px]' : 'text-sm'} font-bold leading-tight mt-0.5">${n}</span>${small ? '' : `<span class="block text-[10px] text-slate-400 leading-tight mt-0.5">${s}</span>`}</button>`,
  ).join('')}</div>`;
}
function devRepaint(id, small) {
  const el = document.getElementById(id);
  if (el) el.innerHTML = devChoiceButtons(`devRepaint('${id}',${!!small})`, small);
}
function devChoose(k) {
  const ua = navigator.userAgent,
    type =
      k === 'smartphone'
        ? /iPhone|iPod|Macintosh/.test(ua) && !/Android/.test(ua)
          ? 'iphone'
          : 'android'
        : k;
  const browser = typeof devDetect === 'function' ? devDetect().browser : '';
  const label = {
    iphone: 'iPhone',
    android: 'Android phone',
    ipad: 'iPad',
    tablet: 'Tablet',
    computer: 'Computer',
    board: 'Digital board',
  }[type];
  try {
    localStorage.setItem(
      'olab_device_info',
      JSON.stringify({ type, name: label + (browser ? ' · ' + browser : ''), chosen: true }),
    );
  } catch (e) {}
  if (type === 'board') devToggleBoard(true);
  else if (devBoardOn()) devToggleBoard(false);
  updateSettingsDevice();
  // tell the server too, if this device is already signed in
  if (window.OLAB && OLAB.on && OLAB.token && !OLAB.pending) {
    try {
      api('/auth/devices/' + devId(), {
        method: 'POST',
        body: { action: 'rename', type, name: label + (browser ? ' · ' + browser : '') },
      }).catch(() => {});
    } catch (e) {}
  }
}
function openDeviceChooser(first) {
  let m = document.getElementById('devchoose-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'devchoose-modal';
    m.className =
      'fixed inset-0 z-[72] bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-3';
    m.onclick = (e) => {
      if (e.target === m) devCloseChooser();
    };
    document.body.appendChild(m);
  }
  m.classList.remove('hidden');
  m.innerHTML = `<div class="bg-white rounded-2xl w-full max-w-2xl shadow-2xl p-5 sm:p-6 relative">
    <button onclick="devCloseChooser()" class="absolute top-3 right-3 w-9 h-9 rounded-lg bg-slate-100 text-slate-600 font-bold hover:text-rose-500" aria-label="Close">✕</button>
    <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900">${first ? '👋 Welcome! ' : ''}Which device are you using?</h2>
    <p class="text-sm text-slate-500 mb-4">OPENLEARN LAB sets itself up for your screen. We guessed the highlighted one — tap to choose.</p>
    <div id="devchoose-btns">${devChoiceButtons("devRepaint('devchoose-btns',false)")}</div>
    <div class="flex flex-wrap gap-2 mt-5"><button onclick="devCloseChooser()" class="flex-1 bg-violet-600 hover:bg-violet-700 text-white font-bold py-2.5 rounded-xl">Continue</button><button onclick="devCloseChooser();openDeviceGuide()" class="pbtn">📱 How to install it as an app</button></div>
  </div>`;
}
function devCloseChooser() {
  const m = document.getElementById('devchoose-modal');
  if (m) m.classList.add('hidden');
  try {
    if (!JSON.parse(localStorage.getItem('olab_device_info') || 'null'))
      devChoose(devCurrentChoice());
  } catch (e) {}
}
function updateSettingsDevice() {
  const label = document.getElementById('settings-current-device');
  if (!label) return;
  const choice = DEV_CHOICES.find(([id]) => id === devCurrentChoice()) || DEV_CHOICES[3];
  label.textContent = choice[2];
}

function devBoardOn() {
  try {
    return localStorage.getItem('olab_board') === '1';
  } catch (e) {
    return false;
  }
}
function devApplyBoard() {
  document.documentElement.classList.toggle('board-mode', devBoardOn());
}
function devToggleBoard(on) {
  try {
    localStorage.setItem('olab_board', on ? '1' : '0');
  } catch (e) {}
  devApplyBoard();
  const b = document.getElementById('dev-board-btn');
  if (b) b.textContent = on ? '🖥️ Board mode: ON' : '🖥️ Board mode: OFF';
}
function openDeviceGuide() {
  const here = typeof devDetect === 'function' ? devDetect().type : 'computer';
  let m = document.getElementById('devguide-modal');
  if (!m) {
    m = document.createElement('div');
    m.id = 'devguide-modal';
    m.className =
      'fixed inset-0 z-[70] bg-slate-900/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-3';
    m.onclick = (e) => {
      if (e.target === m) m.classList.add('hidden');
    };
    document.body.appendChild(m);
  }
  m.classList.remove('hidden');
  m.innerHTML = `<div class="bg-white rounded-2xl w-full max-w-lg shadow-2xl max-h-[90vh] overflow-y-auto p-5 relative">
    <button onclick="document.getElementById('devguide-modal').classList.add('hidden')" class="absolute top-3 right-3 w-9 h-9 rounded-lg bg-slate-100 text-slate-600 font-bold hover:text-rose-500" aria-label="Close">✕</button>
    <h2 class="text-xl font-extrabold text-slate-900">📱 Use it on any device</h2>
    <p class="text-sm text-slate-500 mb-4">OPENLEARN LAB works on every screen. Your progress follows you when you sign in — each new device is verified first, to keep your account safe.</p>
    <div class="space-y-2">${DEV_GUIDE.map(([k, i, n, s]) => `<div class="rounded-xl border ${k === here ? 'border-emerald-400 bg-emerald-50' : 'border-slate-200'} p-3"><p class="font-bold text-slate-900">${i} ${n}${k === here ? ' <span class="text-[10px] font-bold bg-emerald-600 text-white rounded px-1.5 py-0.5 align-middle">You are using this</span>' : ''}</p><p class="text-sm text-slate-600 mt-0.5">${s}</p></div>`).join('')}</div>
    <button id="dev-board-btn" onclick="devToggleBoard(!devBoardOn())" class="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 rounded-xl">${devBoardOn() ? '🖥️ Board mode: ON' : '🖥️ Board mode: OFF'}</button>
    <p class="text-[11px] text-slate-400 mt-2 text-center">Board mode makes text and buttons about 30% bigger. You can switch it off any time.</p>
  </div>`;
}
(function () {
  const st = document.createElement('style');
  st.textContent = `html.board-mode{ font-size:130%; } html.board-mode .navlink{ padding-top:.6rem; padding-bottom:.6rem; } html.board-mode button, html.board-mode a{ min-height:2.4rem; }`;
  document.head.appendChild(st);
  devApplyBoard();
  // Footer: the devices it works on
  const foot = document.querySelector('footer .border-t span.flex');
  if (foot && !document.getElementById('dev-foot')) {
    const b = document.createElement('button');
    b.id = 'dev-foot';
    b.className = 'hover:text-white';
    b.textContent = '📱 Any device';
    b.onclick = openDeviceGuide;
    foot.prepend(b);
  }
  const tag = document.querySelector('footer p.leading-relaxed');
  if (tag && !document.getElementById('dev-works')) {
    const p = document.createElement('p');
    p.id = 'dev-works';
    p.className = 'mt-2 text-[12px] text-slate-400';
    p.textContent =
      'Works on 📱 iPhone · 🤖 Android · 📲 iPad & tablets · 💻 computers · 🖥️ digital boards';
    tag.after(p);
  }
  updateSettingsDevice();
  // First visit on this device: ask which device it is (smartphone, iPad, tablet, computer or digital board).
  setTimeout(() => {
    let chosen = null;
    try {
      chosen = JSON.parse(localStorage.getItem('olab_device_info') || 'null');
    } catch (e) {}
    const open = [...document.querySelectorAll('.fixed.inset-0')].some(
      (m) =>
        !m.classList.contains('hidden') && m.id !== 'devchoose-modal' && m.offsetParent !== null,
    );
    if ((!chosen || !chosen.chosen) && !open) openDeviceChooser(true);
  }, 1200);
})();
if (typeof GUIDE !== 'undefined')
  GUIDE.push({
    id: 'devices',
    icon: '📱',
    title: 'Use it on any device (and verify new devices)',
    open: 'openDeviceGuide()',
    what: 'OPENLEARN LAB works on iPhone, Android phones, iPad and tablets, computers and digital (smart) boards, and can be installed like an app. When you sign in on a new device, it must be verified from a device you already use (Approve, or its 6-digit code) or with your recovery code. Board mode makes everything bigger for classroom boards.',
    steps: [
      'Footer → 📱 Any device shows how to install the site on your kind of device.',
      'Sign in on a new phone, tablet, computer or board: it shows “Verify this device”.',
      'On a device already signed in, a 🔔 alert appears — tap ✅ It’s me (or open 👤 Account → My devices → Approve, or read the 6-digit code from there).',
      'No other device? Type your recovery code instead.',
      '👤 Account → My devices lists every device: rename it (e.g. “Class 5 smartboard”) or remove it to sign it out.',
      'On a digital board, turn on 🖥️ Board mode for big text and buttons.',
    ],
    example:
      'Teacher signs in on the classroom smartboard → their phone shows 🔔 “New device: 🖥️ Digital board” → ✅ It’s me → the board opens their lessons.',
  });
