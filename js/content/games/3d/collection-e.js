/* ==================== GAME LAB — 3D GAMES (Three.js), part E ==================== */

// Shared helper text for click-to-pick 3D games: turn the pointer into a ray.
GK('whack3d', {
  three: true,
  defaults: {
    TIME: [30, 'seconds'],
    UP: [0.9, 'how long a mole stays up'],
    BOMBS: [false, 'true = some moles are bombs'],
  },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#bae6fd'); lights();
box(9,0.6,9,'#65a30d',0,-0.3,0);
const ray = new THREE.Raycaster(), holes=[];
for(let r=0;r<3;r++) for(let c=0;c<3;c++){ const x=(c-1)*2.6, z=(r-1)*2.6; cyl(0.9,0.9,0.05,'#3f2a14',x,0.02,z); const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.SphereGeometry(0.65,18,14), mat('#a16207')); b.scale.y=1.2; g.add(b); const n=ball(0.12,'#f472b6'); scene.remove(n); n.position.set(0,0.3,0.6); g.add(n); [-0.25,0.25].forEach(e=>{ const eye=ball(0.08,'#111'); scene.remove(eye); eye.position.set(e,0.55,0.5); g.add(eye); }); g.position.set(x,-1.2,z); scene.add(g); holes.push({g,x,z,up:0,hit:0,bomb:false,body:b}); }
let score, time, state, spawn, combo;
function start(){ score=0; time=TIME; state='play'; spawn=0.6; combo=0; holes.forEach(h=>{ h.up=0; h.hit=0; }); newRound(); }
start();
function whack(h){ if(h.up<=0 || h.hit>0) return; h.hit=0.35; if(h.bomb){ score=Math.max(0,score-5); combo=0; beep(80,0.4,'sawtooth'); } else { combo++; score += 1+Math.floor(combo/5); beep(600+combo*25,0.05); } }
function onClick(mx,my){ if(state!=='play'){ start(); return; } ray.setFromCamera(new THREE.Vector2(mx/W*2-1, -(my/H)*2+1), camera); const hit=ray.intersectObjects(holes.map(h=>h.g), true)[0]; if(hit){ const h=holes.find(h=>h.g===hit.object.parent || h.g===hit.object); if(h) whack(h); } else combo=0; }
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')){ start(); return; } if(k>='1'&&k<='9') whack(holes[[6,7,8,3,4,5,0,1,2][+k-1]]); }
function update(dt){
  if(state==='play'){
    time -= dt; if(time<=0){ state='over'; gameOver(score); }
    spawn -= dt; if(spawn<=0){ spawn=rand(0.35,0.8)*(0.6+time/TIME*0.6); const free=holes.filter(h=>h.up<=0); if(free.length){ const h=pick(free); h.up=UP*rand(0.8,1.2); h.hit=0; h.bomb = BOMBS && Math.random()<0.25; h.body.material.color.set(h.bomb?'#111827':'#a16207'); } }
    holes.forEach(h=>{ if(h.up>0){ h.up-=dt; if(h.up<=0 && !h.hit && !h.bomb) combo=0; } if(h.hit>0){ h.hit-=dt; if(h.hit<=0) h.up=0; } });
  }
  holes.forEach(h=>{ const target = h.up>0 ? (h.hit>0 ? -0.2 : 0.55) : -1.2; h.g.position.y += (target-h.g.position.y)*Math.min(1,dt*14); h.g.scale.y = h.hit>0 ? 0.6 : 1; });
  camera.position.set(0,8,7.5); camera.lookAt(0,0,0.5);
  text('Score '+score+(combo>=5?'  🔥x'+combo:''), 16, 32, 22, '#0f172a'); text('⏱ '+Math.max(0,Math.ceil(time)), W-16, 32, 22, '#0f172a', 'right');
  if(state==='over') overlay('TIME UP!','Score '+score+' — tap to play again','#fde047');
}`,
});
GV(
  'whack3d',
  'whack3d',
  'Whack-a-Mole 3D',
  '🔨',
  '3D',
  '3D moles pop out of their holes — click them fast! Five hits in a row gives bonus points. Keys 1–9 work like a number pad.',
);
GV(
  'whack3d',
  'whack3d-bombs',
  'Whack-a-Mole 3D: Bombs',
  '💣',
  '3D',
  'Faster moles and black bombs that cost 5 points.',
  { BOMBS: true, UP: 0.7 },
);

GK('airhockey3d', {
  three: true,
  defaults: { AI_SPEED: [7, 'computer mallet speed'], WIN: [7, 'goals to win'] },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#0f172a'); lights();
const TWd=6, TL=10, GOAL=2;
box(TWd+0.6,0.4,TL+0.6,'#1e3a8a',0,-0.2,0); const surface=box(TWd,0.05,TL,'#e0f2fe',0,0.02,0);
[[-TWd/2-0.15,0,0.3,TL+0.6],[TWd/2+0.15,0,0.3,TL+0.6]].forEach(([x,z,w,d])=>box(w,0.4,d,'#1d4ed8',x,0.2,z));
[-1,1].forEach(s=>{ const side=(TWd-GOAL)/2; box(side,0.4,0.3,'#1d4ed8',-GOAL/2-side/2,0.2,s*(TL/2+0.15)); box(side,0.4,0.3,'#1d4ed8',GOAL/2+side/2,0.2,s*(TL/2+0.15)); });
box(TWd,0.01,0.05,'#ef4444',0,0.05,0);
const me = cyl(0.4,0.4,0.25,'#2563eb',0,0.15,3.5), cpu = cyl(0.4,0.4,0.25,'#dc2626',0,0.15,-3.5), puckM = cyl(0.28,0.28,0.08,'#111827',0,0.08,0);
const ray = new THREE.Raycaster(), plane = new THREE.Plane(new THREE.Vector3(0,1,0), 0), hitP = new THREE.Vector3();
let puck, mv, cv, sl, sr, state, pause;
function reset(dir){ puck={x:0,z:dir*1.2,vx:0,vz:0}; pause=0.6; }
function start(){ me.position.set(0,0.15,3.5); cpu.position.set(0,0.15,-3.5); mv={x:0,z:0}; cv={x:0,z:0}; sl=0; sr=0; state='play'; reset(pick([-1,1])); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function collide(m,v){ const dx=puck.x-m.position.x, dz=puck.z-m.position.z, d=Math.hypot(dx,dz), min=0.68; if(d<min && d>0){ const nx=dx/d, nz=dz/d; puck.x=m.position.x+nx*min; puck.z=m.position.z+nz*min; const rel=(puck.vx-v.x)*nx+(puck.vz-v.z)*nz; if(rel<0){ puck.vx-=1.9*rel*nx; puck.vz-=1.9*rel*nz; } const sp=Math.hypot(puck.vx,puck.vz); if(sp>18){ puck.vx*=18/sp; puck.vz*=18/sp; } beep(300,0.03); } }
function update(dt){
  if(state==='play'){
    const ox=me.position.x, oz=me.position.z;
    if(clicked){ ray.setFromCamera(new THREE.Vector2(mouseX/W*2-1, -(mouseY/H)*2+1), camera); if(ray.ray.intersectPlane(plane, hitP)){ me.position.x += (hitP.x-me.position.x)*Math.min(1,dt*20); me.position.z += (hitP.z-me.position.z)*Math.min(1,dt*20); } }
    me.position.x += ((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*8*dt; me.position.z += ((keys.ArrowDown?1:0)-(keys.ArrowUp?1:0))*8*dt;
    me.position.x=clamp(me.position.x,-TWd/2+0.4,TWd/2-0.4); me.position.z=clamp(me.position.z,0.45,TL/2-0.4); mv.x=(me.position.x-ox)/dt; mv.z=(me.position.z-oz)/dt;
    const cx=cpu.position.x, cz=cpu.position.z, tx = puck.z<0 ? puck.x : 0, tz = puck.z<0 ? puck.z-0.4 : -3.5;
    const dx=tx-cpu.position.x, dz=tz-cpu.position.z, dd=Math.hypot(dx,dz)||1, st=Math.min(dd,AI_SPEED*dt); cpu.position.x+=dx/dd*st; cpu.position.z+=dz/dd*st;
    cpu.position.x=clamp(cpu.position.x,-TWd/2+0.4,TWd/2-0.4); cpu.position.z=clamp(cpu.position.z,-TL/2+0.4,-0.45); cv.x=(cpu.position.x-cx)/dt; cv.z=(cpu.position.z-cz)/dt;
    pause -= dt;
    if(pause<=0) for(let s=0;s<4;s++){
      puck.x += puck.vx*dt/4; puck.z += puck.vz*dt/4; collide(me,mv); collide(cpu,cv);
      if(Math.abs(puck.x)>TWd/2-0.28){ puck.x=Math.sign(puck.x)*(TWd/2-0.28); puck.vx*=-0.9; beep(500,0.02); }
      const inGoal = Math.abs(puck.x)<GOAL/2;
      if(Math.abs(puck.z)>TL/2-0.28 && !inGoal){ puck.z=Math.sign(puck.z)*(TL/2-0.28); puck.vz*=-0.9; beep(500,0.02); }
      if(puck.z>TL/2+0.4){ sr++; beep(200,0.3,'sawtooth'); reset(1); break; }
      if(puck.z<-TL/2-0.4){ sl++; beep(880,0.3,'triangle'); reset(-1); break; }
    }
    puck.vx*=Math.pow(0.8,dt); puck.vz*=Math.pow(0.8,dt);
    if(sl>=WIN||sr>=WIN){ state='over'; gameOver(sl*20+(sl>sr?100:0), sl>sr?'You win!':'The computer wins.'); }
  }
  puckM.position.set(puck.x,0.08,puck.z);
  camera.position.set(0,7,8.5); camera.lookAt(0,0,0.5);
  text(sl, W/2-40, 40, 32, '#60a5fa', 'center'); text(sr, W/2+40, 40, 32, '#f87171', 'center');
  if(state==='play' && sl+sr===0) text('Move your blue mallet with the mouse or arrow keys', W/2, H-22, 15, '#e2e8f0', 'center');
  if(state==='over') overlay(sl>sr?'YOU WIN! 🏆':'COMPUTER WINS','Press SPACE or tap to play again', sl>sr?'#86efac':'#f87171');
}`,
});
GV(
  'airhockey3d',
  'airhockey3d',
  'Air Hockey 3D',
  '🏒',
  '3D',
  "Air hockey on a 3D table. Your blue mallet follows the mouse (or arrow keys). Smash the puck into the computer's goal — first to 7!",
);
GV(
  'airhockey3d',
  'airhockey3d-pro',
  'Air Hockey 3D Pro',
  '🥅',
  '3D',
  'A lightning-fast computer opponent.',
  { AI_SPEED: 10.5 },
);

