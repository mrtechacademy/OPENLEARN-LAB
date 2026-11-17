/* ==================== GAME LAB — 3D GAMES (Three.js), part A ==================== */

GK('lane3d', {
  three: true,
  defaults: {
    SPEED: [14, 'starting speed'],
    ACCEL: [0.25, 'speed gained per second'],
    JUMP: [9, 'jump power'],
    THEME: ['city', 'city, space, desert, jungle, snow, ocean, lava, candy or night'],
  },
  body: `
const TH = { city:{sky:'#93c5fd',ground:'#475569',side:'#64748b',deco:'#cbd5e1'}, space:{sky:'#020617',ground:'#1e1b4b',side:'#312e81',deco:'#22d3ee'}, desert:{sky:'#fde68a',ground:'#d97706',side:'#b45309',deco:'#15803d'}, jungle:{sky:'#bbf7d0',ground:'#78350f',side:'#166534',deco:'#15803d'}, snow:{sky:'#e0f2fe',ground:'#f8fafc',side:'#cbd5e1',deco:'#e2e8f0'}, ocean:{sky:'#0c4a6e',ground:'#fcd34d',side:'#0369a1',deco:'#f472b6'}, lava:{sky:'#450a0a',ground:'#292524',side:'#7f1d1d',deco:'#f97316'}, candy:{sky:'#fbcfe8',ground:'#f9a8d4',side:'#a78bfa',deco:'#fde047'}, night:{sky:'#0f172a',ground:'#1e293b',side:'#334155',deco:'#fde047'} }[THEME] || {sky:'#93c5fd',ground:'#475569',side:'#64748b',deco:'#cbd5e1'};
scene.background = new THREE.Color(TH.sky); scene.fog = new THREE.Fog(TH.sky, 30, 110); lights();
const LANES = [-2.5, 0, 2.5];
const ground = box(9, 0.4, 400, TH.ground, 0, -0.2, -150);
const stripes = []; for(let i=0;i<40;i++){ stripes.push(box(0.15,0.05,3,'#f8fafc',-1.25,0.02,-i*10), box(0.15,0.05,3,'#f8fafc',1.25,0.02,-i*10)); }
const decos = []; for(let i=0;i<30;i++){ const side = i%2?1:-1, h = THEME==='desert' ? rand(1,3) : rand(3,12);
  const m = ['desert','jungle','snow','candy','ocean'].includes(THEME) ? (THEME==='desert'||THEME==='ocean' ? cyl(0.3,0.5,h,TH.deco,side*rand(7,12),h/2,-i*12) : (()=>{ const c=new THREE.Mesh(new THREE.ConeGeometry(rand(1,1.8),h*1.6,8), mat(TH.deco)); c.position.set(side*rand(7,12),h*0.8,-i*12); scene.add(c); return c; })()) : box(rand(2,4),h,rand(2,4),i%3?TH.side:TH.deco,side*rand(7,12),h/2,-i*12); decos.push(m); }
const player = new THREE.Group(); scene.add(player);
const bodyM = new THREE.Mesh(new THREE.BoxGeometry(0.9,1.4,0.7), mat('#f43f5e')); bodyM.position.y=0.9; player.add(bodyM);
const head = new THREE.Mesh(new THREE.SphereGeometry(0.38,16,12), mat('#fde68a')); head.position.y=1.9; player.add(head);
let lane, y, vy, slide, speed, dist2, coins, state, obs, items, spawnZ;
function start(){ lane=1; y=0; vy=0; slide=0; speed=SPEED; dist2=0; coins=0; state='ready'; (obs||[]).forEach(remove); (items||[]).forEach(remove); obs=[]; items=[]; spawnZ=-30; player.position.set(0,0,0); newRound(); }
start();
function spawnRow(z){
  const blocked = shuffle([0,1,2]).slice(0, randInt(1,2));
  blocked.forEach(l=>{ const type = pick(['low','tall','bar']);
    let m;
    if(type==='low') m = box(2,1,1,'#f59e0b',LANES[l],0.5,z);
    else if(type==='tall') m = box(2,3.2,1,'#ef4444',LANES[l],1.6,z);
    else { m = box(2.2,0.4,0.6,'#a855f7',LANES[l],1.75,z); }
    m.userData = {type, lane:l}; obs.push(m); });
  [0,1,2].filter(l=>!blocked.includes(l)).forEach(l=>{ if(Math.random()<0.7) for(let k=0;k<3;k++){ const c=cyl(0.35,0.35,0.1,'#facc15',LANES[l],1,z+k*2.2-2.2); c.rotation.x=Math.PI/2; c.userData={lane:l}; items.push(c); } });
}
function onKey(k){
  if(state==='over'){ if(isStart(k)) start(); return; }
  if(state==='ready'){ state='play'; }
  if(k==='ArrowLeft') lane=Math.max(0,lane-1); if(k==='ArrowRight') lane=Math.min(2,lane+1);
  if((k==='ArrowUp'||k===' ') && y<=0.01){ vy=JUMP; beep(520,0.05,'triangle'); }
  if(k==='ArrowDown'){ slide=0.7; vy=Math.min(vy,-6); }
  if(k==='tap'){ if(mouseX<W/3) lane=Math.max(0,lane-1); else if(mouseX>W*2/3) lane=Math.min(2,lane+1); else if(mouseY>H*0.7){ slide=0.7; } else if(y<=0.01){ vy=JUMP; } }
}
function update(dt){
  if(state==='play'){
    speed += ACCEL*dt; const dz = speed*dt; dist2 += dz;
    vy -= 26*dt; y = Math.max(0, y+vy*dt); if(y===0) vy=Math.max(vy,0); slide -= dt;
    player.position.x += (LANES[lane]-player.position.x)*Math.min(1,dt*12); player.position.y = y;
    bodyM.scale.y = slide>0 ? 0.45 : 1; bodyM.position.y = slide>0 ? 0.4 : 0.9; head.position.y = slide>0 ? 0.95 : 1.9;
    stripes.forEach(s=>{ s.position.z += dz; if(s.position.z>10) s.position.z -= 400; });
    decos.forEach(d=>{ d.position.z += dz; if(d.position.z>12) d.position.z -= 360; });
    spawnZ += dz; if(spawnZ > -60){ spawnRow(-90); spawnZ -= rand(14, 22); }
    obs.forEach(o=>{ o.position.z += dz; });
    items.forEach(c=>{ c.position.z += dz; c.rotation.z += dt*4; });
    const px = player.position.x;
    for(const o of obs){ if(Math.abs(o.position.z)<0.8 && Math.abs(o.position.x-px)<1.3){ const t=o.userData.type;
      const safe = (t==='low' && y>1.05) || (t==='bar' && slide>0);
      if(!safe){ state='over'; beep(100,0.5,'sawtooth'); gameOver(Math.floor(dist2)+coins*10); break; } } }
    items.forEach(c=>{ if(!c.dead && Math.abs(c.position.z)<0.9 && Math.abs(c.position.x-px)<1 && y<2.2){ c.dead=true; coins++; remove(c); beep(990,0.04,'triangle'); } });
    obs = obs.filter(o=>{ if(o.position.z>8){ remove(o); return false; } return true; });
    items = items.filter(c=>{ if(c.dead) return false; if(c.position.z>8){ remove(c); return false; } return true; });
  }
  camera.position.set(player.position.x*0.6, 4.2, 7.5); camera.lookAt(player.position.x*0.4, 1.2, -6);
  text('Distance '+Math.floor(dist2)+' m', 16, 30, 20); text('🪙 '+coins, W-16, 30, 20, '#fde047', 'right');
  if(state==='ready') overlay('LANE RUNNER','← → change lane · ↑ jump · ↓ slide — press any key to run','#fde047');
  if(state==='over') overlay('CRASHED!','Score '+(Math.floor(dist2)+coins*10)+' — press SPACE or tap');
}`,
});
GV(
  'lane3d',
  'lane3d',
  'City Runner 3D',
  '🏙️',
  '3D',
  'Sprint down a 3D street. ← → switch lanes, ↑ jump over orange blocks, ↓ slide under purple bars, and dodge red walls. Collect coins!',
);
GV(
  'lane3d',
  'lane3d-space',
  'Space Tunnel Run 3D',
  '🌌',
  '3D',
  'A neon run through deep space — faster from the start.',
  { THEME: 'space', SPEED: 18, ACCEL: 0.35 },
);
GV(
  'lane3d',
  'lane3d-desert',
  'Desert Dash 3D',
  '🏜️',
  '3D',
  'Race past cacti in the blazing desert.',
  { THEME: 'desert', SPEED: 15 },
);

