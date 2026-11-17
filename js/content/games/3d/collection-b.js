/* ==================== GAME LAB — 3D GAMES (Three.js), part B ==================== */

GK('snake3d', {
  three: true,
  defaults: { SIZE: [16, 'board size'], SPEED: [7, 'moves per second'] },
  body: `
scene.background = new THREE.Color('#0f172a'); lights();
const board = box(SIZE,0.4,SIZE,'#1e293b',SIZE/2-0.5,-0.2,SIZE/2-0.5);
for(let i=0;i<=SIZE;i++){ box(SIZE,0.02,0.03,'#334155',SIZE/2-0.5,0.01,i-0.5); box(0.03,0.02,SIZE,'#334155',i-0.5,0.01,SIZE/2-0.5); }
[[SIZE/2-0.5,-1.1,SIZE+1.2,0.6],[SIZE/2-0.5,SIZE,SIZE+1.2,0.6],[-1.1,SIZE/2-0.5,0.6,SIZE],[SIZE,SIZE/2-0.5,0.6,SIZE]].forEach(([x,z,w,d])=>box(w,0.8,d,'#475569',x,0.2,z));
let snake, meshes, dir, queue, food, foodM, score, state, acc;
function start(){ (meshes||[]).forEach(remove); snake=[{x:4,z:8},{x:3,z:8},{x:2,z:8}]; meshes=[]; dir={x:1,z:0}; queue=[]; score=0; state='play'; acc=0; placeFood(); newRound(); }
function placeFood(){ do{ food={x:randInt(0,SIZE-1),z:randInt(0,SIZE-1)}; } while(snake.some(s=>s.x===food.x&&s.z===food.z)); if(!foodM){ foodM=ball(0.4,'#ef4444'); foodM.material.emissive=new THREE.Color('#7f1d1d'); } foodM.position.set(food.x,0.45,food.z); }
start();
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  const last=queue.length?queue[queue.length-1]:dir; let n=null;
  if(k==='ArrowUp') n={x:0,z:-1}; if(k==='ArrowDown') n={x:0,z:1}; if(k==='ArrowLeft') n={x:-1,z:0}; if(k==='ArrowRight') n={x:1,z:0};
  if(k==='tap') n = mouseX<W/2 ? {x:last.z,z:-last.x} : {x:-last.z,z:last.x};
  if(n && !(n.x===-last.x&&n.z===-last.z) && !(n.x===last.x&&n.z===last.z) && queue.length<3) queue.push(n);
}
function step(){
  if(queue.length) dir=queue.shift();
  const h={x:snake[0].x+dir.x, z:snake[0].z+dir.z}, eat = h.x===food.x&&h.z===food.z;
  const body = eat ? snake : snake.slice(0,-1);
  if(h.x<0||h.z<0||h.x>=SIZE||h.z>=SIZE||body.some(s=>s.x===h.x&&s.z===h.z)){ state='over'; beep(110,0.4,'sawtooth'); gameOver(score); return; }
  snake.unshift(h); if(eat){ score++; beep(660,0.06); placeFood(); } else snake.pop();
}
function update(dt){
  if(state==='play'){ acc+=dt; const sp=SPEED+score*0.15; while(acc>1/sp){ acc-=1/sp; step(); if(state!=='play') break; } }
  while(meshes.length<snake.length) meshes.push(box(0.9,0.9,0.9,'#22c55e'));
  while(meshes.length>snake.length) remove(meshes.pop());
  snake.forEach((s,i)=>{ meshes[i].position.set(s.x,0.45,s.z); meshes[i].material.color.set(i===0?'#86efac':'#22c55e'); });
  foodM.rotation.y += dt*2; foodM.position.y = 0.45+Math.sin(performance.now()/300)*0.1;
  const hx = snake[0].x, hz = snake[0].z;
  camera.position.lerp(new THREE.Vector3(SIZE/2-0.5+(hx-SIZE/2)*0.3, SIZE*0.95, SIZE+5+(hz-SIZE/2)*0.3), Math.min(1,dt*3)); camera.lookAt(SIZE/2-0.5+(hx-SIZE/2)*0.3, 0, SIZE/2-0.5+(hz-SIZE/2)*0.3);
  text('Score '+score, 16, 30, 22);
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'snake3d',
  'snake3d',
  'Snake 3D',
  '🐍',
  '3D',
  'Classic Snake on a 3D board. Arrow keys steer (↑ is away from you); tap left/right half to turn. It speeds up as you grow.',
);

GK('breakout3d', {
  three: true,
  defaults: {
    ROWS: [5, 'rows of bricks'],
    COLS: [8, 'bricks per row'],
    BALL_SPEED: [12, 'ball speed'],
  },
  body: `
scene.background = new THREE.Color('#0b1020'); lights('#e0e7ff','#0b1020');
const AW = 16, AD = 22;
box(AW+1,0.3,AD+2,'#1e1b4b',0,-0.6,-AD/2+1);
box(0.5,1,AD+2,'#4338ca',-AW/2-0.25,0,-AD/2+1); box(0.5,1,AD+2,'#4338ca',AW/2+0.25,0,-AD/2+1); box(AW+1,1,0.5,'#4338ca',0,0,-AD);
const paddle = box(3,0.5,0.6,'#e2e8f0',0,0,0);
const ballM = ball(0.3,'#fde047',0,0,-1); ballM.material.emissive=new THREE.Color('#a16207');
let bricks, bv, bp, lives, score, state, stuck, level;
function build(){ (bricks||[]).forEach(b=>remove(b.m)); bricks=[]; const bw=AW/COLS; for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ const m=box(bw-0.2,0.6,0.8,'#fff',-AW/2+bw/2+c*bw,0,-AD+2+r*1.1); m.material.color.setHSL(r/ROWS,0.7,0.55); bricks.push({m,x:m.position.x,z:m.position.z,w:bw-0.2,d:0.8}); } }
function serve(){ stuck=true; bv=new THREE.Vector3(rand(-0.5,0.5),0,-1).normalize().multiplyScalar(BALL_SPEED*(1+(level-1)*0.1)); }
function start(){ lives=3; score=0; level=1; state='play'; build(); serve(); newRound(); }
start();
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(stuck && (isStart(k)||k==='ArrowUp')) stuck=false; }
function update(dt){
  let px = paddle.position.x;
  if(keys.ArrowLeft) px -= 16*dt; if(keys.ArrowRight) px += 16*dt;
  if(clicked && !keys.ArrowLeft && !keys.ArrowRight) px += ((mouseX/W-0.5)*AW*1.2 - px)*Math.min(1,dt*12);
  paddle.position.x = clamp(px,-AW/2+1.5,AW/2-1.5);
  if(state==='play'){
    if(stuck) ballM.position.set(paddle.position.x,0,-0.7);
    else for(let s=0;s<4;s++){
      ballM.position.addScaledVector(bv, dt/4); const p=ballM.position;
      if(p.x<-AW/2+0.3){ p.x=-AW/2+0.3; bv.x=Math.abs(bv.x); } if(p.x>AW/2-0.3){ p.x=AW/2-0.3; bv.x=-Math.abs(bv.x); }
      if(p.z<-AD+0.55){ p.z=-AD+0.55; bv.z=Math.abs(bv.z); }
      if(bv.z>0 && p.z>-0.6 && p.z<0.3 && Math.abs(p.x-paddle.position.x)<1.8){ const off=(p.x-paddle.position.x)/1.8, sp=bv.length(); bv.set(Math.sin(off)*sp, 0, -Math.cos(off)*sp); beep(440,0.03); }
      for(const b of bricks){ if(b.dead) continue; if(Math.abs(p.x-b.x)<b.w/2+0.3 && Math.abs(p.z-b.z)<b.d/2+0.3){ b.dead=true; remove(b.m); score+=10*level; beep(660,0.03);
        const ox=b.w/2+0.3-Math.abs(p.x-b.x), oz=b.d/2+0.3-Math.abs(p.z-b.z); if(ox<oz) bv.x*=-1; else bv.z*=-1; break; } }
    }
    if(ballM.position.z>3){ lives--; beep(150,0.3,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } else serve(); }
    if(bricks.every(b=>b.dead)){ level++; build(); serve(); log('Level '+level); }
  }
  camera.position.set(paddle.position.x*0.3, 9, 9); camera.lookAt(0,0,-AD/2+2);
  text('Score '+score, 16, 30, 22); text('Level '+level, W/2, 30, 20, '#c7d2fe', 'center'); text('❤ '+lives, W-16, 30, 22, '#fca5a5', 'right');
  if(stuck && state==='play') text('Press SPACE or tap to launch', W/2, H-24, 18, '#e2e8f0', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'breakout3d',
  'breakout3d',
  'Breakout 3D',
  '🧊',
  '3D',
  'Smash a wall of 3D bricks. Move the paddle with the mouse or ← →, SPACE or tap to launch.',
);

GK('hop3d', {
  three: true,
  defaults: {
    GAP: [5, 'distance between platforms'],
    MOVING: [0, 'share of sliding platforms'],
    NEON: [false, 'true = neon night style'],
  },
  body: `
scene.background = new THREE.Color(NEON ? '#0a0118' : '#fbcfe8'); scene.fog = new THREE.Fog(scene.background, 20, 70); lights(NEON?'#a855f7':'#ffffff','#1e1b4b');
const ballM = ball(0.5, NEON ? '#22d3ee' : '#f43f5e', 0, 1, 0); if(NEON){ ballM.material.emissive=new THREE.Color('#0891b2'); }
let plats, bz, bx, by, phase, state, score, startZ, nextI, combo;
function plat(i){ const z=-i*GAP, x = i<2 ? 0 : rand(-3.5,3.5), w = Math.max(1.4, 2.6 - i*0.01);
  const m = box(w,0.4,w, NEON ? (i%2?'#a855f7':'#ec4899') : (i%2?'#fde047':'#a5f3fc'), x, 0, z); if(NEON) m.material.emissive=new THREE.Color(i%2?'#581c87':'#831843');
  return {m,x,z,w,move: i>3 && Math.random()<MOVING ? rand(1.5,3)*pick([-1,1]) : 0, i}; }
function start(){ (plats||[]).forEach(p=>remove(p.m)); plats=[]; for(let i=0;i<14;i++) plats.push(plat(i)); bx=0; by=0.7; bz=0; phase=0; state='ready'; score=0; nextI=1; combo=0; newRound(); }
start();
function onKey(k){ if(state==='over'){ if(isStart(k)) start(); return; } if(state==='ready') state='play'; }
function update(dt){
  plats.forEach(p=>{ if(p.move){ p.m.position.x += p.move*dt; if(Math.abs(p.m.position.x)>4) p.move*=-1; } });
  if(state==='play'){
    let ix=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0); bx += ix*7*dt; if(clicked && !ix) bx += ((mouseX/W-0.5)*12-bx)*Math.min(1,dt*8); bx=clamp(bx,-6,6);
    phase += dt*1.6;                       // one hop per 1/1.6 s
    const from = plats[nextI-1], to = plats[nextI];
    bz = from.z + (to.z-from.z)*Math.min(1,phase); by = 0.7 + Math.sin(Math.min(1,phase)*Math.PI)*2.4;
    if(phase>=1){
      const p = plats[nextI]; const ok = Math.abs(bx-p.m.position.x) < p.w/2+0.3;
      if(!ok){ state='falling'; beep(150,0.5,'sawtooth'); }
      else { const centre = Math.abs(bx-p.m.position.x) < 0.35; combo = centre ? combo+1 : 0; score += 1 + (centre?combo:0); beep(centre?900+combo*40:600,0.05,'triangle'); p.m.scale.y=0.6; setTimeout(()=>p.m.scale.y=1,120);
        phase=0; nextI++; while(plats.length < nextI+12) plats.push(plat(plats.length)); if(nextI>4){ const old=plats[nextI-5]; if(old.m.parent) remove(old.m); } }
    }
  }
  if(state==='falling'){ by -= 12*dt; if(by<-10){ state='over'; gameOver(score); } }
  ballM.position.set(bx,by,bz);
  camera.position.lerp(new THREE.Vector3(bx*0.4, 6, bz+9), Math.min(1,dt*5)); camera.lookAt(bx*0.6, 0.5, bz-6);
  text(score, W/2, 70, 56, '#fff', 'center'); if(combo>1) text('PERFECT ×'+combo, W/2, 100, 18, '#fde047', 'center');
  if(state==='ready') overlay('SKY HOP','Steer with ← → or the mouse so you land on every platform — press any key','#fde047');
  if(state==='over') overlay('YOU FELL!','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'hop3d',
  'hop3d',
  'Sky Hop 3D',
  '🟣',
  '3D',
  'A ball bounces forward automatically — steer left and right so it lands on each floating platform. Land dead-centre for combo points.',
);
GV(
  'hop3d',
  'hop3d-neon',
  'Neon Hop 3D',
  '🌈',
  '3D',
  'Glowing platforms in the dark, and some of them slide!',
  { NEON: true, MOVING: 0.4 },
);

GK('tank3d', {
  three: true,
  defaults: {
    ENEMIES: [2, 'enemy tanks in the first wave'],
    ENEMY_SPEED: [3, 'enemy speed'],
    LIVES: [3, 'lives'],
  },
  body: `
scene.background = new THREE.Color('#a3e635'); lights();
const A = 26;
const ground = new THREE.Mesh(new THREE.PlaneGeometry(A*2,A*2), mat('#65a30d')); ground.rotation.x=-Math.PI/2; scene.add(ground);
const walls = [[0,-A,A*2,1],[0,A,A*2,1],[-A,0,1,A*2],[A,0,1,A*2],[-8,-6,6,1.5],[8,6,6,1.5],[0,0,1.5,8],[-14,12,1.5,6],[14,-12,1.5,6],[-16,-14,5,1.5],[16,14,5,1.5]];
walls.forEach(([x,z,w,d])=>box(w,2,d,'#78716c',x,1,z));
function tank(color){ const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.BoxGeometry(2,0.8,2.6),mat(color)); b.position.y=0.5; g.add(b); const t=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.7,0.5,12),mat(color)); t.position.y=1.1; g.add(t); const gun=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,1.6,8),mat('#1f2937')); gun.rotation.x=Math.PI/2; gun.position.set(0,1.15,-1); g.add(gun); scene.add(g); return g; }
const me = tank('#2563eb');
let foes, shells, lives, score, wave, state, cool, inv;
const blocked = (x,z,r) => walls.some(([wx,wz,w,d])=>Math.abs(x-wx)<w/2+r && Math.abs(z-wz)<d/2+r);
function spawnWave(){ for(let i=0;i<ENEMIES+wave-1;i++){ let x,z; do{ x=rand(-A+3,A-3); z=rand(-A+3,A-3); } while(blocked(x,z,2) || Math.hypot(x-me.position.x,z-me.position.z)<14); const m=tank('#dc2626'); m.position.set(x,0,z); foes.push({m,cool:rand(1,3),turn:rand(0,6)}); } }
function start(){ (foes||[]).forEach(f=>remove(f.m)); (shells||[]).forEach(s=>remove(s.m)); foes=[]; shells=[]; me.position.set(0,0,A-5); me.rotation.y=0; lives=LIVES; score=0; wave=1; state='play'; cool=0; inv=2; spawnWave(); newRound(); }
start();
function shoot(t, mine){ const dir=new THREE.Vector3(-Math.sin(t.rotation.y),0,-Math.cos(t.rotation.y)); const s=ball(0.25,mine?'#fde047':'#f97316'); s.position.copy(t.position).add(new THREE.Vector3(0,1.15,0)).addScaledVector(dir,1.8); shells.push({m:s,v:dir.multiplyScalar(mine?24:16),mine,life:2.5}); beep(mine?200:140,0.1,'sawtooth',0.05); }
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' ' && cool<=0){ shoot(me,true); cool=0.45; } }
function move(t,sp,dt){ const nx=t.position.x-Math.sin(t.rotation.y)*sp*dt, nz=t.position.z-Math.cos(t.rotation.y)*sp*dt; if(!blocked(nx,t.position.z,1.3)) t.position.x=nx; if(!blocked(t.position.x,nz,1.3)) t.position.z=nz; }
function update(dt){
  cool-=dt; inv-=dt;
  if(state==='play'){
    me.rotation.y += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*2.4*dt;
    const fw=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0); if(fw) move(me,fw*7,dt);
    if(mouseDown){ const tx=(mouseX/W-0.5), want=-tx*Math.PI; me.rotation.y += clamp(Math.atan2(Math.sin(want),Math.cos(want))*dt*2,-2*dt,2*dt); if(mouseY<H*0.7) move(me,6,dt); if(cool<=0){ shoot(me,true); cool=0.6; } }
    foes.forEach(f=>{
      const dx=me.position.x-f.m.position.x, dz=me.position.z-f.m.position.z, want=Math.atan2(-dx,-dz);
      let d=want-f.m.rotation.y; d=Math.atan2(Math.sin(d),Math.cos(d)); f.m.rotation.y += clamp(d,-1.6*dt,1.6*dt);
      if(Math.hypot(dx,dz)>7) move(f.m, ENEMY_SPEED*(1+wave*0.1), dt);
      f.cool-=dt; if(f.cool<=0 && Math.abs(d)<0.25){ shoot(f.m,false); f.cool=rand(1.6,3); }
    });
    shells.forEach(s=>{ s.m.position.addScaledVector(s.v,dt); s.life-=dt;
      if(blocked(s.m.position.x,s.m.position.z,0.2)) s.life=0;
      if(s.mine){ foes.forEach(f=>{ if(!f.dead && s.life>0 && Math.hypot(f.m.position.x-s.m.position.x,f.m.position.z-s.m.position.z)<1.4){ f.dead=true; s.life=0; score+=100; beep(90,0.4,'sawtooth',0.08); } }); }
      else if(inv<=0 && Math.hypot(me.position.x-s.m.position.x,me.position.z-s.m.position.z)<1.4){ s.life=0; lives--; inv=1.5; beep(70,0.5,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } } });
    shells = shells.filter(s=>{ if(s.life<=0){ remove(s.m); return false; } return true; });
    foes = foes.filter(f=>{ if(f.dead){ remove(f.m); return false; } return true; });
    if(!foes.length){ wave++; score+=wave*50; log('Wave '+wave+'!'); spawnWave(); }
  }
  me.visible = inv<=0 || Math.floor(inv*10)%2===0;
  camera.position.lerp(new THREE.Vector3(me.position.x, 22, me.position.z+16), Math.min(1,dt*4)); camera.lookAt(me.position.x, 0, me.position.z);
  text('Score '+score+'   Wave '+wave, 16, 30, 20); text('❤ '+lives, W-16, 30, 22, '#fecaca', 'right');
  if(state==='play' && score===0 && wave===1) text('↑↓ drive · ← → turn · SPACE fire', W/2, H-24, 16, '#1e293b', 'center');
  if(state==='over') overlay('TANK DESTROYED','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'tank3d',
  'tank3d',
  'Tank Arena 3D',
  '🪖',
  '3D',
  'Drive your blue tank around a walled arena and destroy the red tanks. ↑↓ drive, ← → turn, SPACE fire. Use the walls as cover!',
);

