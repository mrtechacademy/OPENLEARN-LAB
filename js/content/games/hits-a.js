/* ==================== GAME LAB — HITS (original games in the style of popular web games), 3D ==================== */

GK('slope3d', {
  three: true,
  defaults: {
    WIDTH: [5, 'track width'],
    SPEED: [15, 'starting speed'],
    ACCEL: [0.35, 'speed gained per second'],
    OBST: [0.35, 'chance of red blocks'],
    GAPS: [0.14, 'chance of gaps to jump'],
    HUE: [150, 'neon colour (0–360)'],
  },
  body: `
scene.background = new THREE.Color('#020617'); scene.fog = new THREE.Fog('#020617', 30, 150);
lights('#a5b4fc','#020617');
const neon = new THREE.Color().setHSL(HUE/360,1,0.55);
const tileMat = new THREE.MeshStandardMaterial({color:'#0b1220',emissive:neon,emissiveIntensity:0.12,roughness:0.4});
const edgeMat = new THREE.MeshStandardMaterial({color:neon,emissive:neon,emissiveIntensity:1});
const redMat = new THREE.MeshStandardMaterial({color:'#ef4444',emissive:'#dc2626',emissiveIntensity:0.9});
const ballM = new THREE.Mesh(new THREE.SphereGeometry(0.5,24,18), new THREE.MeshStandardMaterial({color:'#f8fafc',emissive:'#94a3b8',emissiveIntensity:0.4,metalness:0.5,roughness:0.2})); scene.add(ballM);
const glow = new THREE.PointLight(neon, 1.5, 12); scene.add(glow);
const SL = 0.32;
let segs, bx, by, bz, vx, vy, speed, grounded, state, dist2;
function addSeg(){
  const last = segs[segs.length-1], n = segs.length;
  const gap = last && n>6 && Math.random()<GAPS ? rand(2.5,4.5) : 0;
  const len = rand(7,12), z0 = (last ? last.z1 : 10) - gap, z1 = z0-len;
  const x = clamp((last ? last.x : 0) + (n>4 ? rand(-2.2,2.2) : 0), -14, 14);
  const y0 = (last ? last.y1 : 0) - gap*SL, y1 = y0 - len*SL;
  const g = new THREE.Group(); scene.add(g);
  const tile = new THREE.Mesh(new THREE.BoxGeometry(WIDTH,0.4,len), tileMat); g.add(tile);
  [-1,1].forEach(s=>{ const e=new THREE.Mesh(new THREE.BoxGeometry(0.12,0.45,len), edgeMat); e.position.x=s*WIDTH/2; g.add(e); });
  const lines = new THREE.Mesh(new THREE.BoxGeometry(WIDTH*0.98,0.41,0.06), edgeMat); lines.position.z=len/2-0.03; g.add(lines);
  g.position.set(x, (y0+y1)/2-0.2, (z0+z1)/2); g.rotation.x = -Math.atan(SL);
  const seg = {g, x, z0, z1, y0, y1, obs:[]};
  if(n>6 && Math.random()<OBST){ const k = randInt(1, WIDTH>4?2:1); for(let i=0;i<k;i++){ const lz = rand(-len/2+1, len/2-1), lx = rand(-WIDTH/2+0.7, WIDTH/2-0.7); const o = new THREE.Mesh(new THREE.BoxGeometry(1.2,1.2,1.2), redMat); o.position.set(lx, 0.8, lz); g.add(o); seg.obs.push({lx, z:(z0+z1)/2+lz}); } }
  segs.push(seg);
}
function start(){ (segs||[]).forEach(s=>remove(s.g)); segs=[]; for(let i=0;i<22;i++) addSeg(); bx=0; bz=6; by=0.5; vx=0; vy=0; speed=SPEED; grounded=true; state='ready'; dist2=0; newRound(); }
start();
const surfAt = (s,z) => s.y0 + (s.y1-s.y0)*(s.z0-z)/(s.z0-s.z1) + 0.5;
function onKey(k){ if(state==='over'){ if(isStart(k)) start(); return; } if(state==='ready') state='play'; }
function update(dt){
  if(state==='play'){
    speed += ACCEL*dt; const dz = speed*dt; bz -= dz; dist2 += dz;
    let steer = (keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0); if(mouseDown) steer = clamp((mouseX-W/2)/(W/4),-1,1);
    vx += (steer*11 - vx)*Math.min(1,dt*9); bx += vx*dt;
    const s = segs.find(q=>bz<=q.z0 && bz>=q.z1), onTile = s && Math.abs(bx-s.x) <= WIDTH/2 + 0.1;
    if(grounded && onTile){ by = surfAt(s,bz); vy = -speed*SL; }
    else {
      if(grounded){ grounded=false; }
      vy -= 28*dt; by += vy*dt;
      if(onTile){ const sy = surfAt(s,bz); if(by <= sy && by > sy-1.4){ by=sy; grounded=true; beep(200,0.03,'triangle',0.03); } }
    }
    if(s) for(const o of s.obs){ if(Math.abs(bz-o.z)<0.85 && Math.abs(bx-(s.x+o.lx))<0.85 && Math.abs(by-(surfAt(s,o.z)+0.3))<1.2){ state='over'; beep(90,0.5,'sawtooth'); gameOver(Math.floor(dist2),'Smashed into a red block!'); } }
    const ref = s || segs.find(q=>q.z1<bz) || segs[segs.length-1];
    if(by < ref.y0 - 14 && state==='play'){ state='over'; beep(120,0.5,'sawtooth'); gameOver(Math.floor(dist2),'You fell off the slope!'); }
    while(segs[segs.length-1].z1 > bz-170) addSeg();
    while(segs[0].z1 > bz+20){ remove(segs.shift().g); }
  }
  ballM.position.set(bx,by,bz); ballM.rotation.x -= speed*dt*2; glow.position.set(bx,by+2,bz);
  camera.position.set(bx*0.7, by+3.6, bz+7.5); camera.lookAt(bx, by-0.5, bz-8);
  text(String(Math.floor(dist2)), W/2, 50, 40, '#fff', 'center'); text(Math.round(speed*3.6)+' km/h', W-16, 30, 16, '#a5b4fc', 'right');
  if(state==='ready') overlay('NEON SLOPE','← → steer · avoid red blocks · don\\'t fall off — press any key','#'+neon.getHexString());
  if(state==='over') overlay('GAME OVER','Distance '+Math.floor(dist2)+' — press SPACE or tap');
}`,
});
GV(
  'slope3d',
  'slope3d',
  'Neon Slope 3D',
  '🟢',
  'Hits',
  "Roll a ball down an endless neon slope that keeps getting faster. ← → (or drag) to steer, jump the gaps by rolling off the edges and dodge the red blocks. Smooth 3D at your screen's full frame rate.",
);
GV(
  'slope3d',
  'slope3d-hard',
  'Neon Slope: Narrow',
  '🔴',
  'Hits',
  'A thinner track, more blocks and more gaps.',
  { WIDTH: 3.6, OBST: 0.5, GAPS: 0.22, SPEED: 17, HUE: 330 },
);
GV(
  'slope3d',
  'slope3d-ice',
  'Neon Slope: Arctic',
  '🔵',
  'Hits',
  'Icy blue neon and a fast start.',
  { SPEED: 20, ACCEL: 0.45, HUE: 195 },
);