GK('racer3d', {
  three: true,
  defaults: {
    LAPS: [3, 'laps in a race'],
    OPPONENTS: [3, 'computer cars'],
    GRIP: [1, 'tyre grip (lower = slippery)'],
    NIGHT: [false, 'true = race at night'],
    GROUND: ['#4ade80', 'grass colour'],
    AI_SPEED: [0.9, 'how fast the computer drives (0.7–1.0)'],
    TRACK: [1, 'track shape (1–8)'],
    SKY: ['#7dd3fc', 'sky colour'],
    DECOR: ['trees', 'trees, palms, cactus, snow, city or neon'],
  },
  body: `
scene.background = new THREE.Color(NIGHT ? '#020617' : SKY); scene.fog = new THREE.Fog(scene.background, 60, NIGHT ? 140 : 260);
const sun = lights(NIGHT ? '#334155' : '#ffffff', '#1f2937'); if(NIGHT) sun.intensity = 0.25;
const ROAD = 9;
const SHAPES = [[3,16,2,10,0.8],[2,22,5,6,0.7],[4,12,3,14,0.85],[5,9,2,18,0.75],[1,25,3,8,0.6],[3,20,4,12,0.9],[6,7,2,16,0.8],[2,14,6,8,1]], SH = SHAPES[(Math.max(1,TRACK)-1)%SHAPES.length];
const pts = []; for(let i=0;i<16;i++){ const a=i/16*Math.PI*2, r=62+Math.sin(a*SH[0])*SH[1]+Math.cos(a*SH[2])*SH[3]; pts.push(new THREE.Vector3(Math.cos(a)*r,0,Math.sin(a)*r*SH[4])); }
const curve = new THREE.CatmullRomCurve3(pts, true), N = 500, samples = curve.getSpacedPoints(N);
function ribbon(w0,w1,y,colorFn){
  const pos=[], col=[], idx=[];
  for(let i=0;i<=N;i++){ const p=samples[i%N], q=samples[(i+1)%N], t=new THREE.Vector3().subVectors(q,p).normalize(), n=new THREE.Vector3(t.z,0,-t.x);
    const a=p.clone().addScaledVector(n,w0), b=p.clone().addScaledVector(n,w1); pos.push(a.x,y,a.z,b.x,y,b.z); const c=new THREE.Color(colorFn(i)); col.push(c.r,c.g,c.b,c.r,c.g,c.b);
    if(i<N) idx.push(i*2,i*2+1,i*2+2, i*2+1,i*2+3,i*2+2); }
  const g=new THREE.BufferGeometry(); g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3)); g.setAttribute('color',new THREE.Float32BufferAttribute(col,3)); g.setIndex(idx); g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.9})); scene.add(m); return m;
}
function decor(p){
  if(DECOR==='city'){ const h=rand(6,22); box(rand(4,7),h,rand(4,7),pick(['#64748b','#94a3b8','#475569','#cbd5e1']),p.x,h/2,p.z); return; }
  if(DECOR==='neon'){ const c=cyl(0.25,0.25,6,pick(['#f0abfc','#67e8f9','#fde047']),p.x,3,p.z); c.material.emissive=c.material.color.clone(); c.material.emissiveIntensity=0.8; return; }
  if(DECOR==='cactus'){ cyl(0.5,0.6,3.5,'#15803d',p.x,1.75,p.z); cyl(0.3,0.3,1.4,'#15803d',p.x+0.7,2.2,p.z); return; }
  if(DECOR==='palms'){ cyl(0.25,0.35,6,'#a16207',p.x,3,p.z); const l=new THREE.Mesh(new THREE.ConeGeometry(2.4,1.4,7), mat('#16a34a')); l.position.set(p.x,6.3,p.z); scene.add(l); return; }
  cyl(0.3,0.4,2,'#78350f',p.x,1,p.z); const top=new THREE.Mesh(new THREE.ConeGeometry(1.6,3.5,8), mat(DECOR==='snow'?'#e2e8f0':'#166534')); top.position.set(p.x,3.6,p.z); scene.add(top);
}
const grass = new THREE.Mesh(new THREE.PlaneGeometry(600,600), mat(GROUND)); grass.rotation.x=-Math.PI/2; grass.position.y=-0.05; scene.add(grass);
ribbon(ROAD/2,-ROAD/2,0.01,()=> '#374151');
ribbon(ROAD/2+1.2,ROAD/2,0.02,i=> Math.floor(i/4)%2 ? '#ef4444' : '#f8fafc');
ribbon(-ROAD/2,-ROAD/2-1.2,0.02,i=> Math.floor(i/4)%2 ? '#ef4444' : '#f8fafc');
ribbon(0.15,-0.15,0.03,i=> Math.floor(i/6)%2 ? '#facc15' : '#374151');
const sl = box(ROAD+2,0.04,1.2,'#f8fafc',0,0.04,0); sl.position.copy(samples[0]); sl.position.y=0.04; sl.lookAt(samples[1].x,0.04,samples[1].z);
for(let i=0;i<40;i++){ const s=samples[(i*12)%N], t=samples[(i*12+1)%N], n=new THREE.Vector3(t.z-s.z,0,-(t.x-s.x)).normalize(), side=i%2?1:-1, p=s.clone().addScaledVector(n,side*rand(9,20));
  decor(p);
  if(NIGHT && i%4===0){ const L=new THREE.PointLight('#fde68a',1.4,28); L.position.set(p.x,5,p.z); scene.add(L); } }
function makeCar(color){ const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.BoxGeometry(1.8,0.6,3.6),mat(color,{metalness:0.4,roughness:0.4})); b.position.y=0.6; g.add(b);
  const c=new THREE.Mesh(new THREE.BoxGeometry(1.4,0.55,1.6),mat('#0f172a')); c.position.set(0,1.15,0.2); g.add(c);
  [[-0.95,1.2],[0.95,1.2],[-0.95,-1.2],[0.95,-1.2]].forEach(([x,z])=>{ const w=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.35,14),mat('#111827')); w.rotation.z=Math.PI/2; w.position.set(x,0.42,z); g.add(w); });
  scene.add(g); return g; }
const car = makeCar('#2563eb');
if(NIGHT){ const hl=new THREE.SpotLight('#fffbeb',2.2,60,0.5,0.4); hl.position.set(0,1.5,-1.5); car.add(hl); const tg=new THREE.Object3D(); tg.position.set(0,0,-20); car.add(tg); hl.target=tg; }
const rivals = []; for(let i=0;i<OPPONENTS;i++){ const m=makeCar(['#ef4444','#f59e0b','#a855f7','#10b981','#ec4899'][i%5]); rivals.push({m,u:-(i+1)*0.012,lap:0,off:(i%2?2.2:-2.2),sp:AI_SPEED*rand(0.93,1.02)}); }
let heading, speed, vel, idx, lap, state, raceT, countdown, lastIdx, finishPos, half;
const MAXS = 34;
function start(){ const p=samples[2], q=samples[3]; car.position.set(p.x,0,p.z); heading=Math.atan2(-(q.x-p.x),-(q.z-p.z)); speed=0; vel=new THREE.Vector3(); idx=2; lastIdx=2; lap=0; half=false; state='count'; raceT=0; countdown=3.5; finishPos=0;
  rivals.forEach((r,i)=>{ r.u=-(i+1)*0.012; r.lap=0; }); newRound(); }
start();
function nearest(pos){ let best=idx, bd=1e9; for(let k=-25;k<=25;k++){ const j=(idx+k+N)%N, d=(samples[j].x-pos.x)**2+(samples[j].z-pos.z)**2; if(d<bd){ bd=d; best=j; } } return {j:best,d:Math.sqrt(bd)}; }
function onKey(k){ if(state==='done' && isStart(k)) start(); }
function update(dt){
  if(state==='count'){ countdown -= dt; if(Math.ceil(countdown)!==Math.ceil(countdown+dt)) beep(countdown<=0.5?880:440,0.15,'square',0.05); if(countdown<=0){ state='race'; } }
  if(state==='race') raceT += dt;
  const drive = state==='race';
  const thr = drive ? ((keys.ArrowUp||keys[' ']||(mouseDown&&mouseY<H*0.8))?1:0) - (keys.ArrowDown?1:0) : 0;
  let steer = (keys.ArrowLeft?1:0) - (keys.ArrowRight?1:0); if(mouseDown) steer = clamp(-(mouseX-W/2)/(W/3),-1,1);
  const n = nearest(car.position); idx = n.j; const off = n.d > ROAD/2+1;
  const maxS = off ? 12 : MAXS;
  speed += thr*(thr>0?16:28)*dt; speed -= (off?14:3)*dt*Math.sign(speed); if(Math.abs(speed)<0.2 && !thr) speed=0; speed = clamp(speed, -8, maxS);
  heading += steer * 1.9 * dt * clamp(speed/12, -1, 1);
  const fwd = new THREE.Vector3(-Math.sin(heading),0,-Math.cos(heading));
  vel.lerp(fwd.clone().multiplyScalar(speed), Math.min(1, GRIP*dt*5));
  car.position.addScaledVector(vel, dt); car.rotation.y = heading;
  if(drive){
    if(idx > N*0.45 && idx < N*0.55) half = true;
    if(lastIdx > N*0.9 && idx < N*0.1 && half){ lap++; half=false; beep(990,0.2,'triangle'); if(lap>=LAPS){ state='done'; const pos = 1 + rivals.filter(r=>r.lap>=LAPS).length; finishPos=pos; gameOver(Math.max(0, (OPPONENTS+2-pos)*300 + Math.max(0, 400-Math.floor(raceT)*2)), 'Finished '+pos+(pos===1?'st':pos===2?'nd':pos===3?'rd':'th')+' in '+raceT.toFixed(1)+' s'); } else log('Lap '+(lap+1)+' of '+LAPS); }
    lastIdx = idx;
  }
  const L = curve.getLength();
  rivals.forEach(r=>{
    if(state==='race' || state==='done'){ if(r.lap<LAPS || state!=='done'){ r.u += (MAXS*r.sp)/L*dt; } }
    if(r.u>=1){ r.u-=1; r.lap++; }
    const u = ((r.u%1)+1)%1, p = curve.getPointAt(u), t = curve.getTangentAt(u), nrm = new THREE.Vector3(t.z,0,-t.x);
    r.m.position.copy(p).addScaledVector(nrm, r.off); r.m.rotation.y = Math.atan2(-t.x,-t.z);
    const d = r.m.position.distanceTo(car.position); if(d<2.4){ const push = car.position.clone().sub(r.m.position).setY(0).normalize(); car.position.addScaledVector(push,(2.4-d)); speed *= 0.9; }
  });
  const camT = car.position.clone().addScaledVector(fwd,-9).add(new THREE.Vector3(0,4,0));
  camera.position.lerp(camT, Math.min(1,dt*5)); camera.lookAt(car.position.clone().addScaledVector(fwd,5).add(new THREE.Vector3(0,1,0)));
  const myProg = lap + idx/N; const place = 1 + rivals.filter(r=>r.lap + r.u > myProg).length;
  text('Lap '+Math.min(lap+1,LAPS)+'/'+LAPS, 16, 30, 22); text('Position '+(state==='done'?finishPos:place)+'/'+(OPPONENTS+1), 16, 58, 18, '#fde047');
  text(Math.round(Math.abs(speed)*6)+' km/h', W-16, H-20, 26, '#fff', 'right'); text(raceT.toFixed(1)+' s', W-16, 30, 20, '#fff', 'right');
  if(off && state==='race') text('Off the track!', W/2, 60, 18, '#fca5a5', 'center');
  if(state==='count') text(countdown>0.5 ? Math.ceil(countdown-0.5) : 'GO!', W/2, H/2, 80, '#fde047', 'center');
  if(state==='race' && raceT<4) text('↑ accelerate · ← → steer · ↓ brake (touch: hold and drag)', W/2, H-24, 16, '#e2e8f0', 'center');
  if(state==='done') overlay('RACE OVER — '+finishPos+(finishPos===1?'st 🏆':finishPos===2?'nd':finishPos===3?'rd':'th'), 'Time '+raceT.toFixed(1)+' s — press SPACE or tap to race again', finishPos===1?'#86efac':'#fde047');
}`,
});
GV(
  'racer3d',
  'racer3d',
  'Grand Prix 3D',
  '🏁',
  '3D',
  'A real 3D race on a winding circuit against three computer cars. ↑ accelerate, ← → steer, ↓ brake. Stay on the track — grass slows you down. Three laps!',
);
GV(
  'racer3d',
  'racer3d-night',
  'Night Circuit 3D',
  '🌙',
  '3D',
  'Race under the stars with headlights and trackside lamps.',
  { NIGHT: true, GROUND: '#14532d' },
);
GV(
  'racer3d',
  'racer3d-ice',
  'Ice Ring 3D',
  '❄️',
  '3D',
  'A frozen track where the car slides around corners. Brake early!',
  { GRIP: 0.3, GROUND: '#e0f2fe', AI_SPEED: 0.8 },
);

