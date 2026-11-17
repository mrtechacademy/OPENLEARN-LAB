/* ==================== GAME LAB — 3D GAMES (Three.js), part C ==================== */

GK('crossy3d', {
  three: true,
  defaults: {
    THEME: ['city', 'city, farm, winter, jungle or night'],
    TRAFFIC: [1, 'traffic speed'],
    WATER: [0.25, 'share of river rows'],
    RAILS: [0.12, 'share of railway rows'],
  },
  body: `
const TH = { city:{sky:'#bae6fd',grass:['#86efac','#4ade80'],road:'#475569',tree:'#15803d',hero:'#f8fafc'}, farm:{sky:'#fef3c7',grass:['#bef264','#a3e635'],road:'#a16207',tree:'#65a30d',hero:'#fde047'},
  winter:{sky:'#e0f2fe',grass:['#f8fafc','#e2e8f0'],road:'#64748b',tree:'#0f766e',hero:'#f87171'}, jungle:{sky:'#bbf7d0',grass:['#22c55e','#16a34a'],road:'#78350f',tree:'#14532d',hero:'#fb923c'},
  night:{sky:'#0f172a',grass:['#166534','#14532d'],road:'#1e293b',tree:'#052e16',hero:'#fde047'} }[THEME] || {sky:'#bae6fd',grass:['#86efac','#4ade80'],road:'#475569',tree:'#15803d',hero:'#f8fafc'};
scene.background = new THREE.Color(TH.sky); scene.fog = new THREE.Fog(TH.sky, 14, 34); lights(THEME==='night'?'#475569':'#ffffff');
const HALF = 6;
const hero = new THREE.Group(); scene.add(hero);
const hb = new THREE.Mesh(new THREE.BoxGeometry(0.7,0.7,0.7), mat(TH.hero)); hb.position.y=0.45; hero.add(hb);
const beak = new THREE.Mesh(new THREE.BoxGeometry(0.25,0.15,0.25), mat('#f97316')); beak.position.set(0,0.5,-0.45); hero.add(beak);
const comb = new THREE.Mesh(new THREE.BoxGeometry(0.15,0.25,0.3), mat('#ef4444')); comb.position.set(0,0.9,0); hero.add(comb);
let rows, px, pz, tx, tz, hopT, best, state, camZ, onLog, deathMsg;
function makeRow(r){
  let type = 'grass';
  if(r>2){ const x=Math.random(); type = x<WATER ? 'water' : x<WATER+RAILS ? 'rail' : x<0.72 ? 'road' : 'grass'; }
  const row = {r, type, meshes:[], items:[], blocked:new Set(), dir:Math.random()<0.5?-1:1, speed:0, warn:0, next:rand(2,5)};
  const col = type==='grass' ? TH.grass[r%2] : type==='road' ? TH.road : type==='water' ? '#0ea5e9' : '#57534e';
  row.meshes.push(box(30,0.2,1,col,0,-0.1,-r));
  if(type==='grass' && r>0){ for(let x=-HALF;x<=HALF;x++) if(Math.random()<0.18 && !(r<3 && x===0)){ row.blocked.add(x); const t=cyl(0.15,0.2,0.6,'#78350f',x,0.3,-r); const c=new THREE.Mesh(new THREE.ConeGeometry(0.45,1.1,7), mat(TH.tree)); c.position.set(x,1.05,-r); scene.add(c); row.meshes.push(t,c); } }
  if(type==='road'){ row.speed=rand(2,4.5)*TRAFFIC*(1+r*0.004); const n=randInt(2,3); for(let i=0;i<n;i++){ const w=pick([1.4,1.6,2.6]); const m=box(w,0.8,0.8,pick(['#ef4444','#3b82f6','#f59e0b','#a855f7','#10b981','#f8fafc']),-10+i*(20/n)+rand(0,2),0.5,-r); row.items.push({m,w}); } row.meshes.push(box(30,0.02,0.08,'#e2e8f0',0,0.01,-r+0.5)); }
  if(type==='water'){ row.speed=rand(1.2,2.5)*(1+r*0.003); const n=3; for(let i=0;i<n;i++){ const w=rand(2,3.4); const m=box(w,0.3,0.8,'#92400e',-10+i*7+rand(0,2),0.05,-r); row.items.push({m,w}); } }
  if(type==='rail'){ for(let x=-12;x<=12;x+=0.6) row.meshes.push(box(0.12,0.08,1,'#78716c',x,0.05,-r)); row.meshes.push(box(30,0.06,0.1,'#d4d4d8',0,0.08,-r-0.25), box(30,0.06,0.1,'#d4d4d8',0,0.08,-r+0.25)); row.light=ball(0.15,'#7f1d1d',HALF+1,1.2,-r+0.5); row.meshes.push(row.light); }
  return row;
}
function start(){
  (rows||[]).forEach(row=>{ row.meshes.forEach(remove); row.items.forEach(i=>remove(i.m)); if(row.train) remove(row.train); });
  rows=[]; for(let r=0;r<28;r++) rows.push(makeRow(r));
  px=0; pz=0; tx=0; tz=0; hopT=1; best=0; state='play'; camZ=0; onLog=null; newRound();
}
start();
const rowAt = z => rows.find(r=>r.r===z);
function hop(dx,dz){
  if(state!=='play' || hopT<1) return;
  const nx=clamp(Math.round(px)+dx,-HALF,HALF), nz=pz+dz; if(nz<0) return;
  const row=rowAt(nz); if(row && row.type==='grass' && row.blocked.has(nx)) return;
  tx=nx; tz=nz; hopT=0; hero.rotation.y = dx>0?-Math.PI/2:dx<0?Math.PI/2:dz>0?0:Math.PI; beep(500,0.03,'triangle');
}
function onKey(k){
  if(state==='over'){ if(isStart(k)) start(); return; }
  if(k==='ArrowUp'||k===' ') hop(0,1); if(k==='ArrowDown') hop(0,-1); if(k==='ArrowLeft') hop(-1,0); if(k==='ArrowRight') hop(1,0);
  if(k==='tap'){ if(mouseY<H*0.75) hop(mouseX<W*0.25?-1:mouseX>W*0.75?1:0, mouseX<W*0.25||mouseX>W*0.75?0:1); else hop(0,-1); }
}
function die(msg){ if(state!=='play') return; state='over'; deathMsg=msg; beep(110,0.5,'sawtooth'); gameOver(best, msg+' Score '+best); }
function update(dt){
  rows.forEach(row=>{
    row.items.forEach(it=>{ it.m.position.x += row.dir*row.speed*dt; if(it.m.position.x>12) it.m.position.x-=24; if(it.m.position.x<-12) it.m.position.x+=24; });
    if(row.type==='rail'){ row.next-=dt; if(row.next<1.2 && !row.train){ row.light.material.color.set(Math.floor(row.next*6)%2?'#ef4444':'#7f1d1d'); }
      if(row.next<=0 && !row.train){ row.train=box(22,1.3,0.9,'#dc2626',-row.dir*24,0.7,-row.r); row.tdir=row.dir; }
      if(row.train){ row.train.position.x += row.tdir*30*dt; if(Math.abs(row.train.position.x)>36){ remove(row.train); row.train=null; row.next=rand(3,6); row.light.material.color.set('#7f1d1d'); } } }
  });
  if(state==='play'){
    if(hopT<1){ hopT=Math.min(1,hopT+dt/0.13); const sx=px, sz=pz; hero.position.set(sx+(tx-sx)*hopT, Math.sin(hopT*Math.PI)*0.5, -(sz+(tz-sz)*hopT)); if(hopT>=1){ px=tx; pz=tz; if(pz>best){ best=pz; } } }
    else hero.position.set(px,0,-pz);
    const row = rowAt(pz);
    if(hopT>=1 && row){
      if(row.type==='water'){ const log1=row.items.find(it=>Math.abs(it.m.position.x-px)<it.w/2+0.1); if(!log1) die('Splash!'); else { px += row.dir*row.speed*dt; tx=px; hero.position.x=px; if(Math.abs(px)>HALF+1) die('Swept away!'); } }
      else px = Math.round(px*1000)/1000;
    }
    if(row && row.type==='road' && row.items.some(it=>Math.abs(it.m.position.x-hero.position.x)<it.w/2+0.3)) die('Splat!');
    if(row && row.train && Math.abs(row.train.position.x-hero.position.x)<11.3) die('Hit by a train!');
    camZ += Math.max(0.35, (pz-camZ-3)*0.6)*dt;
    if(pz < camZ-3.2) die('Too slow — the hawk got you!');
    while(rows[rows.length-1].r < pz+22) rows.push(makeRow(rows[rows.length-1].r+1));
    while(rows[0].r < pz-8){ const o=rows.shift(); o.meshes.forEach(remove); o.items.forEach(i=>remove(i.m)); if(o.train) remove(o.train); }
  }
  camera.position.set(hero.position.x*0.5+2.5, 8, -camZ+6); camera.lookAt(hero.position.x*0.5, 0, -camZ-2);
  text('Score '+best, 16, 34, 26);
  if(state==='play' && best===0) text('Arrow keys to hop (tap: middle = forward, sides = left/right, bottom = back)', W/2, H-22, 15, '#0f172a', 'center');
  if(state==='over') overlay(deathMsg||'GAME OVER','Score '+best+' — press SPACE or tap');
}`,
});
GV(
  'crossy3d',
  'crossy3d',
  'Road Hopper 3D',
  '🐔',
  '3D',
  "Hop across endless roads, rivers and railway lines in a blocky 3D world. Don't stand still too long — a hawk follows you! Arrow keys to hop.",
);
GV(
  'crossy3d',
  'crossy3d-farm',
  'Farm Crossing 3D',
  '🚜',
  '3D',
  'Tractor tracks and farm streams in the countryside.',
  { THEME: 'farm', WATER: 0.3 },
);
GV(
  'crossy3d',
  'crossy3d-winter',
  'Winter Crossing 3D',
  '❄️',
  '3D',
  'Snowy fields and icy rivers.',
  { THEME: 'winter', WATER: 0.35, TRAFFIC: 0.9 },
);
GV(
  'crossy3d',
  'crossy3d-jungle',
  'Jungle Rivers 3D',
  '🐊',
  '3D',
  'Mostly rivers — ride the logs through the jungle.',
  { THEME: 'jungle', WATER: 0.5, RAILS: 0.05 },
);
GV(
  'crossy3d',
  'crossy3d-night',
  'Night City Crossing 3D',
  '🌃',
  '3D',
  'Busy roads and trains at night.',
  { THEME: 'night', TRAFFIC: 1.3, RAILS: 0.2 },
);
GV(
  'crossy3d',
  'crossy3d-rush',
  'Rush Hour Hopper 3D',
  '🚦',
  '3D',
  'Fast traffic everywhere — no rivers, all roads and rails.',
  { TRAFFIC: 1.6, WATER: 0, RAILS: 0.2 },
);