GK('tunnel3d', {
  three: true,
  defaults: {
    SPEED: [32, 'starting speed'],
    ACCEL: [0.8, 'speed gained per second'],
    SPACING: [18, 'distance between walls'],
    SPIN: [0.25, 'share of spinning walls'],
  },
  body: `
scene.background = new THREE.Color('#000'); scene.fog = new THREE.Fog('#000', 20, 140);
const R = 4;
const tun = new THREE.Group(); scene.add(tun);
const tube = new THREE.Mesh(new THREE.CylinderGeometry(R+0.2,R+0.2,400,16,40,true), new THREE.MeshBasicMaterial({color:'#7c3aed',wireframe:true,side:THREE.BackSide})); tube.rotation.x=Math.PI/2; tube.position.z=-180; tun.add(tube);
const ringGeo = new THREE.TorusGeometry(R,0.05,6,40), rings=[]; for(let i=0;i<30;i++){ const r=new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({color:'#22d3ee'})); r.position.z=-i*12; tun.add(r); rings.push(r); }
const ship = new THREE.Mesh(new THREE.ConeGeometry(0.35,1.1,4), new THREE.MeshBasicMaterial({color:'#facc15'})); ship.rotation.x=-Math.PI/2; ship.position.set(0,-R+0.7,-2); scene.add(ship);
const segGeo = new THREE.BoxGeometry(1.15,1.1,0.6);
let obs, rot, rv, speed, dist2, state, spawnZ, hue, passed;
const norm = a => ((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
function makeObs(z){
  const g = new THREE.Group(), arcs=[]; hue = (hue+37)%360;
  const m = new THREE.MeshBasicMaterial({color:new THREE.Color().setHSL(hue/360,1,0.55)});
  const type = pick(['gap','gap','two','half','slots']);
  if(type==='gap'){ const gs=rand(0,Math.PI*2), gl=Math.max(0.9, 1.6-dist2*0.0004); arcs.push([gs+gl, gs+Math.PI*2]); }
  if(type==='two'){ const a=rand(0,Math.PI); arcs.push([a,a+Math.PI*0.6],[a+Math.PI,a+Math.PI*1.6]); }
  if(type==='half'){ const a=rand(0,Math.PI*2); arcs.push([a,a+Math.PI]); }
  if(type==='slots'){ const a=rand(0,Math.PI*2); for(let i=0;i<4;i++) arcs.push([a+i*Math.PI/2, a+i*Math.PI/2+Math.PI*0.32]); }
  arcs.forEach(([a0,a1])=>{ for(let a=a0+0.13;a<a1;a+=0.26){ const s=new THREE.Mesh(segGeo,m); s.position.set(Math.cos(a)*(R-0.55), Math.sin(a)*(R-0.55), 0); s.rotation.z=a+Math.PI/2; g.add(s); } });
  g.position.z = z; tun.add(g);
  obs.push({g, arcs, spin: Math.random()<SPIN ? rand(0.6,1.4)*pick([-1,1]) : 0, done:false});
}
function start(){ (obs||[]).forEach(o=>tun.remove(o.g)); obs=[]; rot=0; rv=0; speed=SPEED; dist2=0; state='ready'; spawnZ=-40; hue=200; passed=0; for(let z=-40; z>-160; z-=SPACING) makeObs(z); newRound(); }
start();
function blocked(o){ const local = norm(-Math.PI/2 - rot - o.g.rotation.z); return o.arcs.some(([a0,a1])=>{ const s=norm(a0), len=a1-a0; const d=norm(local - s); return d < len; }); }
function onKey(k){ if(state==='over'){ if(isStart(k)) start(); return; } if(state==='ready') state='play'; }
function update(dt){
  if(state==='play'){
    speed += ACCEL*dt; const dz = speed*dt; dist2 += dz;
    let steer=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0); if(mouseDown) steer = mouseX<W/2 ? 1 : -1;
    rv += (steer*3.4 - rv)*Math.min(1,dt*12); rot += rv*dt; tun.rotation.z = rot;
    rings.forEach(r=>{ r.position.z += dz; if(r.position.z>4) r.position.z -= 360; });
    obs.forEach(o=>{ const pz=o.g.position.z; o.g.position.z += dz; o.g.rotation.z += o.spin*dt;
      if(!o.done && pz < -2 && o.g.position.z >= -2){ o.done=true; if(blocked(o)){ state='over'; beep(80,0.6,'sawtooth'); gameOver(Math.floor(dist2/10),'Hit a wall!'); } else { passed++; beep(500+passed%8*60,0.03,'square',0.02); } } });
    obs = obs.filter(o=>{ if(o.g.position.z>6){ tun.remove(o.g); return false; } return true; });
    const far = Math.min(...obs.map(o=>o.g.position.z), 0); if(far > -160+SPACING) makeObs(far - Math.max(10, SPACING - dist2*0.002));
    rings.forEach((r,i)=>r.material.color.setHSL(((hue+i*6)%360)/360,1,0.5));
  }
  ship.position.x = Math.sin(performance.now()/120)*0.05;
  camera.position.set(0,-R+1.6,2.5); camera.lookAt(0,-R+1.2,-20);
  text(String(Math.floor(dist2/10)), W/2, 50, 40, '#fff', 'center'); text('Walls '+passed, W-16, 30, 16, '#a5b4fc', 'right');
  if(state==='ready') overlay('TUNNEL RUSH','← → (or tap left/right) to spin the tunnel and fly through the gaps — press any key','#22d3ee');
  if(state==='over') overlay('CRASH!','Score '+Math.floor(dist2/10)+' — press SPACE or tap');
}`,
});
GV(
  'tunnel3d',
  'tunnel3d',
  'Tunnel Rush 3D',
  '🌀',
  'Hits',
  'Blast through a neon tunnel at huge speed. ← → (or tap the left/right side) spins the whole tunnel so you slip through the gaps. Some walls spin!',
);
GV(
  'tunnel3d',
  'tunnel3d-insane',
  'Tunnel Rush: Insane',
  '💀',
  'Hits',
  'Faster, closer walls and lots of spinners.',
  { SPEED: 45, ACCEL: 1.2, SPACING: 14, SPIN: 0.5 },
);