GK('maze3d', {
  three: true,
  defaults: {
    SIZE: [6, 'maze size'],
    COINS: [8, 'coins to collect'],
    THEME: ['hedge', 'hedge, crystal, haunted, ice or ruins'],
    TIME: [0, 'seconds per level (0 = no limit)'],
  },
  body: `
const MT = {hedge:{sky:'#bae6fd',wall:'#15803d',floor:'#a16207',dark:false},crystal:{sky:'#0b1020',wall:'#4338ca',floor:'#1e1b4b',dark:true},haunted:{sky:'#0a0a0a',wall:'#57534e',floor:'#1c1917',dark:true},ice:{sky:'#e0f2fe',wall:'#7dd3fc',floor:'#f8fafc',dark:false},ruins:{sky:'#fed7aa',wall:'#d6a65c',floor:'#a8763e',dark:false}}[THEME] || {sky:'#bae6fd',wall:'#15803d',floor:'#a16207',dark:false};
const DARK = MT.dark;
scene.background = new THREE.Color(MT.sky); scene.fog = new THREE.FogExp2(scene.background, DARK ? 0.12 : 0.045);
lights(DARK ? '#6366f1' : '#ffffff', '#334155');
const torch = new THREE.PointLight(DARK ? '#a5b4fc' : '#fff7ed', DARK ? 2.2 : 0.4, DARK ? 9 : 20); scene.add(torch);
let map, MS, walls, floor, coins, exitM, px, pz, yaw, level, score, state, seen, time;
function genMaze(n){ const s=2*n+1, m=Array.from({length:s},()=>Array(s).fill('#')), st=[[1,1]]; m[1][1]='.';
  while(st.length){ const [x,y]=st[st.length-1]; const nb=shuffle([[2,0],[-2,0],[0,2],[0,-2]]).filter(([dx,dy])=>{ const a=x+dx,b=y+dy; return a>0&&b>0&&a<s-1&&b<s-1&&m[b][a]==='#'; }); if(!nb.length){ st.pop(); continue; } const [dx,dy]=nb[0]; m[y+dy/2][x+dx/2]='.'; m[y+dy][x+dx]='.'; st.push([x+dx,y+dy]); }
  for(let i=0;i<n*2;i++){ const x=randInt(1,s-2), y=randInt(1,s-2); if(m[y][x]==='#' && ((m[y][x-1]==='.'&&m[y][x+1]==='.')||(m[y-1][x]==='.'&&m[y+1][x]==='.'))) m[y][x]='.'; }
  return m; }
function build(){
  [walls,floor,exitM].forEach(remove); (coins||[]).forEach(c=>remove(c.m));
  map = genMaze(SIZE+level-1); MS = map.length;
  const cells=[]; map.forEach((r,y)=>r.forEach((c,x)=>{ if(c==='#') cells.push([x,y]); }));
  walls = new THREE.InstancedMesh(new THREE.BoxGeometry(1,2.2,1), mat(MT.wall,{roughness:0.95}), cells.length);
  const o = new THREE.Object3D(); cells.forEach(([x,y],i)=>{ o.position.set(x+0.5,1.1,y+0.5); o.updateMatrix(); walls.setMatrixAt(i,o.matrix); }); scene.add(walls);
  floor = new THREE.Mesh(new THREE.PlaneGeometry(MS,MS), mat(MT.floor)); floor.rotation.x=-Math.PI/2; floor.position.set(MS/2,0,MS/2); scene.add(floor);
  const open=[]; map.forEach((r,y)=>r.forEach((c,x)=>{ if(c==='.' && x+y>4) open.push([x,y]); }));
  let far=open[0], fd=-1; open.forEach(c=>{ const d=c[0]+c[1]; if(d>fd){ fd=d; far=c; } });
  exitM = new THREE.Mesh(new THREE.TorusGeometry(0.4,0.1,12,24), mat('#f472b6',{emissive:'#db2777',emissiveIntensity:0.8})); exitM.position.set(far[0]+0.5,1,far[1]+0.5); scene.add(exitM);
  coins = shuffle(open.filter(c=>c!==far)).slice(0,COINS).map(([x,y])=>{ const m=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.06,20), mat('#facc15',{emissive:'#a16207',emissiveIntensity:0.5,metalness:0.6})); m.rotation.x=Math.PI/2; m.position.set(x+0.5,0.9,y+0.5); scene.add(m); return {m}; });
  px=1.5; pz=1.5; yaw = map[1][2]==='.' ? -Math.PI/2 : Math.PI; seen=new Set(); time=0;
}
function start(){ level=1; score=0; state='play'; build(); newRound(); }
start();
const solid = (x,z) => { const r=map[Math.floor(z)]; return !r || r[Math.floor(x)]==='#'; };
function move(dx,dz){ const R=0.22; if(!solid(px+dx+Math.sign(dx)*R,pz)) px+=dx; if(!solid(px,pz+dz+Math.sign(dz)*R)) pz+=dz; }
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  if(state==='play' && TIME>0 && time>TIME){ state='over'; beep(110,0.5,'sawtooth'); gameOver(score,'Out of time!'); }
  if(state==='play'){
    time += dt;
    const turn=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0), fw=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0);
    yaw += turn*2.4*dt; if(mouseDown){ yaw -= (mouseX-W/2)/W*3.5*dt; }
    const go = fw || (mouseDown && mouseY<H*0.8 ? 1 : 0);
    if(go) move(-Math.sin(yaw)*go*2.6*dt, -Math.cos(yaw)*go*2.6*dt);
    for(let a=-1;a<=1;a++) for(let b=-1;b<=1;b++) seen.add((Math.floor(px)+a)+','+(Math.floor(pz)+b));
    coins.forEach(c=>{ c.m.rotation.z += dt*3; if(!c.got && Math.hypot(c.m.position.x-px,c.m.position.z-pz)<0.45){ c.got=true; remove(c.m); score+=20; beep(990,0.06,'triangle'); } });
    exitM.rotation.y += dt*2;
    if(Math.hypot(exitM.position.x-px, exitM.position.z-pz)<0.5){ const got=coins.filter(c=>c.got).length; score += 100 + Math.max(0,150-Math.floor(time)); beep(1200,0.4,'triangle'); log('Level '+level+' done with '+got+'/'+COINS+' coins'); level++; build(); }
  }
  camera.position.set(px, 1.0+Math.sin(time*8)*0.02*(keys.ArrowUp?1:0), pz); camera.rotation.set(0,yaw,0,'YXZ');
  torch.position.set(px,1.3,pz);
  const ms=5, ox=W-MS*ms-12, oy=12; hud.fillStyle='rgba(0,0,0,.45)'; hud.fillRect(ox-3,oy-3,MS*ms+6,MS*ms+6);
  for(let y=0;y<MS;y++) for(let x=0;x<MS;x++) if(seen.has(x+','+y)){ hud.fillStyle = map[y][x]==='#' ? '#94a3b8' : '#1e293b'; hud.fillRect(ox+x*ms,oy+y*ms,ms,ms); }
  hud.fillStyle='#facc15'; hud.fillRect(ox+px*ms-2,oy+pz*ms-2,4,4);
  text('Level '+level+'   🪙 '+coins.filter(c=>c.got).length+'/'+COINS+'   Score '+score+(TIME>0?'   ⏱ '+Math.max(0,Math.ceil(TIME-time)):''), 16, 30, 20);
  if(state==='over') overlay('TIME UP!','Score '+score+' — press SPACE or tap');
  if(time<5) text('↑↓ walk · ← → turn · find the pink portal', 16, H-20, 16, '#e2e8f0');
}`,
});
GV(
  'maze3d',
  'maze3d',
  'Hedge Maze 3D',
  '🌳',
  '3D',
  'Walk through a real 3D hedge maze in first person. ↑↓ walk, ← → turn (touch: hold and drag). Grab coins and find the pink portal. Each level is a new, bigger maze.',
);
GV(
  'maze3d',
  'maze3d-crystal',
  'Crystal Caves 3D',
  '💎',
  '3D',
  'A dark crystal cave lit only by your torch.',
  { THEME: 'crystal', COINS: 10 },
);