GK('basket3d', {
  three: true,
  defaults: {
    MODE: ['free', 'free = free throws, three = 3-point line, moving = moving hoop'],
    TIME: [60, 'seconds'],
  },
  body: `
scene.background = new THREE.Color('#1e293b'); lights('#fff7ed','#334155');
const lamp = new THREE.PointLight('#ffffff',1,40); lamp.position.set(0,10,-3); scene.add(lamp);
const floor = box(16,0.2,20,'#c2410c',0,-0.1,-4); box(0.05,0.02,16,'#f8fafc',-3,0.01,-4); box(0.05,0.02,16,'#f8fafc',3,0.01,-4);
const RIM = new THREE.Vector3(0,3.05,-6.5), RR = 0.23, BR = 0.12;
const board = box(1.8,1.05,0.05,'#f8fafc',0,3.35,-6.9); box(0.6,0.45,0.02,'#ef4444',0,3.25,-6.87);
const pole = box(0.15,3.3,0.15,'#475569',0,1.65,-7.4); box(0.15,0.15,0.6,'#475569',0,3.3,-7.15);
const rim = new THREE.Mesh(new THREE.TorusGeometry(RR,0.02,8,32), mat('#ea580c')); rim.rotation.x=Math.PI/2; rim.position.copy(RIM); scene.add(rim);
const net = new THREE.Mesh(new THREE.CylinderGeometry(RR,RR*0.6,0.4,16,1,true), new THREE.MeshBasicMaterial({color:'#f8fafc',wireframe:true})); net.position.set(0,RIM.y-0.2,RIM.z); scene.add(net);
const ballM = ball(BR,'#ea580c');
let pos, vel, flying, yaw, power, charging, score, made, shots, time, state, scored, streak, spot, t=0;
function newSpot(){
  const d = MODE==='three' ? 6.75 : MODE==='free' ? 4.6 : rand(4,6.5), a = MODE==='free' ? 0 : rand(-1.1,1.1);
  spot = new THREE.Vector3(RIM.x+Math.sin(a)*d, 0, RIM.z+Math.cos(a)*d);
  pos = spot.clone().add(new THREE.Vector3(0,2.0,0)); vel = new THREE.Vector3(); flying=false; scored=false;
  yaw = Math.atan2(RIM.x-spot.x, RIM.z-spot.z); power=0; charging=false;
}
function start(){ score=0; made=0; shots=0; time=TIME; state='play'; streak=0; newSpot(); newRound(); }
start();
function shoot(){ const sp = 6.2 + power*4.2, el = 0.92; vel.set(Math.sin(yaw)*Math.cos(el)*sp, Math.sin(el)*sp, Math.cos(yaw)*Math.cos(el)*sp); flying=true; shots++; beep(220,0.06); }
function onKey(k){ if(state==='over' && isStart(k)) start(); }
function rimBounce(){
  const dx=pos.x-RIM.x, dz=pos.z-RIM.z, dh=Math.hypot(dx,dz)||1e-6;
  const cx=RIM.x+dx/dh*RR, cz=RIM.z+dz/dh*RR, n=new THREE.Vector3(pos.x-cx,pos.y-RIM.y,pos.z-cz), d=n.length();
  if(d<BR+0.02){ n.normalize(); pos.copy(new THREE.Vector3(cx,RIM.y,cz).addScaledVector(n,BR+0.021)); const v=vel.dot(n); if(v<0) vel.addScaledVector(n,-1.5*v); beep(380,0.03); }
}
function update(dt){
  t += dt;
  if(MODE==='moving'){ RIM.x = Math.sin(t*0.8)*2.2; rim.position.x=RIM.x; net.position.x=RIM.x; board.position.x=RIM.x; }
  if(state==='play'){
    time -= dt; if(time<=0 && !flying){ state='over'; gameOver(score, made+' of '+shots+' shots made'); }
    if(!flying){
      yaw += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*0.6*dt;
      const hold = keys[' ']||keys.ArrowUp||mouseDown;
      if(mouseDown) yaw = Math.atan2(RIM.x-spot.x, RIM.z-spot.z) - (mouseX/W-0.5)*0.6;
      if(hold){ charging=true; power=Math.min(1,power+dt*0.75); } else if(charging){ charging=false; shoot(); }
    } else {
      for(let s=0;s<4;s++){
        const py=pos.y; vel.y -= 9.8*dt/4; pos.addScaledVector(vel, dt/4); rimBounce();
        if(pos.z < -6.9+BR && Math.abs(pos.x-board.position.x)<0.9 && pos.y>2.82 && pos.y<3.88){ pos.z=-6.9+BR; vel.z=Math.abs(vel.z)*0.6; beep(260,0.04); }
        if(!scored && py>RIM.y && pos.y<=RIM.y && Math.hypot(pos.x-RIM.x,pos.z-RIM.z)<RR-0.04){ scored=true; made++; streak++; const pts = (MODE==='three'?3:2) + (streak>=3?1:0); score+=pts; beep(990,0.15,'triangle'); log(streak>=3?'🔥 On fire! +'+pts:'Swish! +'+pts); }
        if(pos.y<BR){ pos.y=BR; vel.y=Math.abs(vel.y)*0.55; vel.x*=0.8; vel.z*=0.8; }
      }
      if(pos.y<0.2 && Math.abs(vel.y)<1 || pos.z>spot.z+3 || Math.abs(pos.x)>9){ if(!scored) streak=0; newSpot(); }
    }
  }
  if(!flying){ pos.copy(spot).add(new THREE.Vector3(Math.sin(yaw)*0.4,2.0-power*0.3,Math.cos(yaw)*0.4)); }
  ballM.position.copy(pos); ballM.rotation.x += dt*(flying?-8:0);
  const back = new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
  camera.position.copy(spot).addScaledVector(back,2.6).add(new THREE.Vector3(0,2.4,0)); camera.lookAt(RIM.x, RIM.y-0.3, RIM.z);
  text('Score '+score+'   Made '+made+'/'+shots, 16, 32, 22); text('⏱ '+Math.max(0,Math.ceil(time)), W-16, 32, 22, '#fff', 'right');
  if(!flying && state==='play'){ text('← → aim · hold SPACE (or the screen) and release to shoot', W/2, H-46, 15, '#e2e8f0', 'center'); hud.fillStyle='#334155'; hud.fillRect(W/2-100,H-34,200,12); hud.fillStyle='#f59e0b'; hud.fillRect(W/2-100,H-34,200*power,12); }
  if(state==='over') overlay('FINAL BUZZER 🏀','Score '+score+' — press SPACE or tap','#fde047');
}`,
});
GV(
  'basket3d',
  'basket3d',
  'Free Throws 3D',
  '🏀',
  '3D',
  'Shoot free throws in a 3D gym. Aim with ← →, hold SPACE (or the screen) to build power and release. Three in a row = on fire!',
);
GV(
  'basket3d',
  'basket3d-three',
  'Three-Point Contest 3D',
  '🎯',
  '3D',
  'Shoot from all around the 3-point arc — every basket is worth 3.',
  { MODE: 'three' },
);
GV(
  'basket3d',
  'basket3d-moving',
  'Moving Hoop 3D',
  '↔️',
  '3D',
  'The hoop glides from side to side. Time your shot!',
  { MODE: 'moving' },
);

