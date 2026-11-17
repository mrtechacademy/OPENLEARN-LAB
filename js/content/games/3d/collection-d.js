/* ==================== GAME LAB — 3D GAMES (Three.js), part D ==================== */

GK('ski3d', {
  three: true,
  defaults: {
    MODE: [
      'slalom',
      'slalom = ski through the gates, downhill = speed and trees, night = slalom in the dark, jumps = big air tricks',
    ],
    GATES: [18, 'number of gates'],
    TREES: [260, 'trees on the mountain'],
  },
  body: `
const NIGHT = MODE==='night';
scene.background = new THREE.Color(NIGHT ? '#020617' : '#dbeafe'); scene.fog = new THREE.Fog(scene.background, 25, NIGHT ? 60 : 140);
lights(NIGHT ? '#334155' : '#ffffff', '#94a3b8');
const LEN = GATES*26 + 60;
const snow = new THREE.Mesh(new THREE.PlaneGeometry(120, LEN+80), mat('#f8fafc')); snow.rotation.x=-Math.PI/2; snow.position.z=-LEN/2; scene.add(snow);
const finish = box(16,0.1,1,'#ef4444',0,0.05,-LEN); box(0.3,3,0.3,'#ef4444',-8,1.5,-LEN); box(0.3,3,0.3,'#ef4444',8,1.5,-LEN); box(16.3,0.6,0.3,'#ef4444',0,3,-LEN);
const treeGeo = new THREE.ConeGeometry(1.2,3.4,7), trees = new THREE.InstancedMesh(treeGeo, mat('#166534'), TREES), treePos = [];
const o3 = new THREE.Object3D();
for(let i=0;i<TREES;i++){ let x, z; do{ z=-rand(20,LEN); x = MODE==='downhill' ? rand(-30,30) : pick([-1,1])*rand(9,40); } while(MODE==='downhill' && Math.abs(x)<3 && z>-40); treePos.push([x,z]); o3.position.set(x,1.7,z); o3.updateMatrix(); trees.setMatrixAt(i,o3.matrix); }
scene.add(trees);
const gates=[]; if(MODE!=='downhill') for(let i=0;i<GATES;i++){ const z=-(30+i*26), cx = (MODE==='jumps'?0:(i%2?3.5:-3.5)), col = i%2?'#2563eb':'#dc2626', w = MODE==='jumps'?6:4.2;
  gates.push({z,cx,w,passed:false}); cyl(0.07,0.07,2,col,cx-w/2,1,z); cyl(0.07,0.07,2,col,cx+w/2,1,z); box(w,0.4,0.03,col,cx,1.8,z);
  if(NIGHT && i%2===0){ const L=new THREE.PointLight('#fde68a',1.3,22); L.position.set(cx,4,z); scene.add(L); } }
const ramps=[]; if(MODE==='jumps') gates.forEach((g,i)=>{ if(i%2===0){ const r=new THREE.Mesh(new THREE.BoxGeometry(5,0.1,4), mat('#bfdbfe')); r.position.set(g.cx,0.6,g.z+8); r.rotation.x=0.32; scene.add(r); ramps.push({z:g.z+8,x:g.cx}); } });
const sk = new THREE.Group(); scene.add(sk);
const body = new THREE.Mesh(new THREE.CylinderGeometry(0.25,0.32,1.1,10), mat('#f43f5e')); body.position.y=1; sk.add(body);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.22,12,10), mat('#fde68a')); head.position.y=1.75; sk.add(head);
const helm = new THREE.Mesh(new THREE.SphereGeometry(0.24,12,10,0,Math.PI*2,0,Math.PI/2), mat('#1d4ed8')); helm.position.y=1.8; sk.add(helm);
[-0.18,0.18].forEach(x=>{ const s=box(0.12,0.05,1.8,'#facc15'); scene.remove(s); s.position.set(x,0.05,0); sk.add(s); });
if(NIGHT){ const hl=new THREE.SpotLight('#fffbeb',2.5,40,0.6,0.5); hl.position.set(0,2,0); const tg=new THREE.Object3D(); tg.position.set(0,0,-12); sk.add(hl); sk.add(tg); hl.target=tg; }
let x, z, y, vy, speed, head2, time, pen, state, stun, tricks, air, spin;
function start(){ x=0; z=0; y=0; vy=0; speed=0; head2=0; time=0; pen=0; state='ready'; stun=0; tricks=0; air=false; spin=0; gates.forEach(g=>g.passed=false); newRound(); }
start();
function onKey(k){ if(state==='done'){ if(isStart(k)) start(); return; } if(state==='ready') state='ski'; }
function update(dt){
  if(state==='ski'){
    time += dt; stun -= dt;
    let steer=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0); if(mouseDown) steer=clamp(-(mouseX-W/2)/(W/4),-1,1);
    if(!air) head2 = clamp(head2 + steer*2.4*dt - head2*1.2*dt, -1.1, 1.1);
    const brake = keys.ArrowDown ? 1 : 0;
    const accel = (MODE==='downhill'?16:12)*Math.cos(head2) - speed*0.18 - brake*14 - Math.abs(head2)*4;
    if(stun<=0 && !air) speed = clamp(speed + accel*dt, 0, MODE==='downhill'?42:30);
    x += -Math.sin(head2)*speed*dt; z += -Math.cos(head2)*speed*dt; x = clamp(x,-38,38);
    if(air){ vy -= 22*dt; y += vy*dt; if(steer) { spin += steer*7*dt; } if(y<=0){ y=0; air=false; const full=Math.round(Math.abs(spin)/(Math.PI*2)); if(full>0 && Math.abs(Math.abs(spin)-full*Math.PI*2)<1.0){ tricks += full*100; log(full+' spin! +'+full*100); beep(990,0.2,'triangle'); } else if(Math.abs(spin)>0.6){ stun=0.8; speed*=0.4; log('Wobbly landing!'); beep(150,0.2); } spin=0; } }
    ramps.forEach(r=>{ if(!air && Math.abs(z-r.z)<2 && Math.abs(x-r.x)<2.5 && speed>8){ air=true; vy=Math.min(14, speed*0.5); beep(600,0.1,'triangle'); } });
    gates.forEach(g=>{ if(!g.passed && z<g.z){ g.passed=true; const ok=Math.abs(x-g.cx)<g.w/2; if(!ok){ pen += 3; beep(180,0.2,'sawtooth'); log('Missed a gate: +3 s'); } else beep(700,0.04); } });
    if(!air && stun<=0) for(const [tx,tz] of treePos){ if(Math.abs(tz-z)<1 && Math.abs(tx-x)<1.1){ stun=1.2; speed=0; pen+=2; beep(90,0.4,'sawtooth'); log('Crashed into a tree: +2 s'); break; } }
    if(z <= -LEN){ state='done'; const total=time+pen; gameOver(Math.max(10, Math.round(3000 - total*30 + tricks)), 'Finished in '+total.toFixed(2)+' s'+(tricks?' with '+tricks+' trick points':'')); beep(990,0.4,'triangle'); }
  }
  sk.position.set(x,y,z); sk.rotation.y = head2 + spin; sk.rotation.z = stun>0 ? 1.2 : -head2*0.4;
  camera.position.lerp(new THREE.Vector3(x+Math.sin(head2)*7, y+4.5, z+Math.cos(head2)*7), Math.min(1,dt*5)); camera.lookAt(x-Math.sin(head2)*6, y+0.5, z-Math.cos(head2)*6);
  text('⏱ '+(time+pen).toFixed(1)+' s'+(pen?'  (+'+pen+' penalty)':''), 16, 32, 22, NIGHT?'#fff':'#0f172a'); text(Math.round(speed*3.6)+' km/h', W-16, 32, 22, NIGHT?'#fff':'#0f172a', 'right');
  if(MODE!=='downhill') text('Gate '+gates.filter(g=>g.passed).length+'/'+gates.length, 16, 60, 16, NIGHT?'#cbd5e1':'#334155');
  if(tricks) text('Tricks '+tricks, W-16, 60, 16, '#f59e0b', 'right');
  if(state==='ready') overlay(MODE==='downhill'?'DOWNHILL':MODE==='jumps'?'BIG AIR':'SLALOM','← → steer · ↓ brake'+(MODE==='jumps'?' · steer in the air to spin':'')+' — press any key to start','#fde047');
  if(state==='done') overlay('FINISH! ⛷️',(time+pen).toFixed(2)+' s — press SPACE or tap','#86efac');
}`,
});
GV(
  'ski3d',
  'ski3d',
  'Slalom Skiing 3D',
  '⛷️',
  '3D',
  'Race down a snowy mountain through red and blue gates. ← → to carve, ↓ to brake. Missing a gate costs 3 seconds; trees cost 2!',
);
GV(
  'ski3d',
  'ski3d-downhill',
  'Downhill Racer 3D',
  '🏔️',
  '3D',
  "No gates — just raw speed through a forest. Don't hit the trees!",
  { MODE: 'downhill', TREES: 340 },
);
GV(
  'ski3d',
  'ski3d-night',
  'Night Slalom 3D',
  '🔦',
  '3D',
  'Slalom at night with a headlamp and lamps by the gates.',
  { MODE: 'night' },
);
GV(
  'ski3d',
  'ski3d-jumps',
  'Big Air Skiing 3D',
  '🎿',
  '3D',
  'Launch off ramps and steer in the air to spin. Land a full spin for trick points!',
  { MODE: 'jumps', GATES: 12 },
);