GK('flyer3d', {
  three: true,
  defaults: {
    SPEED: [28, 'flying speed'],
    CANYON: [false, 'true = fly through a twisting canyon'],
    MISSES: [5, 'rings you may miss'],
    THEME: ['day', 'day, night, islands or space'],
  },
  body: `
const FT = {day:['#7dd3fc','#22c55e'],night:['#0f172a','#14532d'],islands:['#a5f3fc','#0ea5e9'],space:['#020617','#1e1b4b']}[THEME] || ['#7dd3fc','#22c55e'];
scene.background = new THREE.Color(CANYON ? '#fdba74' : FT[0]); scene.fog = new THREE.Fog(scene.background, 60, 220); lights(THEME==='night'||THEME==='space'?'#64748b':'#ffffff');
const ground = new THREE.Mesh(new THREE.PlaneGeometry(400,800,40,80), mat(CANYON ? '#c2410c' : FT[1],{flatShading:true}));
if(THEME==='space'){ ground.visible=false; const sg=new THREE.BufferGeometry(), sv=[]; for(let i=0;i<1200;i++) sv.push(rand(-200,200),rand(-100,150),rand(-500,20)); sg.setAttribute('position',new THREE.Float32BufferAttribute(sv,3)); scene.add(new THREE.Points(sg,new THREE.PointsMaterial({color:'#fff',size:0.7}))); }
if(THEME==='islands'){ for(let i=0;i<24;i++){ const isl=new THREE.Mesh(new THREE.ConeGeometry(rand(6,14),rand(4,10),9), mat(i%3?'#16a34a':'#fde68a',{flatShading:true})); isl.position.set(rand(-90,90),-12,-rand(20,380)); scene.add(isl); } }
const gp = ground.geometry.attributes.position; for(let i=0;i<gp.count;i++) gp.setZ(i, Math.random()*3); ground.geometry.computeVertexNormals();
ground.rotation.x=-Math.PI/2; ground.position.set(0,-14,-300); scene.add(ground);
const plane = new THREE.Group(); scene.add(plane);
const fus = new THREE.Mesh(new THREE.CylinderGeometry(0.35,0.2,3.2,12), mat('#f8fafc')); fus.rotation.x=Math.PI/2; plane.add(fus);
const wing = new THREE.Mesh(new THREE.BoxGeometry(4.6,0.1,0.9), mat('#ef4444')); plane.add(wing);
const tail = new THREE.Mesh(new THREE.BoxGeometry(1.4,0.08,0.5), mat('#ef4444')); tail.position.z=1.4; plane.add(tail);
const fin = new THREE.Mesh(new THREE.BoxGeometry(0.08,0.8,0.5), mat('#ef4444')); fin.position.set(0,0.4,1.4); plane.add(fin);
const prop = new THREE.Mesh(new THREE.BoxGeometry(1.4,0.12,0.05), mat('#111827')); prop.position.z=-1.65; plane.add(prop);
let vx, vy, rings, walls2, score, missed, state, dist2, spawn, clouds=[];
for(let i=0;i<(THEME==='space'?0:14);i++){ const c=ball(rand(2,4),THEME==='night'?'#334155':'#ffffff',rand(-60,60),rand(8,25),-rand(20,300)); c.material.transparent=true; c.material.opacity=0.85; clouds.push(c); }
function start(){ plane.position.set(0,0,0); vx=0; vy=0; (rings||[]).forEach(r=>remove(r.m)); (walls2||[]).forEach(w=>remove(w)); rings=[]; walls2=[]; score=0; missed=0; state='ready'; dist2=0; spawn=0; newRound(); }
start();
const cx = z => CANYON ? Math.sin(z*0.012)*14 : 0;
function onKey(k){ if(state==='over'){ if(isStart(k)) start(); return; } if(state==='ready') state='fly'; }
function update(dt){
  prop.rotation.z += dt*40;
  if(state==='fly'){
    const sp = SPEED + dist2*0.004, dz = sp*dt; dist2 += dz;
    let ix=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), iy=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0);
    if(mouseDown){ ix=clamp((mouseX-W/2)/(W/3),-1,1); iy=clamp(-(mouseY-H/2)/(H/3),-1,1); }
    vx += (ix*14-vx)*Math.min(1,dt*4); vy += (iy*10-vy)*Math.min(1,dt*4);
    plane.position.x = clamp(plane.position.x+vx*dt,-26,26); plane.position.y = clamp(plane.position.y+vy*dt,-10,16);
    plane.rotation.z = -vx*0.05; plane.rotation.x = vy*0.04;
    ground.position.z += dz; if(ground.position.z > 100) ground.position.z -= 400;
    clouds.forEach(c=>{ c.position.z += dz*0.9; if(c.position.z>20) c.position.z -= 320; });
    spawn -= dz;
    if(spawn<=0){ spawn = 34; const z=-200; const r=new THREE.Mesh(new THREE.TorusGeometry(3,0.35,10,28), mat('#facc15',{emissive:'#ca8a04',emissiveIntensity:0.6})); r.position.set(cx(dist2+200)+rand(-12,12)*(CANYON?0.4:1), rand(-6,12), z); scene.add(r); rings.push({m:r});
      if(CANYON){ [-1,1].forEach(s=>{ const w=box(8,40,36,'#9a3412',0,6,z); w.userData.side=s; w.userData.d=dist2+200; walls2.push(w); }); } }
    rings.forEach(r=>{ r.m.position.z += dz; r.m.rotation.z += dt;
      if(!r.done && r.m.position.z > 0){ r.done=true; const d=Math.hypot(r.m.position.x-plane.position.x, r.m.position.y-plane.position.y);
        if(d<3){ score += 10; beep(990,0.08,'triangle'); r.m.material.color.set('#22c55e'); } else { missed++; beep(200,0.15,'sawtooth'); if(missed>=MISSES){ state='over'; gameOver(score,'Too many rings missed.'); } } } });
    walls2.forEach(w=>{ w.position.z += dz; w.position.x = cx(w.userData.d) + w.userData.side*(13+4); });
    if(CANYON){ const centre = cx(dist2); if(Math.abs(plane.position.x - centre) > 12.6){ state='over'; beep(80,0.6,'sawtooth'); gameOver(score,'You hit the canyon wall!'); } }
    rings = rings.filter(r=>{ if(r.m.position.z>15){ remove(r.m); return false; } return true; });
    walls2 = walls2.filter(w=>{ if(w.position.z>40){ remove(w); return false; } return true; });
  }
  camera.position.set(plane.position.x*0.8, plane.position.y+2.4, 9); camera.lookAt(plane.position.x, plane.position.y+0.5, -10);
  text('Rings '+score/10, 16, 30, 22); text('Missed '+missed+'/'+MISSES, W-16, 30, 20, '#fecaca', 'right');
  if(state==='ready') overlay(CANYON?'CANYON FLYER':'RING FLYER','Arrow keys (or drag) to fly through the golden rings — press any key','#fde047');
  if(state==='over') overlay('LANDED','Rings '+score/10+' — press SPACE or tap');
}`,
});
GV(
  'flyer3d',
  'flyer3d',
  'Ring Flyer 3D',
  '✈️',
  '3D',
  'Pilot a plane over 3D hills and fly through the golden rings. Arrow keys (or drag) to steer. Miss five and you land.',
);
GV(
  'flyer3d',
  'flyer3d-canyon',
  'Canyon Flyer 3D',
  '🏜️',
  '3D',
  'Thread through a twisting desert canyon — touching the walls ends the flight!',
  { CANYON: true, MISSES: 8 },
);