GK('builder3d', {
  three: true,
  defaults: {
    SIZE: [20, 'ground size'],
    COLORS: [
      ['#22c55e', '#a16207', '#78716c', '#f8fafc', '#ef4444', '#3b82f6', '#facc15', '#111827'],
      'block colours (keys 1–8)',
    ],
  },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#bae6fd'); lights();
const ground = new THREE.Mesh(new THREE.PlaneGeometry(SIZE,SIZE), mat('#4ade80')); ground.rotation.x=-Math.PI/2; scene.add(ground);
const grid = new THREE.GridHelper(SIZE, SIZE, '#166534', '#16a34a'); grid.position.y=0.01; scene.add(grid);
const ghost = new THREE.Mesh(new THREE.BoxGeometry(1.02,1.02,1.02), new THREE.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:0.35})); scene.add(ghost);
const blocks = new Map(), geo = new THREE.BoxGeometry(1,1,1), mats = COLORS.map(c=>mat(c));
let colorI=0, yaw=0.7, pitch=0.75, zoom=24, target=null, count=0;
const ray = new THREE.Raycaster();
function key(x,y,z){ return x+','+y+','+z; }
function place(x,y,z,c){ if(Math.abs(x)>SIZE/2-0.5||Math.abs(z)>SIZE/2-0.5||y<0||y>30) return; const k=key(x,y,z); if(blocks.has(k)) return; const m=new THREE.Mesh(geo,mats[c]); m.position.set(x,y+0.5,z); m.userData.k=k; scene.add(m); blocks.set(k,m); count++; beep(500+c*40,0.03,'triangle'); }
function erase(m){ blocks.delete(m.userData.k); scene.remove(m); count--; beep(250,0.04); }
for(let x=-3;x<=3;x++) for(let z=-3;z<=3;z++) if(Math.abs(x)===3||Math.abs(z)===3) place(x,0,z,2);
function pickTarget(){
  ray.setFromCamera(new THREE.Vector2(mouseX/W*2-1, -(mouseY/H)*2+1), camera);
  const hits = ray.intersectObjects([...blocks.values(), ground]);
  if(!hits.length) return null; const h=hits[0];
  if(h.object===ground){ return {x:Math.round(h.point.x), y:0, z:Math.round(h.point.z), on:null}; }
  const n = h.face.normal, p = h.object.position;
  return {x:Math.round(p.x+n.x), y:Math.round(p.y-0.5+n.y), z:Math.round(p.z+n.z), on:h.object};
}
let rightDown=false;
__surface.addEventListener('pointerdown', e=>{ const t=pickTarget(); if(!t) return; if(e.button===2 || e.shiftKey || keys.x || keys.X){ if(t.on) erase(t.on); } else place(t.x,t.y,t.z,colorI); });
function onKey(k){ if(k>='1'&&k<='8') colorI=+k-1; if(k==='c'||k==='C'){ [...blocks.values()].forEach(m=>scene.remove(m)); blocks.clear(); count=0; } if(k==='+'||k==='=') zoom=Math.max(8,zoom-2); if(k==='-') zoom=Math.min(50,zoom+2); }
__surface.addEventListener('wheel', e=>{ e.preventDefault(); zoom=clamp(zoom+Math.sign(e.deltaY)*2,8,50); }, {passive:false});
function update(dt){
  if(keys.ArrowLeft) yaw -= 1.5*dt; if(keys.ArrowRight) yaw += 1.5*dt; if(keys.ArrowUp) pitch=Math.min(1.4,pitch+1*dt); if(keys.ArrowDown) pitch=Math.max(0.2,pitch-1*dt);
  camera.position.set(Math.sin(yaw)*Math.cos(pitch)*zoom, Math.sin(pitch)*zoom, Math.cos(yaw)*Math.cos(pitch)*zoom); camera.lookAt(0,2,0);
  target = pickTarget();
  ghost.visible = !!target; if(target){ ghost.position.set(target.x,target.y+0.5,target.z); ghost.material.color.set(COLORS[colorI]); }
  COLORS.forEach((c,i)=>{ hud.fillStyle=c; hud.fillRect(16+i*44,H-56,36,36); hud.strokeStyle=i===colorI?'#fff':'#0f172a'; hud.lineWidth=i===colorI?4:1; hud.strokeRect(16+i*44,H-56,36,36); text(i+1,22+i*44,H-26,12,'#fff'); });
  text('Blocks: '+count, W-16, 30, 18, '#0f172a', 'right');
  text('Click: place · Right-click or Shift+click: remove · 1–8 colour · arrows orbit · wheel zoom · C clear', 16, 30, 13, '#0f172a');
}`,
});
GV(
  'builder3d',
  'builder3d',
  'Block Builder 3D',
  '🧱',
  '3D',
  'A creative 3D building sandbox. Click to place blocks, right-click (or Shift+click) to remove, 1–8 to change colour, arrow keys to orbit and the mouse wheel to zoom. Build a house, a tower or your school!',
);

GK('penalty3d', {
  three: true,
  defaults: {
    KEEPER_SKILL: [0.4, '0 = keeper guesses, 1 = keeper reads you'],
    KICKS: [10, 'kicks per round'],
  },
  body: `