GK('boat3d', {
  three: true,
  defaults: {
    MODE: [
      'dash',
      'dash = collect buoys, river = rapids between the banks, race = beat the clock through the gates',
    ],
    SPEED: [16, 'boat speed'],
  },
  body: `
scene.background = new THREE.Color(MODE==='river' ? '#a7f3d0' : '#7dd3fc'); scene.fog = new THREE.Fog(scene.background, 30, 120); lights();
const water = new THREE.Mesh(new THREE.PlaneGeometry(80,240,24,72), mat('#0ea5e9',{flatShading:true,roughness:0.3,metalness:0.1})); water.rotation.x=-Math.PI/2; water.position.z=-100; scene.add(water);
const wp = water.geometry.attributes.position, base = Float32Array.from(wp.array);
const boat = new THREE.Group(); scene.add(boat);
const hull = new THREE.Mesh(new THREE.BoxGeometry(1.4,0.5,3), mat('#f8fafc')); hull.position.y=0.25; boat.add(hull);
const bow = new THREE.Mesh(new THREE.ConeGeometry(0.7,1.2,4), mat('#f8fafc')); bow.rotation.x=-Math.PI/2; bow.rotation.y=Math.PI/4; bow.position.set(0,0.25,-2.1); bow.scale.set(1,1,0.5); boat.add(bow);
const cab = box(1,0.5,1,'#ef4444'); scene.remove(cab); cab.position.set(0,0.7,0.3); boat.add(cab);
let items, banks, bx, vx, dist2, score, lives, state, spawn, timeLeft, t=0, inv=0, wake=[];
function start(){ (items||[]).forEach(i=>remove(i.m)); (banks||[]).forEach(b=>{ remove(b.l); remove(b.r); }); items=[]; banks=[]; bx=0; vx=0; dist2=0; score=0; lives=3; state='ready'; spawn=0; timeLeft=30; inv=0; newRound(); }
start();
const riverX = d => Math.sin(d*0.02)*8 + Math.sin(d*0.007)*5;
const riverW = d => 11 + Math.sin(d*0.013)*3;
function onKey(k){ if(state==='over'){ if(isStart(k)) start(); return; } if(state==='ready') state='go'; }
function update(dt){
  t += dt; inv -= dt;
  for(let i=0;i<wp.count;i++){ const X=base[i*3], Y=base[i*3+1]; wp.setZ(i, Math.sin(X*0.4+t*2)*0.15 + Math.cos(Y*0.3+t*1.5)*0.15); } wp.needsUpdate=true; water.geometry.computeVertexNormals();
  if(state==='go'){
    const boost = keys.ArrowUp ? 1.45 : 1, sp = (SPEED + dist2*0.01)*boost, dz = sp*dt; dist2 += dz;
    let steer=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0); if(mouseDown) steer=clamp((mouseX-W/2)/(W/4),-1,1);
    vx += (steer*12 - vx)*Math.min(1,dt*3); bx = clamp(bx+vx*dt,-30,30);
    boat.rotation.z = -vx*0.03; boat.rotation.y = -vx*0.04; boat.position.y = Math.sin(t*3)*0.08;
    spawn -= dz;
    if(spawn<=0){ spawn = MODE==='race' ? 30 : rand(7,12); const z=-110, d=dist2+110;
      if(MODE==='race'){ const cx=rand(-10,10); const l=cyl(0.3,0.3,2,'#ef4444',cx-3,1,z), r=cyl(0.3,0.3,2,'#ef4444',cx+3,1,z); items.push({m:l,type:'post'},{m:r,type:'post'},{m:box(6,0.2,0.2,'#f8fafc',cx,1.9,z),type:'gate',cx}); }
      else { const cx = MODE==='river' ? riverX(d) : 0, hw = MODE==='river' ? riverW(d)/2-1 : 14;
        if(Math.random()<0.6){ const b=new THREE.Mesh(new THREE.SphereGeometry(0.5,12,8), mat('#facc15',{emissive:'#a16207',emissiveIntensity:0.4})); b.position.set(cx+rand(-hw,hw),0.4,z); scene.add(b); items.push({m:b,type:'buoy'}); }
        for(let i=0;i<(MODE==='river'?2:randInt(1,2));i++){ const r=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(0.9,1.6),0), mat('#57534e',{flatShading:true})); r.position.set(cx+rand(-hw,hw),0.3,z+rand(-3,3)); scene.add(r); items.push({m:r,type:'rock'}); } }
    }
    if(MODE==='river'){ while(!banks.length || banks[banks.length-1].z > -110){ const z = banks.length ? banks[banks.length-1].z-6 : 10, d = dist2 - z; const cx=riverX(d), hw=riverW(d)/2;
      banks.push({z, l:box(30,1.4,6.3,'#15803d',cx-hw-15,0.4,z), r:box(30,1.4,6.3,'#15803d',cx+hw+15,0.4,z), cx, hw}); } }
    items.forEach(it=>{ it.m.position.z += dz; if(it.type==='buoy') it.m.position.y = 0.4+Math.sin(t*3+it.m.position.x)*0.1; });
    banks.forEach(b=>{ b.z += dz; b.l.position.z=b.z; b.r.position.z=b.z; });
    items.forEach(it=>{ const dzz=Math.abs(it.m.position.z), dxx=Math.abs(it.m.position.x-bx);
      if(it.type==='buoy' && !it.got && dzz<1.6 && dxx<1.4){ it.got=true; remove(it.m); score+=50; beep(990,0.06,'triangle'); }
      if(it.type==='rock' && inv<=0 && dzz<1.8 && dxx<1.5){ lives--; inv=1.5; beep(90,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(score+Math.floor(dist2),'Shipwrecked!'); } }
      if(it.type==='gate' && !it.done && it.m.position.z>0){ it.done=true; if(Math.abs(bx-it.cx)<3){ timeLeft += 6; score+=100; beep(990,0.1,'triangle'); log('Gate! +6 seconds'); } else { beep(180,0.2,'sawtooth'); } } });
    if(MODE==='river'){ const b = banks.find(b=>Math.abs(b.z)<3.2); if(b && inv<=0 && Math.abs(bx-b.cx)>b.hw-0.8){ lives--; inv=1.5; bx += (b.cx-bx)*0.3; beep(90,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(score+Math.floor(dist2),'Crashed into the riverbank!'); } } }
    if(MODE==='race'){ timeLeft -= dt; if(timeLeft<=0){ state='over'; gameOver(score+Math.floor(dist2),'Time up!'); } }
    items = items.filter(it=>{ if(it.got) return false; if(it.m.position.z>10){ remove(it.m); return false; } return true; });
    banks = banks.filter(b=>{ if(b.z>16){ remove(b.l); remove(b.r); return false; } return true; });
    if(Math.random()<0.5){ const f=ball(0.18,'#f8fafc',bx+rand(-0.4,0.4),0.15,1.6); f.material.transparent=true; f.material.opacity=0.8; wake.push({m:f,life:0.8}); }
  }
  wake.forEach(w=>{ w.life-=dt; w.m.position.z += (state==='go'?SPEED*dt:0); w.m.scale.multiplyScalar(1+dt); w.m.material.opacity=Math.max(0,w.life); }); wake = wake.filter(w=>{ if(w.life<=0){ remove(w.m); return false; } return true; });
  boat.position.x = bx; boat.visible = inv<=0 || Math.floor(inv*10)%2===0;
  camera.position.set(bx*0.7, 4.5, 8); camera.lookAt(bx*0.8, 0.5, -8);
  text('Score '+(score+Math.floor(dist2)), 16, 32, 22); text('❤ '+lives+(MODE==='race'?'   ⏱ '+Math.max(0,Math.ceil(timeLeft)):''), W-16, 32, 22, '#fff', 'right');
  if(state==='ready') overlay(MODE==='river'?'RIVER RAPIDS':MODE==='race'?'GATE RACE':'SPEEDBOAT DASH','← → steer · ↑ boost'+(MODE==='race'?' · every gate adds 6 seconds':' · grab the yellow buoys, avoid rocks')+' — press any key','#fde047');
  if(state==='over') overlay('GAME OVER','Score '+(score+Math.floor(dist2))+' — press SPACE or tap');
}`,
});
GV(
  'boat3d',
  'boat3d',
  'Speedboat Dash 3D',
  '🚤',
  '3D',
  'Skim across rolling 3D waves. ← → steer, ↑ boost. Collect yellow buoys and dodge the rocks.',
);
GV(
  'boat3d',
  'boat3d-river',
  'River Rapids 3D',
  '🌊',
  '3D',
  'Steer down a winding river — the banks and rocks are close!',
  { MODE: 'river', SPEED: 14 },
);
GV(
  'boat3d',
  'boat3d-race',
  'Gate Race 3D',
  '🏁',
  '3D',
  'Race the clock: every gate you pass through adds 6 seconds.',
  { MODE: 'race', SPEED: 20 },
);