GK('marble3d', {
  three: true,
  defaults: {
    LEVELS: [
      [
        [
          '   ###   ',
          '   #G#   ',
          '   #*#   ',
          '   ###   ',
          '    #    ',
          '  #####  ',
          '  #*#*#  ',
          '  #####  ',
          '    #    ',
          '   #S#   ',
          '   ###   ',
        ],
        [
          '  #######  ',
          '  #*# #*#  ',
          '  #######  ',
          '     #     ',
          ' ######### ',
          ' #*  #  *# ',
          ' ######### ',
          '     #     ',
          '   #####   ',
          '   #S#G#   ',
          '   #####   ',
        ],
        [
          'S##*##     ',
          '     #     ',
          '     ##*## ',
          '         # ',
          ' *######## ',
          ' #         ',
          ' ######G   ',
        ],
      ],
      'levels: # floor, * gem, S start, G goal (needs every gem), space = a long fall',
    ],
    ROLL: [16, 'how hard the ball rolls'],
    LIVES: [5, 'lives'],
  },
  body: `
scene.background = new THREE.Color('#1e1b4b'); scene.fog = new THREE.Fog('#1e1b4b', 30, 80); lights('#c7d2fe','#1e1b4b');
const T = 2;
let lv, tiles, gems, goal, ballM, bp, bv, fall, lives, state, score, grid, start0;
function build(){
  (tiles||[]).forEach(remove); (gems||[]).forEach(g=>remove(g.m)); remove(goal);
  grid = LEVELS[lv]; tiles=[]; gems=[];
  grid.forEach((row,z)=>row.split('').forEach((c,x)=>{
    if(c===' ') return;
    const t = box(T*0.98,0.5,T*0.98,(x+z)%2?'#6366f1':'#818cf8',x*T,-0.25,z*T); tiles.push(t);
    if(c==='S') start0={x:x*T,z:z*T};
    if(c==='*'){ const m=new THREE.Mesh(new THREE.OctahedronGeometry(0.4), mat('#22d3ee',{emissive:'#0891b2',emissiveIntensity:0.7})); m.position.set(x*T,0.8,z*T); scene.add(m); gems.push({m}); }
    if(c==='G'){ goal = new THREE.Mesh(new THREE.CylinderGeometry(0.8,0.8,0.1,24), mat('#4ade80',{emissive:'#16a34a',emissiveIntensity:0.6})); goal.position.set(x*T,0.06,z*T); scene.add(goal); }
  }));
  respawn();
}
function respawn(){ bp=new THREE.Vector3(start0.x,0.45,start0.z); bv=new THREE.Vector3(); fall=false; }
ballM = new THREE.Mesh(new THREE.SphereGeometry(0.45,24,18), mat('#f8fafc',{metalness:0.5,roughness:0.25})); scene.add(ballM);
function start(){ lv=0; lives=LIVES; score=0; state='play'; build(); newRound(); }
start();
const onFloor = (x,z) => { const gx=Math.round(x/T), gz=Math.round(z/T), r=grid[gz]; return !!(r && r[gx] && r[gx]!==' '); };
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  if(state==='play'){
    let ax=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), az=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0);
    if(mouseDown){ ax=clamp((mouseX-W/2)/(W/4),-1,1); az=clamp((mouseY-H/2)/(H/4),-1,1); }
    if(!fall){ bv.x += ax*ROLL*dt; bv.z += az*ROLL*dt; bv.multiplyScalar(Math.pow(0.35,dt)); }
    else bv.y -= 30*dt;
    bp.addScaledVector(bv, dt);
    if(!fall && !onFloor(bp.x,bp.z)){ fall=true; bv.y=0; beep(200,0.4,'sine'); }
    if(fall && bp.y < -12){ lives--; if(lives<=0){ state='over'; gameOver(score,'Out of marbles!'); } else respawn(); }
    ballM.position.copy(bp); ballM.rotation.x += bv.z*dt/0.45; ballM.rotation.z -= bv.x*dt/0.45;
    gems.forEach(g=>{ g.m.rotation.y += dt*2; if(!g.got && g.m.position.distanceTo(bp)<0.9){ g.got=true; remove(g.m); score+=25; beep(990,0.08,'triangle'); } });
    const left = gems.filter(g=>!g.got).length;
    goal.material.emissiveIntensity = left ? 0.15 : 0.9;
    if(!left && !fall && Math.hypot(goal.position.x-bp.x, goal.position.z-bp.z)<0.9){ score += 200; beep(1200,0.4,'triangle'); lv++; if(lv>=LEVELS.length){ state='won'; gameOver(score+lives*50,'Every level complete!'); } else { log('Level '+(lv+1)); build(); } }
  }
  camera.position.lerp(new THREE.Vector3(bp.x, 9, bp.z+9), Math.min(1,dt*4)); camera.lookAt(bp.x, 0, bp.z);
  text('Level '+(lv+1)+'/'+LEVELS.length+'   💎 left '+gems.filter(g=>!g.got).length+'   Score '+score, 16, 30, 20); text('● '.repeat(Math.max(0,lives)), W-16, 30, 18, '#f8fafc', 'right');
  if(state==='play' && gems.length && !gems.some(g=>g.got)) text('Roll with the arrow keys (or drag). Collect every 💎, then reach the green pad. Don\\'t fall!', W/2, H-20, 15, '#e0e7ff', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
  if(state==='won') overlay('YOU WIN! 🏆','Score '+score+' — press SPACE or tap','#86efac');
}`,
});
GV(
  'marble3d',
  'marble3d',
  'Marble Roll 3D',
  '🔮',
  '3D',
  'Roll a marble along narrow floating paths in 3D. Arrow keys or drag to roll. Collect every gem, then reach the green pad — the edges are a long way down!',
);
GV(
  'marble3d',
  'marble3d-hard',
  'Marble Roll: Expert',
  '⚪',
  '3D',
  'A faster, livelier marble and only three lives.',
  { ROLL: 24, LIVES: 3 },
);