GK('memory3d', {
  three: true,
  defaults: {
    PAIRS: [8, 'pairs of cards'],
    ICONS: [['🐶', '🐱', '🦊', '🐼', '🐨', '🐯', '🦁', '🐸', '🐵', '🐧', '🦉', '🐙'], 'pictures'],
  },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#312e81'); lights();
const ray = new THREE.Raycaster();
const n = PAIRS*2, cols = Math.ceil(Math.sqrt(n*1.4)), rowsN = Math.ceil(n/cols);
box(cols*1.5+1,0.2,rowsN*1.9+1,'#1e1b4b',0,-0.15,0);
function faceTex(e){ const c=document.createElement('canvas'); c.width=c.height=128; const g=c.getContext('2d'); g.fillStyle='#f8fafc'; g.fillRect(0,0,128,128); g.font='86px sans-serif'; g.textAlign='center'; g.textBaseline='middle'; g.fillText(e,64,70); return new THREE.CanvasTexture(c); }
const backMat = mat('#6366f1'), edgeMat = mat('#e0e7ff');
let cards, open, matched, moves, state, wait, time;
function start(){ (cards||[]).forEach(c=>remove(c.m)); const icons=shuffle(ICONS.slice()).slice(0,PAIRS); const deck=shuffle(icons.concat(icons)); cards=deck.map((e,i)=>{ const front=new THREE.MeshStandardMaterial({map:faceTex(e)}); const m=new THREE.Mesh(new THREE.BoxGeometry(1.2,0.08,1.6),[edgeMat,edgeMat,backMat,front,edgeMat,edgeMat]); const x=(i%cols-(cols-1)/2)*1.5, z=(Math.floor(i/cols)-(rowsN-1)/2)*1.9; m.position.set(x,0,z); scene.add(m); return {m,e,up:false,done:false,rot:0}; }); open=[]; matched=0; moves=0; state='play'; wait=0; time=0; newRound(); }
start();
function onClick(mx,my){
  if(state!=='play'){ start(); return; } if(wait>0 || open.length>=2) return;
  ray.setFromCamera(new THREE.Vector2(mx/W*2-1, -(my/H)*2+1), camera); const hit=ray.intersectObjects(cards.map(c=>c.m))[0]; if(!hit) return;
  const c=cards.find(c=>c.m===hit.object); if(!c || c.up || c.done) return;
  c.up=true; open.push(c); beep(500,0.03,'triangle');
  if(open.length===2){ moves++; if(open[0].e===open[1].e){ open.forEach(o=>o.done=true); open=[]; matched++; beep(880,0.12,'triangle'); if(matched===PAIRS){ state='won'; gameOver(Math.max(10,PAIRS*100-(moves-PAIRS)*15-Math.floor(time)),'All pairs in '+moves+' moves!'); } } else wait=0.9; }
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function update(dt){
  if(state==='play') time+=dt;
  if(wait>0){ wait-=dt; if(wait<=0){ open.forEach(o=>o.up=false); open=[]; } }
  cards.forEach(c=>{ const target=(c.up||c.done)?Math.PI:0; c.rot += (target-c.rot)*Math.min(1,dt*10); c.m.rotation.z=c.rot; c.m.position.y = Math.sin(c.rot)*0.6 + (c.done?0.05:0); });
  camera.position.set(0, rowsN*2.2+3, rowsN*1.2+2); camera.lookAt(0,0,0.3);
  text('Moves '+moves+'   Pairs '+matched+'/'+PAIRS, 16, 32, 20); text('⏱ '+Math.floor(time), W-16, 32, 20, '#fff', 'right');
  if(state==='won') overlay('ALL PAIRS FOUND! 🎉',moves+' moves — tap to play again','#86efac');
}`,
});
GV(
  'memory3d',
  'memory3d',
  'Memory Cards 3D',
  '🃏',
  '3D',
  'Click 3D cards to flip them over and find the matching pairs in as few moves as possible.',
);
GV('memory3d', 'memory3d-fruit', 'Fruit Memory 3D', '🍉', '3D', 'Ten pairs of fruit cards.', {
  PAIRS: 10,
  ICONS: ['🍎', '🍌', '🍇', '🍓', '🍒', '🍍', '🥭', '🍉', '🍑', '🍋', '🥝', '🍐'],
});
GV(
  'memory3d',
  'memory3d-space',
  'Space Memory 3D XL',
  '🚀',
  '3D',
  'Twelve pairs — the biggest memory challenge.',
  {
    PAIRS: 12,
    ICONS: ['🪐', '🚀', '🌍', '🌙', '⭐', '☄️', '🛰️', '👽', '🌞', '🔭', '🌌', '👨‍🚀', '🛸'],
  },
);

GK('connect3d', {
  three: true,
  defaults: {
    MODE: ['ai', 'ai = vs computer, two = two players'],
    DEPTH: [4, 'how far ahead the computer thinks (1–5)'],
  },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#0f172a'); lights();
const C=7, R=6, S=1.1;
const frame = new THREE.Group(); scene.add(frame);
for(let c=0;c<=C;c++){ const b=box(0.12,R*S+0.4,0.6,'#1d4ed8',(c-C/2)*S,R*S/2,0); frame.add(b); }
const base = box(C*S+0.6,0.3,1.4,'#1e3a8a',0,-0.15,0); frame.add(base);
for(let r=0;r<R;r++) for(let c=0;c<C;c++){ const ring=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.08,8,20), mat('#2563eb')); ring.position.set((c-C/2+0.5)*S,(r+0.5)*S,0.3); frame.add(ring); }
const discGeo = new THREE.CylinderGeometry(0.42,0.42,0.22,24);
let b, turn, state, discs=[], drop=null, hover=3, think=0, win=null;
const ghost = new THREE.Mesh(discGeo, new THREE.MeshStandardMaterial({color:'#ef4444',transparent:true,opacity:0.5})); ghost.rotation.x=Math.PI/2; scene.add(ghost);
function start(){ discs.forEach(remove); discs=[]; b=Array.from({length:R},()=>Array(C).fill(0)); turn=1; state='play'; drop=null; win=null; newRound(); }
start();
const rowFor=(B,c)=>{ for(let r=R-1;r>=0;r--) if(!B[r][c]) return r; return -1; };
function four(B){ for(let r=0;r<R;r++) for(let c=0;c<C;c++){ const p=B[r][c]; if(!p) continue; for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){ let k=1; while(k<4){ const rr=r+dr*k, cc=c+dc*k; if(rr<0||rr>=R||cc<0||cc>=C||B[rr][cc]!==p) break; k++; } if(k===4) return p; } } return 0; }
function evalB(B){ let s=0; for(let r=0;r<R;r++){ if(B[r][3]===2) s+=3; else if(B[r][3]===1) s-=3; } for(let r=0;r<R;r++) for(let c=0;c<C;c++) for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){ let a=0,h=0,ok=true; for(let k=0;k<4;k++){ const rr=r+dr*k, cc=c+dc*k; if(rr<0||rr>=R||cc<0||cc>=C){ ok=false; break; } if(B[rr][cc]===2) a++; else if(B[rr][cc]===1) h++; } if(!ok||(a&&h)) continue; s+=[0,1,4,20,1000][a]-[0,1,5,40,1000][h]; } return s; }
function nega(B,d,p,al,be){ const f=four(B); if(f) return (f===2?1:-1)*(100000+d)*(p===2?1:-1); if(!d || B[0].every(v=>v)) return evalB(B)*(p===2?1:-1); let best=-Infinity; for(const c of [3,2,4,1,5,0,6]){ const r=rowFor(B,c); if(r<0) continue; B[r][c]=p; const v=-nega(B,d-1,3-p,-be,-al); B[r][c]=0; if(v>best) best=v; al=Math.max(al,v); if(al>=be) break; } return best; }
function aiCol(){ let best=-Infinity, pc=3; for(const c of [3,2,4,1,5,0,6]){ const r=rowFor(b,c); if(r<0) continue; b[r][c]=2; const v=-nega(b,clamp(DEPTH,1,5)-1,1,-Infinity,Infinity); b[r][c]=0; if(v>best){ best=v; pc=c; } } return pc; }
function put(c){ const r=rowFor(b,c); if(r<0||drop) return; const m=new THREE.Mesh(discGeo, mat(turn===1?'#ef4444':'#facc15')); m.rotation.x=Math.PI/2; m.position.set((c-C/2+0.5)*S,(R+1)*S,0.3); scene.add(m); discs.push(m); drop={m,r,c,p:turn,vy:0}; beep(400,0.03); }
function onClick(mx){ if(state!=='play'){ start(); return; } if(MODE==='ai'&&turn===2) return; put(hover); }
function onKey(k){ if(state!=='play'&&(k===' '||k==='Enter')){ start(); return; } if(k==='ArrowLeft') hover=Math.max(0,hover-1); if(k==='ArrowRight') hover=Math.min(C-1,hover+1); if((k===' '||k==='ArrowDown') && !(MODE==='ai'&&turn===2)) put(hover); if(k>='1'&&k<='7' && !(MODE==='ai'&&turn===2)) put(+k-1); }
function update(dt){
  if(clicked){ const v=new THREE.Vector3((mouseX/W)*2-1, 0, 0.5); hover = clamp(Math.floor((mouseX/W-0.5)*C*1.25+C/2),0,C-1); }
  if(drop){ drop.vy -= 30*dt; drop.m.position.y += drop.vy*dt; const ty=(R-1-drop.r+0.5)*S; if(drop.m.position.y<=ty){ drop.m.position.y=ty; b[drop.r][drop.c]=drop.p; beep(250,0.05,'triangle'); drop=null;
      const f=four(b); if(f){ state='over'; win=f; gameOver(f===1?200:0, MODE==='two'?(f===1?'Red':'Yellow')+' wins!':(f===1?'You win!':'The computer wins.')); } else if(b[0].every(v=>v)){ state='over'; gameOver(60,'Draw!'); } else { turn=3-turn; if(MODE==='ai'&&turn===2) think=0.35; } } }
  if(think>0){ think-=dt; if(think<=0 && state==='play') put(aiCol()); }
  ghost.visible = state==='play' && !drop && !(MODE==='ai'&&turn===2); ghost.material.color.set(turn===1?'#ef4444':'#facc15'); ghost.position.set((hover-C/2+0.5)*S,(R+0.7)*S,0.3);
  camera.position.set(0,R*S*0.55,10); camera.lookAt(0,R*S*0.45,0);
  text(state==='play' ? (MODE==='ai' ? (turn===1?'Your turn (red)':'Computer is thinking…') : (turn===1?'Red':'Yellow')+'\\'s turn') : 'Tap or press SPACE to play again', W/2, 32, 20, '#e2e8f0', 'center');
  if(state==='over') text(win ? (MODE==='two' ? (win===1?'RED':'YELLOW')+' WINS!' : (win===1?'YOU WIN! 🏆':'COMPUTER WINS')) : 'DRAW', W/2, H-30, 30, '#fde047', 'center');
}`,
});
GV(
  'connect3d',
  'connect3d',
  'Connect Four 3D',
  '🔴',
  '3D',
  'Drop 3D discs into the frame — four in a row wins. The computer plans several moves ahead. Move the mouse (or ← →) to choose a column and click (or SPACE) to drop.',
);
GV(
  'connect3d',
  'connect3d-two',
  'Connect Four 3D: 2 Players',
  '🟡',
  '3D',
  'Red against yellow on one screen.',
  { MODE: 'two' },
);

GK('sumo3d', {
  three: true,
  defaults: {
    ENEMIES: [2, 'opponents'],
    FRICTION: [1.6, 'grip on the ring (lower = icy)'],
    SHRINK: [false, 'true = the ring shrinks over time'],
  },
  body: `
scene.background = new THREE.Color('#fde68a'); lights();
let ringR = 8;
const ring = cyl(ringR,ringR,0.6,'#d6b98c',0,-0.3,0); const rim = new THREE.Mesh(new THREE.TorusGeometry(ringR,0.12,8,48), mat('#f8fafc')); rim.rotation.x=Math.PI/2; scene.add(rim);
const sea = new THREE.Mesh(new THREE.PlaneGeometry(200,200), mat('#38bdf8')); sea.rotation.x=-Math.PI/2; sea.position.y=-4; scene.add(sea);
const fighters=[];
function makeF(color,isMe){ const m=ball(0.8,color); m.material.metalness=0.3; return {m,v:new THREE.Vector3(),isMe,out:false,dash:0,cool:0,mass:isMe?1.2:1}; }
let me, state, score, t, round;
function start(){ fighters.forEach(f=>remove(f.m)); fighters.length=0; ringR=8; ring.scale.set(1,1,1); rim.scale.set(1,1,1);
  me=makeF('#2563eb',true); me.m.position.set(0,0.8,4); fighters.push(me);
  for(let i=0;i<ENEMIES;i++){ const f=makeF(['#ef4444','#f59e0b','#a855f7','#10b981','#ec4899'][i%5],false); const a=i/ENEMIES*Math.PI*2+Math.PI; f.m.position.set(Math.sin(a)*4,0.8,Math.cos(a)*4); fighters.push(f); }
  state='play'; score=0; t=0; round=round||1; newRound(); }
round=1; start();
function onKey(k){ if(state!=='play'){ if(isStart(k)){ if(state==='won') round++; else round=1; start(); } return; } if(k===' ' && me.cool<=0){ me.dash=0.25; me.cool=1.2; beep(300,0.08,'square'); } }
function update(dt){
  if(state==='play'){
    t += dt;
    if(SHRINK){ ringR = Math.max(3.5, 8 - t*0.12); ring.scale.set(ringR/8,1,ringR/8); rim.scale.set(ringR/8,ringR/8,1); }
    let ix=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), iz=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(mouseDown){ ix=clamp((mouseX-W/2)/(W/4),-1,1); iz=clamp((mouseY-H/2)/(H/4),-1,1); }
    const alive = fighters.filter(f=>!f.out);
    fighters.forEach(f=>{
      if(f.out){ f.v.y -= 20*dt; f.m.position.addScaledVector(f.v,dt); return; }
      f.dash -= dt; f.cool -= dt;
      let ax=0, az=0;
      if(f.isMe){ ax=ix; az=iz; }
      else { const foes = alive.filter(o=>o!==f); const tgt = foes.includes(me) && Math.random()<0.7 ? me : foes.reduce((a,o)=>o.m.position.distanceTo(f.m.position)<a.m.position.distanceTo(f.m.position)?o:a, foes[0]||me);
        const d=new THREE.Vector3().subVectors(tgt.m.position,f.m.position); d.y=0; const toC = f.m.position.clone().setY(0); if(toC.length()>ringR-2){ d.addScaledVector(toC,-0.4); } d.normalize(); ax=d.x; az=d.z;
        if(f.cool<=0 && tgt.m.position.distanceTo(f.m.position)<3.5 && Math.random()<0.02*(1+round*0.3)){ f.dash=0.25; f.cool=1.6; } }
      const force = (f.dash>0 ? 34 : 13) * (f.isMe?1:0.85+round*0.05);
      f.v.x += ax*force*dt; f.v.z += az*force*dt;
      f.v.multiplyScalar(Math.pow(1/(1+FRICTION), dt*2));
      f.m.position.addScaledVector(f.v, dt);
      f.m.rotation.x += f.v.z*dt; f.m.rotation.z -= f.v.x*dt;
    });
    for(let i=0;i<alive.length;i++) for(let j=i+1;j<alive.length;j++){ const a=alive[i], b=alive[j], d=new THREE.Vector3().subVectors(b.m.position,a.m.position); d.y=0; const dl=d.length(); if(dl<1.6 && dl>0){ d.divideScalar(dl); const push=(1.6-dl)/2; a.m.position.addScaledVector(d,-push); b.m.position.addScaledVector(d,push);
      const rel = new THREE.Vector3().subVectors(a.v,b.v).dot(d); if(rel>0){ const imp = rel*1.6/(a.mass+b.mass); a.v.addScaledVector(d,-imp*b.mass*(b.dash>0?1.5:1)); b.v.addScaledVector(d,imp*a.mass*(a.dash>0?1.5:1)); beep(200,0.04,'triangle'); } } }
    fighters.forEach(f=>{ if(!f.out && Math.hypot(f.m.position.x,f.m.position.z) > ringR+0.3){ f.out=true; beep(f.isMe?100:880,0.4,f.isMe?'sawtooth':'triangle'); if(!f.isMe) score+=100; } });
    if(me.out){ state='over'; gameOver(score+(round-1)*300,'You were pushed out!'); }
    else if(fighters.every(f=>f.isMe||f.out)){ state='won'; score += Math.max(0, 300-Math.floor(t*5)); gameOver(score+(round-1)*300, 'Round '+round+' won!'); }
  }
  camera.position.set(me.m.position.x*0.3, 13, me.m.position.z*0.3+11); camera.lookAt(me.m.position.x*0.3,0,me.m.position.z*0.3);
  text('Round '+round+'   Score '+score, 16, 32, 22, '#78350f'); text(me.cool>0?'Dash recharging…':'SPACE = dash!', W-16, 32, 18, me.cool>0?'#a16207':'#15803d', 'right');
  if(state==='play' && t<4) text('Arrow keys (or drag) to roll · SPACE to dash · push everyone off the ring', W/2, H-22, 15, '#78350f', 'center');
  if(state==='won') overlay('ROUND WON! 🏆','Press SPACE or tap for the next, tougher round','#86efac');
  if(state==='over') overlay('PUSHED OUT!','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'sumo3d',
  'sumo3d',
  'Sumo Balls 3D',
  '🔵',
  '3D',
  'Roll your blue ball and shove the others out of the ring — physics decides! Arrow keys roll, SPACE dashes. Each round gets tougher.',
);
GV(
  'sumo3d',
  'sumo3d-royale',
  'Sumo Royale 3D',
  '👑',
  '3D',
  'Five opponents in one ring — last ball standing wins.',
  { ENEMIES: 5 },
);
GV(
  'sumo3d',
  'sumo3d-ice',
  'Ice Sumo 3D',
  '🧊',
  '3D',
  'A slippery ice ring where nobody can stop quickly.',
  { FRICTION: 0.35 },
);
GV(
  'sumo3d',
  'sumo3d-shrink',
  'Shrinking Ring 3D',
  '⭕',
  '3D',
  'The ring gets smaller and smaller…',
  { SHRINK: true, ENEMIES: 3 },
);

GK('soccer3d', {
  three: true,
  defaults: { AI_SPEED: [5, 'computer player speed'], WIN: [5, 'goals to win'] },
  body: `
scene.background = new THREE.Color('#7dd3fc'); lights();
const PW=14, PL=22, GW=4;
const pitch = box(PW,0.2,PL,'#16a34a',0,-0.1,0); for(let i=0;i<6;i++) box(PW,0.01,PL/12,'#15803d',0,0.01,-PL/2+PL/12*(i*2+0.5));
box(PW,0.02,0.1,'#f8fafc',0,0.02,0); const cc=new THREE.Mesh(new THREE.TorusGeometry(2,0.05,6,40), mat('#f8fafc')); cc.rotation.x=Math.PI/2; cc.position.y=0.02; scene.add(cc);
[-1,1].forEach(s=>{ box(0.15,2,0.15,'#f8fafc',-GW/2,1,s*PL/2); box(0.15,2,0.15,'#f8fafc',GW/2,1,s*PL/2); box(GW,0.15,0.15,'#f8fafc',0,2,s*PL/2); const net=new THREE.Mesh(new THREE.PlaneGeometry(GW,2), new THREE.MeshBasicMaterial({color:'#fff',wireframe:true})); net.position.set(0,1,s*(PL/2+0.8)); scene.add(net); });
function player(color){ const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.4,1.2,12), mat(color)); b.position.y=0.8; g.add(b); const h=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,10), mat('#fcd34d')); h.position.y=1.65; g.add(h); scene.add(g); return g; }
const me = player('#2563eb'), cpu = player('#dc2626'), ballM = ball(0.3,'#f8fafc');
let bp, bv, sl, sr, state, pause, kickCool=0, cpuCool=0;
function kickoff(toMe){ bp=new THREE.Vector3(0,0.3,0); bv=new THREE.Vector3(); me.position.set(0,0,toMe?3:5); cpu.position.set(0,0,toMe?-5:-3); pause=0.8; }
function start(){ sl=0; sr=0; state='play'; kickoff(true); newRound(); }
start();
function kick(from, dir, power){ bv.x = dir.x*power; bv.z = dir.z*power; bv.y = power*0.25; beep(220,0.06); }
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' ' && kickCool<=0 && me.position.distanceTo(new THREE.Vector3(bp.x,0,bp.z))<1.3){ kickCool=0.4; const goal=new THREE.Vector3(rand(-1.5,1.5),0,-PL/2); kick(me, goal.sub(new THREE.Vector3(bp.x,0,bp.z)).normalize(), 18); } }
function update(dt){
  kickCool-=dt; cpuCool-=dt;
  if(state==='play'){
    let ix=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), iz=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(mouseDown){ ix=clamp((mouseX-W/2)/(W/4),-1,1); iz=clamp((mouseY-H/2)/(H/4),-1,1); }
    const mvv=new THREE.Vector3(ix,0,iz); if(mvv.length()>1) mvv.normalize();
    me.position.addScaledVector(mvv, 6*dt); if(ix||iz) me.rotation.y=Math.atan2(-ix,-iz);
    me.position.x=clamp(me.position.x,-PW/2+0.4,PW/2-0.4); me.position.z=clamp(me.position.z,-PL/2+0.4,PL/2-0.4);
    const ballG = new THREE.Vector3(bp.x,0,bp.z);
    const cpuTarget = bp.z < 3 ? ballG.clone().add(new THREE.Vector3(0,0,-0.6)) : new THREE.Vector3(bp.x*0.5,0,-PL/2+3);
    const cd = cpuTarget.clone().sub(cpu.position); const cl=cd.length(); if(cl>0.1){ cpu.position.addScaledVector(cd.normalize(), Math.min(cl, AI_SPEED*dt)); cpu.rotation.y=Math.atan2(-cd.x,-cd.z); }
    if(cpuCool<=0 && cpu.position.distanceTo(ballG)<1.2){ cpuCool=0.6; kick(cpu, new THREE.Vector3(rand(-1.5,1.5),0,PL/2).sub(ballG).normalize(), rand(12,17)); }
    pause-=dt;
    if(pause<=0){
      [me,cpu].forEach(p=>{ const d=new THREE.Vector3(bp.x-p.position.x,0,bp.z-p.position.z), l=d.length(); if(l<0.75 && l>0){ d.divideScalar(l); bp.x=p.position.x+d.x*0.75; bp.z=p.position.z+d.z*0.75; const dot=bv.x*d.x+bv.z*d.z; if(dot<4){ bv.x+=d.x*(4-dot); bv.z+=d.z*(4-dot); } } });
      bv.y -= 20*dt; bp.addScaledVector(bv,dt); if(bp.y<0.3){ bp.y=0.3; bv.y=Math.abs(bv.y)*0.4; }
      bv.x*=Math.pow(0.45,dt); bv.z*=Math.pow(0.45,dt);
      if(Math.abs(bp.x)>PW/2-0.3){ bp.x=Math.sign(bp.x)*(PW/2-0.3); bv.x*=-0.7; }
      const inG = Math.abs(bp.x)<GW/2 && bp.y<2;
      if(Math.abs(bp.z)>PL/2-0.3 && !inG){ bp.z=Math.sign(bp.z)*(PL/2-0.3); bv.z*=-0.7; }
      if(bp.z<-PL/2-0.5){ sl++; beep(990,0.4,'triangle'); log('GOAL!'); kickoff(false); }
      if(bp.z>PL/2+0.5){ sr++; beep(150,0.4,'sawtooth'); log('The computer scores.'); kickoff(true); }
    }
    if(sl>=WIN||sr>=WIN){ state='over'; gameOver(sl*100+(sl>sr?200:0), sl>sr?'You win '+sl+'–'+sr+'!':'You lose '+sl+'–'+sr+'.'); }
  }
  ballM.position.copy(bp); ballM.rotation.x -= bv.z*dt*3; ballM.rotation.z += bv.x*dt*3;
  camera.position.lerp(new THREE.Vector3(bp.x*0.4, 11, bp.z+11), Math.min(1,dt*3)); camera.lookAt(bp.x*0.4,0,bp.z-1);
  text(sl+' – '+sr, W/2, 40, 34, '#fff', 'center');
  if(state==='play' && sl+sr===0 && pause>-3) text('Arrow keys run · dribble by running into the ball · SPACE shoots at goal', W/2, H-22, 15, '#052e16', 'center');
  if(state==='over') overlay(sl>sr?'YOU WIN! 🏆':'FULL TIME','Press SPACE or tap to play again', sl>sr?'#86efac':'#f87171');
}`,
});
GV(
  'soccer3d',
  'soccer3d',
  'Street Football 3D',
  '⚽',
  '3D',
  'One-on-one football on a 3D pitch. Run into the ball to dribble, press SPACE near it to shoot at the far goal. First to 5!',
);
GV(
  'soccer3d',
  'soccer3d-pro',
  'Football 3D: Pro Match',
  '🏟️',
  '3D',
  'A quicker, smarter opponent — a real test.',
  { AI_SPEED: 6.8 },
);

GK('cricket3d', {
  three: true,
  defaults: { OVERS: [2, 'overs'], WICKETS: [3, 'wickets'], PACE: [1, 'bowling speed'] },
  body: `