GK('arena3d', {
  three: true,
  defaults: {
    MODE: ['robots', 'robots, zombies, aliens or targets (target practice, no danger)'],
    HEALTH: [100, 'your health'],
    TIME: [60, 'seconds (target practice only)'],
  },
  body: `
const DARK = MODE==='zombies';
scene.background = new THREE.Color(DARK ? '#0a0a0a' : MODE==='aliens' ? '#1e1b4b' : '#cbd5e1'); scene.fog = new THREE.Fog(scene.background, 8, DARK ? 26 : 60);
lights(DARK ? '#57534e' : '#ffffff', '#334155');
const flashL = new THREE.PointLight('#fde68a',0,8); scene.add(flashL);
const A = 20;
const floor = new THREE.Mesh(new THREE.PlaneGeometry(A*2,A*2), mat(DARK ? '#292524' : MODE==='aliens' ? '#312e81' : '#64748b')); floor.rotation.x=-Math.PI/2; scene.add(floor);
const grid = new THREE.GridHelper(A*2, 20, '#475569', '#475569'); grid.position.y=0.01; scene.add(grid);
const solids = [[0,-A,A*2,1],[0,A,A*2,1],[-A,0,1,A*2],[A,0,1,A*2]];
solids.forEach(([x,z,w,d])=>box(w,4,d,DARK?'#44403c':'#94a3b8',x,2,z));
for(let i=0;i<10;i++){ const x=rand(-15,15), z=rand(-15,15); if(Math.hypot(x,z)<5) continue; const s=rand(1.5,2.5); box(s,s,s,'#a16207',x,s/2,z); solids.push([x,z,s,s]); }
const gun = new THREE.Group(); camera.add(gun); scene.add(camera);
const barrel = new THREE.Mesh(new THREE.BoxGeometry(0.08,0.08,0.6), mat('#1f2937',{metalness:0.6})); barrel.position.set(0.25,-0.22,-0.5); gun.add(barrel);
const ray = new THREE.Raycaster();
let px, pz, yaw, hp, score, state, wave, foes, cool, kick, t, hits, shots, timeLeft;
const blocked = (x,z,r) => solids.some(([sx,sz,w,d])=>Math.abs(x-sx)<w/2+r && Math.abs(z-sz)<d/2+r);
function makeFoe(){
  let x,z; do{ const a=rand(0,Math.PI*2); x=Math.cos(a)*rand(14,18); z=Math.sin(a)*rand(14,18); } while(blocked(x,z,1) || Math.hypot(x-px,z-pz)<9);
  const g=new THREE.Group();
  if(MODE==='robots'){ const b=new THREE.Mesh(new THREE.BoxGeometry(1,1.4,0.7),mat('#64748b',{metalness:0.6})); b.position.y=1.2; g.add(b); const h=new THREE.Mesh(new THREE.BoxGeometry(0.6,0.5,0.5),mat('#94a3b8',{metalness:0.6})); h.position.y=2.15; g.add(h); const e=new THREE.Mesh(new THREE.BoxGeometry(0.4,0.1,0.05),mat('#ef4444',{emissive:'#ef4444'})); e.position.set(0,2.2,-0.26); g.add(e); [-0.3,0.3].forEach(xx=>{ const l=new THREE.Mesh(new THREE.BoxGeometry(0.25,0.6,0.25),mat('#475569')); l.position.set(xx,0.3,0); g.add(l); }); }
  else if(MODE==='zombies'){ const b=new THREE.Mesh(new THREE.BoxGeometry(0.8,1.2,0.5),mat('#3f6212')); b.position.y=1.1; g.add(b); const h=new THREE.Mesh(new THREE.BoxGeometry(0.5,0.5,0.5),mat('#84cc16')); h.position.y=1.95; g.add(h); const arm=new THREE.Mesh(new THREE.BoxGeometry(0.9,0.18,0.18),mat('#84cc16')); arm.position.set(0,1.45,-0.45); arm.rotation.y=Math.PI/2; g.add(arm); }
  else if(MODE==='aliens'){ const b=new THREE.Mesh(new THREE.SphereGeometry(0.6,16,12),mat('#a3e635',{emissive:'#365314'})); g.add(b); const ring=new THREE.Mesh(new THREE.TorusGeometry(0.85,0.08,8,24),mat('#d9f99d')); ring.rotation.x=Math.PI/2; g.add(ring); }
  else { const tg=new THREE.Mesh(new THREE.CylinderGeometry(0.6,0.6,0.1,24),mat('#ef4444')); tg.rotation.x=Math.PI/2; tg.position.y=1.6; g.add(tg); const c=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.12,24),mat('#f8fafc')); c.rotation.x=Math.PI/2; c.position.y=1.6; g.add(c); const p=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.6,6),mat('#78350f')); p.position.y=0.8; g.add(p); }
  g.position.set(x, MODE==='aliens'?2:0, z); scene.add(g);
  foes.push({m:g, hp: MODE==='robots'?3:MODE==='zombies'?2:1, sp: MODE==='robots'?2.2:MODE==='zombies'?1.4:MODE==='aliens'?3.4:0, hit:0, cool:0, mv: MODE==='targets' && Math.random()<0.5 ? rand(1,2.5) : 0, ph:rand(0,6)});
}
function startWave(){ const n = MODE==='targets' ? 6 : 2 + wave*2; for(let i=0;i<n;i++) makeFoe(); }
function start(){ (foes||[]).forEach(f=>remove(f.m)); foes=[]; px=0; pz=0; yaw=0; hp=HEALTH; score=0; state='play'; wave=1; cool=0; kick=0; t=0; hits=0; shots=0; timeLeft=TIME; startWave(); newRound(); }
start();
function shoot(){
  if(state!=='play' || cool>0) return; cool=0.22; kick=1; shots++; beep(140,0.08,'sawtooth',0.06); flashL.intensity=2.5;
  ray.setFromCamera(new THREE.Vector2(0,0), camera);
  const hitsList = ray.intersectObjects(foes.map(f=>f.m), true);
  if(hitsList.length){ let o=hitsList[0].object; while(o.parent && !foes.some(f=>f.m===o)) o=o.parent; const f=foes.find(f=>f.m===o);
    if(f){ f.hp--; f.hit=0.12; hits++; if(f.hp<=0){ f.dead=true; score += MODE==='robots'?30:MODE==='zombies'?20:MODE==='aliens'?25:10; beep(500,0.12,'triangle'); } else beep(300,0.05); } }
}
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' ') shoot(); }
function onClick(){ if(state==='play') shoot(); }
function update(dt){
  t += dt; cool -= dt; kick = Math.max(0,kick-dt*8); flashL.intensity = Math.max(0, flashL.intensity-dt*20);
  if(state==='play'){
    yaw += ((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*2.4*dt;
    if(mouseDown){ yaw -= (mouseX-W/2)/W*3*dt; }
    const fw=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0);
    if(fw){ const nx=px-Math.sin(yaw)*fw*6*dt, nz=pz-Math.cos(yaw)*fw*6*dt; if(!blocked(nx,pz,0.5)) px=nx; if(!blocked(px,nz,0.5)) pz=nz; }
    if(keys[' '] || mouseDown) shoot();
    foes.forEach(f=>{
      f.hit -= dt; f.cool -= dt;
      f.m.children.forEach(c=>{ if(c.material && c.material.emissive) c.material.emissiveIntensity = f.hit>0 ? 1 : 0.4; });
      const dx=px-f.m.position.x, dz=pz-f.m.position.z, d=Math.hypot(dx,dz);
      if(MODE==='targets'){ if(f.mv) f.m.position.x += Math.sin(t*f.mv+f.ph)*3*dt; f.m.lookAt(px,f.m.position.y,pz); return; }
      f.m.lookAt(px, f.m.position.y, pz);
      if(MODE==='aliens') f.m.position.y = 2 + Math.sin(t*3+f.ph)*0.8;
      if(d>1.4){ const nx=f.m.position.x+dx/d*f.sp*dt, nz=f.m.position.z+dz/d*f.sp*dt; if(!blocked(nx,f.m.position.z,0.5)) f.m.position.x=nx; else f.m.position.z += f.sp*dt*(f.ph>3?1:-1); if(!blocked(f.m.position.x,nz,0.5)) f.m.position.z=nz; else f.m.position.x += f.sp*dt*(f.ph>3?1:-1); }
      else if(f.cool<=0){ f.cool=1; hp -= MODE==='robots'?12:MODE==='zombies'?9:10; beep(90,0.25,'sawtooth'); if(hp<=0){ state='over'; gameOver(score,'You survived '+(wave-1)+' waves'); } }
    });
    foes = foes.filter(f=>{ if(f.dead){ remove(f.m); return false; } return true; });
    if(MODE==='targets'){ timeLeft -= dt; if(foes.length<6) makeFoe(); if(timeLeft<=0){ state='over'; gameOver(score+Math.round(hits/Math.max(1,shots)*100), 'Hits '+hits+' · accuracy '+Math.round(hits/Math.max(1,shots)*100)+'%'); } }
    else if(!foes.length){ wave++; hp=Math.min(HEALTH,hp+20); score+=wave*20; log('Wave '+wave+'! +20 health'); startWave(); }
  }
  camera.position.set(px,1.6,pz); camera.rotation.set(0,yaw,0,'YXZ'); barrel.position.z = -0.5+kick*0.1; flashL.position.set(px,1.6,pz);
  hud.strokeStyle='#f8fafc'; hud.lineWidth=2; hud.beginPath(); hud.moveTo(W/2-12,H/2); hud.lineTo(W/2-4,H/2); hud.moveTo(W/2+4,H/2); hud.lineTo(W/2+12,H/2); hud.moveTo(W/2,H/2-12); hud.lineTo(W/2,H/2-4); hud.moveTo(W/2,H/2+4); hud.lineTo(W/2,H/2+12); hud.stroke();
  text('Score '+score, 16, 32, 22);
  if(MODE==='targets') text('⏱ '+Math.max(0,Math.ceil(timeLeft))+'   Hits '+hits+'/'+shots, W-16, 32, 20, '#fff', 'right');
  else { text('Wave '+wave+'   Left '+foes.length, W-16, 32, 20, '#fff', 'right'); hud.fillStyle='#1f2937'; hud.fillRect(16,H-30,200,14); hud.fillStyle=hp>40?'#22c55e':'#ef4444'; hud.fillRect(16,H-30,200*Math.max(0,hp)/HEALTH,14); text('Health', 222, H-18, 13); }
  if(t<4 && state==='play') text('↑↓ walk · ← → turn (or hold and drag) · SPACE or click to fire', W/2, H-50, 15, '#f8fafc', 'center');
  if(state==='over') overlay(MODE==='targets'?'TIME!':'GAME OVER','Score '+score+' — press SPACE or tap', MODE==='targets'?'#fde047':'#f87171');
}`,
});
GV(
  'arena3d',
  'arena3d',
  'Robot Arena 3D',
  '🤖',
  '3D',
  'A first-person arena battle against waves of robots. ↑↓ walk, ← → turn, SPACE or click to fire. Use the crates as cover — robots take three hits.',
);
GV(
  'arena3d',
  'arena3d-zombies',
  'Zombie Night 3D',
  '🧟',
  '3D',
  'Survive waves of slow but hungry zombies in the dark.',
  { MODE: 'zombies' },
);
GV(
  'arena3d',
  'arena3d-aliens',
  'Alien Invasion 3D',
  '👽',
  '3D',
  'Fast, floating aliens swoop around the arena.',
  { MODE: 'aliens', HEALTH: 120 },
);
GV(
  'arena3d',
  'arena3d-targets',
  'Target Range 3D',
  '🎯',
  '3D',
  'Safe target practice: hit as many targets as you can in 60 seconds. Accuracy counts!',
  { MODE: 'targets' },
);

