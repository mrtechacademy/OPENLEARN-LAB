/* ==================== GAME LAB: play, edit and test real games ==================== */
// Every game runs inside a sandboxed iframe. The wrapper gives each game a canvas (2D) or a
// Three.js scene (3D), keyboard/mouse/touch input, sound, score reporting and an error/console
// bridge back to this page. Game files (games-*.js) register "kinds" (a game engine) and
// "variants" (a playable game = a kind + its own settings, levels and rules).

const GL_ORIGIN = location.origin && location.origin !== 'null' ? location.origin : '';
const GL_COMMON = `
const send=(type,msg)=>parent.postMessage({gamelab:true,run:__RUN,type,msg:String(msg)},'*');
const log=(...a)=>send('log',a.join(' '));
const keys={}; let mouseX=W/2, mouseY=H/2, clicked=false, mouseDown=false, __broken=false;
const __ALIAS={w:'ArrowUp',a:'ArrowLeft',s:'ArrowDown',d:'ArrowRight',W:'ArrowUp',A:'ArrowLeft',S:'ArrowDown',D:'ArrowRight'};
function __press(k,on){ keys[k]=on; if(on&&typeof onKey==='function') onKey(k); }
addEventListener('keydown',e=>{ if([' ','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) e.preventDefault();
  if(e.repeat && typeof NO_REPEAT!=='undefined') return;
  __press(e.key,true); if(typeof TYPING==='undefined' && __ALIAS[e.key]) __press(__ALIAS[e.key],true); });
addEventListener('keyup',e=>{ keys[e.key]=false; if(__ALIAS[e.key]) keys[__ALIAS[e.key]]=false; });
addEventListener('blur',()=>{ for(const k in keys) keys[k]=false; mouseDown=false; });
function __pos(e){ const r=__surface.getBoundingClientRect(); mouseX=(e.clientX-r.left)*W/r.width; mouseY=(e.clientY-r.top)*H/r.height; }
__surface.addEventListener('pointermove',e=>__pos(e));
__surface.addEventListener('pointerdown',e=>{ __pos(e); clicked=true; mouseDown=true; __surface.focus(); try{__audio();}catch(_){}
  if(typeof onClick==='function') onClick(mouseX,mouseY); if(typeof onKey==='function') onKey('tap'); });
addEventListener('pointerup',()=>{ mouseDown=false; });
__surface.addEventListener('touchmove',e=>e.preventDefault(),{passive:false});
__surface.addEventListener('contextmenu',e=>e.preventDefault());
const rand=(a,b)=>a+Math.random()*(b-a), randInt=(a,b)=>Math.floor(rand(a,b+1)), clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const dist=(x1,y1,x2,y2)=>Math.hypot(x2-x1,y2-y1), pick=a=>a[Math.floor(Math.random()*a.length)];
function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; }
let __ac=null; function __audio(){ if(!__ac) __ac=new (window.AudioContext||window.webkitAudioContext)(); if(__ac.state==='suspended') __ac.resume(); return __ac; }
function beep(f,d,type,vol){ try{ const a=__audio(), o=a.createOscillator(), g=a.createGain(); o.type=type||'square'; o.frequency.value=f||440;
  g.gain.value=vol||0.05; g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+(d||0.1)); o.connect(g); g.connect(a.destination); o.start(); o.stop(a.currentTime+(d||0.1)); }catch(e){} }
let __reported=null; function gameOver(score,msg){ if(__reported===score) return; __reported=score; send('score',Math.round(score||0)); log(msg||('Game over! Score: '+Math.round(score||0))); }
function newRound(){ __reported=null; }
const isStart = k => k===' ' || k==='tap' || k==='Enter';
// In-game translation: words drawn with text() are translated into the site language (numbers are kept).
let __LANG='__LANGX'; const __TR={}, __ASK=new Set(); let __askTimer=null;
addEventListener('message',e=>{ const d=e.data; if(d && d.glTr){ __LANG=d.lang; Object.assign(__TR,d.map||{}); } });
function __T(s){
  if(__LANG==='en' || typeof s!=='string' || !/[A-Za-z]{2}/.test(s)) return s;
  return s.replace(/[A-Za-z][A-Za-z '’!?,.—-]*[A-Za-z!?.]/g, m=>{ const k=m.trim(); if(k.length<2) return m; if(k in __TR) return m.replace(k,__TR[k]);
    if(!__ASK.has(k)){ __ASK.add(k); clearTimeout(__askTimer); __askTimer=setTimeout(()=>send('trneed',JSON.stringify([...__ASK].filter(x=>!(x in __TR)))),250); } return m; });
}
function overlay(t,s,c){ ctx.fillStyle='rgba(2,6,23,.62)'; ctx.fillRect(0,0,W,H); text(t,W/2,H/2-8,Math.round(W/16),c||'#f87171','center'); text(s||'Press SPACE or tap to play again',W/2,H/2+H/12,Math.round(W/34),'#e2e8f0','center'); }
window.onerror=(m,s,l)=>{ __broken=true; send('error','Line '+Math.max(1,l-__OFF)+': '+m); return true; };
let __frames=0,__t=performance.now(), __last=performance.now();
function __drive(now){ const dt=Math.min(0.05,(now-__last)/1000); __last=now; __frames++;
  if(now-__t>1000){ send('fps',__frames); __frames=0; __t=now; }
  if(!__broken && typeof update==='function'){ __frame(dt); }
  requestAnimationFrame(__drive); }
requestAnimationFrame(__drive);
// On-screen touch controls for phones and tablets.
setTimeout(()=>{ if(!matchMedia('(pointer: coarse)').matches || typeof NO_PAD!=='undefined') return;
  const pad=document.createElement('div'); pad.id='pad';
  const mk=(lab,k,css)=>{ const b=document.createElement('button'); b.textContent=lab; b.style.cssText=css;
    b.onpointerdown=e=>{e.preventDefault(); __press(k,true); if(k===' '&&typeof onKey==='function'){} }; b.onpointerup=b.onpointerleave=()=>{ keys[k]=false; }; pad.appendChild(b); };
  const base='position:fixed;width:52px;height:52px;border-radius:14px;border:0;background:rgba(255,255,255,.18);color:#fff;font:bold 20px sans-serif;touch-action:none;';
  mk('◀','ArrowLeft',base+'left:10px;bottom:46px'); mk('▶','ArrowRight',base+'left:122px;bottom:46px');
  mk('▲','ArrowUp',base+'left:66px;bottom:100px'); mk('▼','ArrowDown',base+'left:66px;bottom:8px');
  mk('●',' ',base+'right:14px;bottom:40px;width:64px;height:64px;border-radius:50%;background:rgba(16,185,129,.45)');
  document.body.appendChild(pad); },0);
`;