scene.background = new THREE.Color('#7dd3fc'); lights();
const field = cyl(60,60,0.2,'#22c55e',0,-0.1,0); const boundary = new THREE.Mesh(new THREE.TorusGeometry(55,0.2,6,80), mat('#f8fafc')); boundary.rotation.x=Math.PI/2; scene.add(boundary);
box(3,0.05,22,'#d6b98c',0,0.01,-9);
[[-0.12],[0],[0.12]].forEach(([x])=>{ cyl(0.03,0.03,0.71,'#f5f5f4',x,0.36,1.2); cyl(0.03,0.03,0.71,'#f5f5f4',x,0.36,-19.5); });
const bat = new THREE.Group(); scene.add(bat); const blade = box(0.11,0.85,0.05,'#d97706'); scene.remove(blade); blade.position.y=-0.45; bat.add(blade); const handle=box(0.04,0.3,0.04,'#111827'); scene.remove(handle); handle.position.y=0.1; bat.add(handle); bat.position.set(-0.35,0.95,0.6);
const batter = new THREE.Group(); scene.add(batter); const tb=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.26,1.1,10), mat('#f8fafc')); tb.position.y=0.95; batter.add(tb); const th=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10), mat('#1d4ed8')); th.position.y=1.65; batter.add(th); batter.position.set(-0.55,0,0.9);
const bowler = new THREE.Group(); scene.add(bowler); const bb=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.26,1.1,10), mat('#f8fafc')); bb.position.y=0.95; bowler.add(bb); const bh=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10), mat('#fde68a')); bh.position.y=1.65; bowler.add(bh); bowler.position.set(0.4,0,-19);
const ballM = ball(0.07,'#b91c1c');
let bp, bv, phase, runs, wkts, balls, state, msg, msgT, swing, wait, line;
function nextBall(){ phase='runup'; wait=1.2; swing=0; line=rand(-0.25,0.25); bp=new THREE.Vector3(0.4,2.1,-18.5); bv=new THREE.Vector3(); bowler.position.z=-24; }
function start(){ runs=0; wkts=0; balls=0; state='play'; msg='Press SPACE or tap to swing as the ball arrives'; msgT=3; nextBall(); newRound(); }
start();
function over(){ return Math.floor(balls/6)+'.'+(balls%6); }
function result(r,m){ balls++; msg=m; msgT=1.6; if(r<0){ wkts++; beep(110,0.5,'sawtooth'); } else { runs+=r; if(r>=4) beep(990,0.3,'triangle'); } phase='after'; wait=1.6; }
function doSwing(){
  if(state!=='play'){ start(); return; }
  if(swing>0 || phase!=='bowl') return; swing=0.3; beep(300,0.04);
  const dz = bp.z - 0.6;
  if(Math.abs(dz)>1.2 || bp.y>1.4) return;
  const off=Math.abs(dz), q = off<0.18?6:off<0.35?4:off<0.6?2:off<0.85?1:0;
  if(off>=0.85 && Math.random()<0.45){ result(-1,'Edged — CAUGHT behind!'); phase='after'; return; }
  const side = dz<0 ? -1 : 1, ang = side*rand(0.1,1.0)*(q>=4?1:0.7) + Math.PI;
  const sp = 12 + q*6; bv.set(Math.sin(ang)*sp, q===6 ? 9 : q===4 ? 2 : 3, Math.cos(ang)*sp); phase='hit';
  result(q, q===6?'SIX! 🚀':q===4?'FOUR! 🏏':q?q+' run'+(q>1?'s':''):'Defended');
  phase='hit';
}
function onKey(k){ if(k===' '||k==='Enter'||k==='ArrowUp') doSwing(); }
function onClick(){ doSwing(); }
function update(dt){
  swing -= dt;
  bat.rotation.z = swing>0 ? -2.2+swing*6 : 0.3; bat.rotation.y = swing>0 ? 0.5 : 0;
  if(state==='play'){
    if(phase==='runup'){ bowler.position.z += 4*dt; wait-=dt; if(wait<=0){ phase='bowl'; const sp=(22+rand(-2,3))*PACE; const bounce = new THREE.Vector3(line,0,-4); const dir = bounce.clone().sub(bp).normalize(); bv = dir.multiplyScalar(sp); beep(500,0.03); } }
    else if(phase==='bowl'){ bv.y -= 9.8*dt; bp.addScaledVector(bv,dt); if(bp.y<0.07){ bp.y=0.07; bv.y=Math.abs(bv.y)*0.6; bv.x += rand(-0.6,0.6); }
      if(bp.z>1.3){ if(Math.abs(bp.x)<0.16 && bp.y<0.75) result(-1,'BOWLED! The stumps are down'); else result(0,'Dot ball'); } }
    else if(phase==='hit' || phase==='after'){ if(phase==='hit' || bv.lengthSq()>0.1){ bv.y -= 9.8*dt; bp.addScaledVector(bv,dt); if(bp.y<0.07){ bp.y=0.07; bv.y=Math.abs(bv.y)*0.4; bv.x*=0.8; bv.z*=0.8; } }
      wait -= dt; if(wait<=0){ if(wkts>=WICKETS || balls>=OVERS*6){ state='over'; gameOver(runs,'Innings: '+runs+'/'+wkts+' in '+over()+' overs'); } else nextBall(); } }
  }
  ballM.position.copy(bp);
  const follow = phase==='hit' && bp.distanceTo(new THREE.Vector3(0,0,0))>6;
  if(follow){ camera.position.lerp(new THREE.Vector3(bp.x*0.5,8,bp.z*0.5+8), Math.min(1,dt*2)); camera.lookAt(bp); }
  else { camera.position.lerp(new THREE.Vector3(0.2,1.9,4.2), Math.min(1,dt*4)); camera.lookAt(0,0.8,-12); }
  hud.fillStyle='rgba(0,0,0,.5)'; hud.fillRect(12,12,190,56); text(runs+'/'+wkts, 22, 42, 26); text('Overs '+over()+' of '+OVERS, 22, 60, 13, '#d1fae5');
  msgT-=dt; if(msgT>0) text(msg, W/2, 100, 24, '#fff', 'center');
  if(state==='over') overlay('INNINGS OVER','You scored '+runs+'/'+wkts+' — press SPACE or tap','#fde047');
}`,
});
GV(
  'cricket3d',
  'cricket3d',
  'Cricket 3D',
  '🏏',
  '3D',
  "Face real 3D bowling. Press SPACE or tap as the ball reaches your bat: perfect timing sends it for SIX. Early shots go to the leg side, late ones to the off side. Miss a straight ball and you're bowled!",
);
GV(
  'cricket3d',
  'cricket3d-t20',
  'Cricket 3D: T20 Blast',
  '🔥',
  '3D',
  'Five overs of fast bowling. Go big!',
  { OVERS: 5, WICKETS: 5, PACE: 1.3 },
);

GK('heli3d', {
  three: true,
  defaults: {
    PEOPLE: [5, 'people to rescue'],
    FUEL: [100, 'fuel'],
    NIGHT: [false, 'true = rescue at night'],
  },
  body: `