GK('golf3d', {
  three: true,
  defaults: { COURSE: ['garden', 'garden, castle or pro'] },
  body: `
const COURSES = {
  garden:[ {s:[0,8],h:[0,-10],par:2,w:[]}, {s:[-6,8],h:[6,-10],par:3,w:[[0,-1,1,12]]}, {s:[0,8],h:[0,-11],par:3,w:[[-3,0,6,1],[3,-5,6,1]]}, {s:[-6,9],h:[6,-11],par:4,w:[[-2,4,8,1],[2,-3,8,1],[-2,-8,8,1]]} ],
  castle:[ {s:[0,9],h:[0,-11],par:3,w:[[0,0,2,2],[-4,-5,2,2],[4,-5,2,2]]}, {s:[-6,9],h:[-6,-11],par:3,w:[[-3,0,8,1]]}, {s:[6,9],h:[-6,-11],par:4,w:[[0,4,1,10],[-3,-6,6,1]]}, {s:[0,9],h:[0,-11],par:3,w:[[-1.5,-3,1,8],[1.5,-3,1,8]]} ],
  pro:[ {s:[-6,9],h:[6,-11],par:4,w:[[-3,3,1,13],[3,-3,1,13]]}, {s:[0,9],h:[0,-11],par:4,w:[[-4,4,7,1],[4,0,7,1],[-4,-4,7,1],[4,-8,7,1]]}, {s:[6,9],h:[-6,-11],par:5,w:[[2,5,1,9],[-2,-2,1,13],[2,-9,1,4]]} ] };
const HOLES = COURSES[COURSE] || COURSES.garden;
scene.background = new THREE.Color('#bae6fd'); lights();
const R = 0.25;
let hi, objs=[], ballM, bx, bz, vx, vz, aim, power, charging, strokes, total, state, msg='', msgT=0, last;
ballM = ball(R,'#f8fafc');
const arrow = new THREE.Mesh(new THREE.ConeGeometry(0.18,0.8,8), new THREE.MeshBasicMaterial({color:'#facc15'})); arrow.rotation.x=-Math.PI/2; scene.add(arrow);
function walls(){ const h=HOLES[hi]; return h.w.concat([[0,-13.5,16,1],[0,11.5,16,1],[-8.5,-1,1,26],[8.5,-1,1,26]]); }
function build(){
  objs.forEach(remove); objs=[];
  const h=HOLES[hi];
  objs.push(box(16,0.3,24,'#22c55e',0,-0.15,-1));
  walls().forEach(([x,z,w,d])=>objs.push(box(w,0.6,d,'#92400e',x,0.3,z)));
  const cup=cyl(0.42,0.42,0.02,'#0f172a',h.h[0],0.01,h.h[1]); objs.push(cup);
  objs.push(box(0.05,1.6,0.05,'#f8fafc',h.h[0],0.8,h.h[1]));
  const flag=box(0.6,0.35,0.02,'#ef4444',h.h[0]+0.3,1.42,h.h[1]); objs.push(flag);
  bx=h.s[0]; bz=h.s[1]; vx=vz=0; strokes=0; last=[bx,bz]; aim=Math.atan2(h.h[0]-bx, -(h.h[1]-bz)); power=0; charging=false;
}
function start(){ hi=0; total=0; state='play'; build(); newRound(); }
start();
const moving = ()=>Math.hypot(vx,vz)>0.08;
function onKey(k){ if(state==='done' && isStart(k)) start(); }
function inWall(x,z){ return walls().some(([wx,wz,w,d])=>Math.abs(x-wx)<w/2+R && Math.abs(z-wz)<d/2+R); }
function update(dt){
  const h=HOLES[hi];
  if(state==='play'){
    if(!moving()){
      aim += ((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*1.6*dt;
      if(mouseDown && !charging) aim += (mouseX/W-0.5)*2.5*dt;
      const hold = keys[' ']||keys.ArrowUp||(mouseDown && mouseY>H*0.5);
      if(hold){ charging=true; power=Math.min(1,power+dt*0.7); }
      else if(charging){ charging=false; const sp=2+power*14; vx=Math.sin(aim)*sp; vz=-Math.cos(aim)*sp; strokes++; last=[bx,bz]; power=0; beep(300,0.05); }
    }
    for(let s=0;s<4;s++){
      const nx=bx+vx*dt/4; if(inWall(nx,bz)){ vx*=-0.75; beep(500,0.02); } else bx=nx;
      const nz=bz+vz*dt/4; if(inWall(bx,nz)){ vz*=-0.75; beep(500,0.02); } else bz=nz;
    }
    const f=Math.pow(0.42,dt); vx*=f; vz*=f; if(!moving()){ vx=0; vz=0; }
    const dh=Math.hypot(bx-h.h[0], bz-h.h[1]);
    if(dh<0.42 && Math.hypot(vx,vz)<6){
      total+=strokes; const diff=strokes-h.par;
      msg = strokes===1?'HOLE IN ONE! 🎉':diff<=-2?'Eagle!':diff===-1?'Birdie!':diff===0?'Par':diff===1?'Bogey':'+'+diff; msgT=1.8; beep(990,0.3,'triangle'); log('Hole '+(hi+1)+': '+strokes+' strokes ('+msg+')');
      hi++; if(hi>=HOLES.length){ state='done'; const par=HOLES.reduce((s,x)=>s+x.par,0); gameOver(Math.max(0,par*2-total)*50,'Round: '+total+' strokes (par '+par+')'); } else build();
    } else if(dh<1.6 && Math.hypot(vx,vz)<3){ vx += (h.h[0]-bx)*2*dt; vz += (h.h[1]-bz)*2*dt; }
  }
  ballM.position.set(bx,R,bz); ballM.rotation.x -= vz*dt*3; ballM.rotation.z += vx*dt*3;
  arrow.visible = !moving() && state==='play'; arrow.position.set(bx+Math.sin(aim)*(0.9+power), 0.3, bz-Math.cos(aim)*(0.9+power)); arrow.rotation.set(-Math.PI/2,0,-aim);
  const cam = new THREE.Vector3(bx-Math.sin(aim)*6, 5, bz+Math.cos(aim)*6);
  camera.position.lerp(cam, Math.min(1,dt*(moving()?2:5))); camera.lookAt(bx+Math.sin(aim)*3, 0, bz-Math.cos(aim)*3);
  msgT-=dt;
  text('Hole '+Math.min(hi+1,HOLES.length)+'/'+HOLES.length+'   Par '+HOLES[Math.min(hi,HOLES.length-1)].par+'   Strokes '+strokes+'   Total '+total, 16, 30, 18);
  if(!moving() && state==='play'){ text('← → aim · hold SPACE for power, release to putt', W/2, H-46, 15, '#0f172a', 'center'); hud.fillStyle='#e2e8f0'; hud.fillRect(W/2-100,H-34,200,12); hud.fillStyle='#ef4444'; hud.fillRect(W/2-100,H-34,200*power,12); }
  if(msgT>0) text(msg, W/2, 80, 34, '#fde047', 'center');
  if(state==='done') overlay('ROUND COMPLETE ⛳','Total '+total+' strokes — press SPACE or tap','#fde047');
}`,
});
GV(
  'golf3d',
  'golf3d',
  'Mini Golf 3D: Garden',
  '⛳',
  '3D',
  'A four-hole 3D mini-golf course. Aim with ← →, hold SPACE for power and release to putt. Bank shots off the walls!',
);
GV(
  'golf3d',
  'golf3d-castle',
  'Mini Golf 3D: Castle',
  '🏰',
  '3D',
  'Castle walls, towers and a narrow gate.',
  { COURSE: 'castle' },
);
GV(
  'golf3d',
  'golf3d-pro',
  'Mini Golf 3D: Pro Course',
  '🏌️',
  '3D',
  'Three long, twisting holes for experts.',
  { COURSE: 'pro' },
);