const GAME_WRAPPER = (code, run, mode, lang, fast) => {
  let pre;
  if (mode === '3d') {
    pre = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%;background:#0f172a;overflow:hidden;font-family:sans-serif}
#wrap{position:absolute;inset:0;margin:auto;width:min(100vw,150vh);height:min(66.667vw,100vh)}
#wrap canvas{position:absolute;inset:0;width:100%;height:100%;outline:none;border-radius:8px}
#hud{pointer-events:none}
</style></head><body><div id="wrap"><canvas id="g" tabindex="0"></canvas><canvas id="hud" width="720" height="480"></canvas></div>
<script src="${GL_ORIGIN}/js/vendor/three.min.js"><\/script>
<script>if(!window.THREE) document.write('<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"><\\/script>');<\/script>
<script>
const W=720, H=480, __surface=document.getElementById('g');
const hud=document.getElementById('hud').getContext('2d'), ctx=hud;
const __FAST=__FASTX;   // Fast mode: no anti-aliasing and 1:1 pixels for the highest frame rate
const renderer=new THREE.WebGLRenderer({canvas:__surface,antialias:!__FAST,powerPreference:'high-performance'});
renderer.setPixelRatio(__FAST ? 1 : Math.min(2,devicePixelRatio||1)); renderer.setSize(W,H,false);
const scene=new THREE.Scene(); scene.background=new THREE.Color('#87ceeb');
const camera=new THREE.PerspectiveCamera(60,W/H,0.1,2000);
function text(s,x,y,size,color,align){s=__T(String(s));hud.fillStyle=color||'#fff';hud.font='bold '+(size||18)+'px sans-serif';hud.textAlign=align||'left';hud.lineWidth=4;hud.strokeStyle='rgba(0,0,0,.55)';hud.strokeText(s,x,y);hud.fillText(s,x,y);}
function mat(color,opts){ return new THREE.MeshStandardMaterial(Object.assign({color:color||'#ffffff',roughness:0.7,metalness:0.05},opts||{})); }
function box(w,h,d,color,x,y,z){ const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat(color)); m.position.set(x||0,y||0,z||0); scene.add(m); return m; }
function ball(r,color,x,y,z){ const m=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),mat(color)); m.position.set(x||0,y||0,z||0); scene.add(m); return m; }
function cyl(rt,rb,h,color,x,y,z){ const m=new THREE.Mesh(new THREE.CylinderGeometry(rt,rb,h,20),mat(color)); m.position.set(x||0,y||0,z||0); scene.add(m); return m; }
function lights(sky,ground){ scene.add(new THREE.HemisphereLight(sky||'#ffffff',ground||'#445566',0.85)); const d=new THREE.DirectionalLight('#ffffff',0.8); d.position.set(30,60,20); scene.add(d); return d; }
function remove(m){ if(!m) return; scene.remove(m); if(m.geometry) m.geometry.dispose(); }
function hit3(a,b,r){ return a.position.distanceTo(b.position) < r; }
${GL_COMMON}
function __frame(dt){ hud.clearRect(0,0,W,H); update(dt); renderer.render(scene,camera); }
__surface.focus();
<\/script><script>
`;
  } else {
    pre = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
html,body{margin:0;height:100%;background:#0f172a;display:flex;align-items:center;justify-content:center;overflow:hidden;font-family:sans-serif}
canvas{background:#020617;width:min(100vw,150vh);height:min(66.667vw,100vh);border-radius:8px;outline:none;touch-action:none}
</style></head><body><canvas id="c" width="480" height="320" tabindex="0"></canvas><script>
const canvas=document.getElementById('c'), ctx=canvas.getContext('2d'), W=canvas.width, H=canvas.height, __surface=canvas;
function text(s,x,y,size,color,align){s=__T(String(s));ctx.fillStyle=color||'#fff';ctx.font='bold '+(size||16)+'px sans-serif';ctx.textAlign=align||'left';ctx.fillText(s,x,y);}
function hit(a,b){return a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;}
function rect(x,y,w,h,c){ctx.fillStyle=c;ctx.fillRect(x,y,w,h);}
function circle(x,y,r,c){ctx.fillStyle=c;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();}
function clear(c){ctx.fillStyle=c||'#020617';ctx.fillRect(0,0,W,H);}
${GL_COMMON}
function __frame(dt){ update(dt); }
canvas.focus();
<\/script><script>
`;
  }
  // The editor's line 1 is the first line after this prefix, so subtract the prefix's lines.
  const off = pre.split('\n').length - 1;
  return (
    pre
      .replace('__OFF', off)
      .replace('__RUN', run)
      .replace('__LANGX', String(lang || 'en').replace(/[^a-zA-Z-]/g, ''))
      .replace('__FASTX', fast ? 'true' : 'false') +
    code +
    '\n<\/script></body></html>'
  );
};