GK('helix3d', {
  three: true,
  defaults: {
    RINGS: [24, 'rings to reach the bottom'],
    RED: [0.12, 'chance of red danger pieces'],
    GAP: [2, 'gap width (pieces)'],
    ROT_SPEED: [3.2, 'how fast you can spin the tower'],
  },
  body: `
scene.background = new THREE.Color('#fde68a'); lights('#ffffff','#a16207');
const SEG = 12, RR = 2.6, BALL_R = 0.38, BALL_D = 1.75, STEP = 3.2;
const tower = new THREE.Group(); scene.add(tower);
const ballM = new THREE.Mesh(new THREE.SphereGeometry(BALL_R,24,18), mat('#ef4444',{roughness:0.3})); scene.add(ballM);
const segGeos = []; for(let i=0;i<SEG;i++) segGeos.push(new THREE.CylinderGeometry(RR,RR,0.35,6,1,false,i*Math.PI*2/SEG+0.01,Math.PI*2/SEG-0.02));
let rings, pole, rot, rv, by, vy, level, score, state, combo, smash, hue, splats=[];
function buildLevel(){
  (rings||[]).forEach(r=>r.meshes.forEach(m=>tower.remove(m))); if(pole) tower.remove(pole);
  rings=[]; hue = (level*47)%360;
  const solid = new THREE.Color().setHSL(hue/360,0.7,0.55), redC = new THREE.Color('#111827');
  pole = new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,(RINGS+3)*STEP,24), mat(new THREE.Color().setHSL(hue/360,0.4,0.85))); pole.position.y = -(RINGS*STEP)/2+2; tower.add(pole);
  scene.background = new THREE.Color().setHSL(((hue+180)%360)/360,0.6,0.85);
  for(let i=0;i<RINGS;i++){
    const y = -i*STEP, gapAt = randInt(0,SEG-1), types = [];
    for(let s=0;s<SEG;s++){ const inGap = ((s-gapAt+SEG)%SEG) < GAP; types.push(inGap ? 'gap' : (i>0 && Math.random()<RED*(1+level*0.15) ? 'red' : 'ok')); }
    if(i===RINGS-1) types.fill('goal');
    const meshes = [];
    types.forEach((t,s)=>{ if(t==='gap') return; const m=new THREE.Mesh(segGeos[s], mat(t==='red'?redC:t==='goal'?'#22c55e':solid,{roughness:0.5})); m.position.y=y; tower.add(m); meshes.push(m); });
    rings.push({y, types, meshes, passed:false, broken:false});
  }
  rot = 0; rv = 0; by = 2; vy = 0; combo = 0; smash = false;
}
function start(){ level=1; score=0; state='play'; buildLevel(); newRound(); }
start();
const norm = a => ((a%(Math.PI*2))+Math.PI*2)%(Math.PI*2);
function segUnderBall(){ return Math.floor(norm(-rot)/(Math.PI*2/SEG))%SEG; }
function breakRing(r){ r.broken=true; r.meshes.forEach(m=>{ m.userData.fly={vx:rand(-6,6),vy:rand(2,6),vz:rand(-6,6)}; splats.push(m); }); r.meshes=[]; }
function onKey(k){ if(state!=='play' && isStart(k)){ if(state==='won'){ level++; state='play'; buildLevel(); } else start(); } }
let dragX = null;
function update(dt){
  if(state==='play'){
    let steer=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0);
    if(mouseDown){ if(dragX!==null) rot += (mouseX-dragX)*0.012; dragX = mouseX; } else dragX = null;
    rv += (steer*ROT_SPEED - rv)*Math.min(1,dt*14); rot += rv*dt; tower.rotation.y = rot;
    const prevY = by; vy -= 26*dt; by += vy*dt;
    for(const r of rings){
      if(r.broken || r.passed) continue;
      const top = r.y + 0.175 + BALL_R;
      if(prevY >= top && by < top){
        const t = r.types[segUnderBall()];
        if(t==='gap'){ r.passed=true; combo++; score += combo; beep(400+combo*60,0.05,'triangle'); if(combo>=3) smash=true; }
        else if(t==='goal'){ by=top; state='won'; beep(1200,0.4,'triangle'); gameOver(score+level*100,'Level '+level+' complete!'); }
        else if(smash){ breakRing(r); r.passed=true; score += 3; smash=false; combo=0; by=top; vy=9.5; beep(160,0.2,'sawtooth',0.08); }
        else if(t==='red'){ by=top; state='over'; beep(90,0.6,'sawtooth'); gameOver(score+(level-1)*100,'You landed on a black piece!'); }
        else { by=top; vy=9.5; combo=0; beep(300,0.04,'sine',0.05); const sp=new THREE.Mesh(new THREE.CircleGeometry(0.35,16), new THREE.MeshBasicMaterial({color:'#ef4444'})); sp.rotation.x=-Math.PI/2; sp.position.set(0,r.y+0.18,BALL_D); sp.position.applyAxisAngle(new THREE.Vector3(0,1,0), -rot); tower.add(sp); r.meshes.push(sp); }
        break;
      }
    }
  }
  splats.forEach(m=>{ const f=m.userData.fly; f.vy-=20*dt; m.position.x+=f.vx*dt; m.position.y+=f.vy*dt; m.position.z+=f.vz*dt; m.rotation.x+=dt*5; });
  splats = splats.filter(m=>{ if(m.position.y < by-30){ tower.remove(m); return false; } return true; });
  ballM.position.set(0, by, BALL_D); ballM.material.emissive = new THREE.Color(smash ? '#f97316' : '#000');
  const camY = by + 5;
  camera.position.set(0, camY, 9.5); camera.lookAt(0, by-1.5, 0);
  const passedN = rings.filter(r=>r.passed).length;
  hud.fillStyle='rgba(0,0,0,.25)'; hud.fillRect(W/2-120,14,240,12); hud.fillStyle='#fff'; hud.fillRect(W/2-120,14,240*passedN/(RINGS-1),12);
  text('Level '+level, W/2-130, 25, 14, '#111827', 'right'); text(String(level+1), W/2+130, 25, 14, '#111827');
  text(String(score), W/2, 70, 38, '#111827', 'center'); if(smash) text('SMASH READY! 🔥', W/2, 100, 18, '#ea580c', 'center');
  if(state==='play' && score===0 && passedN===0) text('← → (or drag) to spin the tower · fall through the gaps · avoid black pieces', W/2, H-22, 15, '#111827', 'center');
  if(state==='won') overlay('LEVEL '+level+' COMPLETE! 🎉','Press SPACE or tap for level '+(level+1),'#86efac');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'helix3d',
  'helix3d',
  'Helix Drop 3D',
  '🍥',
  'Hits',
  'Spin the tower so the bouncing ball drops through the gaps. Never land on a black piece! Fall through three rings in a row to power up a SMASH that breaks anything.',
);
GV(
  'helix3d',
  'helix3d-hard',
  'Helix Drop: Expert',
  '⚫',
  'Hits',
  'Narrow gaps and many more black pieces.',
  { GAP: 1, RED: 0.24, RINGS: 30 },
);

GK('drift3d', {
  three: true,
  defaults: {
    TIME: [90, 'seconds'],
    CONES: [40, 'traffic cones'],
    GRIP: [3.2, 'normal grip'],
    DRIFT_GRIP: [0.7, 'grip while drifting (SPACE)'],
  },
  body: `
scene.background = new THREE.Color('#1e293b'); scene.fog = new THREE.Fog('#1e293b', 40, 120); lights('#e2e8f0','#0f172a');
const A = 55;
const lot = new THREE.Mesh(new THREE.PlaneGeometry(A*2,A*2), mat('#334155',{roughness:0.95})); lot.rotation.x=-Math.PI/2; scene.add(lot);
for(let i=-A+10;i<A;i+=10){ box(0.15,0.02,A*2,'#64748b',i,0.01,0); }
[[0,-A,A*2,1],[0,A,A*2,1],[-A,0,1,A*2],[A,0,1,A*2]].forEach(([x,z,w,d])=>box(w,1.2,d,'#ef4444',x,0.6,z));
for(let i=0;i<8;i++){ const L=new THREE.PointLight('#fde68a',1,40); L.position.set(rand(-40,40),8,rand(-40,40)); scene.add(L); }
const coneGeo = new THREE.ConeGeometry(0.4,1,12), coneMat = mat('#f97316'), cones=[];
function car(){ const g=new THREE.Group(); const b=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.55,4),mat('#facc15',{metalness:0.5,roughness:0.35})); b.position.y=0.55; g.add(b); const c=new THREE.Mesh(new THREE.BoxGeometry(1.5,0.5,1.8),mat('#111827')); c.position.set(0,1.05,0.2); g.add(c); const sp=new THREE.Mesh(new THREE.BoxGeometry(1.9,0.08,0.4),mat('#111827')); sp.position.set(0,1.05,1.9); g.add(sp); [[-1,1.3],[1,1.3],[-1,-1.3],[1,-1.3]].forEach(([x,z])=>{ const w=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.4,0.35,14),mat('#0f172a')); w.rotation.z=Math.PI/2; w.position.set(x,0.4,z); g.add(w); }); scene.add(g); return g; }
const carM = car();
let pos, vel, heading, time, score, combo, comboT, state, smoke=[], hits;
function start(){ cones.forEach(c=>remove(c.m)); cones.length=0; for(let i=0;i<CONES;i++){ const ring=i%2; const a=i/CONES*Math.PI*2*3; const r=ring?14:28; const m=new THREE.Mesh(coneGeo,coneMat); m.position.set(Math.cos(a)*r+rand(-2,2),0.5,Math.sin(a)*r+rand(-2,2)); scene.add(m); cones.push({m,hit:false,v:new THREE.Vector3()}); }
  pos=new THREE.Vector3(0,0,40); vel=new THREE.Vector3(); heading=0; time=TIME; score=0; combo=0; comboT=0; state='ready'; hits=0; newRound(); }