scene.background = new THREE.Color(NIGHT ? '#020617' : '#93c5fd'); scene.fog = new THREE.Fog(scene.background, 40, 140); lights(NIGHT?'#334155':'#ffffff');
const sea = new THREE.Mesh(new THREE.PlaneGeometry(400,400), mat('#0369a1')); sea.rotation.x=-Math.PI/2; sea.position.y=-0.5; scene.add(sea);
const island = cyl(60,64,2,'#65a30d',0,0,0);
const pad = cyl(4,4,0.3,'#f8fafc',0,1.15,0); const hcross = box(4,0.32,1,'#ef4444',0,1.2,0); box(1,0.32,4,'#ef4444',0,1.2,0);
const roofs=[];
for(let i=0;i<22;i++){ let x,z; do{ x=rand(-50,50); z=rand(-50,50); } while(Math.hypot(x,z)<12 || Math.hypot(x,z)>52 || roofs.some(r=>Math.hypot(r.x-x,r.z-z)<9)); const h=rand(4,18), w=rand(5,8); box(w,h,w,pick(['#94a3b8','#cbd5e1','#64748b','#e2e8f0']),x,1+h/2,z); roofs.push({x,z,h:1+h,w}); if(NIGHT){ const L=new THREE.PointLight('#fde68a',0.8,18); L.position.set(x,h+3,z); scene.add(L); } }
const heli = new THREE.Group(); scene.add(heli);
const hb = new THREE.Mesh(new THREE.SphereGeometry(1.1,16,12), mat('#f97316')); hb.scale.set(1,0.8,1.4); heli.add(hb);
const tail = box(0.3,0.3,3,'#f97316'); scene.remove(tail); tail.position.set(0,0.2,2.4); heli.add(tail);
const rotor = box(6,0.05,0.3,'#1f2937'); scene.remove(rotor); rotor.position.y=1.1; heli.add(rotor);
const skidL = box(0.1,0.1,2.4,'#334155'); scene.remove(skidL); skidL.position.set(-0.7,-1,0); heli.add(skidL); const skidR=skidL.clone(); skidR.position.x=0.7; heli.add(skidR);
if(NIGHT){ const sl=new THREE.SpotLight('#fffbeb',2.5,50,0.5,0.4); sl.position.set(0,-0.5,0); const tg=new THREE.Object3D(); tg.position.set(0,-20,-6); heli.add(sl); heli.add(tg); sl.target=tg; }
let people, carrying, saved, fuel, state, yaw, vel, t;
function start(){ (people||[]).forEach(p=>remove(p.m)); people=[]; shuffle(roofs.slice()).slice(0,PEOPLE).forEach(r=>{ const m=new THREE.Group(); const b=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,1.1,8), mat('#facc15')); b.position.y=0.55; m.add(b); const flare=new THREE.PointLight('#ef4444',1.5,10); flare.position.y=2; m.add(flare); m.position.set(r.x,r.h,r.z); scene.add(m); people.push({m,r,done:false}); });
  heli.position.set(0,2.4,0); vel=new THREE.Vector3(); yaw=0; carrying=0; saved=0; fuel=FUEL; state='play'; t=0; newRound(); }