/* ---------- game registry ---------- */
const GAME_KINDS = {};
const GAMES = [];
const GAME_CATS = [
  'Hits',
  'Fix the Bugs',
  '3D',
  'Arcade',
  'Action',
  'Puzzle',
  'Platform',
  'Racing & Sports',
  'Board & Cards',
  'Learning',
];
// Register a game engine. defaults: { NAME:[value, 'comment'] } — shown as editable settings at the top.
function GK(kind, def) {
  GAME_KINDS[kind] = def;
}
// Register a playable game made from a kind with its own settings.
function GV(kind, id, n, e, cat, d, cfg) {
  GAMES.push({ id, n, e, cat, d, kind, cfg: cfg || {} });
}
function glVal(v) {
  if (
    Array.isArray(v) &&
    v.length &&
    v.every((x) => typeof x === 'string') &&
    v.join('').length > 60
  )
    return '[\n' + v.map((s) => '  ' + JSON.stringify(s)).join(',\n') + '\n]';
  return JSON.stringify(v);
}
function gameCode(g) {
  if (g.code) return g.code;
  const k = GAME_KINDS[g.kind];
  const lines = Object.entries(k.defaults || {}).map(([name, [def, note]]) => {
    const v = name in g.cfg ? g.cfg[name] : def;
    return 'const ' + name + ' = ' + glVal(v) + ';' + (note ? '   // ' + note : '');
  });
  const head =
    '// ' +
    g.e +
    ' ' +
    g.n.toUpperCase() +
    ' — ' +
    (k.three ? '3D game (Three.js). ' : '') +
    'Change the settings below, then press ▶ Run & Test.\n';
  return (g.code = head + (lines.length ? lines.join('\n') + '\n\n' : '\n') + k.body.trim());
}
const gameIs3D = (g) => !!(GAME_KINDS[g.kind] && GAME_KINDS[g.kind].three);
const gameShow3D = (g) => gameIs3D(g) || !!(GAME_KINDS[g.kind] && GAME_KINDS[g.kind].r3d); // true 3D or retro ray-cast 3D