start();
function bank(){ if(combo>50){ score += Math.floor(combo); log('Drift banked: +'+Math.floor(combo)); beep(880,0.15,'triangle'); } combo=0; }
function onKey(k){ if(state==='over'){ if(isStart(k)) start(); return; } if(state==='ready') state='play'; }
function update(dt){
  if(state==='play'){
    time -= dt; if(time<=0){ bank(); state='over'; gameOver(score,'Drift score '+score); }
    const thr = (keys.ArrowUp?1:0) - (keys.ArrowDown?0.7:0) + (mouseDown&&mouseY<H*0.8?1:0);
    let steer=(keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0); if(mouseDown) steer=clamp(-(mouseX-W/2)/(W/4),-1,1);
    const fwd = new THREE.Vector3(-Math.sin(heading),0,-Math.cos(heading)), right = new THREE.Vector3(fwd.z,0,-fwd.x);
    const vf = vel.dot(fwd), vr = vel.dot(right), sp = vel.length();
    heading += steer * clamp(sp/8,0,1) * (keys[' ']?3.2:2.4) * dt * Math.sign(vf||1);
    const grip = keys[' '] ? DRIFT_GRIP : GRIP;
    vel.addScaledVector(fwd, thr*22*dt);
    vel.addScaledVector(right, -vr*Math.min(1,grip*dt));
    vel.multiplyScalar(Math.pow(0.55,dt)); if(vel.length()>36) vel.setLength(36);
    pos.addScaledVector(vel,dt);
    if(Math.abs(pos.x)>A-1.5||Math.abs(pos.z)>A-1.5){ pos.x=clamp(pos.x,-A+1.5,A-1.5); pos.z=clamp(pos.z,-A+1.5,A-1.5); vel.multiplyScalar(-0.4); combo=0; beep(90,0.3,'sawtooth'); }
    const slip = Math.abs(Math.atan2(vr, Math.abs(vf)+0.01));
    if(slip>0.25 && sp>9){ combo += slip*sp*dt*12; comboT=0.7; if(Math.random()<0.6){ const s=ball(0.35,'#cbd5e1',pos.x+rand(-0.8,0.8),0.3,pos.z+rand(-0.8,0.8)); s.material.transparent=true; s.material.opacity=0.6; smoke.push({m:s,life:0.9}); } }
    else { comboT -= dt; if(comboT<=0) bank(); }
    cones.forEach(c=>{ if(!c.hit && c.m.position.distanceTo(new THREE.Vector3(pos.x,0.5,pos.z))<1.6){ c.hit=true; hits++; c.v.copy(vel).multiplyScalar(0.8).setY(5); combo=0; comboT=0; beep(200,0.12,'square',0.05); } if(c.hit){ c.v.y-=20*dt; c.m.position.addScaledVector(c.v,dt); c.m.rotation.x+=dt*8; if(c.m.position.y<0.5){ c.m.position.y=0.5; c.v.multiplyScalar(0.3); } } });
  }
  smoke.forEach(s=>{ s.life-=dt; s.m.scale.multiplyScalar(1+dt*1.5); s.m.material.opacity=Math.max(0,s.life*0.6); s.m.position.y+=dt; }); smoke=smoke.filter(s=>{ if(s.life<=0){ remove(s.m); return false; } return true; });
  carM.position.copy(pos); carM.rotation.y = heading;
  const back = new THREE.Vector3(Math.sin(heading),0,Math.cos(heading));
  camera.position.lerp(pos.clone().addScaledVector(back,9).add(new THREE.Vector3(0,5,0)), Math.min(1,dt*4)); camera.lookAt(pos.clone().add(new THREE.Vector3(0,1,0)));
  text('Score '+score, 16, 32, 24); text('⏱ '+Math.max(0,Math.ceil(time)), W-16, 32, 24, '#fff', 'right');
  if(combo>5) text('DRIFT x'+Math.floor(combo), W/2, 80, 34+Math.min(20,combo/40), '#facc15', 'center');
  text(Math.round(vel.length()*3.6)+' km/h', W-16, H-18, 18, '#cbd5e1', 'right');
  if(state==='ready') overlay('DRIFT KING','↑ gas · ← → steer · hold SPACE to slide into a drift · long drifts score big, cones break your combo — press any key','#facc15');
  if(state==='over') overlay('TIME!','Drift score '+score+' — press SPACE or tap','#fde047');
}`,
});
GV(
  'drift3d',
  'drift3d',
  'Drift King 3D',
  '🏎️',
  'Hits',
  'Slide a sports car around a night-time car park. Hold SPACE while turning to drift — the longer and faster the slide, the bigger the combo. Hitting cones or walls loses your combo!',
);
GV(
  'drift3d',
  'drift3d-pro',
  'Drift King: Tight Track',
  '🔥',
  'Hits',
  'More cones packed closer together and less grip.',
  { CONES: 70, GRIP: 2.6, DRIFT_GRIP: 0.5 },
);