GK('archery3d', {
  three: true,
  defaults: {
    DIST: [25, 'distance to the target (metres)'],
    WIND: [0, 'strongest wind'],
    MOVING: [false, 'true = the target slides'],
    ARROWS: [10, 'arrows per round'],
  },
  body: `
scene.background = new THREE.Color('#bae6fd'); scene.fog = new THREE.Fog('#bae6fd', 40, 120); lights();
const g0 = new THREE.Mesh(new THREE.PlaneGeometry(200,200), mat('#4ade80')); g0.rotation.x=-Math.PI/2; scene.add(g0);
for(let i=0;i<20;i++){ const x=pick([-1,1])*rand(8,40), z=-rand(5,80); cyl(0.3,0.4,2.5,'#78350f',x,1.25,z); const c=new THREE.Mesh(new THREE.ConeGeometry(1.8,4,8), mat('#166534')); c.position.set(x,4.2,z); scene.add(c); }
const target = new THREE.Group(); scene.add(target);
[['#f8fafc',1.0],['#111827',0.8],['#3b82f6',0.6],['#ef4444',0.4],['#facc15',0.2]].forEach(([c,r],i)=>{ const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.1+i*0.01,40), mat(c)); m.rotation.x=Math.PI/2; target.add(m); });
target.position.set(0,1.6,-DIST); const stand = box(0.1,1.6,0.1,'#78350f',0,0.8,-DIST-0.1);
const arrowsOut = [];
let arrow, av, flying, aim, draw, charging, score, left, state, wind, t=0, msg='', msgT=0;
function newArrow(){ arrow = new THREE.Group(); const sh=new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.8,6), mat('#a16207')); sh.rotation.x=Math.PI/2; arrow.add(sh); const tip=new THREE.Mesh(new THREE.ConeGeometry(0.03,0.08,6), mat('#64748b')); tip.rotation.x=-Math.PI/2; tip.position.z=-0.44; arrow.add(tip); const f=box(0.002,0.06,0.12,'#ef4444'); scene.remove(f); f.position.z=0.34; arrow.add(f); scene.add(arrow); flying=false; draw=0; charging=false; }
function start(){ arrowsOut.forEach(remove); arrowsOut.length=0; if(arrow) remove(arrow); score=0; left=ARROWS; state='play'; aim={x:0,y:0}; wind=rand(-WIND,WIND); newArrow(); newRound(); }
start();
function release(){ const sp=30+draw*30; const dir=new THREE.Vector3(aim.x*0.06, aim.y*0.06+0.02, -1).normalize(); av=dir.multiplyScalar(sp); flying=true; left--; beep(200,0.08,'triangle'); }
function onKey(k){ if(state==='over' && isStart(k)) start(); }
function update(dt){
  t += dt;
  if(MOVING) target.position.x = Math.sin(t*0.9)*3; stand.position.x = target.position.x;
  if(state==='play'){
    if(!flying){
      if(keys.ArrowLeft) aim.x-=0.8*dt; if(keys.ArrowRight) aim.x+=0.8*dt; if(keys.ArrowUp) aim.y+=0.8*dt; if(keys.ArrowDown) aim.y-=0.8*dt;
      if(clicked && !keys.ArrowLeft&&!keys.ArrowRight&&!keys.ArrowUp&&!keys.ArrowDown){ aim.x=(mouseX/W-0.5)*2; aim.y=-(mouseY/H-0.5)*1.6; }
      const sway = draw>0.6 ? (draw-0.6)*0.25 : 0; aim.x += Math.sin(t*3.1)*sway*dt; aim.y += Math.cos(t*2.3)*sway*dt;
      const hold = keys[' ']||mouseDown;
      if(hold){ charging=true; draw=Math.min(1,draw+dt*0.9); } else if(charging){ charging=false; release(); }
      arrow.position.set(aim.x*0.06*2, 1.5+aim.y*0.06*2, 1.2+draw*0.3); arrow.lookAt(arrow.position.clone().add(new THREE.Vector3(aim.x*0.06, aim.y*0.06+0.02, -1)));
    } else {
      av.y -= 9.8*dt; av.x += wind*dt;
      const prevZ = arrow.position.z;
      arrow.position.addScaledVector(av, dt); arrow.lookAt(arrow.position.clone().add(av));
      const tz = target.position.z;
      if(prevZ > tz && arrow.position.z <= tz){
        const dx=arrow.position.x-target.position.x, dy=arrow.position.y-target.position.y, r=Math.hypot(dx,dy);
        if(r<1.0){ arrow.position.z=tz+0.35; const pts = r<0.1?10:r<0.2?9:r<0.3?8:r<0.4?7:r<0.5?6:r<0.6?5:r<0.7?4:r<0.8?3:r<0.9?2:1; score+=pts; msg = pts===10?'BULLSEYE! 10':pts+' points'; msgT=1.2; beep(pts>=9?990:600,0.12,'triangle'); target.attach(arrow); arrowsOut.push(arrow); next(); }
      }
      if(flying && (arrow.position.y<0 || arrow.position.z<tz-30)){ msg='Miss'; msgT=1; beep(150,0.1); arrowsOut.push(arrow); next(); }
    }
  }
  function next(){ flying=false; if(left<=0){ state='over'; gameOver(score, 'Total '+score+' from '+ARROWS+' arrows'); } else { wind=rand(-WIND,WIND); newArrow(); } }
  camera.position.set(0,1.6,2.2); camera.lookAt(aim.x*0.06*DIST*0.9, 1.6+aim.y*0.06*DIST*0.9, -DIST);
  if(!flying && state==='play'){ hud.strokeStyle='#ef4444'; hud.lineWidth=2; hud.beginPath(); hud.arc(W/2,H/2,10,0,Math.PI*2); hud.moveTo(W/2-18,H/2); hud.lineTo(W/2+18,H/2); hud.moveTo(W/2,H/2-18); hud.lineTo(W/2,H/2+18); hud.stroke();
    hud.fillStyle='#334155'; hud.fillRect(W/2-100,H-34,200,12); hud.fillStyle=draw>0.6?'#f59e0b':'#22c55e'; hud.fillRect(W/2-100,H-34,200*draw,12); text('Aim with the arrows or mouse · hold SPACE to draw, release to shoot', W/2, H-46, 14, '#0f172a', 'center'); }
  msgT-=dt; if(msgT>0) text(msg, W/2, 90, 32, '#fde047', 'center');
  text('Score '+score+'   Arrows '+left, 16, 30, 20, '#0f172a'); if(WIND) text('Wind '+(wind>0?'→ ':'← ')+Math.abs(wind).toFixed(1), W-16, 30, 18, '#0f172a', 'right');
  if(state==='over') overlay('ROUND OVER 🏹','Score '+score+' — press SPACE or tap','#fde047');
}`,
});
GV(
  'archery3d',
  'archery3d',
  'Archery 3D',
  '🏹',
  '3D',
  'Shoot arrows at a target 25 m away. Aim, then hold SPACE (or the screen) to draw the bow and release. Arrows drop over distance — aim a little high! A full draw makes your aim wobble.',
);
GV(
  'archery3d',
  'archery3d-wind',
  'Windy Archery 3D',
  '🌬️',
  '3D',
  'A longer range with gusty crosswinds. Allow for the wind!',
  { DIST: 35, WIND: 3 },
);
GV(
  'archery3d',
  'archery3d-moving',
  'Moving Target 3D',
  '🎯',
  '3D',
  'The target slides side to side.',
  { MOVING: true },
);
GV(
  'archery3d',
  'archery3d-pro',
  'Olympic Archery 3D',
  '🥇',
  '3D',
  'A 50 m range with light wind — like the Olympics (they shoot at 70 m!).',
  { DIST: 50, WIND: 1.5, ARROWS: 12 },
);