start();
function groundAt(x,z){ let g = Math.hypot(x,z)<62 ? 1 : -0.5; roofs.forEach(r=>{ if(Math.abs(x-r.x)<r.w/2 && Math.abs(z-r.z)<r.w/2) g=Math.max(g,r.h); }); if(Math.hypot(x,z)<4) g=Math.max(g,1.3); return g; }
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  t += dt; rotor.rotation.y += dt*30;
  if(state==='play'){
    yaw += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*1.8*dt;
    const fw = (keys.ArrowUp?1:0)-(keys.ArrowDown?1:0), lift = keys[' '] ? 1 : (keys.Shift||keys.z ? -1 : 0);
    if(mouseDown){ yaw -= (mouseX-W/2)/W*2.5*dt; }
    const fwd = new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
    vel.addScaledVector(fwd, (fw + (mouseDown?1:0))*14*dt); vel.y += (lift*10 - 1.5)*dt;
    vel.x*=Math.pow(0.4,dt); vel.z*=Math.pow(0.4,dt); vel.y*=Math.pow(0.3,dt);
    heli.position.addScaledVector(vel,dt); heli.position.y = Math.min(heli.position.y, 40);
    const g = groundAt(heli.position.x, heli.position.z)+1.05;
    let landed=false;
    if(heli.position.y < g){ if(vel.y < -6 || Math.hypot(vel.x,vel.z)>9){ state='over'; beep(70,0.6,'sawtooth'); gameOver(saved*200,'Crash landing!'); } heli.position.y=g; vel.y=Math.max(0,vel.y); landed=true; }
    if(heli.position.y < 0.6){ state='over'; gameOver(saved*200,'You fell into the sea!'); }
    heli.rotation.set(-fw*0.15, yaw, -(keys.ArrowLeft?-0.1:keys.ArrowRight?0.1:0));
    fuel -= dt*(0.9 + (lift>0?0.5:0)); if(fuel<=0){ state='over'; gameOver(saved*200,'Out of fuel!'); }
    if(landed){
      people.forEach(p=>{ if(!p.done && Math.abs(heli.position.x-p.r.x)<p.r.w/2 && Math.abs(heli.position.z-p.r.z)<p.r.w/2 && carrying<3){ p.done=true; carrying++; remove(p.m); beep(880,0.15,'triangle'); log('Picked someone up! ('+carrying+' on board)'); } });
      if(Math.hypot(heli.position.x,heli.position.z)<4 && carrying){ saved+=carrying; fuel=Math.min(FUEL,fuel+40); beep(1200,0.3,'triangle'); log(carrying+' delivered to the hospital! Fuel topped up.'); carrying=0; if(saved>=PEOPLE){ state='won'; gameOver(saved*200+Math.floor(fuel)*5,'Everyone rescued!'); } }
    }
  }
  const back = new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
  camera.position.lerp(heli.position.clone().addScaledVector(back,12).add(new THREE.Vector3(0,5,0)), Math.min(1,dt*4)); camera.lookAt(heli.position.clone().add(new THREE.Vector3(0,1,0)));
  const tgt = carrying>=3 || (carrying && !people.some(p=>!p.done)) ? new THREE.Vector3(0,1,0) : (people.find(p=>!p.done)||{m:{position:new THREE.Vector3()}}).m.position;
  const sp = tgt.clone().project(camera); const ax=clamp((sp.x+1)/2*W,20,W-20), ay=clamp((1-sp.y)/2*H,60,H-20); hud.fillStyle=carrying>=3?'#ef4444':'#facc15'; hud.beginPath(); hud.arc(ax,ay,8,0,Math.PI*2); hud.fill();
  text('Rescued '+saved+'/'+PEOPLE+'   On board '+carrying+'/3', 16, 32, 20); hud.fillStyle='#1f2937'; hud.fillRect(W-216,16,200,14); hud.fillStyle=fuel>25?'#22c55e':'#ef4444'; hud.fillRect(W-216,16,200*Math.max(0,fuel)/FUEL,14); text('Fuel', W-222, 28, 13, '#fff', 'right');
  if(t<6 && state==='play') text('SPACE rise · ↑ fly forward · ← → turn · let go of SPACE to sink and land gently on roofs', W/2, H-20, 14, '#fff', 'center');
  if(state==='over') overlay('MISSION FAILED','Rescued '+saved+' — press SPACE or tap');
  if(state==='won') overlay('EVERYONE IS SAFE! 🚁','Press SPACE or tap to fly again','#86efac');
}`,
});
GV(
  'heli3d',
  'heli3d',
  'Helicopter Rescue 3D',
  '🚁',
  '3D',
  'Fly a rescue helicopter around a 3D island city. Land gently on rooftops to pick up stranded people (up to 3 at a time) and bring them to the hospital pad. Hold SPACE to rise, ↑ to fly, ← → to turn. Watch your fuel!',
);
GV(
  'heli3d',
  'heli3d-night',
  'Night Rescue 3D',
  '🌙',
  '3D',
  'The same mission at night — follow the red flares with your searchlight.',
  { NIGHT: true, PEOPLE: 6, FUEL: 120 },
);

GK('fishing3d', {
  three: true,
  defaults: { WATER: ['lake', 'lake or ocean'], TIME: [90, 'seconds'] },
  body: `