const NO_PAD = true;
scene.background = new THREE.Color('#38bdf8'); lights();
const pitch = new THREE.Mesh(new THREE.PlaneGeometry(80,80), mat('#16a34a')); pitch.rotation.x=-Math.PI/2; scene.add(pitch);
for(let i=0;i<8;i++){ const s=new THREE.Mesh(new THREE.PlaneGeometry(80,5), mat('#15803d')); s.rotation.x=-Math.PI/2; s.position.set(0,0.01,-20+i*10); scene.add(s); }
const GW=7.3, GH=2.44, GZ=-11;
box(0.12,GH,0.12,'#f8fafc',-GW/2,GH/2,GZ); box(0.12,GH,0.12,'#f8fafc',GW/2,GH/2,GZ); box(GW+0.12,0.12,0.12,'#f8fafc',0,GH,GZ);
const net = new THREE.Mesh(new THREE.PlaneGeometry(GW,GH,14,6), new THREE.MeshBasicMaterial({color:'#ffffff',wireframe:true,transparent:true,opacity:0.5})); net.position.set(0,GH/2,GZ-1.2); scene.add(net);
const keeper = new THREE.Group(); scene.add(keeper);
const kb = new THREE.Mesh(new THREE.BoxGeometry(0.7,1.3,0.4), mat('#facc15')); kb.position.y=0.95; keeper.add(kb);
const kh = new THREE.Mesh(new THREE.SphereGeometry(0.22,14,10), mat('#fcd34d')); kh.position.y=1.8; keeper.add(kh);
const ka = new THREE.Mesh(new THREE.BoxGeometry(1.9,0.2,0.2), mat('#facc15')); ka.position.y=1.45; keeper.add(ka);
keeper.position.set(0,0,GZ+0.4);
const ballM = ball(0.22,'#f8fafc',0,0.22,0);
const aimM = new THREE.Mesh(new THREE.RingGeometry(0.18,0.26,24), new THREE.MeshBasicMaterial({color:'#facc15',side:THREE.DoubleSide})); aimM.position.z=GZ+0.05; scene.add(aimM);
let aim, t, flying, from, to, kick, goals, state, msg, msgT, keeperT, dive;
function reset(){ ballM.position.set(0,0.22,0); keeper.position.set(0,0,GZ+0.4); keeper.rotation.z=0; flying=false; aim={x:0,y:1.2}; state='aim'; }
function start(){ kick=0; goals=0; msg=''; msgT=0; reset(); newRound(); }
start();
function shoot(){
  if(state!=='aim') return;
  state='fly'; flying=true; t=0; from=ballM.position.clone(); to=new THREE.Vector3(aim.x+rand(-0.25,0.25), Math.max(0.2,aim.y+rand(-0.15,0.15)), GZ); beep(200,0.1);
  const read = Math.random()<KEEPER_SKILL;
  dive = read ? {x:clamp(to.x,-GW/2+0.5,GW/2-0.5), y:to.y} : {x:pick([-2.6,0,2.6]), y:rand(0.6,1.6)};
}
function onClick(){ if(state==='over'){ start(); return; } shoot(); }
function onKey(k){ if(state==='over' && (k===' '||k==='Enter')){ start(); return; } if(k===' ') shoot(); }
function update(dt){
  if(state==='aim'){
    if(keys.ArrowLeft) aim.x-=4*dt; if(keys.ArrowRight) aim.x+=4*dt; if(keys.ArrowUp) aim.y+=3*dt; if(keys.ArrowDown) aim.y-=3*dt;
    if(!keys.ArrowLeft&&!keys.ArrowRight&&!keys.ArrowUp&&!keys.ArrowDown){ aim.x += (((mouseX/W)-0.5)*GW*1.4 - aim.x)*Math.min(1,dt*10); aim.y += ((1-mouseY/H)*GH*2.2 - aim.y)*Math.min(1,dt*10); }
    aim.x=clamp(aim.x,-GW/2-1.2,GW/2+1.2); aim.y=clamp(aim.y,0.1,GH+0.8);
    keeper.position.x = Math.sin(performance.now()/500)*0.6;
  }
  aimM.position.set(aim.x,aim.y,GZ+0.05); aimM.visible = state==='aim';
  if(state==='fly'){
    t += dt/0.7; const k=Math.min(1,t);
    ballM.position.lerpVectors(from,to,k); ballM.position.y += Math.sin(k*Math.PI)*0.6; ballM.rotation.x -= dt*20;
    if(t>0.15){ keeper.position.x += (dive.x-keeper.position.x)*Math.min(1,dt*6); keeper.rotation.z = -clamp(dive.x-0,-3,3)*0.35*Math.min(1,(t-0.15)*3); keeper.position.y += ((dive.y>1.6?0.6:0)-keeper.position.y)*Math.min(1,dt*6); }
    if(k>=1){
      kick++;
      const inGoal = Math.abs(to.x)<GW/2-0.12 && to.y<GH-0.1;
      const handX = keeper.position.x, saved = inGoal && Math.abs(to.x-handX)<1.15 && to.y<2.3;
      if(!inGoal){ msg='MISSED!'; beep(150,0.3,'sawtooth'); } else if(saved){ msg='SAVED!'; beep(180,0.3,'sawtooth'); ballM.position.z=GZ+1.5; } else { goals++; msg='GOAL! ⚽'; beep(990,0.4,'triangle'); ballM.position.z=GZ-1; }
      msgT=1.4; state='result';
    }
  }
  if(state==='result'){ msgT-=dt; if(msgT<=0){ if(kick>=KICKS){ state='over'; gameOver(goals*100, goals+' goals from '+kick+' penalties'); } else reset(); } }
  camera.position.set(0,1.7,4.5); camera.lookAt(0,1.2,GZ);
  text('Goals '+goals+'   Kick '+Math.min(kick+1,KICKS)+'/'+KICKS, 16, 30, 20);
  if(state==='aim') text('Aim with the mouse or arrows · click or SPACE to shoot', W/2, H-24, 16, '#f8fafc', 'center');
  if(msgT>0) text(msg, W/2, H/2-40, 48, '#fde047', 'center');
  if(state==='over') overlay('FULL TIME','Scored '+goals+' of '+KICKS+' — tap to play again','#fde047');
}`,
});
GV(
  'penalty3d',
  'penalty3d',
  'Penalty Kick 3D',
  '🥅',
  '3D',
  'Step up to the spot in a 3D stadium. Aim the yellow ring with the mouse (or arrow keys) and click to shoot — beat the keeper!',
);

GK('pong3d', {
  three: true,
  defaults: {
    AI_SPEED: [7, 'computer paddle speed'],
    BALL_SPEED: [16, 'ball speed'],
    WIN_SCORE: [5, 'points to win'],
  },
  body: `