GK('stack3d', {
  three: true,
  defaults: { SPEED: [3.2, 'sliding speed'], SPEEDUP: [0.05, 'extra speed per floor'] },
  body: `
scene.background = new THREE.Color('#0f172a'); lights();
const camLight = new THREE.DirectionalLight('#ffffff',0.4); scene.add(camLight);
let stack, cur, axis, dir, state, score, perfect, pieces, camY;
const BH = 0.5;
function colorFor(i){ return new THREE.Color().setHSL((i*0.035)%1, 0.65, 0.55); }
function start(){
  (stack||[]).forEach(s=>remove(s.m)); (pieces||[]).forEach(p=>remove(p.m)); if(cur) remove(cur.m);
  stack=[]; pieces=[]; const base = box(4,BH,4,'#64748b',0,0,0); stack.push({m:base,x:0,z:0,w:4,d:4});
  score=0; perfect=0; state='play'; camY=4; axis='x'; newBlock(); newRound();
}
function newBlock(){ const top=stack[stack.length-1]; axis = axis==='x' ? 'z' : 'x'; dir=1;
  const m = box(top.w, BH, top.d, '#fff', 0, stack.length*BH, 0); m.material.color = colorFor(stack.length);
  cur = {m, x: axis==='x' ? -6 : top.x, z: axis==='z' ? -6 : top.z, w:top.w, d:top.d}; m.position.set(cur.x, stack.length*BH, cur.z); }
start();
function drop(){
  if(state!=='play'){ start(); return; }
  const top = stack[stack.length-1];
  const k = axis==='x' ? 'x' : 'z', size = axis==='x' ? 'w' : 'd';
  const delta = cur[k] - top[k], over = Math.abs(delta);
  if(over >= top[size]){ state='over'; pieces.push({m:cur.m,vy:0}); cur=null; beep(100,0.5,'sawtooth'); gameOver(score); return; }
  if(over < 0.08){ cur[k]=top[k]; perfect++; beep(700+perfect*60,0.12,'triangle'); }
  else {
    perfect=0; beep(440,0.06);
    const keep = top[size]-over, cutSize = over;
    const cutCenter = cur[k] + Math.sign(delta)*(keep/2 + cutSize/2) - Math.sign(delta)*0;
    const newCenter = top[k] + delta/2;
    const cm = box(axis==='x'?cutSize:cur.w, BH, axis==='z'?cutSize:cur.d, '#fff', 0, stack.length*BH, 0); cm.material.color = cur.m.material.color.clone();
    if(axis==='x') cm.position.set(newCenter + Math.sign(delta)*(keep/2+cutSize/2), stack.length*BH, cur.z); else cm.position.set(cur.x, stack.length*BH, newCenter + Math.sign(delta)*(keep/2+cutSize/2));
    pieces.push({m:cm,vy:0});
    cur[k] = newCenter; cur[size] = keep;
    remove(cur.m); cur.m = box(cur.w, BH, cur.d, '#fff', cur.x, stack.length*BH, cur.z); cur.m.material.color = colorFor(stack.length);
  }
  cur.m.position.set(cur.x, stack.length*BH, cur.z);
  stack.push(cur); score++; newBlock();
}
function onKey(k){ if(k===' '||k==='tap'||k==='Enter'||k==='ArrowDown') drop(); }
function update(dt){
  if(state==='play' && cur){ const sp = SPEED + stack.length*SPEEDUP; const k = axis; cur[k] += dir*sp*dt; if(cur[k]>6) dir=-1; if(cur[k]<-6) dir=1; cur.m.position.set(cur.x, stack.length*BH, cur.z); }
  pieces.forEach(p=>{ p.vy -= 20*dt; p.m.position.y += p.vy*dt; p.m.rotation.x += dt; });
  pieces = pieces.filter(p=>{ if(p.m.position.y < camY-30){ remove(p.m); return false; } return true; });
  camY += (stack.length*BH + 4 - camY)*Math.min(1,dt*3);
  camera.position.set(9, camY+3, 9); camera.lookAt(0, camY-3, 0); camLight.position.copy(camera.position);
  scene.background.setHSL((stack.length*0.01+0.6)%1, 0.4, 0.15);
  text(score, W/2, 70, 56, '#fff', 'center'); if(perfect>1) text('PERFECT ×'+perfect, W/2, 100, 18, '#fde047', 'center');
  if(state==='play' && score===0) text('Tap or press SPACE to drop the block', W/2, H-24, 18, '#e2e8f0', 'center');
  if(state==='over') overlay('TOWER COMPLETE','Height '+score+' — tap to build again','#fde047');
}`,
});
GV(
  'stack3d',
  'stack3d',
  'Stack 3D',
  '🧱',
  '3D',
  'Build the tallest tower you can. Blocks slide in from alternate sides — tap or press SPACE to drop. Overhangs get sliced off!',
);