GK('platform3d', {
  three: true,
  defaults: {
    THEME: ['meadow', 'meadow, desert, ice or lava'],
    LEVELS: [4, 'levels to finish'],
    LIVES: [5, 'lives'],
    MOVING: [0.15, 'share of moving platforms'],
  },
  body: `
const TH = {meadow:{sky:'#bae6fd',top:'#4ade80',side:'#92400e',grip:1},desert:{sky:'#fde68a',top:'#fcd34d',side:'#b45309',grip:1},ice:{sky:'#e0f2fe',top:'#e0f2fe',side:'#7dd3fc',grip:0.25},lava:{sky:'#450a0a',top:'#57534e',side:'#292524',grip:1}}[THEME] || {sky:'#bae6fd',top:'#4ade80',side:'#92400e',grip:1};
scene.background = new THREE.Color(TH.sky); scene.fog = new THREE.Fog(TH.sky, 25, 70); lights();
if(THEME==='lava'){ const lv=new THREE.Mesh(new THREE.PlaneGeometry(300,300), mat('#ea580c',{emissive:'#c2410c',emissiveIntensity:0.6})); lv.rotation.x=-Math.PI/2; lv.position.y=-8; scene.add(lv); }
const hero = new THREE.Group(); scene.add(hero);
const hbody = new THREE.Mesh(THREE.CapsuleGeometry ? new THREE.CapsuleGeometry(0.35,0.5,4,10) : new THREE.CylinderGeometry(0.35,0.35,1.2,12), mat('#2563eb')); hbody.position.y=0.65; hero.add(hbody);
const eyes = box(0.4,0.12,0.05,'#f8fafc'); scene.remove(eyes); eyes.position.set(0,0.95,-0.34); hero.add(eyes);
let plats, coins, goal, lvl, p, v, ground, lives, score, state, check, t=0, coinsGot;
function build(){
  (plats||[]).forEach(q=>remove(q.m)); (coins||[]).forEach(c=>remove(c.m)); remove(goal);
  plats=[]; coins=[];
  let x=0, y=0, z=0;
  const add=(x,y,z,w,d,mv)=>{ const m=box(w,1,d,TH.top,x,y-0.5,z); const s=box(w*0.98,2,d*0.98,TH.side,x,y-2,z); m.add(s); s.position.set(0,-1.5,0); scene.add(m); plats.push({m,x,y,z,w,d,mv,ph:rand(0,6),ox:x}); };
  add(0,0,0,4,4,0);
  const n = 10 + lvl*4;
  for(let i=1;i<=n;i++){
    z -= rand(3.2, 4.6); x += rand(-2.6,2.6); y += rand(-0.8, 1.0); y = Math.max(-2, y);
    const w = rand(1.8,3), mv = i>2 && Math.random()<MOVING ? rand(1,2) : 0;
    add(x,y,z,w,w,mv);
    if(Math.random()<0.6){ const c=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.08,18), mat('#facc15',{emissive:'#a16207',emissiveIntensity:0.5,metalness:0.6})); c.rotation.x=Math.PI/2; c.position.set(x,y+0.8,z); scene.add(c); coins.push({m:c,pi:plats.length-1}); }
  }
  z -= 4; add(x,y,z,4,4,0);
  goal = new THREE.Mesh(new THREE.TorusGeometry(0.7,0.15,10,24), mat('#f472b6',{emissive:'#db2777',emissiveIntensity:0.8})); goal.position.set(x,y+1.2,z); scene.add(goal);
  check = {x:0,y:0.01,z:0}; respawn();
}
function respawn(){ p = new THREE.Vector3(check.x, check.y+0.05, check.z); v = new THREE.Vector3(); ground=null; }
function start(){ lvl=0; lives=LIVES; score=0; state='play'; coinsGot=0; build(); newRound(); }
start();
let jumpBuf=0, coyote=0;
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' '||k==='tap') jumpBuf=0.15; }
function update(dt){
  t += dt;
  plats.forEach(q=>{ if(q.mv){ const nx=q.ox+Math.sin(t*q.mv+q.ph)*2.5; q.dx=nx-q.x; q.x=nx; q.m.position.x=nx; } else q.dx=0; });
  if(state==='play'){
    let ix=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), iz=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(mouseDown && mouseY<H*0.8){ ix=clamp((mouseX-W/2)/(W/4),-1,1); iz=clamp((mouseY-H/2)/(H/4),-1,1); }
    const want = new THREE.Vector3(ix,0,iz); if(want.length()>1) want.normalize(); want.multiplyScalar(6);
    const g = ground ? TH.grip : 0.35;
    v.x += (want.x - v.x)*Math.min(1,dt*8*g); v.z += (want.z - v.z)*Math.min(1,dt*8*g);
    if(ix||iz) hero.rotation.y = Math.atan2(-want.x,-want.z);
    v.y -= 22*dt;
    coyote = ground ? 0.1 : coyote-dt; jumpBuf -= dt;
    if(jumpBuf>0 && coyote>0){ v.y=8.2; jumpBuf=0; coyote=0; beep(520,0.05,'triangle'); }
    if(ground && ground.dx) p.x += ground.dx;
    const prevY = p.y;
    p.addScaledVector(v, dt);
    ground=null;
    for(const q of plats){ if(Math.abs(p.x-q.x)<q.w/2+0.2 && Math.abs(p.z-q.z)<q.d/2+0.2 && v.y<=0 && prevY>=q.y-0.05 && p.y<=q.y){ p.y=q.y; v.y=0; ground=q; break; } }
    if(ground && ground===plats[plats.length-1] || ground && plats.indexOf(ground)%5===0) check={x:ground.x,y:ground.y,z:ground.z};
    coins.forEach(c=>{ c.m.rotation.z += dt*3; if(!c.got && c.m.position.distanceTo(p.clone().add(new THREE.Vector3(0,0.7,0)))<0.8){ c.got=true; remove(c.m); score+=20; coinsGot++; beep(990,0.05,'triangle'); } });
    goal.rotation.y += dt*2;
    if(goal.position.distanceTo(p.clone().add(new THREE.Vector3(0,0.7,0)))<1.1){ score+=200; lvl++; beep(1200,0.4,'triangle'); if(lvl>=LEVELS){ state='won'; gameOver(score+lives*50,'Every level complete!'); } else { log('Level '+(lvl+1)); build(); } }
    if(p.y < -9){ lives--; beep(130,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } else respawn(); }
  }
  hero.position.copy(p); hbody.scale.y = ground ? 1 : 1.08;
  camera.position.lerp(new THREE.Vector3(p.x, p.y+6, p.z+8), Math.min(1,dt*4)); camera.lookAt(p.x, p.y+0.5, p.z-3);
  text('Level '+(lvl+1)+'/'+LEVELS+'   🪙 '+coinsGot+'   Score '+score, 16, 32, 20, THEME==='lava'?'#fff':'#0f172a'); text('❤ '+lives, W-16, 32, 22, '#ef4444', 'right');
  if(t<5 && state==='play') text('Arrow keys move · SPACE jump · reach the pink ring', W/2, H-22, 15, THEME==='lava'?'#fff':'#0f172a', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
  if(state==='won') overlay('ADVENTURE COMPLETE! 🏆','Score '+score+' — press SPACE or tap','#86efac');
}`,
});
GV(
  'platform3d',
  'platform3d',
  'Sky Islands 3D',
  '🏝️',
  '3D',
  'A real 3D platformer: run and jump across floating islands to the pink ring. Arrow keys move, SPACE jumps. Grab coins on the way!',
);
GV(
  'platform3d',
  'platform3d-desert',
  'Desert Mesas 3D',
  '🏜️',
  '3D',
  'Leap between sandy mesas under the desert sun.',
  { THEME: 'desert', MOVING: 0.25 },
);
GV(
  'platform3d',
  'platform3d-ice',
  'Ice Peaks 3D',
  '🧊',
  '3D',
  'Slippery ice platforms — you slide when you land!',
  { THEME: 'ice' },
);
GV(
  'platform3d',
  'platform3d-lava',
  'Lava Leap 3D',
  '🌋',
  '3D',
  'Hop over a sea of lava. Many platforms move.',
  { THEME: 'lava', MOVING: 0.35, LIVES: 7 },
);
GV(
  'platform3d',
  'platform3d-marathon',
  'Island Marathon 3D',
  '🏃',
  '3D',
  'Eight long levels for the patient climber.',
  { LEVELS: 8, LIVES: 9 },
);