const SEA = WATER==='ocean';
scene.background = new THREE.Color(SEA ? '#7dd3fc' : '#bbf7d0'); lights();
const water = new THREE.Mesh(new THREE.PlaneGeometry(200,200,40,40), mat(SEA?'#0369a1':'#0e7490',{roughness:0.2,metalness:0.2})); water.rotation.x=-Math.PI/2; scene.add(water);
const wp=water.geometry.attributes.position, base=Float32Array.from(wp.array);
if(!SEA){ for(let i=0;i<30;i++){ const a=rand(0,Math.PI*2), r=rand(45,70); cyl(0.4,0.5,3,'#78350f',Math.cos(a)*r,1.5,Math.sin(a)*r); const c=new THREE.Mesh(new THREE.ConeGeometry(2.2,5,8), mat('#166534')); c.position.set(Math.cos(a)*r,5,Math.sin(a)*r); scene.add(c); } }
const boatM = box(2,0.6,4,'#92400e',0,0.3,2);
const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.05,3,6), mat('#1f2937')); rod.position.set(0.6,1.8,0.5); rod.rotation.x=-0.8; scene.add(rod);
const bob = ball(0.15,'#ef4444'); bob.visible=false;
const lineG = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(),new THREE.Vector3()]); const lineM = new THREE.Line(lineG, new THREE.LineBasicMaterial({color:'#f8fafc'})); scene.add(lineM);
const FISH = SEA ? [{n:'Mackerel',p:20,w:1},{n:'Tuna',p:60,w:3},{n:'Snapper',p:35,w:2},{n:'Swordfish',p:120,w:4},{n:'Squid',p:25,w:1}] : [{n:'Rohu',p:25,w:2},{n:'Catla',p:30,w:2},{n:'Tilapia',p:15,w:1},{n:'Hilsa',p:60,w:2},{n:'Giant Catfish',p:100,w:4}];
let phase, aimA, power, charging, cast, biteT, nibble, tension, fishOn, reelP, score, catches, time, state, msg, msgT=0, t=0;
function reset(){ phase='aim'; power=0; charging=false; bob.visible=false; fishOn=null; }
function start(){ aimA=0; score=0; catches=[]; time=TIME; state='play'; reset(); newRound(); }
start();
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(phase==='wait' && k===' '){ msg='Too early — the fish swam away'; msgT=1.4; beep(150,0.2); reset(); } else if(phase==='bite' && (k===' '||k==='tap')){ hook(); } }
function onClick(){ if(state!=='play'){ start(); return; } if(phase==='bite') hook(); }
function hook(){ const f=pick(FISH.slice(0, SEA?5:5)); fishOn = Object.assign({}, f, {hp: 1}); phase='reel'; tension=0.4; reelP=0; beep(700,0.1,'triangle'); }
function update(dt){
  t += dt;
  for(let i=0;i<wp.count;i++){ const X=base[i*3], Y=base[i*3+1]; wp.setZ(i, Math.sin(X*0.15+t*1.4)*(SEA?0.35:0.1) + Math.cos(Y*0.12+t)*(SEA?0.3:0.08)); } wp.needsUpdate=true;
  if(state==='play'){
    time -= dt; if(time<=0){ state='over'; gameOver(score, catches.length+' fish caught'); }
    if(phase==='aim'){
      aimA += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*1.2*dt; aimA = clamp(aimA,-1,1);
      if(mouseDown && !charging) aimA = clamp(-(mouseX/W-0.5)*2,-1,1);
      const hold = keys[' ']||mouseDown;
      if(hold){ charging=true; power=Math.min(1,power+dt*0.8); }
      else if(charging){ charging=false; const d=6+power*22; cast=new THREE.Vector3(-Math.sin(aimA)*d,0,-Math.cos(aimA)*d); bob.position.copy(cast); bob.visible=true; phase='wait'; biteT=rand(1.5,4.5)*(1.2-power*0.4); beep(250,0.1,'triangle'); }
    }
    if(phase==='wait'){ biteT -= dt; bob.position.y = Math.sin(t*3)*0.05; if(biteT<=0){ phase='bite'; nibble=0.9; beep(500,0.08); } }
    if(phase==='bite'){ nibble -= dt; bob.position.y = -0.3+Math.sin(t*25)*0.1; if(nibble<=0){ msg='It got away! Hook faster when the float dips'; msgT=1.6; reset(); } }
    if(phase==='reel'){
      const pull = keys[' '] || keys.ArrowDown || mouseDown;
      tension += (pull ? 0.9 : -0.7)*dt + Math.sin(t*(2+fishOn.w))*0.25*dt*fishOn.w;
      if(pull) reelP += dt*(0.32/fishOn.w)*(tension>0.3&&tension<0.75?1.6:0.6);
      bob.position.lerpVectors(cast, new THREE.Vector3(0,0,0), reelP); bob.position.y = -0.2+Math.sin(t*12)*0.08;
      if(tension>=1){ msg='SNAP! The line broke'; msgT=1.6; beep(100,0.4,'sawtooth'); reset(); }
      else if(tension<=0){ msg='The fish slipped off — keep the line tight'; msgT=1.6; beep(150,0.2); reset(); }
      else if(reelP>=1){ score+=fishOn.p; catches.push(fishOn.n); msg='Caught a '+fishOn.n+'! +'+fishOn.p; msgT=1.8; beep(990,0.3,'triangle'); reset(); }
    }
  }
  const tip = new THREE.Vector3(0.6+Math.sin(-aimA)*1.2, 2.6, -0.6);
  rod.rotation.z = aimA*0.6;
  lineG.setFromPoints([tip, bob.visible ? bob.position : tip]);
  camera.position.set(0,4,6); camera.lookAt(-Math.sin(aimA)*10,0,-Math.cos(aimA)*12);
  text('Score '+score+'   Fish '+catches.length, 16, 32, 20); text('⏱ '+Math.max(0,Math.ceil(time)), W-16, 32, 20, '#fff', 'right');
  if(phase==='aim'){ hud.fillStyle='#334155'; hud.fillRect(W/2-100,H-34,200,12); hud.fillStyle='#22c55e'; hud.fillRect(W/2-100,H-34,200*power,12); text('← → aim · hold SPACE to cast further, release to cast', W/2, H-46, 14, '#fff', 'center'); }
  if(phase==='wait') text('Wait… press SPACE or tap the moment the float dips!', W/2, H-30, 16, '#fff', 'center');
  if(phase==='bite') text('BITE! TAP NOW!', W/2, H/2, 40, '#fde047', 'center');
  if(phase==='reel'){ hud.fillStyle='#1f2937'; hud.fillRect(W/2-150,H-40,300,18); hud.fillStyle='#16a34a'; hud.fillRect(W/2-150+300*0.3,H-40,300*0.45,18); hud.fillStyle='#f8fafc'; hud.fillRect(W/2-150+300*clamp(tension,0,1)-3,H-44,6,26); text('Hold SPACE to reel — keep the marker in the green!', W/2, H-50, 14, '#fff', 'center'); text(fishOn.n+' on the line!', W/2, 70, 20, '#fde047', 'center'); }
  msgT-=dt; if(msgT>0) text(msg, W/2, 110, 20, '#fff', 'center');
  if(state==='over') overlay('TIME UP! 🎣','Score '+score+' — press SPACE or tap','#fde047');
}`,
});
GV(
  'fishing3d',
  'fishing3d',
  'Lake Fishing 3D',
  '🎣',
  '3D',
  'Cast your line on a calm 3D lake. Wait for the float to dip, hook the fish fast, then reel it in while keeping the line tension in the green. Catch rohu, hilsa and a giant catfish!',
);
GV(
  'fishing3d',
  'fishing3d-ocean',
  'Ocean Fishing 3D',
  '🐟',
  '3D',
  'Big waves and big fish — tuna and swordfish fight hard.',
  { WATER: 'ocean' },
);

GK('island3d', {
  three: true,
  defaults: {
    THEME: ['beach', 'beach, forest or snow'],
    ITEMS: [15, 'things to collect'],
    TIME: [120, 'seconds'],
  },
  body: `