GK('defender3d', {
  three: true,
  defaults: {
    ENEMY: ['rock', 'rock or ufo'],
    SPAWN: [1.1, 'seconds between enemies'],
    SPEED: [22, 'enemy speed'],
    SHIELD: [100, 'shield strength'],
  },
  body: `
scene.background = new THREE.Color('#000005'); lights('#c7d2fe','#000000');
const starG = new THREE.BufferGeometry(), sp=[]; for(let i=0;i<1500;i++) sp.push(rand(-200,200),rand(-120,120),rand(-400,0)); starG.setAttribute('position',new THREE.Float32BufferAttribute(sp,3));
const stars = new THREE.Points(starG, new THREE.PointsMaterial({color:'#ffffff',size:0.6})); scene.add(stars);
camera.position.set(0,0,5);
const ship = new THREE.Group(); scene.add(ship);
const hull = new THREE.Mesh(new THREE.ConeGeometry(0.5,2,8), mat('#94a3b8',{metalness:0.6})); hull.rotation.x=-Math.PI/2; ship.add(hull);
const wingL = box(2.4,0.08,0.6,'#38bdf8'); scene.remove(wingL); ship.add(wingL); ship.position.set(0,-1.6,0);
const ray = new THREE.Raycaster();
let foes, lasers, ax, ay, shield, score, state, spawn, t, cool;
function start(){ (foes||[]).forEach(f=>remove(f.m)); (lasers||[]).forEach(l=>remove(l.m)); foes=[]; lasers=[]; ax=W/2; ay=H/2; shield=SHIELD; score=0; state='play'; spawn=1; t=0; cool=0; newRound(); }
start();
function makeFoe(){
  let m;
  if(ENEMY==='ufo'){ m=new THREE.Group(); const d=new THREE.Mesh(new THREE.SphereGeometry(1.2,20,10), mat('#84cc16',{metalness:0.5})); d.scale.y=0.35; m.add(d); const top=new THREE.Mesh(new THREE.SphereGeometry(0.55,16,10), mat('#d9f99d',{emissive:'#65a30d',emissiveIntensity:0.4})); top.position.y=0.3; m.add(top); }
  else { m=new THREE.Mesh(new THREE.DodecahedronGeometry(rand(1,1.8),0), mat('#a8a29e',{flatShading:true})); }
  m.position.set(rand(-14,14), rand(-8,8), -160); scene.add(m);
  foes.push({m, hp: ENEMY==='ufo'?2:1, spin:new THREE.Vector3(rand(-1,1),rand(-1,1),rand(-1,1)), wob:rand(0,6), v:(SPEED+t*0.3)*rand(0.8,1.25)});
}
function fire(){
  if(state!=='play' || cool>0) return; cool=0.16; beep(900,0.04,'square',0.03);
  ray.setFromCamera(new THREE.Vector2(ax/W*2-1, -(ay/H)*2+1), camera);
  const target = ray.ray.origin.clone().add(ray.ray.direction.clone().multiplyScalar(160));
  const hits = ray.intersectObjects(foes.map(f=>f.m), true);
  const end = hits.length ? hits[0].point : target;
  const g = new THREE.BufferGeometry().setFromPoints([ship.position.clone().add(new THREE.Vector3(0,0,-1)), end]);
  const line = new THREE.Line(g, new THREE.LineBasicMaterial({color:'#f43f5e'})); scene.add(line); lasers.push({m:line,life:0.08});
  if(hits.length){ let o=hits[0].object; const f=foes.find(f=>f.m===o || f.m===o.parent); if(f){ f.hp--; if(f.hp<=0){ f.dead=true; score+=ENEMY==='ufo'?20:10; beep(150,0.2,'sawtooth',0.05); } } }
}
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' ') fire(); }
function onClick(){ if(state==='play') fire(); }
function update(dt){
  t += dt; cool -= dt;
  stars.position.z = (stars.position.z + dt*30) % 200;
  if(state==='play'){
    if(keys.ArrowLeft) ax-=420*dt; if(keys.ArrowRight) ax+=420*dt; if(keys.ArrowUp) ay-=320*dt; if(keys.ArrowDown) ay+=320*dt;
    if(!keys.ArrowLeft&&!keys.ArrowRight&&!keys.ArrowUp&&!keys.ArrowDown && clicked){ ax += (mouseX-ax)*Math.min(1,dt*14); ay += (mouseY-ay)*Math.min(1,dt*14); }
    ax=clamp(ax,10,W-10); ay=clamp(ay,10,H-10);
    if(keys[' '] || mouseDown) fire();
    ship.position.x = (ax/W-0.5)*3; ship.position.y = -1.6 - (ay/H-0.5)*1.2; ship.rotation.z = -(ax/W-0.5)*0.8;
    spawn -= dt; if(spawn<=0){ spawn=Math.max(0.35, SPAWN - t*0.006); makeFoe(); }
    foes.forEach(f=>{ f.m.position.z += f.v*dt; f.m.rotation.x += f.spin.x*dt; f.m.rotation.y += f.spin.y*dt;
      if(ENEMY==='ufo') f.m.position.x += Math.sin(t*2+f.wob)*6*dt;
      if(f.m.position.z > 2){ f.dead=true; shield -= ENEMY==='ufo'?15:10; beep(80,0.3,'sawtooth'); if(shield<=0){ state='over'; gameOver(score,'Shields down!'); } } });
    foes = foes.filter(f=>{ if(f.dead){ remove(f.m); return false; } return true; });
  }
  lasers.forEach(l=>l.life-=dt); lasers = lasers.filter(l=>{ if(l.life<=0){ remove(l.m); return false; } return true; });
  hud.strokeStyle='#f43f5e'; hud.lineWidth=2; hud.beginPath(); hud.arc(ax,ay,14,0,Math.PI*2); hud.moveTo(ax-22,ay); hud.lineTo(ax-8,ay); hud.moveTo(ax+8,ay); hud.lineTo(ax+22,ay); hud.moveTo(ax,ay-22); hud.lineTo(ax,ay-8); hud.moveTo(ax,ay+8); hud.lineTo(ax,ay+22); hud.stroke();
  text('Score '+score, 16, 30, 22); hud.fillStyle='#1e293b'; hud.fillRect(W-216,16,200,16); hud.fillStyle=shield>30?'#22d3ee':'#ef4444'; hud.fillRect(W-216,16,200*Math.max(0,shield)/SHIELD,16); text('Shield', W-222, 30, 14, '#e2e8f0', 'right');
  if(t<4 && state==='play') text('Aim with the mouse or arrow keys · click or SPACE to fire', W/2, H-24, 16, '#e2e8f0', 'center');
  if(state==='over') overlay('SHIELDS DOWN','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'defender3d',
  'defender3d',
  'Star Defender 3D',
  '🛰️',
  '3D',
  'Asteroids hurtle towards your ship out of deep space. Aim the crosshair and blast them before they hit your shield.',
);
GV(
  'defender3d',
  'defender3d-ufo',
  'Alien Armada 3D',
  '🛸',
  '3D',
  'Weaving flying saucers that take two hits each.',
  { ENEMY: 'ufo', SPAWN: 1.3, SPEED: 18 },
);

GK('bowling3d', {
  three: true,
  defaults: { FRAMES: [10, 'frames in a game'], SPIN: [1, 'how much the ball curves'] },
  body: `
scene.background = new THREE.Color('#1c1917'); lights('#fef3c7','#292524');
const spot = new THREE.PointLight('#fff7ed',1.2,60); spot.position.set(0,8,-16); scene.add(spot);
const LANE_L = 24;
box(3.2,0.2,LANE_L+6,'#d97706',0,-0.1,-LANE_L/2); box(0.6,0.3,LANE_L+6,'#57534e',-1.9,-0.05,-LANE_L/2); box(0.6,0.3,LANE_L+6,'#57534e',1.9,-0.05,-LANE_L/2);
for(let i=0;i<7;i++) box(0.06,0.01,0.4,'#7c2d12',-0.9+i*0.3,0.01,-4);
const PIN_POS=[[0,0],[-0.3,-0.5],[0.3,-0.5],[-0.6,-1],[0,-1],[0.6,-1],[-0.9,-1.5],[-0.3,-1.5],[0.3,-1.5],[0.9,-1.5]];
let pins=[], ballM, bx, bz, bvx, bvz, aimX, aimA, power, charging, state, frame, roll, rolls, msg, msgT, settle;
ballM = ball(0.32,'#1d4ed8',0,0.32,0); ballM.material.metalness=0.4;
function setPins(all){ pins.forEach(p=>remove(p.m)); pins = PIN_POS.map(([x,z],i)=>{ const m=new THREE.Group(); const b=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.16,0.7,12), mat('#f8fafc')); b.position.y=0.35; m.add(b); const s=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8), mat('#f8fafc')); s.position.y=0.78; m.add(s); const r=new THREE.Mesh(new THREE.CylinderGeometry(0.105,0.12,0.06,12), mat('#dc2626')); r.position.y=0.6; m.add(r); m.position.set(x,0,-LANE_L+z); scene.add(m); return {m,down:false,vx:0,vz:0,rot:0,i}; }); }
function resetBall(){ bx=0; bz=-0.5; bvx=0; bvz=0; aimX=0; aimA=0; power=0; charging=false; state='aim'; }
function start(){ frame=0; roll=0; rolls=[]; setPins(); resetBall(); msg=''; msgT=0; newRound(); }
start();
function scoreCard(){ let s=0, i=0; const out=[]; for(let f=0;f<FRAMES;f++){ if(i>=rolls.length) break; if(rolls[i]===10){ if(i+2<rolls.length) s+=10+rolls[i+1]+rolls[i+2]; else { out.push(null); break; } i+=1; } else if(i+1<rolls.length && rolls[i]+rolls[i+1]===10){ if(i+2<rolls.length) s+=10+rolls[i+2]; else { out.push(null); break; } i+=2; } else if(i+1<rolls.length){ s+=rolls[i]+rolls[i+1]; i+=2; } else { out.push(null); break; } out.push(s); } return out; }
function total(){ const c=scoreCard().filter(v=>v!=null); return c.length ? c[c.length-1] : 0; }
function onKey(k){ if(state==='done' && isStart(k)){ start(); } }
function update(dt){
  if(state==='aim'){
    if(keys.ArrowLeft) aimX=Math.max(-1.2,aimX-1.5*dt); if(keys.ArrowRight) aimX=Math.min(1.2,aimX+1.5*dt);
    if(keys.ArrowUp) aimA=Math.max(-0.12,aimA-0.15*dt); if(keys.ArrowDown) aimA=Math.min(0.12,aimA+0.15*dt);
    if(mouseDown){ aimX = clamp((mouseX/W-0.5)*3,-1.2,1.2); }
    const hold = keys[' '] || mouseDown;
    if(hold){ charging=true; power=Math.min(1,power+dt*0.8); }
    else if(charging){ charging=false; bvz=-(8+power*10); bvx=aimA*-bvz; state='roll'; beep(120,0.4,'sine',0.06); }
    bx = aimX; ballM.position.set(bx,0.32,bz);
  }
  if(state==='roll'){
    bvx += (Math.random()-0.5)*0.4*dt*SPIN; bx += bvx*dt; bz += bvz*dt;
    if(Math.abs(bx)>1.6){ bx=Math.sign(bx)*1.75; bvx=0; }
    ballM.position.set(bx,0.32,bz); ballM.rotation.x -= bvz*dt*3;
    pins.forEach(p=>{ if(!p.down && Math.abs(bx)<1.6 && Math.hypot(p.m.position.x-bx, p.m.position.z-bz)<0.45){ p.down=true; p.vx=(p.m.position.x-bx)*6+rand(-1,1); p.vz=bvz*0.4; beep(300,0.05,'square',0.04); } });
    if(bz < -LANE_L-3){ state='settle'; settle=1.2; }
  }
  pins.forEach(p=>{ if(p.down && p.rot<Math.PI/2){ p.rot=Math.min(Math.PI/2,p.rot+dt*6); p.m.rotation.z = p.vx>0?-p.rot:p.rot; p.m.position.x += p.vx*dt*0.6; p.m.position.z += p.vz*dt*0.3;
      pins.forEach(q=>{ if(!q.down && q!==p && Math.hypot(q.m.position.x-p.m.position.x, q.m.position.z-p.m.position.z)<0.42 && Math.random()<0.5){ q.down=true; q.vx=(q.m.position.x-p.m.position.x)*5+rand(-0.5,0.5); q.vz=-1; } }); } });
  if(state==='settle'){
    settle -= dt;
    if(settle<=0){
      const downNow = pins.filter(p=>p.down && !p.counted); downNow.forEach(p=>p.counted=true);
      const n = downNow.length; rolls.push(n);
      const isLast = frame===FRAMES-1;
      const allDown = pins.every(p=>p.down);
      if(roll===0 && n===10){ msg='STRIKE! 🎳'; beep(990,0.4,'triangle'); }
      else if(roll===1 && allDown){ msg='SPARE!'; beep(880,0.3,'triangle'); } else msg = n+' pin'+(n===1?'':'s');
      msgT=1.4;
      let nextFrame=false;
      if(!isLast){ if(roll===0 && n===10) nextFrame=true; else if(roll===1) nextFrame=true; else roll=1; }
      else { roll++; const r=rolls.slice(-roll); const bonus = r[0]===10 || (roll>=2 && r[0]+r[1]===10); if(roll>=3 || (roll===2 && !bonus)){ state='done'; gameOver(total(),'Final score '+total()); } else if(allDown) setPins(); }
      if(nextFrame){ frame++; roll=0; setPins(); }
      if(state!=='done') resetBall();
    }
  }
  camera.position.lerp(state==='roll' ? new THREE.Vector3(bx*0.5,2.2,bz+5) : new THREE.Vector3(0,2.4,4.5), Math.min(1,dt*3)); camera.lookAt(0,0.5,state==='roll'?bz-6:-12);
  msgT-=dt;
  const card = scoreCard();
  hud.fillStyle='rgba(0,0,0,.55)'; hud.fillRect(10,10,40*FRAMES+12,46);
  for(let f=0;f<FRAMES;f++){ hud.strokeStyle='#a8a29e'; hud.strokeRect(16+f*40,14,38,38); text(f+1, 20+f*40, 28, 11, '#d6d3d1'); if(card[f]!=null) text(card[f], 35+f*40, 48, 14, '#fff', 'center'); }
  text('Frame '+Math.min(frame+1,FRAMES)+' · Ball '+(roll+1), W-16, H-20, 18, '#fde68a', 'right');
  if(state==='aim'){ text('← → move · ↑↓ angle · hold SPACE (or press) for power, release to bowl', W/2, H-48, 15, '#e7e5e4', 'center'); hud.fillStyle='#44403c'; hud.fillRect(W/2-100,H-36,200,12); hud.fillStyle=power>0.85?'#ef4444':'#22c55e'; hud.fillRect(W/2-100,H-36,200*power,12); }
  if(msgT>0) text(msg, W/2, H/2-60, 40, '#fde047', 'center');
  if(state==='done') overlay('GAME OVER — '+total(),'Press SPACE or tap to bowl again','#fde047');
}`,
});
GV(
  'bowling3d',
  'bowling3d',
  'Bowling 3D',
  '🎳',
  '3D',
  'Ten-pin bowling in 3D with real scoring — strikes, spares and all ten frames. ← → position, ↑↓ angle, hold SPACE (or the screen) for power and release to bowl.',
);