GK('explorer3d', {
  three: true,
  defaults: {
    ROCKS: [90, 'asteroids in the field'],
    TIME: [75, 'seconds'],
    SPEED: [14, 'flying speed'],
  },
  body: `
scene.background = new THREE.Color('#020617'); lights('#c7d2fe','#020617');
const sg=new THREE.BufferGeometry(), sv=[]; for(let i=0;i<2000;i++){ const a=rand(0,Math.PI*2), b=rand(-1,1), r=rand(150,300); sv.push(Math.cos(a)*Math.sqrt(1-b*b)*r, b*r, Math.sin(a)*Math.sqrt(1-b*b)*r); } sg.setAttribute('position',new THREE.Float32BufferAttribute(sv,3)); scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:'#fff',size:0.8})));
const planet = new THREE.Mesh(new THREE.SphereGeometry(40,32,24), mat('#7c3aed',{emissive:'#2e1065'})); planet.position.set(-120,-30,-200); scene.add(planet);
const ship = new THREE.Group(); scene.add(ship);
const sb = new THREE.Mesh(new THREE.ConeGeometry(0.6,2.4,8), mat('#e2e8f0',{metalness:0.6})); sb.rotation.x=-Math.PI/2; ship.add(sb);
const sw = box(2.6,0.1,0.8,'#38bdf8'); scene.remove(sw); sw.position.z=0.5; ship.add(sw);
const flame = new THREE.Mesh(new THREE.ConeGeometry(0.3,1,8), new THREE.MeshBasicMaterial({color:'#f97316'})); flame.rotation.x=Math.PI/2; flame.position.z=1.6; ship.add(flame);
const R = 60;
let rocks, crystals, yaw, pitch, score, hp, time, state, inv;
function rnd(){ return new THREE.Vector3(rand(-R,R),rand(-R/2,R/2),rand(-R,R)); }
function start(){ (rocks||[]).forEach(r=>remove(r.m)); (crystals||[]).forEach(c=>remove(c)); rocks=[]; crystals=[];
  for(let i=0;i<ROCKS;i++){ const s=rand(1.2,4), m=new THREE.Mesh(new THREE.DodecahedronGeometry(s,0), mat('#78716c',{flatShading:true})); let p; do{ p=rnd(); } while(p.length()<10); m.position.copy(p); scene.add(m); rocks.push({m,s,spin:new THREE.Vector3(rand(-1,1),rand(-1,1),rand(-1,1))}); }
  for(let i=0;i<12;i++) addCrystal();
  ship.position.set(0,0,0); yaw=0; pitch=0; score=0; hp=3; time=TIME; state='play'; inv=1; newRound(); }
function addCrystal(){ const c=new THREE.Mesh(new THREE.OctahedronGeometry(0.8), mat('#22d3ee',{emissive:'#0891b2',emissiveIntensity:0.9})); let p; do{ p=rnd(); } while(rocks.some(r=>r.m.position.distanceTo(p)<r.s+2)); c.position.copy(p); scene.add(c); crystals.push(c); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  inv -= dt;
  rocks.forEach(r=>{ r.m.rotation.x+=r.spin.x*dt*0.3; r.m.rotation.y+=r.spin.y*dt*0.3; });
  crystals.forEach(c=>c.rotation.y+=dt*2);
  if(state==='play'){
    time -= dt; if(time<=0){ state='over'; gameOver(score,'Time up! '+score/10+' crystals'); }
    let ix=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0), iy=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0);
    if(mouseDown){ ix=clamp(-(mouseX-W/2)/(W/3),-1,1); iy=clamp(-(mouseY-H/2)/(H/3),-1,1); }
    yaw += ix*1.6*dt; pitch = clamp(pitch + iy*1.3*dt, -1.2, 1.2);
    ship.rotation.set(pitch, yaw, -ix*0.5, 'YXZ');
    const fwd = new THREE.Vector3(0,0,-1).applyEuler(new THREE.Euler(pitch,yaw,0,'YXZ'));
    const boost = keys[' '] ? 1.8 : 1;
    ship.position.addScaledVector(fwd, SPEED*boost*dt);
    ['x','y','z'].forEach(a=>{ const lim = a==='y'?R/2:R; if(ship.position[a]>lim) ship.position[a]-=lim*2; if(ship.position[a]<-lim) ship.position[a]+=lim*2; });
    flame.scale.setScalar(boost>1?1.6:1);
    crystals.forEach(c=>{ if(!c.got && c.position.distanceTo(ship.position)<2){ c.got=true; remove(c); score+=10; time+=2; beep(990,0.08,'triangle'); } });
    crystals = crystals.filter(c=>!c.got); while(crystals.length<12) addCrystal();
    if(inv<=0) rocks.forEach(r=>{ if(r.m.position.distanceTo(ship.position)<r.s+0.8){ hp--; inv=1.5; beep(80,0.5,'sawtooth'); const away=ship.position.clone().sub(r.m.position).normalize(); ship.position.addScaledVector(away,3); if(hp<=0){ state='over'; gameOver(score,'Your ship broke apart!'); } } });
    const camT = ship.position.clone().addScaledVector(fwd,-7).add(new THREE.Vector3(0,2.2,0));
    camera.position.lerp(camT, Math.min(1,dt*6)); camera.lookAt(ship.position.clone().addScaledVector(fwd,6));
  }
  ship.visible = inv<=0 || Math.floor(inv*10)%2===0;
  const near = crystals.reduce((a,c)=>c.position.distanceTo(ship.position)<a.position.distanceTo(ship.position)?c:a, crystals[0]);
  if(near){ const sp = near.position.clone().project(camera); if(sp.z<1){ const sx=(sp.x+1)/2*W, sy=(1-sp.y)/2*H; hud.strokeStyle='#22d3ee'; hud.lineWidth=2; hud.strokeRect(clamp(sx,10,W-10)-10,clamp(sy,10,H-10)-10,20,20); } }
  text('💎 '+score/10+'   ⏱ '+Math.max(0,Math.ceil(time)), 16, 32, 22); text('❤ '+'♥'.repeat(Math.max(0,hp)), W-16, 32, 22, '#f87171', 'right');
  if(state==='play' && time>TIME-4) text('Arrow keys (or drag) to steer · SPACE boost · each crystal adds 2 seconds', W/2, H-22, 15, '#e0e7ff', 'center');
  if(state==='over') overlay('MISSION OVER','Crystals '+score/10+' — press SPACE or tap');
}`,
});
GV(
  'explorer3d',
  'explorer3d',
  'Crystal Hunter 3D',
  '💎',
  '3D',
  'Fly freely through a 3D asteroid field and collect glowing crystals. Arrow keys (or drag) steer up, down, left and right; SPACE boosts. Each crystal adds 2 seconds.',
);
GV(
  'explorer3d',
  'explorer3d-dense',
  'Asteroid Maze 3D',
  '🪨',
  '3D',
  'A crowded field of asteroids — slow down and steer carefully.',
  { ROCKS: 170, SPEED: 11, TIME: 90 },
);