/* ---------- lab UI ---------- */
const PLAYTEST = [
  'Controls respond instantly',
  'The goal is clear without reading',
  'Losing feels fair, not random',
  'Difficulty starts easy and ramps up',
  'I can restart quickly',
  'I wanted to play "one more time"',
];
const GL = { cur: 'snake', cat: 'All', q: '', run: 0 };

function glSaved() {
  store.gamelab = store.gamelab || {};
  return store.gamelab;
}
function glBest() {
  store.gamelabBest = store.gamelabBest || {};
  return store.gamelabBest;
}
function renderGameLab() {
  const root = document.getElementById('screen-gamelab');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = `
    <div class="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between gap-2">
      <button onclick="showScreen('library')" class="text-xs font-medium text-slate-500 hover:text-slate-900 flex items-center gap-1.5"><i data-lucide="arrow-left" class="w-3.5 h-3.5"></i> Back to Library</button>
      <button onclick="openTopic('gamedev')" class="text-xs font-bold text-fuchsia-600 hover:underline">🎮 Game Development lessons →</button>
    </div>
    <div class="max-w-6xl mx-auto w-full px-4 py-6 flex-1">
      <div class="text-center mb-5">
        <div class="text-5xl mb-2">${moduleIcon('gamepad-2', 'lg')}</div>
        <h1 class="text-3xl font-extrabold text-slate-900">Game Lab</h1>
        <p class="text-slate-500 text-sm mt-2 max-w-2xl mx-auto"><b id="gl-count"></b> real games — including <b id="gl-count3d"></b> in 3D. Play any game, open its code, change the rules, then <b>test</b> your version instantly. This is how game developers work.</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-2 mb-3">
        <input id="gl-q" type="search" oninput="GL.q=this.value;glGallery()" placeholder="Search games (e.g. racing, maze, chess, 3D)…" class="flex-1 min-w-0 bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-fuchsia-400"/>
        <button onclick="glRandom()" class="pbtn shrink-0">🎲 Surprise me</button>
      </div>
      <a href="chess.html" class="pbtn inline-block mb-3">♟ Play Chess with a friend</a>
      <div id="gl-cats" class="flex flex-wrap gap-2 mb-3"></div>
      <div id="gl-gallery" class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 max-h-[22rem] overflow-y-auto pr-1 mb-5"></div>
      <div id="gl-lab" class="grid grid-cols-1 lg:grid-cols-5 gap-3 scroll-mt-20">
        <div class="lg:col-span-3 flex flex-col gap-3 lg:order-2">
          <div id="gl-stage" class="bg-slate-900 rounded-2xl border border-slate-800 overflow-hidden">
            <div class="px-3 py-2 border-b border-slate-800 flex items-center justify-between gap-2 text-xs">
              <span class="font-bold text-slate-200 truncate" id="gl-title">Game</span>
              <span class="flex items-center gap-2 shrink-0">
                <span class="text-amber-300 font-bold" id="gl-best"></span>
                <span class="font-mono text-emerald-400" id="gl-fps">— fps</span>
                <button onclick="glToggleFast()" id="gl-fast" class="text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-2 py-1 font-bold" title="Fast mode: higher frame rate on slower devices">⚡</button>
                <button onclick="glOpenFix()" class="text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-2 py-1 font-bold" title="Fix a problem with this game">🛠</button>
                <button onclick="openFeedback({kind:'bug',where:'Game Lab: '+glGame().n})" class="text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-2 py-1 font-bold" title="Report a bug or send feedback">🐞</button>
                <button onclick="glFull()" class="text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-2 py-1 font-bold" title="Full screen">⛶</button>
              </span>
            </div>
            <div class="aspect-[3/2] bg-black"><iframe id="gl-frame" sandbox="allow-scripts" allow="fullscreen" class="w-full h-full border-0" title="Game preview"></iframe></div>
            <p id="gl-help" class="px-3 py-2 text-[12px] text-slate-300"></p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="bg-white rounded-2xl border border-slate-200 p-4">
              <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">🧪 Test console</p>
              <div id="gl-console" class="font-mono text-[11px] bg-slate-50 border border-slate-200 rounded-lg p-2 h-28 overflow-y-auto text-slate-600" data-notr></div>
            </div>
            <div class="bg-white rounded-2xl border border-slate-200 p-4">
              <p class="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">✅ Playtest checklist</p>
              <div id="gl-checks" class="grid grid-cols-1 gap-1 text-[13px] text-slate-600"></div>
              <p id="gl-verdict" class="text-xs font-bold text-emerald-600 mt-2"></p>
            </div>
          </div>
        </div>
        <div class="lg:col-span-2 bg-slate-900 rounded-2xl border border-slate-800 flex flex-col overflow-hidden lg:order-1" data-notr>
          <div class="px-3 py-2 border-b border-slate-800 flex items-center justify-between gap-2">
            <span id="gl-file" class="text-xs font-mono text-slate-300 truncate">game.js</span>
            <div class="flex gap-1.5 shrink-0">
              <button onclick="glReset()" class="text-[11px] font-bold text-slate-300 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-lg px-2.5 py-1.5">↺ Original</button>
              <button onclick="glRun()" class="text-[11px] font-bold text-white bg-emerald-600 hover:bg-emerald-500 rounded-lg px-3 py-1.5">▶ Run & Test</button>
            </div>
          </div>
          <textarea id="gl-code" spellcheck="false" wrap="off" oninput="glSaveCode()" onkeydown="glTab(event)" class="flex-1 min-h-[420px] w-full bg-slate-950 text-emerald-300 font-mono text-[12px] leading-relaxed p-3 outline-none resize-none" style="tab-size:2"></textarea>
        </div>
      </div>
      <p class="text-[11px] text-slate-400 text-center mt-4">Your edits and best scores save in this browser. Click the game first so it can hear your keyboard. On a phone, on-screen buttons appear.</p>
    </div>`;
    window.addEventListener('message', (e) => {
      const d = e.data;
      if (!d || !d.gamelab || d.run !== GL.run) return; // ignore messages from earlier runs
      if (d.type === 'fps') {
        const el = document.getElementById('gl-fps');
        if (el) el.textContent = d.msg + ' fps';
        return;
      }
      if (d.type === 'score') {
        glScore(+d.msg);
        return;
      }
      if (d.type === 'trneed') {
        glTranslateGame(d.msg);
        return;
      }
      glLog(d.type === 'error' ? '❌ ' + d.msg : '› ' + d.msg, d.type === 'error');
    });
  }
  document.getElementById('gl-count').textContent = GAMES.length;
  document.getElementById('gl-count3d').textContent = GAMES.filter(gameShow3D).length;
  glGallery();
  glLoad();
  refreshIcons();
}
function glGallery() {
  const cats = ['All', ...GAME_CATS];
  document.getElementById('gl-cats').innerHTML = cats
    .map((c) => {
      const n =
        c === 'All'
          ? GAMES.length
          : GAMES.filter((g) => (c === '3D' ? gameShow3D(g) : g.cat === c)).length;
      return `<button onclick="GL.cat='${c}';glGallery()" class="px-3 py-1.5 rounded-full text-xs font-bold border ${GL.cat === c ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'}">${c === '3D' ? '🧊 ' : c === 'Hits' ? '🔥 ' : c === 'Fix the Bugs' ? '🐞 ' : ''}${c} <span class="opacity-60">${n}</span></button>`;
    })
    .join('');
  const q = GL.q.trim().toLowerCase(),
    best = glBest(),
    saved = glSaved();
  const list = GAMES.filter(
    (g) =>
      (GL.cat === 'All' || (GL.cat === '3D' ? gameShow3D(g) : g.cat === GL.cat)) &&
      (!q ||
        (g.n + ' ' + g.d + ' ' + g.cat + ' ' + (gameShow3D(g) ? '3d' : '2d'))
          .toLowerCase()
          .includes(q)),
  );
  document.getElementById('gl-gallery').innerHTML = list.length
    ? list
        .map(
          (g) => `
    <button onclick="glSelect('${g.id}',true)" class="text-left rounded-xl border px-2.5 py-2 transition ${g.id === GL.cur ? 'bg-fuchsia-50 border-fuchsia-400 ring-2 ring-fuchsia-200' : 'bg-white border-slate-200 hover:border-fuchsia-300'}">
      <div class="flex items-center gap-1.5"><span class="text-xl">${g.e}</span>${gameShow3D(g) ? '<span class="text-[9px] font-extrabold px-1 rounded bg-sky-100 text-sky-700">3D</span>' : ''}${saved[g.id] ? '<span class="text-[9px] font-bold text-amber-600">edited</span>' : ''}</div>
      <div class="text-[12px] font-bold text-slate-800 leading-tight mt-1 line-clamp-2">${g.n}</div>
      <div class="text-[10px] text-slate-400 mt-0.5">${g.cat}${best[g.id] != null ? ' · 🏆 ' + best[g.id] : ''}</div>
    </button>`,
        )
        .join('')
    : '<p class="col-span-full text-center text-sm text-slate-400 py-6">No games match. Try another word.</p>';
}
function glGame() {
  return GAMES.find((g) => g.id === GL.cur) || GAMES[0];
}
function glLoad() {
  const g = glGame();
  document.getElementById('gl-code').value = glSaved()[g.id] || gameCode(g);
  document.getElementById('gl-file').textContent =
    g.id + '.js' + (gameIs3D(g) ? ' · Three.js' : '');
  document.getElementById('gl-title').textContent = g.e + ' ' + g.n;
  document.getElementById('gl-help').textContent = '🎮 ' + g.d;
  glShowBest();
  const checks = (store.gamelabChecks || {})[g.id] || [];
  document.getElementById('gl-checks').innerHTML = PLAYTEST.map(
    (c, i) =>
      `<label class="flex items-center gap-2 cursor-pointer"><input type="checkbox" class="accent-emerald-600" ${checks.includes(i) ? 'checked' : ''} onchange="glCheck(${i},this.checked)"> ${c}</label>`,
  ).join('');
  glVerdict();
  glRun();
}
function glSelect(id, scroll) {
  GL.cur = id;
  glGallery();
  glLoad();
  if (scroll)
    document.getElementById('gl-lab').scrollIntoView({ behavior: 'smooth', block: 'start' });
}
function glRandom() {
  const g = GAMES[Math.floor(Math.random() * GAMES.length)];
  GL.cat = 'All';
  GL.q = '';
  document.getElementById('gl-q').value = '';
  glSelect(g.id, true);
}
function glRun() {
  document.getElementById('gl-console').innerHTML = '';
  document.getElementById('gl-fps').textContent = '— fps';
  const g = glGame();
  glLog('▶ Running ' + g.n + '…');
  GL.run = (GL.run || 0) + 1;
  document.getElementById('gl-frame').srcdoc = GAME_WRAPPER(
    document.getElementById('gl-code').value,
    GL.run,
    gameIs3D(g) ? '3d' : '2d',
    TR.lang,
    !!store.gamelabFast,
  );
  GL.lastErr = '';
  setTimeout(() => {
    try {
      document.getElementById('gl-frame').focus();
    } catch (e) {}
  }, 150);
}
// A game asked for its on-screen words in the site language: translate them (cached) and send them back.
async function glTranslateGame(json) {
  if (!TR.lang || TR.lang === 'en') return;
  let list = [];
  try {
    list = JSON.parse(json).slice(0, 60);
  } catch (e) {
    return;
  }
  if (!list.length) return;
  const run = GL.run,
    lang = TR.lang;
  const map = await translateMany(list);
  if (run !== GL.run || lang !== TR.lang) return;
  const frame = document.getElementById('gl-frame');
  if (frame && frame.contentWindow) frame.contentWindow.postMessage({ glTr: 1, lang, map }, '*');
}
function glFull() {
  const el = document.getElementById('gl-frame');
  (el.requestFullscreen || el.webkitRequestFullscreen || function () {}).call(el);
  setTimeout(() => {
    try {
      el.focus();
    } catch (e) {}
  }, 200);
}
function glScore(n) {
  if (!isFinite(n)) return;
  const id = glGame().id,
    b = glBest();
  if (b[id] == null || n > b[id]) {
    b[id] = n;
    save();
    glLog('🏆 New best score: ' + n);
    glGallery();
  }
  glShowBest();
}
function glShowBest() {
  const b = glBest()[glGame().id];
  document.getElementById('gl-best').textContent = b != null ? '🏆 Best ' + b : '';
}
function glTab(e) {
  if (e.key !== 'Tab') return;
  e.preventDefault();
  const t = e.target,
    s = t.selectionStart;
  t.value = t.value.slice(0, s) + '  ' + t.value.slice(t.selectionEnd);
  t.selectionStart = t.selectionEnd = s + 2;
  glSaveCode();
}
let glSaveTimer = null;
function glSaveCode() {
  clearTimeout(glSaveTimer);
  glSaveTimer = setTimeout(() => {
    const g = glGame(),
      v = document.getElementById('gl-code').value;
    if (v === gameCode(g)) delete glSaved()[g.id];
    else glSaved()[g.id] = v;
    save();
  }, 400);
}
async function glReset() {
  if (!(await trConfirm('Restore the original code for this game? Your edits will be lost.')))
    return;
  delete glSaved()[glGame().id];
  save();
  glGallery();
  glLoad();
}
function glLog(msg, isErr) {
  if (isErr) {
    GL.lastErr = msg;
    if (typeof fbLogError === 'function') fbLogError('Game ' + glGame().id + ': ' + msg);
  }
  const c = document.getElementById('gl-console');
  if (!c) return;
  if (c.childElementCount > 80) c.firstChild.remove();
  const line = document.createElement('div');
  line.textContent = msg;
  if (isErr) line.className = 'text-rose-600 font-bold';
  c.appendChild(line);
  c.scrollTop = c.scrollHeight;
}
function glCheck(i, on) {
  store.gamelabChecks = store.gamelabChecks || {};
  const id = glGame().id,
    arr = new Set(store.gamelabChecks[id] || []);
  on ? arr.add(i) : arr.delete(i);
  store.gamelabChecks[id] = [...arr];
  save();
  glVerdict();
}
function glVerdict() {
  const n = ((store.gamelabChecks || {})[glGame().id] || []).length;
  document.getElementById('gl-verdict').textContent =
    n === PLAYTEST.length
      ? '🏆 Passed every playtest — ship it!'
      : n
        ? `${n}/${PLAYTEST.length} checks passed — keep tuning and re-test.`
        : 'Play your game, then tick what is true.';
}
// Changing the site language restarts the running game so its on-screen words switch too.
const _setSiteLangGL = setSiteLang;
setSiteLang = function () {
  const r = _setSiteLangGL.apply(this, arguments);
  if (!document.getElementById('screen-gamelab').classList.contains('hidden'))
    setTimeout(glRun, 150);
  return r;
};