const TH = {beach:{sky:'#7dd3fc',ground:'#fde68a',high:'#4ade80',item:'#f472b6',name:'shells',tree:'#16a34a'},forest:{sky:'#bbf7d0',ground:'#4d7c0f',high:'#365314',item:'#ef4444',name:'mushrooms',tree:'#14532d'},snow:{sky:'#e0f2fe',ground:'#f8fafc',high:'#cbd5e1',item:'#38bdf8',name:'snowflakes',tree:'#0f766e'}}[THEME] || {sky:'#7dd3fc',ground:'#fde68a',high:'#4ade80',item:'#f472b6',name:'shells',tree:'#16a34a'};
scene.background = new THREE.Color(TH.sky); scene.fog = new THREE.Fog(TH.sky, 30, 110); lights();
const sea = new THREE.Mesh(new THREE.PlaneGeometry(400,400), mat('#0284c7')); sea.rotation.x=-Math.PI/2; sea.position.y=-0.4; scene.add(sea);
const SZ=80, SEG=64, hAt=(x,z)=>{ const r=Math.hypot(x,z)/38; return Math.max(-2, (1-r*r)*5 + Math.sin(x*0.15)*Math.cos(z*0.12)*2.2 + Math.sin(x*0.05+z*0.07)*1.5); };
const tg = new THREE.PlaneGeometry(SZ,SZ,SEG,SEG); tg.rotateX(-Math.PI/2); const tp=tg.attributes.position, cols=[];
const cLow=new THREE.Color(TH.ground), cHigh=new THREE.Color(TH.high);
for(let i=0;i<tp.count;i++){ const x=tp.getX(i), z=tp.getZ(i), h=hAt(x,z); tp.setY(i,h); const c=cLow.clone().lerp(cHigh, clamp((h-0.8)/4,0,1)); cols.push(c.r,c.g,c.b); }
tg.setAttribute('color', new THREE.Float32BufferAttribute(cols,3)); tg.computeVertexNormals();
scene.add(new THREE.Mesh(tg, new THREE.MeshStandardMaterial({vertexColors:true,roughness:0.95,flatShading:true})));
for(let i=0;i<60;i++){ const x=rand(-32,32), z=rand(-32,32), h=hAt(x,z); if(h<1) continue; cyl(0.2,0.3,1.6,'#78350f',x,h+0.8,z); const c=new THREE.Mesh(new THREE.ConeGeometry(1.2,2.8,7), mat(TH.tree)); c.position.set(x,h+2.8,z); scene.add(c); }
const hero = new THREE.Group(); scene.add(hero);
const hb = new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.35,1,10), mat('#f97316')); hb.position.y=0.6; hero.add(hb); const hh=ball(0.25,'#fde68a'); scene.remove(hh); hh.position.y=1.35; hero.add(hh);
let items, px, pz, py, vy, yaw, got, time, state, t=0;
function start(){ (items||[]).forEach(i=>remove(i)); items=[]; for(let i=0;i<ITEMS;i++){ let x,z; do{ x=rand(-34,34); z=rand(-34,34); } while(hAt(x,z)<0.2); const m=new THREE.Mesh(THEME==='snow'?new THREE.OctahedronGeometry(0.45):THEME==='forest'?new THREE.SphereGeometry(0.4,12,8,0,Math.PI*2,0,Math.PI/2):new THREE.TorusGeometry(0.3,0.14,8,16), mat(TH.item,{emissive:TH.item,emissiveIntensity:0.35})); m.position.set(x,hAt(x,z)+0.6,z); scene.add(m); items.push(m); }
  px=0; pz=30; py=hAt(0,30); vy=0; yaw=0; got=0; time=TIME; state='play'; newRound(); }