GK('invaders3d', {
  three: true,
  defaults: {
    ROWS: [4, 'rows of aliens'],
    COLS: [7, 'aliens per row'],
    SPEED: [1.2, 'march speed'],
    FIRE: [0.8, 'alien shots per second'],
  },
  body: `
scene.background = new THREE.Color('#020617'); lights('#a5b4fc','#020617');
const floor = new THREE.GridHelper(40, 40, '#4338ca', '#1e1b4b'); scene.add(floor);
const cannon = new THREE.Group(); scene.add(cannon);
const cb = new THREE.Mesh(new THREE.BoxGeometry(1.4,0.5,1), mat('#22d3ee',{metalness:0.5})); cb.position.y=0.25; cannon.add(cb);
const ct = new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.8,8), mat('#e2e8f0')); ct.rotation.x=Math.PI/2; ct.position.set(0,0.5,-0.6); cannon.add(ct);
const ufoGeo = new THREE.SphereGeometry(0.45,14,10);
let aliens, shots, bombs, dir, wave, score, lives, state, cool, inv;
function build(){ (aliens||[]).forEach(a=>remove(a.m)); aliens=[]; for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ const m=new THREE.Mesh(ufoGeo, mat(['#a3e635','#f472b6','#facc15','#38bdf8','#fb923c'][r%5],{emissive:'#111'})); m.scale.y=0.6; m.position.set(-COLS+c*2+1, 1, -22+r*2); scene.add(m); aliens.push({m,r}); } dir=1; }
function start(){ (shots||[]).forEach(s=>remove(s)); (bombs||[]).forEach(b=>remove(b)); shots=[]; bombs=[]; wave=1; score=0; lives=3; state='play'; cool=0; inv=0; cannon.position.set(0,0,0); build(); newRound(); }
start();
function fire(){ if(state!=='play' || cool>0 || shots.length>=3) return; cool=0.3; const s=ball(0.15,'#fde047',cannon.position.x,0.5,-1); shots.push(s); beep(900,0.04); }
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' '||k==='ArrowUp') fire(); }
function onClick(){ if(state==='play') fire(); }
function update(dt){
  cool -= dt; inv -= dt;
  if(state==='play'){
    let mx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0); cannon.position.x = clamp(cannon.position.x + mx*10*dt, -12, 12);
    if(mouseDown){ cannon.position.x += ((mouseX/W-0.5)*26 - cannon.position.x)*Math.min(1,dt*10); fire(); }
    if(keys[' ']) fire();
    const alive = aliens.filter(a=>!a.dead), sp = SPEED*(1+(wave-1)*0.3)*(1+(1-alive.length/(ROWS*COLS))*2);
    let edge=false; alive.forEach(a=>{ a.m.position.x += dir*sp*dt; a.m.rotation.y += dt*2; if(Math.abs(a.m.position.x)>12.5) edge=true; });
    if(edge){ dir*=-1; alive.forEach(a=>{ a.m.position.z += 1; a.m.position.x += dir*0.1; }); }
    if(alive.length && Math.random()<FIRE*dt*(1+wave*0.2)){ const a=pick(alive); bombs.push(ball(0.18,'#ef4444',a.m.position.x,1,a.m.position.z)); }
    shots.forEach(s=>{ s.position.z -= 24*dt; alive.forEach(a=>{ if(!a.dead && !s.done && s.position.distanceTo(a.m.position)<0.7){ a.dead=true; s.done=true; score += (ROWS-a.r)*10; beep(220,0.08,'sawtooth',0.05); remove(a.m); } }); if(s.position.z<-30) s.done=true; });
    bombs.forEach(b=>{ b.position.z += 9*dt; if(inv<=0 && Math.abs(b.position.z)<0.6 && Math.abs(b.position.x-cannon.position.x)<0.9){ b.done=true; lives--; inv=1.5; beep(90,0.5,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } } if(b.position.z>3) b.done=true; });
    shots = shots.filter(s=>{ if(s.done){ remove(s); return false; } return true; }); bombs = bombs.filter(b=>{ if(b.done){ remove(b); return false; } return true; });
    if(alive.some(a=>!a.dead && a.m.position.z>-1)){ state='over'; gameOver(score,'The aliens reached you!'); }
    if(!aliens.some(a=>!a.dead)){ wave++; build(); log('Wave '+wave); beep(990,0.3,'triangle'); }
  }
  cannon.visible = inv<=0 || Math.floor(inv*10)%2===0;
  camera.position.set(cannon.position.x*0.4, 7, 7); camera.lookAt(cannon.position.x*0.3, 0, -10);
  text('Score '+score+'   Wave '+wave, 16, 32, 20); text('❤ '+lives, W-16, 32, 22, '#fca5a5', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'invaders3d',
  'invaders3d',
  'Space Invaders 3D',
  '👾',
  '3D',
  'A 3D fleet of flying saucers marches towards you. ← → move the cannon, SPACE fires (up to 3 shots at once).',
);
GV(
  'invaders3d',
  'invaders3d-rush',
  'Invader Rush 3D',
  '🚨',
  '3D',
  'A bigger, faster fleet that fires constantly.',
  { ROWS: 5, COLS: 8, SPEED: 1.8, FIRE: 1.6 },
);

GK('blocks3d', {
  three: true,
  defaults: { DROP: [0.8, 'seconds per row at the start'], START_LEVEL: [1, 'starting level'] },
  body: `
scene.background = new THREE.Color('#0f172a'); lights();
const BW=10, BH=20;
const SHP={I:[[1,1,1,1]],O:[[1,1],[1,1]],T:[[0,1,0],[1,1,1]],S:[[0,1,1],[1,1,0]],Z:[[1,1,0],[0,1,1]],J:[[1,0,0],[1,1,1]],L:[[0,0,1],[1,1,1]]};
const COL={I:'#22d3ee',O:'#facc15',T:'#a855f7',S:'#22c55e',Z:'#ef4444',J:'#3b82f6',L:'#f97316'};
const well = box(BW+0.4,0.4,1.4,'#334155',BW/2-0.5,-0.7,0); box(0.3,BH,1.4,'#334155',-0.65,BH/2-0.5,0); box(0.3,BH,1.4,'#334155',BW-0.35,BH/2-0.5,0);
const back = box(BW,BH,0.1,'#1e293b',BW/2-0.5,BH/2-0.5,-0.6);
const cubeGeo = new THREE.BoxGeometry(0.94,0.94,0.94), mats = {}; Object.entries(COL).forEach(([k,c])=>mats[k]=mat(c,{roughness:0.4})); const ghostMat = new THREE.MeshBasicMaterial({color:'#64748b',transparent:true,opacity:0.3});
const pool = []; let used = 0;
function cube(x,y,m){ let c = pool[used]; if(!c){ c=new THREE.Mesh(cubeGeo,m); scene.add(c); pool.push(c); } c.material=m; c.visible=true; c.position.set(x,BH-1-y,0); used++; }
let grid, cur, next, bag, score, lines, level, state, acc;
const rot = m => m[0].map((_,i)=>m.map(r=>r[i]).reverse());
const fits = (m,x,y) => m.every((r,j)=>r.every((v,i)=>!v || (x+i>=0 && x+i<BW && y+j<BH && (y+j<0 || !grid[y+j][x+i]))));
function piece(){ if(!bag.length) bag=shuffle(Object.keys(SHP)); const k=bag.pop(); return {k,m:SHP[k].map(r=>r.slice()),x:3,y:0}; }
function lock(){ cur.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v && cur.y+j>=0) grid[cur.y+j][cur.x+i]=cur.k; })); let n=0; for(let y=BH-1;y>=0;y--) if(grid[y].every(c=>c)){ grid.splice(y,1); grid.unshift(Array(BW).fill(0)); n++; y++; }
  if(n){ lines+=n; score+=[0,100,300,500,800][n]*level; level=START_LEVEL+Math.floor(lines/10); beep(600+n*120,0.12,'triangle'); } else beep(180,0.03);
  cur=next; next=piece(); if(!fits(cur.m,cur.x,cur.y)){ state='over'; gameOver(score); } }