GK('darts3d', {
  three: true,
  defaults: {
    MODE: ['301', '301 = count down to exactly zero, score = most points from 12 darts'],
    SHAKE: [1, 'hand wobble'],
  },
  body: `
scene.background = new THREE.Color('#1c1917'); lights('#fef3c7','#1c1917');
const spot = new THREE.SpotLight('#fff7ed',2,12,0.5,0.4); spot.position.set(0,3,0); spot.target.position.set(0,1.73,-2.37); scene.add(spot); scene.add(spot.target);
box(4,3,0.1,'#44403c',0,1.6,-2.47);
const NUMS=[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5];
const cv=document.createElement('canvas'); cv.width=cv.height=512; const g=cv.getContext('2d'), C=256, S=C/0.2;
g.fillStyle='#111'; g.beginPath(); g.arc(C,C,C,0,Math.PI*2); g.fill();
const ring=(r0,r1,cols)=>{ for(let i=0;i<20;i++){ const a0=-Math.PI/2+(i-0.5)*Math.PI/10, a1=a0+Math.PI/10; g.fillStyle=cols[i%2]; g.beginPath(); g.arc(C,C,r1*S,a0,a1); g.arc(C,C,r0*S,a1,a0,true); g.fill(); } };
ring(0.0159,0.099,['#111827','#f5f5dc']); ring(0.099,0.107,['#dc2626','#16a34a']); ring(0.107,0.162,['#111827','#f5f5dc']); ring(0.162,0.17,['#dc2626','#16a34a']);
g.fillStyle='#16a34a'; g.beginPath(); g.arc(C,C,0.0159*S,0,Math.PI*2); g.fill(); g.fillStyle='#dc2626'; g.beginPath(); g.arc(C,C,0.00635*S,0,Math.PI*2); g.fill();
g.fillStyle='#fff'; g.font='bold 22px sans-serif'; g.textAlign='center'; g.textBaseline='middle'; NUMS.forEach((n,i)=>{ const a=-Math.PI/2+i*Math.PI/10; g.fillText(n, C+Math.cos(a)*0.185*S, C+Math.sin(a)*0.185*S); });
const boardM = new THREE.Mesh(new THREE.CircleGeometry(0.2,64), new THREE.MeshStandardMaterial({map:new THREE.CanvasTexture(cv)})); boardM.position.set(0,1.73,-2.37); scene.add(boardM);
let aim, t=0, dart, dv, flying, darts, left, score, state, msg='', msgT=0, turn=[], stuck=[];
function makeDart(){ const d=new THREE.Group(); const b=new THREE.Mesh(new THREE.CylinderGeometry(0.004,0.006,0.12,8), mat('#94a3b8',{metalness:0.8})); b.rotation.x=Math.PI/2; d.add(b); const f=box(0.03,0.03,0.002,'#ef4444'); scene.remove(f); f.position.z=0.06; d.add(f); scene.add(d); return d; }
function start(){ stuck.forEach(remove); stuck=[]; if(dart) remove(dart); score = MODE==='301' ? 301 : 0; darts=0; left = MODE==='301' ? 99 : 12; state='play'; turn=[]; aim={x:0,y:0}; dart=makeDart(); flying=false; newRound(); }
start();
function scoreAt(x,y){ const r=Math.hypot(x,y); if(r>0.17) return {p:0,l:'Miss'}; if(r<0.00635) return {p:50,l:'BULLSEYE 50'}; if(r<0.0159) return {p:25,l:'Bull 25'};
  const th=Math.atan2(-y,x), idx=((Math.round((th+Math.PI/2)/(Math.PI/10))%20)+20)%20, n=NUMS[idx];   // the board picture puts 20 at the top, going clockwise
  if(r>=0.162) return {p:n*2,l:'Double '+n}; if(r>=0.099 && r<0.107) return {p:n*3,l:'Treble '+n}; return {p:n,l:String(n)}; }
function throwDart(){ if(state!=='play'||flying) return; flying=true; const target=new THREE.Vector3(aim.x+Math.sin(t*7)*0.006*SHAKE, 1.73+aim.y+Math.cos(t*5)*0.006*SHAKE, -2.37); dv={from:dart.position.clone(), to:target, t:0}; beep(300,0.04); }
function onKey(k){ if(state==='over' && isStart(k)){ start(); return; } if(k===' ') throwDart(); }
function onClick(){ if(state==='over'){ start(); return; } throwDart(); }
function update(dt){
  t += dt;
  if(state==='play' && !flying){
    if(keys.ArrowLeft) aim.x-=0.12*dt; if(keys.ArrowRight) aim.x+=0.12*dt; if(keys.ArrowUp) aim.y+=0.12*dt; if(keys.ArrowDown) aim.y-=0.12*dt;
    if(clicked && !keys.ArrowLeft&&!keys.ArrowRight&&!keys.ArrowUp&&!keys.ArrowDown){ aim.x += ((mouseX/W-0.5)*0.5-aim.x)*Math.min(1,dt*8); aim.y += (-(mouseY/H-0.5)*0.34-aim.y)*Math.min(1,dt*8); }
    aim.x=clamp(aim.x,-0.25,0.25); aim.y=clamp(aim.y,-0.2,0.2);
    const wob = 0.004*SHAKE; dart.position.set(aim.x+Math.sin(t*7)*wob, 1.6+aim.y, -0.4); dart.lookAt(aim.x, 1.73+aim.y, -2.37);
  }
  if(flying){
    dv.t += dt/0.3; const k=Math.min(1,dv.t);
    dart.position.lerpVectors(dv.from, dv.to, k); dart.position.y += Math.sin(k*Math.PI)*0.08;
    if(k>=1){
      flying=false; const res=scoreAt(dv.to.x, dv.to.y-1.73); darts++; stuck.push(dart);
      if(MODE==='301'){ turn.push(res.p); const ns=score-res.p; if(ns<0||ns===1){ msg='BUST! '+res.l; score += turn.slice(0,-1).reduce((a,b)=>a+b,0); turn=[]; beep(150,0.3,'sawtooth'); } else { score=ns; msg=res.l; beep(res.p>=40?990:600,0.1,'triangle'); if(score===0){ state='over'; gameOver(Math.max(50, 1000-darts*20), 'Checkout in '+darts+' darts!'); } } if(turn.length>=3) turn=[]; }
      else { score+=res.p; left--; msg=res.l; beep(res.p>=40?990:600,0.1,'triangle'); if(left<=0){ state='over'; gameOver(score,'Score '+score+' from 12 darts'); } }
      msgT=1.2; if(stuck.length>=3){ setTimeout(()=>{ stuck.forEach(remove); stuck=[]; }, 700); }
      if(state==='play') dart=makeDart();
    }
  }
  camera.position.set(0,1.73,0.3); camera.lookAt(0,1.73,-2.37);
  if(!flying && state==='play'){ hud.strokeStyle='#22d3ee'; hud.lineWidth=1.5; const sx=W/2+aim.x/0.35*W*0.5, sy=H/2-aim.y/0.23*H*0.5; hud.beginPath(); hud.arc(sx,sy,7,0,Math.PI*2); hud.stroke(); }
  text(MODE==='301' ? 'Remaining '+score : 'Score '+score+'   Darts left '+left, 16, 32, 22);
  if(MODE==='301') text('Darts thrown '+darts, W-16, 32, 18, '#fff', 'right');
  msgT-=dt; if(msgT>0) text(msg, W/2, 80, 30, '#fde047', 'center');
  if(darts===0 && state==='play') text('Aim with the mouse or arrows · click or SPACE to throw', W/2, H-20, 15, '#e7e5e4', 'center');
  if(state==='over') overlay(MODE==='301'?'GAME SHOT! 🎯':'ROUND OVER','Press SPACE or tap to play again','#fde047');
}`,
});
GV(
  'darts3d',
  'darts3d',
  'Darts 301 (3D)',
  '🎯',
  '3D',
  'A real dartboard with doubles, trebles and bulls. Start at 301 and count down to exactly zero — going below zero is a bust! Aim and click (or SPACE) to throw.',
);
GV(
  'darts3d',
  'darts3d-score',
  'Darts Score Attack (3D)',
  '🎯',
  '3D',
  'Score as many points as you can with 12 darts. Aim for treble 20 (60 points)!',
  { MODE: 'score' },
);