start();
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' ' && py<=hAt(px,pz)+0.01) vy=6; }
function update(dt){
  t+=dt;
  items.forEach(m=>{ m.rotation.y+=dt*2; m.position.y += Math.sin(t*3+m.position.x)*0.003; });
  if(state==='play'){
    time-=dt; if(time<=0){ state='over'; gameOver(got*50,'Found '+got+' of '+ITEMS+' '+TH.name); }
    yaw += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*2.2*dt; if(mouseDown) yaw -= (mouseX-W/2)/W*3*dt;
    const fw=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0)+(mouseDown&&mouseY<H*0.8?1:0);
    const nx=px-Math.sin(yaw)*fw*7*dt, nz=pz-Math.cos(yaw)*fw*7*dt;
    if(hAt(nx,nz)>-0.3 && Math.hypot(nx,nz)<39){ const slope=hAt(nx,nz)-hAt(px,pz); if(slope<0.5){ px=nx; pz=nz; } }
    vy -= 18*dt; py += vy*dt; const g=Math.max(hAt(px,pz),-0.3); if(py<g){ py=g; vy=0; }
    items.forEach(m=>{ if(!m.got && Math.hypot(m.position.x-px,m.position.z-pz)<1.1 && Math.abs(m.position.y-py)<2){ m.got=true; remove(m); got++; time+=3; beep(990,0.06,'triangle'); } });
    items=items.filter(m=>!m.got);
    if(!items.length){ state='won'; gameOver(got*50+Math.floor(time)*5,'All '+TH.name+' found!'); }
  }
  hero.position.set(px,py,pz); hero.rotation.y=yaw;
  const back=new THREE.Vector3(Math.sin(yaw),0,Math.cos(yaw));
  camera.position.lerp(new THREE.Vector3(px,py,pz).addScaledVector(back,7).add(new THREE.Vector3(0,4,0)), Math.min(1,dt*5)); camera.lookAt(px,py+1,pz);
  const near = items.reduce((a,m)=>!a||Math.hypot(m.position.x-px,m.position.z-pz)<Math.hypot(a.position.x-px,a.position.z-pz)?m:a, null);
  if(near){ const sp=near.position.clone().project(camera); const ax=clamp((sp.x+1)/2*W,20,W-20), ay=clamp((1-sp.y)/2*H,60,H-30); hud.fillStyle=TH.item; hud.beginPath(); hud.arc(ax,ay,7,0,Math.PI*2); hud.fill(); }
  text('Found '+got+'/'+ITEMS+' '+TH.name, 16, 32, 20, '#0f172a'); text('⏱ '+Math.max(0,Math.ceil(time)), W-16, 32, 20, '#0f172a', 'right');
  if(t<5 && state==='play') text('↑ walk · ← → turn · SPACE jump · the dot points to the nearest one (+3 s each)', W/2, H-20, 14, '#0f172a', 'center');
  if(state==='won') overlay('ALL FOUND! 🏝️','Press SPACE or tap to explore again','#86efac');
  if(state==='over') overlay('TIME UP','Found '+got+' — press SPACE or tap','#fde047');
}`,
});
GV(
  'island3d',
  'island3d',
  'Treasure Island 3D',
  '🐚',
  '3D',
  'Explore a hilly 3D island and collect every seashell before time runs out. ↑ walk, ← → turn, SPACE jump. Each find adds 3 seconds.',
);
GV(
  'island3d',
  'island3d-forest',
  'Mushroom Forest 3D',
  '🍄',
  '3D',
  'Search a dark green forest island for red mushrooms.',
  { THEME: 'forest', ITEMS: 18 },
);
GV(
  'island3d',
  'island3d-snow',
  'Snowflake Peak 3D',
  '❄️',
  '3D',
  'Collect glowing snowflakes on a snowy mountain island.',
  { THEME: 'snow', ITEMS: 20, TIME: 150 },
);

GK('tower3d', {
  three: true,
  defaults: {
    MONEY: [120, 'starting money'],
    LIVES: [15, 'lives'],
    WAVES: [10, 'waves to survive'],
    HARD: [false, 'true = tougher enemies'],
  },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#bbf7d0'); lights();
const GW2=12, GH2=8;
const PATH=[[0,1],[4,1],[4,5],[1,5],[1,7],[8,7],[8,2],[11,2]];
const pathCells=new Set();
for(let i=0;i<PATH.length-1;i++){ const [x0,y0]=PATH[i],[x1,y1]=PATH[i+1]; for(let x=Math.min(x0,x1);x<=Math.max(x0,x1);x++) for(let y=Math.min(y0,y1);y<=Math.max(y0,y1);y++) pathCells.add(x+','+y); }
const tiles=[]; for(let y=0;y<GH2;y++) for(let x=0;x<GW2;x++){ const p=pathCells.has(x+','+y); const t=box(0.96,p?0.1:0.3,0.96,p?'#d6b98c':((x+y)%2?'#4ade80':'#22c55e'),x,p?-0.05:0,y); t.userData={x,y,path:p}; tiles.push(t); }
box(0.6,1.4,0.6,'#ef4444',11,0.7,2);
const ray=new THREE.Raycaster();
let towers, foes, shots, money, lives, wave, state, spawnLeft, spawnT, between, hover=null;
const hl = new THREE.Mesh(new THREE.BoxGeometry(1,0.05,1), new THREE.MeshBasicMaterial({color:'#fff',transparent:true,opacity:0.4})); scene.add(hl);
function start(){ (towers||[]).forEach(t=>remove(t.m)); (foes||[]).forEach(f=>remove(f.m)); (shots||[]).forEach(s=>remove(s.m)); towers=[]; foes=[]; shots=[]; money=MONEY; lives=LIVES; wave=0; state='build'; spawnLeft=0; between=3; newRound(); }
start();
function addTower(x,y){ if(money<50 || towers.some(t=>t.x===x&&t.y===y) || pathCells.has(x+','+y)) return; money-=50; const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.42,0.6,10), mat('#64748b')); b.position.y=0.45; g.add(b); const top=new THREE.Mesh(new THREE.BoxGeometry(0.3,0.25,0.6), mat('#1d4ed8')); top.position.y=0.85; g.add(top); g.position.set(x,0,y); scene.add(g); towers.push({m:g,top,x,y,cool:0,lvl:1}); beep(600,0.08,'triangle'); }
function upgrade(t){ if(money<40 || t.lvl>=3) return; money-=40; t.lvl++; t.top.material=mat(t.lvl===2?'#7c3aed':'#dc2626'); t.m.scale.setScalar(1+t.lvl*0.12); beep(800,0.1,'triangle'); }
function onClick(mx,my){ if(state==='over'||state==='won'){ start(); return; } ray.setFromCamera(new THREE.Vector2(mx/W*2-1,-(my/H)*2+1),camera); const h=ray.intersectObjects(tiles.concat(towers.map(t=>t.m)),true)[0]; if(!h) return; const tw=towers.find(t=>t.m===h.object.parent||t.m===h.object); if(tw){ upgrade(tw); return; } const ud=h.object.userData; if(ud && !ud.path) addTower(ud.x,ud.y); }
function onKey(k){ if((state==='over'||state==='won') && isStart(k)) start(); if(k===' ' && state==='build') between=0; }
function spawn(){ const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.SphereGeometry(0.28,12,10), mat(wave%3===0?'#7c2d12':'#a855f7')); b.position.y=0.4; g.add(b); scene.add(g); const hp=(3+wave*1.6)*(HARD?1.5:1)*(wave%3===0?2:1); foes.push({m:g,seg:0,u:0,hp,max:hp,sp:(1.4+wave*0.06)*(wave%3===0?0.7:1)}); }
function update(dt){
  if(state==='build'){ between-=dt; if(between<=0){ wave++; state='wave'; spawnLeft=5+wave*2; spawnT=0; log('Wave '+wave+' of '+WAVES); } }
  if(state==='wave'){
    spawnT-=dt; if(spawnLeft>0 && spawnT<=0){ spawn(); spawnLeft--; spawnT=0.8; }
    foes.forEach(f=>{ let [x0,y0]=PATH[f.seg], [x1,y1]=PATH[f.seg+1]; const L=Math.hypot(x1-x0,y1-y0); f.u += f.sp*dt/L; while(f.u>=1 && f.seg<PATH.length-2){ f.u-=1; f.seg++; [x0,y0]=PATH[f.seg]; [x1,y1]=PATH[f.seg+1]; } if(f.u>=1 && f.seg>=PATH.length-2){ f.done=true; lives--; beep(120,0.3,'sawtooth'); if(lives<=0){ state='over'; gameOver(wave*100+money,'The enemies broke through on wave '+wave); } } f.m.position.set(x0+(x1-x0)*Math.min(1,f.u),0,y0+(y1-y0)*Math.min(1,f.u)); f.m.children[0].scale.setScalar(0.6+0.4*f.hp/f.max); });
    towers.forEach(t=>{ t.cool-=dt; const range=2.4+t.lvl*0.4; let best=null, bd=1e9; foes.forEach(f=>{ if(f.done||f.dead) return; const d=Math.hypot(f.m.position.x-t.x,f.m.position.z-t.y); if(d<range && d<bd){ bd=d; best=f; } }); if(best){ t.m.rotation.y=Math.atan2(best.m.position.x-t.x,best.m.position.z-t.y); if(t.cool<=0){ t.cool=0.7-t.lvl*0.12; const s=ball(0.08,'#fde047',t.x,0.9,t.y); shots.push({m:s,f:best,dmg:1+t.lvl}); } } });
    shots.forEach(s=>{ const tg=s.f.m.position.clone().add(new THREE.Vector3(0,0.4,0)); const d=tg.clone().sub(s.m.position); if(d.length()<0.3 || s.f.dead || s.f.done){ s.done=true; if(!s.f.dead && !s.f.done){ s.f.hp-=s.dmg; if(s.f.hp<=0){ s.f.dead=true; money+=8+wave; beep(500,0.05,'triangle'); } } } else s.m.position.addScaledVector(d.normalize(), 12*dt); });
    shots=shots.filter(s=>{ if(s.done){ remove(s.m); return false; } return true; });
    foes=foes.filter(f=>{ if(f.dead||f.done){ remove(f.m); return false; } return true; });
    if(state==='wave' && spawnLeft===0 && !foes.length){ money+=20+wave*5; if(wave>=WAVES){ state='won'; gameOver(wave*100+money+lives*20,'You defended every wave!'); } else { state='build'; between=6; } }
  }
  ray.setFromCamera(new THREE.Vector2(mouseX/W*2-1,-(mouseY/H)*2+1),camera); const hh=ray.intersectObjects(tiles)[0]; if(hh){ hl.visible=true; hl.position.set(hh.object.userData.x,0.2,hh.object.userData.y); hl.material.color.set(hh.object.userData.path?'#ef4444':'#ffffff'); } else hl.visible=false;
  camera.position.set(GW2/2-0.5, 11, GH2+5.5); camera.lookAt(GW2/2-0.5, 0, GH2/2-0.5);
  text('💰 '+money+'   ❤ '+lives+'   Wave '+wave+'/'+WAVES, 16, 32, 20, '#052e16');
  text(state==='build' ? 'Next wave in '+Math.ceil(between)+' s (SPACE = start now)' : 'Enemies left '+(foes.length+spawnLeft), W-16, 32, 16, '#052e16', 'right');
  text('Click grass to build a tower (50) · click a tower to upgrade it (40, max level 3)', W/2, H-16, 14, '#052e16', 'center');
  if(state==='over') overlay('DEFEATED','Reached wave '+wave+' — tap to try again');
  if(state==='won') overlay('VICTORY! 🏰','Every wave defended — tap to play again','#86efac');
}`,
});
GV(
  'tower3d',
  'tower3d',
  'Tower Defense 3D',
  '🏰',
  '3D',
  'Enemies march along the sandy path towards your red flag. Click the grass to build towers (50 coins) and click towers to upgrade them. Survive 10 waves! Every third wave brings tough brown enemies.',
);
GV(
  'tower3d',
  'tower3d-hard',
  'Tower Defense 3D: Siege',
  '⚔️',
  '3D',
  'Tougher enemies, fewer lives and 15 waves.',
  { HARD: true, LIVES: 10, WAVES: 15 },
);