function start(){ grid=Array.from({length:BH},()=>Array(BW).fill(0)); bag=[]; cur=piece(); next=piece(); score=0; lines=0; level=START_LEVEL; state='play'; acc=0; newRound(); }
start();
const mv=(dx,dy)=>{ if(fits(cur.m,cur.x+dx,cur.y+dy)){ cur.x+=dx; cur.y+=dy; return true; } return false; };
function onKey(k){
  if(state==='over'){ if(isStart(k)) start(); return; }
  if(k==='ArrowLeft') mv(-1,0); if(k==='ArrowRight') mv(1,0); if(k==='ArrowDown'){ if(mv(0,1)) score++; }
  if(k==='ArrowUp'){ const m=rot(cur.m); for(const o of [0,-1,1,-2,2]) if(fits(m,cur.x+o,cur.y)){ cur.m=m; cur.x+=o; break; } }
  if(k===' '){ while(mv(0,1)) score+=2; lock(); acc=0; }
  if(k==='tap'){ if(mouseY>H*0.75){ while(mv(0,1)) score+=2; lock(); } else if(mouseX<W*0.35) mv(-1,0); else if(mouseX>W*0.65) mv(1,0); else onKey('ArrowUp'); }
}
function update(dt){
  if(state==='play'){ acc+=dt; if(acc>Math.max(0.05,DROP*Math.pow(0.85,level-1))){ acc=0; if(!mv(0,1)) lock(); } }
  used=0;
  grid.forEach((r,y)=>r.forEach((v,x)=>{ if(v) cube(x,y,mats[v]); }));
  if(state==='play'){ let gy=cur.y; while(fits(cur.m,cur.x,gy+1)) gy++; cur.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v) cube(cur.x+i,gy+j,ghostMat); })); cur.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v && cur.y+j>=0) cube(cur.x+i,cur.y+j,mats[cur.k]); })); }
  next.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v){ cube(BW+2+i, 2+j, mats[next.k]); } }));
  for(let i=used;i<pool.length;i++) pool[i].visible=false;
  camera.position.set(BW/2+3, BH/2+1, 21); camera.lookAt(BW/2, BH/2-1, 0);
  text('Score '+score, 16, 32, 22); text('Lines '+lines+'   Level '+level, 16, 58, 16, '#cbd5e1'); text('NEXT', W-110, 40, 16, '#94a3b8');
  text('← → move · ↑ rotate · ↓ soft drop · SPACE hard drop', W/2, H-14, 13, '#64748b', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'blocks3d',
  'blocks3d',
  'Falling Blocks 3D',
  '🟪',
  '3D',
  'The classic falling-block puzzle built from shiny 3D cubes, with a ghost piece showing where it lands. ← → move, ↑ rotate, SPACE drop.',
);
GV(
  'blocks3d',
  'blocks3d-turbo',
  'Falling Blocks 3D Turbo',
  '🏎️',
  '3D',
  'Starts at level 6 — fast from the first piece.',
  { START_LEVEL: 6, DROP: 0.6 },
);