scene.background = new THREE.Color('#020617'); lights('#a5b4fc','#020617');
const TW=8, TH2=5, TD=26;
const edges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(TW,TH2,TD)), new THREE.LineBasicMaterial({color:'#6366f1'})); edges.position.z=-TD/2; scene.add(edges);
for(let i=1;i<6;i++){ const r=new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(TW,TH2)), new THREE.LineBasicMaterial({color:'#312e81'})); r.position.z=-i*TD/6; scene.add(r); }
const me = new THREE.Mesh(new THREE.BoxGeometry(1.8,1.2,0.15), new THREE.MeshStandardMaterial({color:'#22d3ee',transparent:true,opacity:0.55})); me.position.z=-0.5; scene.add(me);
const cpu = box(1.8,1.2,0.15,'#f472b6',0,0,-TD+0.3);
const ballM = ball(0.3,'#fde047'); ballM.material.emissive=new THREE.Color('#a16207');
const marker = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(TW,TH2)), new THREE.LineBasicMaterial({color:'#fde047'})); scene.add(marker);
let bv, sl, sr, state, pause;
function serve(dir){ ballM.position.set(0,0,-TD/2); bv=new THREE.Vector3(rand(-4,4),rand(-3,3),BALL_SPEED*dir); pause=0.8; }
function start(){ sl=0; sr=0; state='play'; serve(-1); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  if(keys.ArrowLeft) me.position.x-=9*dt; if(keys.ArrowRight) me.position.x+=9*dt; if(keys.ArrowUp) me.position.y+=7*dt; if(keys.ArrowDown) me.position.y-=7*dt;
  if(clicked && !keys.ArrowLeft&&!keys.ArrowRight&&!keys.ArrowUp&&!keys.ArrowDown){ me.position.x += ((mouseX/W-0.5)*TW*1.3-me.position.x)*Math.min(1,dt*14); me.position.y += (-(mouseY/H-0.5)*TH2*1.3-me.position.y)*Math.min(1,dt*14); }
  me.position.x=clamp(me.position.x,-TW/2+0.9,TW/2-0.9); me.position.y=clamp(me.position.y,-TH2/2+0.6,TH2/2-0.6);
  if(state==='play'){
    pause-=dt;
    const p=ballM.position;
    cpu.position.x += clamp(p.x-cpu.position.x,-AI_SPEED*dt,AI_SPEED*dt); cpu.position.y += clamp(p.y-cpu.position.y,-AI_SPEED*dt,AI_SPEED*dt);
    if(pause<=0){
      p.addScaledVector(bv,dt);
      if(Math.abs(p.x)>TW/2-0.3){ p.x=Math.sign(p.x)*(TW/2-0.3); bv.x*=-1; beep(300,0.02); }
      if(Math.abs(p.y)>TH2/2-0.3){ p.y=Math.sign(p.y)*(TH2/2-0.3); bv.y*=-1; beep(300,0.02); }
      if(bv.z>0 && p.z>-0.6){ if(Math.abs(p.x-me.position.x)<1.2 && Math.abs(p.y-me.position.y)<0.9){ bv.z=-Math.abs(bv.z)*1.04; bv.x+=(p.x-me.position.x)*4; bv.y+=(p.y-me.position.y)*4; beep(520,0.05); } else if(p.z>1){ sr++; beep(150,0.3,'sawtooth'); serve(-1); } }
      if(bv.z<0 && p.z<-TD+0.6){ if(Math.abs(p.x-cpu.position.x)<1.2 && Math.abs(p.y-cpu.position.y)<0.9){ bv.z=Math.abs(bv.z); bv.x+=rand(-2,2); bv.y+=rand(-1.5,1.5); beep(440,0.05); } else if(p.z<-TD-1){ sl++; beep(880,0.3,'triangle'); serve(1); } }
    }
    if(sl>=WIN_SCORE||sr>=WIN_SCORE){ state='over'; gameOver(sl*50+(sl>sr?150:0), sl>sr?'You win!':'The computer wins.'); }
  }
  marker.position.z = ballM.position.z;
  camera.position.set(me.position.x*0.3, me.position.y*0.3+0.4, 4.5); camera.lookAt(0,0,-TD/2);
  text(sl, W/2-50, 46, 36, '#22d3ee', 'center'); text(sr, W/2+50, 46, 36, '#f472b6', 'center');
  if(state==='play' && sl+sr===0 && pause>0) text('Move your see-through paddle with the mouse or arrow keys', W/2, H-24, 16, '#e0e7ff', 'center');
  if(state==='over') overlay(sl>sr?'YOU WIN! 🏆':'COMPUTER WINS','Press SPACE or tap to play again', sl>sr?'#86efac':'#f87171');
}`,
});
GV(
  'pong3d',
  'pong3d',
  'Tunnel Pong 3D',
  '🌀',
  '3D',
  'Pong in a 3D tunnel: your see-through paddle is right in front of you. Move it with the mouse or arrow keys. The yellow frame shows how deep the ball is. First to 5!',
);

GK('dodge3d', {
  three: true,
  defaults: {
    RATE: [2, 'falling cubes per second at the start'],
    METEORS: [false, 'true = fiery meteor shower'],
    LIVES: [3, 'lives'],
  },
  body: `
scene.background = new THREE.Color(METEORS ? '#1c0a00' : '#e0f2fe'); lights(METEORS?'#fdba74':'#ffffff','#1e293b');
const AR = 9;
const floorM = cyl(AR,AR,0.6,METEORS?'#44403c':'#94a3b8',0,-0.3,0);
const player = ball(0.5,'#2563eb',0,0.5,0);
let drops, stars, lives, score, state, t, spawn, inv, starT;
function start(){ (drops||[]).forEach(d=>{ remove(d.m); remove(d.s); }); (stars||[]).forEach(s=>remove(s.m)); drops=[]; stars=[]; lives=LIVES; score=0; state='play'; t=0; spawn=0; inv=1; starT=1; player.position.set(0,0.5,0); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  if(state==='play'){
    t+=dt; inv-=dt; score += dt*10;
    let ix=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), iz=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(mouseDown){ ix=clamp((mouseX-W/2)/(W/4),-1,1); iz=clamp((mouseY-H/2)/(H/4),-1,1); }
    player.position.x += ix*8*dt; player.position.z += iz*8*dt;
    const r=Math.hypot(player.position.x,player.position.z); if(r>AR-0.5){ player.position.x*=(AR-0.5)/r; player.position.z*=(AR-0.5)/r; }
    spawn -= dt;
    if(spawn<=0){ spawn = 1/(RATE+t*0.08); const a=rand(0,Math.PI*2), rr=Math.random()<0.35 ? 0 : rand(0,AR-1);
      const x = rr===0 ? player.position.x+rand(-1,1) : Math.cos(a)*rr, z = rr===0 ? player.position.z+rand(-1,1) : Math.sin(a)*rr;
      const m = METEORS ? ball(0.8,'#ea580c',x,22,z) : box(1.4,1.4,1.4,'#'+['ef4444','f59e0b','8b5cf6','10b981'][randInt(0,3)],x,22,z);
      if(METEORS){ m.material.emissive=new THREE.Color('#9a3412'); }
      const s = new THREE.Mesh(new THREE.RingGeometry(0.5,0.85,24), new THREE.MeshBasicMaterial({color:'#dc2626',side:THREE.DoubleSide,transparent:true,opacity:0.6})); s.rotation.x=-Math.PI/2; s.position.set(x,0.02,z); scene.add(s);
      drops.push({m,s,v:METEORS?16:10}); }
    starT -= dt; if(starT<=0 && stars.length<3){ starT=rand(2,4); const a=rand(0,Math.PI*2), rr=rand(1,AR-1); const st=new THREE.Mesh(new THREE.OctahedronGeometry(0.4), mat('#facc15',{emissive:'#a16207',emissiveIntensity:0.6})); st.position.set(Math.cos(a)*rr,0.7,Math.sin(a)*rr); scene.add(st); stars.push({m:st}); }
    drops.forEach(d=>{ d.v += 10*dt; d.m.position.y -= d.v*dt; d.m.rotation.x+=dt*2; d.s.material.opacity = 0.2+0.6*(1-d.m.position.y/22);
      if(d.m.position.y<1.2 && !d.hitDone){ d.hitDone=true; if(inv<=0 && Math.hypot(d.m.position.x-player.position.x,d.m.position.z-player.position.z)<1.15){ lives--; inv=1.3; beep(90,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(Math.floor(score)); } } else beep(160,0.05,'triangle',0.03); } });
    drops = drops.filter(d=>{ if(d.m.position.y < -1){ remove(d.m); remove(d.s); return false; } return true; });
    stars.forEach(s=>{ s.m.rotation.y+=dt*3; if(s.m.position.distanceTo(player.position)<1){ s.got=true; score+=50; beep(990,0.1,'triangle'); } });
    stars = stars.filter(s=>{ if(s.got){ remove(s.m); return false; } return true; });
  }
  player.visible = inv<=0 || Math.floor(inv*10)%2===0;
  camera.position.set(player.position.x*0.3, 15, player.position.z*0.3+12); camera.lookAt(player.position.x*0.5,0,player.position.z*0.5);
  text('Score '+Math.floor(score), 16, 30, 22, METEORS?'#fff':'#0f172a'); text('❤ '+lives, W-16, 30, 22, '#ef4444', 'right');
  if(state==='play' && t<4) text('Arrow keys (or drag) to move · red rings show where things will land · grab ⭐', W/2, H-24, 15, METEORS?'#fed7aa':'#0f172a', 'center');
  if(state==='over') overlay('SQUASHED!','Score '+Math.floor(score)+' — press SPACE or tap');
}`,
});
GV(
  'dodge3d',
  'dodge3d',
  'Cube Dodge 3D',
  '🟥',
  '3D',
  'Cubes rain from the sky onto a round arena. Watch the red rings on the ground and move out of the way! Grab the gold gems for bonus points.',
);
GV(
  'dodge3d',
  'dodge3d-meteor',
  'Meteor Shower 3D',
  '☄️',
  '3D',
  'Blazing meteors fall faster and faster.',
  { METEORS: true, RATE: 2.6 },
);

/* ---------- more versions of the 3D games: new tracks, worlds, themes and rules ---------- */
GV(
  'lane3d',
  'lane3d-jungle',
  'Jungle Run 3D',
  '🌴',
  '3D',
  'Sprint along a muddy jungle path between giant trees.',
  { THEME: 'jungle', SPEED: 15 },
);
GV('lane3d', 'lane3d-snow', 'Snow Run 3D', '⛄', '3D', 'A frosty run past snowy pine trees.', {
  THEME: 'snow',
  SPEED: 16,
});
GV(
  'lane3d',
  'lane3d-ocean',
  'Seabed Sprint 3D',
  '🐠',
  '3D',
  'Run along a sandy seabed under the deep blue sea.',
  { THEME: 'ocean', SPEED: 14, JUMP: 10 },
);
GV(
  'lane3d',
  'lane3d-lava',
  'Lava Run 3D',
  '🌋',
  '3D',
  'A dark volcanic road — fast and unforgiving.',
  { THEME: 'lava', SPEED: 20, ACCEL: 0.4 },
);
GV('lane3d', 'lane3d-candy', 'Candy Run 3D', '🍭', '3D', 'A sweet pink world of sugar trees.', {
  THEME: 'candy',
  SPEED: 13,
});
GV('lane3d', 'lane3d-night', 'Night Highway 3D', '🌃', '3D', 'Run down a highway at midnight.', {
  THEME: 'night',
  SPEED: 17,
});
GV(
  'racer3d',
  'racer3d-desert',
  'Desert Rally 3D',
  '🌵',
  '3D',
  'A bumpy desert circuit lined with cacti.',
  { TRACK: 2, GROUND: '#fcd34d', SKY: '#fde68a', DECOR: 'cactus' },
);
GV(
  'racer3d',
  'racer3d-beach',
  'Beach Circuit 3D',
  '🏖️',
  '3D',
  'Race past palm trees on golden sand.',
  { TRACK: 3, GROUND: '#fde68a', SKY: '#67e8f9', DECOR: 'palms' },
);
GV(
  'racer3d',
  'racer3d-snow',
  'Snowy Pass 3D',
  '🏔️',
  '3D',
  'A wintry mountain pass — the snow cuts your grip.',
  { TRACK: 4, GROUND: '#f8fafc', SKY: '#e0f2fe', DECOR: 'snow', GRIP: 0.6 },
);
GV(
  'racer3d',
  'racer3d-city',
  'City Grand Prix 3D',
  '🏙️',
  '3D',
  'A street circuit between tall buildings.',
  { TRACK: 5, GROUND: '#475569', SKY: '#cbd5e1', DECOR: 'city' },
);
GV(
  'racer3d',
  'racer3d-neon',
  'Neon Speedway 3D',
  '🌈',
  '3D',
  'A glowing night track lined with neon posts.',
  { TRACK: 6, NIGHT: true, DECOR: 'neon', GROUND: '#1e1b4b' },
);
GV(
  'racer3d',
  'racer3d-hills',
  'Hairpin Hills 3D',
  '🌲',
  '3D',
  'Tight hairpin bends through the forest. Brake before the corners!',
  { TRACK: 7, AI_SPEED: 0.92 },
);
GV(
  'racer3d',
  'racer3d-endurance',
  'Endurance Race 3D',
  '⏱️',
  '3D',
  'Five laps against five computer cars.',
  { TRACK: 8, LAPS: 5, OPPONENTS: 5 },
);
GV(
  'maze3d',
  'maze3d-haunted',
  'Haunted House 3D',
  '👻',
  '3D',
  'A dark, spooky maze. Find the portal by torchlight.',
  { THEME: 'haunted', COINS: 6 },
);
GV(
  'maze3d',
  'maze3d-ice',
  'Ice Palace 3D',
  '🧊',
  '3D',
  'A shining ice maze — but you only have two minutes per level.',
  { THEME: 'ice', TIME: 120 },
);
GV(
  'maze3d',
  'maze3d-ruins',
  'Desert Ruins 3D',
  '🏛️',
  '3D',
  'Explore ancient sandstone ruins for lost coins.',
  { THEME: 'ruins', COINS: 12, SIZE: 7 },
);
GV(
  'maze3d',
  'maze3d-timed',
  'Maze Sprint 3D',
  '⏳',
  '3D',
  'A hedge maze against the clock: 75 seconds per level.',
  { TIME: 75, COINS: 5 },
);
GV(
  'flyer3d',
  'flyer3d-night',
  'Night Flight 3D',
  '🌙',
  '3D',
  'Fly through glowing rings under the night sky.',
  { THEME: 'night' },
);
GV(
  'flyer3d',
  'flyer3d-islands',
  'Island Hopper 3D',
  '🏝️',
  '3D',
  'Soar over a blue sea dotted with tropical islands.',
  { THEME: 'islands', SPEED: 32 },
);
GV(
  'flyer3d',
  'flyer3d-space',
  'Space Rings 3D',
  '🚀',
  '3D',
  'Pilot through rings among the stars.',
  { THEME: 'space', SPEED: 36, MISSES: 6 },
);
GV(
  'marble3d',
  'marble3d-towers',
  'Marble Sky Towers 3D',
  '🗼',
  '3D',
  'Three new floating courses: twin towers, a zig-zag and a ring road.',
  {
    LEVELS: [
      ['#####', '#*#*#', '#####', '  #  ', '  #  ', '#####', '#*S*#', '#####', '  #  ', '  G  '],
      ['G#######', '       #', ' ###*###', ' #      ', ' ##*####', '       #', 'S###*###'],
      [
        '#########',
        '#*     *#',
        '# ##### #',
        '# #   # #',
        '# # G # #',
        '# # # # #',
        '# ##### #',
        '#*  S  *#',
        '#########',
      ],
    ],
  },
);
GV('defender3d', 'defender3d-storm', 'Meteor Storm 3D', '☄️', '3D', 'A dense, fast meteor storm.', {
  SPAWN: 0.6,
  SPEED: 30,
});
GV(
  'defender3d',
  'defender3d-siege',
  'Deep Space Siege 3D',
  '🛡️',
  '3D',
  'Weaker shields and a never-ending UFO fleet.',
  { ENEMY: 'ufo', SHIELD: 60, SPAWN: 0.9 },
);
GV(
  'dodge3d',
  'dodge3d-bombs',
  'Bomb Rain 3D',
  '💣',
  '3D',
  'Twice as many cubes from the very start.',
  { RATE: 3.6, LIVES: 5 },
);
GV(
  'hop3d',
  'hop3d-wide',
  'Long Jump Hop 3D',
  '🦘',
  '3D',
  'Platforms are much further apart — big, floaty hops.',
  { GAP: 7, MOVING: 0.2 },
);
GV('stack3d', 'stack3d-speed', 'Speed Stack 3D', '⚡', '3D', 'The blocks slide twice as fast.', {
  SPEED: 6,
  SPEEDUP: 0.08,
});
GV(
  'snake3d',
  'snake3d-big',
  'Snake 3D: Big Board',
  '🐉',
  '3D',
  'A huge 24×24 board for a very long snake.',
  { SIZE: 24, SPEED: 8 },
);
GV('snake3d', 'snake3d-speed', 'Snake 3D: Turbo', '⚡', '3D', 'Starts fast and gets faster.', {
  SPEED: 11,
});
GV(
  'breakout3d',
  'breakout3d-mega',
  'Breakout 3D: Mega Wall',
  '🧱',
  '3D',
  'A huge wall of 70 bricks.',
  { ROWS: 7, COLS: 10, BALL_SPEED: 13 },
);
GV(
  'tank3d',
  'tank3d-siege',
  'Tank Siege 3D',
  '💥',
  '3D',
  'Four enemy tanks in the first wave, and they drive faster.',
  { ENEMIES: 4, ENEMY_SPEED: 4, LIVES: 5 },
);
GV(
  'pong3d',
  'pong3d-pro',
  'Tunnel Pong 3D Pro',
  '🎯',
  '3D',
  'A faster ball and a sharper computer.',
  { AI_SPEED: 10, BALL_SPEED: 22 },
);
GV(
  'penalty3d',
  'penalty3d-pro',
  'Penalty Kick 3D: Pro Keeper',
  '🧤',
  '3D',
  'A world-class keeper who reads most shots.',
  { KEEPER_SKILL: 0.7 },
);
GV('bowling3d', 'bowling3d-quick', 'Quick Bowling 3D', '🎳', '3D', 'A quick five-frame game.', {
  FRAMES: 5,
});
