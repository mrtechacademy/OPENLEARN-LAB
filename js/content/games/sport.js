/* ==================== GAME LAB — SPORTS, RETRO-3D & LEARNING GAMES ==================== */

GK('raycast', {
  r3d: true,
  defaults: {
    SIZE: [6, 'maze size (rooms across)'],
    KEYS: [3, 'keys to find before the exit opens'],
    MONSTERS: [false, 'true = monsters roam the halls (SPACE to shoot)'],
    LOOPS: [1, 'extra openings (more = easier)'],
    FOV: [1.05, 'field of view'],
    WALL_HUE: [210, 'wall colour (0–360)'],
  },
  body: `
let map, MS, px, py, pa, keysLeft, sprites, level, state, hp, score, flash=0, hurtT=0, seen, zbuf=new Float32Array(240), time;
function genMaze(n){
  const s=2*n+1, m=Array.from({length:s},()=>Array(s).fill('#')), st=[[1,1]]; m[1][1]='.';
  while(st.length){ const [x,y]=st[st.length-1]; const nb=shuffle([[2,0],[-2,0],[0,2],[0,-2]]).filter(([dx,dy])=>{ const a=x+dx,b=y+dy; return a>0&&b>0&&a<s-1&&b<s-1&&m[b][a]==='#'; });
    if(!nb.length){ st.pop(); continue; } const [dx,dy]=nb[0]; m[y+dy/2][x+dx/2]='.'; m[y+dy][x+dx]='.'; st.push([x+dx,y+dy]); }
  for(let i=0;i<n*LOOPS*2;i++){ const x=randInt(1,s-2), y=randInt(1,s-2); if(m[y][x]==='#' && ((m[y][x-1]==='.'&&m[y][x+1]==='.')||(m[y-1][x]==='.'&&m[y+1][x]==='.'))) m[y][x]='.'; }
  return m;
}
function bfs(m,sx,sy){ const d={}, q=[[sx,sy]]; d[sx+','+sy]=0; while(q.length){ const [x,y]=q.shift(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{ const a=x+dx,b=y+dy,k=a+','+b; if(m[b][a]!=='#' && !(k in d)){ d[k]=d[x+','+y]+1; q.push([a,b]); } }); } return d; }
function loadLevel(){
  const n = SIZE + level-1; map = genMaze(n); MS = map.length;
  px=1.5; py=1.5; pa=0; if(map[1][2]==='#') pa=Math.PI/2;
  const d = bfs(map,1,1), cells = Object.entries(d).map(([k,v])=>{ const [x,y]=k.split(',').map(Number); return {x,y,v}; });
  const far = cells.reduce((a,b)=>b.v>a.v?b:a);
  sprites = [{x:far.x+0.5,y:far.y+0.5,type:'exit'}];
  const dead = shuffle(cells.filter(c=>c.v>4 && !(c.x===far.x&&c.y===far.y) && [[1,0],[-1,0],[0,1],[0,-1]].filter(([dx,dy])=>map[c.y+dy][c.x+dx]==='#').length>=3));
  const pool = dead.length>=KEYS ? dead : shuffle(cells.filter(c=>c.v>3));
  pool.slice(0,KEYS).forEach(c=>sprites.push({x:c.x+0.5,y:c.y+0.5,type:'key'}));
  keysLeft = Math.min(KEYS, pool.length);
  if(MONSTERS) shuffle(cells.filter(c=>c.v>6)).slice(0,1+level).forEach(c=>sprites.push({x:c.x+0.5,y:c.y+0.5,type:'monster',hp:2,cool:0}));
  seen = new Set(); time = 0;
}
function start(){ level=1; score=0; hp=5; state='play'; loadLevel(); newRound(); }
start();
const wall = (x,y) => { const r=map[Math.floor(y)]; return !r || r[Math.floor(x)]==='#'; };
function tryMove(nx,ny){ const R=0.2; if(!wall(nx+Math.sign(nx-px)*R,py)) px=nx; if(!wall(px,ny+Math.sign(ny-py)*R)) py=ny; }
function shoot(){
  if(!MONSTERS || state!=='play') return;
  flash=0.12; beep(160,0.12,'sawtooth',0.06);
  let best=null, bd=1e9;
  sprites.forEach(s=>{ if(s.type!=='monster') return; const dx=s.x-px, dy=s.y-py, d=Math.hypot(dx,dy); let a=Math.atan2(dy,dx)-pa; a=Math.atan2(Math.sin(a),Math.cos(a)); if(Math.abs(a)<0.12 && d<zbuf[120]+0.3 && d<bd){ bd=d; best=s; } });
  if(best){ best.hp--; if(best.hp<=0){ best.dead=true; score+=50; beep(500,0.2,'triangle'); } }
}
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' ') shoot(); }
function update(dt){
  if(state==='play'){
    time += dt;
    const turn=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), fwd=(keys.ArrowUp?1:0)-(keys.ArrowDown?1:0);
    pa += turn*2.6*dt;
    if(mouseDown){ pa += clamp((mouseX-W/2)/W,-0.5,0.5)*4*dt; if(mouseY<H*0.75) tryMove(px+Math.cos(pa)*2.6*dt, py+Math.sin(pa)*2.6*dt); }
    if(fwd) tryMove(px+Math.cos(pa)*fwd*2.8*dt, py+Math.sin(pa)*fwd*2.8*dt);
    for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) seen.add((Math.floor(px)+dx)+','+(Math.floor(py)+dy));
    sprites.forEach(s=>{
      if(s.dead) return; const d=dist(px,py,s.x,s.y);
      if(s.type==='key' && d<0.5){ s.dead=true; keysLeft--; score+=25; beep(990,0.15,'triangle'); log(keysLeft ? keysLeft+' key(s) left' : 'All keys found — the exit is open!'); }
      if(s.type==='exit' && d<0.55 && keysLeft<=0){ const bonus=Math.max(0,200-Math.floor(time)); score += 100+bonus; level++; beep(1200,0.4,'triangle'); log('Level '+level+'! Time bonus +'+bonus); loadLevel(); }
      if(s.type==='monster'){ s.cool-=dt; if(d<7){ const nx=s.x+(px-s.x)/d*1.1*dt, ny=s.y+(py-s.y)/d*1.1*dt; if(!wall(nx,s.y)) s.x=nx; if(!wall(s.x,ny)) s.y=ny; }
        if(d<0.5 && s.cool<=0){ s.cool=1; hp--; hurtT=0.3; beep(90,0.3,'sawtooth'); if(hp<=0){ state='over'; gameOver(score); } } }
    });
    sprites = sprites.filter(s=>!s.dead);
  }
  flash-=dt; hurtT-=dt;
  const hue = (WALL_HUE + (level-1)*35) % 360;
  let g=ctx.createLinearGradient(0,0,0,H/2); g.addColorStop(0,'hsl('+hue+' 30% 12%)'); g.addColorStop(1,'hsl('+hue+' 25% 30%)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H/2);
  g=ctx.createLinearGradient(0,H/2,0,H); g.addColorStop(0,'#292524'); g.addColorStop(1,'#78716c'); ctx.fillStyle=g; ctx.fillRect(0,H/2,W,H/2);
  const cols=240, cw=W/cols;
  for(let c=0;c<cols;c++){
    const ra = pa + (c/cols-0.5)*FOV, rx=Math.cos(ra), ry=Math.sin(ra);
    let mx=Math.floor(px), my=Math.floor(py); const ddx=Math.abs(1/rx), ddy=Math.abs(1/ry);
    let sx, sy, sdx, sdy, side=0;
    if(rx<0){ sx=-1; sdx=(px-mx)*ddx; } else { sx=1; sdx=(mx+1-px)*ddx; }
    if(ry<0){ sy=-1; sdy=(py-my)*ddy; } else { sy=1; sdy=(my+1-py)*ddy; }
    for(let i=0;i<64;i++){ if(sdx<sdy){ sdx+=ddx; mx+=sx; side=0; } else { sdy+=ddy; my+=sy; side=1; } if(!map[my] || map[my][mx]==='#') break; }
    let d = side===0 ? sdx-ddx : sdy-ddy; d *= Math.cos(ra-pa); zbuf[c]=d;
    const h = Math.min(H*3, H/Math.max(0.05,d)), wx = side===0 ? py+d*ry/Math.cos(ra-pa) : px+d*rx/Math.cos(ra-pa), frac = wx-Math.floor(wx);
    const light = clamp(1.1-d/9,0.12,1)*(side?0.75:1)*(frac<0.04||frac>0.96?0.6:1);
    ctx.fillStyle='hsl('+hue+' 45% '+Math.round(light*55)+'%)'; ctx.fillRect(c*cw,(H-h)/2,cw+0.6,h);
  }
  const vis = sprites.map(s=>{ const dx=s.x-px, dy=s.y-py; let a=Math.atan2(dy,dx)-pa; a=Math.atan2(Math.sin(a),Math.cos(a)); return {s,d:Math.hypot(dx,dy)*Math.cos(a),a}; }).filter(v=>Math.abs(v.a)<FOV/2+0.3 && v.d>0.2).sort((a,b)=>b.d-a.d);
  ctx.textAlign='center'; ctx.textBaseline='middle';
  vis.forEach(v=>{ const sxp=(0.5+v.a/FOV)*W, col=clamp(Math.floor(sxp/cw),0,cols-1); if(zbuf[col]<v.d-0.1) return;
    const size=Math.min(H, H/v.d*0.55); const e = v.s.type==='key' ? '🔑' : v.s.type==='exit' ? (keysLeft>0?'🚪':'✨') : '👹';
    ctx.font=Math.round(size)+'px sans-serif'; ctx.fillText(e, sxp, H/2+size*0.25); });
  ctx.textBaseline='alphabetic';
  if(MONSTERS){ ctx.fillStyle='#e2e8f0'; ctx.fillRect(W/2-1,H/2-8,2,16); ctx.fillRect(W/2-8,H/2-1,16,2); ctx.font='44px sans-serif'; ctx.fillText(flash>0?'💥':'🔫',W/2+80,H-10); }
  if(hurtT>0){ ctx.fillStyle='rgba(220,38,38,.35)'; ctx.fillRect(0,0,W,H); }
  const ms=4, ox=W-MS*ms-8, oy=8;
  ctx.fillStyle='rgba(0,0,0,.5)'; ctx.fillRect(ox-2,oy-2,MS*ms+4,MS*ms+4);
  for(let y=0;y<MS;y++) for(let x=0;x<MS;x++) if(seen.has(x+','+y)) { ctx.fillStyle = map[y][x]==='#' ? '#94a3b8' : '#1e293b'; ctx.fillRect(ox+x*ms,oy+y*ms,ms,ms); }
  ctx.fillStyle='#facc15'; ctx.fillRect(ox+px*ms-1.5,oy+py*ms-1.5,3,3);
  text('Level '+level+'   🔑 '+(KEYS-keysLeft)+'/'+KEYS+'   Score '+score, 8, 18, 13); if(MONSTERS) text('❤'.repeat(Math.max(0,hp)), 8, 36, 13, '#f87171');
  if(state==='over') overlay('YOU WERE CAUGHT','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'raycast',
  'raycast-maze',
  'Maze Escape (Retro 3D)',
  '🧭',
  'Action',
  'Walk through a 3D maze drawn with ray-casting — the same trick as the first 3D games. ↑↓ walk, ←→ turn. Find every 🔑, then the exit. The map fills in as you explore. Each level is a new, bigger maze.',
);
GV(
  'raycast',
  'raycast-dungeon',
  'Dungeon Crawler (Retro 3D)',
  '👹',
  'Action',
  'A darker maze with monsters that hunt you. SPACE shoots. Collect the keys and escape.',
  { MONSTERS: true, WALL_HUE: 15, KEYS: 2, LOOPS: 2 },
);

GK('airhockey', {
  defaults: {
    AI_SPEED: [260, 'computer mallet speed'],
    WIN_SCORE: [7, 'goals to win'],
    GOAL_SIZE: [110, 'goal width'],
  },
  body: `
let me, cpu, puck, sl, sr, state, pause;
function reset(dir){ puck={x:W/2,y:H/2,vx:dir*60,vy:rand(-40,40),r:12}; pause=0.6; }
function start(){ me={x:70,y:H/2,r:20,vx:0,vy:0}; cpu={x:W-70,y:H/2,r:20,vx:0,vy:0}; sl=0; sr=0; state='play'; reset(pick([-1,1])); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function collide(m){
  const d=dist(m.x,m.y,puck.x,puck.y), min=m.r+puck.r; if(d>=min||d===0) return;
  const nx=(puck.x-m.x)/d, ny=(puck.y-m.y)/d; puck.x=m.x+nx*min; puck.y=m.y+ny*min;
  const rel=(puck.vx-m.vx)*nx+(puck.vy-m.vy)*ny; if(rel<0){ puck.vx-=1.9*rel*nx; puck.vy-=1.9*rel*ny; }
  const sp=Math.hypot(puck.vx,puck.vy); if(sp>820){ puck.vx*=820/sp; puck.vy*=820/sp; } beep(300,0.03);
}
function update(dt){
  if(state==='play'){
    const ox=me.x, oy=me.y;
    if(clicked){ me.x += (mouseX-me.x)*Math.min(1,dt*20); me.y += (mouseY-me.y)*Math.min(1,dt*20); }
    if(keys.ArrowLeft) me.x-=360*dt; if(keys.ArrowRight) me.x+=360*dt; if(keys.ArrowUp) me.y-=360*dt; if(keys.ArrowDown) me.y+=360*dt;
    me.x=clamp(me.x,me.r,W/2-me.r); me.y=clamp(me.y,me.r,H-me.r); me.vx=(me.x-ox)/dt; me.vy=(me.y-oy)/dt;
    const cx=cpu.x, cy=cpu.y;
    const tx = puck.x>W/2 ? puck.x+14 : W-70, ty = puck.x>W/2 ? puck.y : H/2+(puck.y-H/2)*0.5;
    const dx=tx-cpu.x, dy=ty-cpu.y, dd=Math.hypot(dx,dy)||1, step=Math.min(dd,AI_SPEED*dt);
    cpu.x+=dx/dd*step; cpu.y+=dy/dd*step; cpu.x=clamp(cpu.x,W/2+cpu.r,W-cpu.r); cpu.y=clamp(cpu.y,cpu.r,H-cpu.r); cpu.vx=(cpu.x-cx)/dt; cpu.vy=(cpu.y-cy)/dt;
    pause-=dt;
    if(pause<=0){
      for(let s=0;s<3;s++){ puck.x+=puck.vx*dt/3; puck.y+=puck.vy*dt/3; collide(me); collide(cpu);
        if(puck.y<puck.r){ puck.y=puck.r; puck.vy=Math.abs(puck.vy); } if(puck.y>H-puck.r){ puck.y=H-puck.r; puck.vy=-Math.abs(puck.vy); }
        const inGoal = Math.abs(puck.y-H/2) < GOAL_SIZE/2;
        if(puck.x<puck.r && !inGoal){ puck.x=puck.r; puck.vx=Math.abs(puck.vx); } if(puck.x>W-puck.r && !inGoal){ puck.x=W-puck.r; puck.vx=-Math.abs(puck.vx); }
        if(puck.x<-puck.r){ sr++; beep(200,0.3,'sawtooth'); reset(1); break; } if(puck.x>W+puck.r){ sl++; beep(880,0.3,'triangle'); reset(-1); break; } }
      puck.vx*=Math.pow(0.7,dt); puck.vy*=Math.pow(0.7,dt);
    }
    if(sl>=WIN_SCORE||sr>=WIN_SCORE){ state='over'; gameOver(sl*20+(sl>sr?100:0), sl>sr?'You win!':'The computer wins.'); }
  }
  clear('#e0f2fe');
  ctx.strokeStyle='#93c5fd'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(W/2,0); ctx.lineTo(W/2,H); ctx.stroke(); ctx.beginPath(); ctx.arc(W/2,H/2,50,0,Math.PI*2); ctx.stroke();
  rect(0,H/2-GOAL_SIZE/2,5,GOAL_SIZE,'#ef4444'); rect(W-5,H/2-GOAL_SIZE/2,5,GOAL_SIZE,'#ef4444');
  circle(puck.x,puck.y,puck.r,'#0f172a');
  circle(me.x,me.y,me.r,'#2563eb'); circle(me.x,me.y,me.r*0.45,'#93c5fd');
  circle(cpu.x,cpu.y,cpu.r,'#dc2626'); circle(cpu.x,cpu.y,cpu.r*0.45,'#fca5a5');
  text(sl, W/2-40, 34, 28, '#2563eb', 'center'); text(sr, W/2+40, 34, 28, '#dc2626', 'center');
  if(state==='over') overlay(sl>sr?'YOU WIN! 🏆':'COMPUTER WINS','Press SPACE or tap to play again', sl>sr?'#86efac':'#f87171');
}`,
});
GV(
  'airhockey',
  'airhockey',
  'Air Hockey',
  '🏒',
  'Racing & Sports',
  "Move your blue mallet with the mouse/finger (or arrow keys) and smash the puck into the computer's goal. First to 7.",
);

GK('golf', {
  defaults: {
    HOLES: [
      [
        { start: [60, 160], hole: [420, 160], par: 2, walls: [], water: [] },
        { start: [60, 270], hole: [420, 60], par: 3, walls: [[200, 0, 30, 220]], water: [] },
        { start: [60, 60], hole: [60, 270], par: 3, walls: [[0, 140, 360, 24]], water: [] },
        {
          start: [240, 285],
          hole: [240, 40],
          par: 3,
          walls: [
            [110, 150, 100, 18],
            [270, 150, 100, 18],
            [195, 95, 90, 14],
          ],
          water: [],
        },
        { start: [50, 160], hole: [430, 160], par: 3, walls: [], water: [[180, 60, 120, 200]] },
        {
          start: [50, 285],
          hole: [430, 40],
          par: 4,
          walls: [
            [120, 0, 24, 240],
            [240, 80, 24, 240],
            [360, 0, 24, 240],
          ],
          water: [],
        },
      ],
      'each hole: start, hole, par, walls and water as [x, y, width, height]',
    ],
    FRICTION: [0.45, 'how quickly the ball slows (lower = faster stop)'],
  },
  body: `
const NO_PAD = true;
let hi, ball, strokes, total, state, aim=null, last, msg='';
function load(){ const h=HOLES[hi]; ball={x:h.start[0],y:h.start[1],vx:0,vy:0}; last={x:ball.x,y:ball.y}; strokes=0; }
function start(){ hi=0; total=0; state='play'; load(); newRound(); }
start();
const moving = () => Math.hypot(ball.vx,ball.vy) > 4;
canvas.addEventListener('pointerdown', ()=>{ if(state!=='play'){ start(); return; } if(!moving()) aim={x:mouseX,y:mouseY}; });
addEventListener('pointerup', ()=>{ if(!aim) return; const dx=ball.x-mouseX, dy=ball.y-mouseY, p=Math.min(Math.hypot(dx,dy),160); aim=null; if(p<8) return;
  const a=Math.atan2(dy,dx); ball.vx=Math.cos(a)*p*4.2; ball.vy=Math.sin(a)*p*4.2; last={x:ball.x,y:ball.y}; strokes++; beep(300,0.05); });
let kAng=0, kPow=0, charging=false;
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function inRect(x,y,r,pad){ return x>r[0]-pad && x<r[0]+r[2]+pad && y>r[1]-pad && y<r[1]+r[3]+pad; }
function update(dt){
  const h=HOLES[hi], R=6;
  if(state==='play'){
    if(!moving()){
      if(keys.ArrowLeft) kAng-=2.5*dt; if(keys.ArrowRight) kAng+=2.5*dt;
      if(keys[' ']){ charging=true; kPow=Math.min(160,kPow+140*dt); }
      else if(charging){ charging=false; ball.vx=Math.cos(kAng)*kPow*4.2; ball.vy=Math.sin(kAng)*kPow*4.2; last={x:ball.x,y:ball.y}; strokes++; kPow=0; beep(300,0.05); }
    }
    const steps=4;
    for(let s=0;s<steps;s++){
      ball.x += ball.vx*dt/steps;
      if(ball.x<R||ball.x>W-R||h.walls.some(w=>inRect(ball.x,ball.y,w,R))){ ball.x -= ball.vx*dt/steps; ball.vx*=-0.8; beep(500,0.02); }
      ball.y += ball.vy*dt/steps;
      if(ball.y<R||ball.y>H-R||h.walls.some(w=>inRect(ball.x,ball.y,w,R))){ ball.y -= ball.vy*dt/steps; ball.vy*=-0.8; beep(500,0.02); }
    }
    const f=Math.pow(FRICTION,dt); ball.vx*=f; ball.vy*=f; if(!moving()){ ball.vx=0; ball.vy=0; }
    if(h.water.some(w=>inRect(ball.x,ball.y,w,0))){ ball.x=last.x; ball.y=last.y; ball.vx=ball.vy=0; strokes++; msg='Splash! +1 stroke'; beep(150,0.3,'sine'); setTimeout(()=>msg='',1500); }
    const dh=dist(ball.x,ball.y,h.hole[0],h.hole[1]);
    if(dh<9 && Math.hypot(ball.vx,ball.vy)<320){
      total += strokes; const diff=strokes-h.par;
      msg = strokes===1?'HOLE IN ONE! 🎉':diff<=-2?'Eagle!':diff===-1?'Birdie!':diff===0?'Par':diff===1?'Bogey':'+'+diff; beep(990,0.3,'triangle'); log('Hole '+(hi+1)+': '+strokes+' strokes — '+msg);
      hi++; if(hi>=HOLES.length){ state='done'; const par=HOLES.reduce((s,x)=>s+x.par,0); gameOver(Math.max(0,(par*2-total))*50, 'Round finished in '+total+' strokes (par '+par+').'); } else load();
      setTimeout(()=>msg='',1800);
    } else if(dh<40 && Math.hypot(ball.vx,ball.vy)<200){ ball.vx += (h.hole[0]-ball.x)*0.6*dt; ball.vy += (h.hole[1]-ball.y)*0.6*dt; }
  }
  clear('#4ade80');
  ctx.fillStyle='#22c55e'; for(let x=0;x<W;x+=40) for(let y=(x/40)%2*20;y<H;y+=40) ctx.fillRect(x,y,20,20);
  h.water.forEach(w=>rect(w[0],w[1],w[2],w[3],'#38bdf8'));
  h.walls.forEach(w=>rect(w[0],w[1],w[2],w[3],'#78350f'));
  circle(h.hole[0],h.hole[1],9,'#111'); rect(h.hole[0]-1,h.hole[1]-34,2,34,'#e5e7eb'); ctx.fillStyle='#ef4444'; ctx.beginPath(); ctx.moveTo(h.hole[0]+1,h.hole[1]-34); ctx.lineTo(h.hole[0]+18,h.hole[1]-28); ctx.lineTo(h.hole[0]+1,h.hole[1]-22); ctx.fill();
  circle(ball.x,ball.y,R,'#fff');
  if(aim){ const dx=ball.x-mouseX, dy=ball.y-mouseY, p=Math.min(Math.hypot(dx,dy),160), a=Math.atan2(dy,dx); ctx.strokeStyle='rgba(255,255,255,.8)'; ctx.setLineDash([6,6]); ctx.beginPath(); ctx.moveTo(ball.x,ball.y); ctx.lineTo(ball.x+Math.cos(a)*p,ball.y+Math.sin(a)*p); ctx.stroke(); ctx.setLineDash([]); rect(10,H-16,p,8,p>120?'#ef4444':'#facc15'); }
  else if(!moving() && state==='play'){ ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.beginPath(); ctx.moveTo(ball.x,ball.y); ctx.lineTo(ball.x+Math.cos(kAng)*30,ball.y+Math.sin(kAng)*30); ctx.stroke(); if(kPow) rect(10,H-16,kPow,8,'#facc15'); }
  text('Hole '+Math.min(hi+1,HOLES.length)+'/'+HOLES.length+'   Par '+(HOLES[Math.min(hi,HOLES.length-1)].par)+'   Strokes '+strokes+'   Total '+total, 8, 18, 13, '#052e16');
  if(msg) text(msg, W/2, 50, 22, '#fff', 'center');
  if(state==='done') overlay('ROUND COMPLETE ⛳','Total '+total+' strokes — tap to play again','#fde047');
}`,
});
GV(
  'golf',
  'golf',
  'Mini Golf',
  '⛳',
  'Racing & Sports',
  'Six holes with walls and water. Drag back from the ball and let go to putt (like a slingshot) — or aim with ← → and hold SPACE for power.',
);

GK('hoops', {
  defaults: {
    TIME: [60, 'seconds'],
    GRAVITY: [700, 'gravity'],
    MOVING_HOOP: [false, 'true = the hoop slides up and down'],
  },
  body: `
const NO_PAD = true;
let ball, hoop, score, time, state, aim=null, shots, made, streak, scoredThis, t=0;
function newBall(){ ball={x:rand(50,180),y:H-50,vx:0,vy:0,r:11,flying:false}; scoredThis=false; }
function start(){ hoop={x:W-80,y:130}; score=0; time=TIME; state='play'; shots=0; made=0; streak=0; newBall(); newRound(); }
start();
canvas.addEventListener('pointerdown', ()=>{ if(state!=='play'){ start(); return; } if(!ball.flying) aim=true; });
addEventListener('pointerup', ()=>{ if(!aim) return; aim=null; const dx=ball.x-mouseX, dy=ball.y-mouseY, p=Math.min(Math.hypot(dx,dy),150); if(p<10) return; ball.vx=dx/Math.hypot(dx,dy)*p*4.4; ball.vy=dy/Math.hypot(dx,dy)*p*4.4; ball.flying=true; shots++; beep(250,0.05); });
let kAng=-0.9, kPow=0, charging=false;
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function rim(px){ const d=dist(ball.x,ball.y,px,hoop.y), min=ball.r+3; if(d<min){ const nx=(ball.x-px)/d, ny=(ball.y-hoop.y)/d; ball.x=px+nx*min; ball.y=hoop.y+ny*min; const v=ball.vx*nx+ball.vy*ny; if(v<0){ ball.vx-=1.6*v*nx; ball.vy-=1.6*v*ny; } beep(400,0.02); } }
function update(dt){
  t += dt;
  if(MOVING_HOOP) hoop.y = 130 + Math.sin(t*1.2)*60;
  if(state==='play'){
    time -= dt; if(time<=0 && !ball.flying){ state='over'; gameOver(score, made+' of '+shots+' shots made.'); }
    if(!ball.flying){
      if(keys.ArrowUp) kAng-=1.5*dt; if(keys.ArrowDown) kAng+=1.5*dt; kAng=clamp(kAng,-1.5,-0.2);
      if(keys[' ']){ charging=true; kPow=Math.min(150,kPow+120*dt); }
      else if(charging){ charging=false; ball.vx=Math.cos(kAng)*kPow*4.4; ball.vy=Math.sin(kAng)*kPow*4.4; ball.flying=true; shots++; kPow=0; beep(250,0.05); }
    } else {
      const py = ball.y;
      ball.vy += GRAVITY*dt; ball.x += ball.vx*dt; ball.y += ball.vy*dt;
      rim(hoop.x-22); rim(hoop.x+22);
      if(ball.x+ball.r>hoop.x+32 && ball.x<hoop.x+40 && ball.y>hoop.y-70 && ball.y<hoop.y+12){ ball.x=hoop.x+32-ball.r; ball.vx=-Math.abs(ball.vx)*0.6; }
      if(!scoredThis && py<hoop.y && ball.y>=hoop.y && ball.x>hoop.x-20 && ball.x<hoop.x+20 && ball.vy>0){ scoredThis=true; made++; streak++; const pts = 2 + (streak>=3?1:0) + (ball.x<0?0:0); score+=pts; beep(990,0.15,'triangle'); log(streak>=3?'🔥 On fire! +'+pts:'Swish! +'+pts); }
      if(ball.y>H+30 || ball.x<-40 || ball.x>W+40){ if(!scoredThis) streak=0; newBall(); }
      if(ball.y>H-ball.r){ ball.y=H-ball.r; ball.vy*=-0.5; ball.vx*=0.8; if(Math.abs(ball.vy)<60){ if(!scoredThis) streak=0; newBall(); } }
    }
  }
  clear('#fde68a');
  rect(0,H-20,W,20,'#b45309');
  rect(hoop.x+32,hoop.y-70,6,82,'#f8fafc'); rect(hoop.x+38,hoop.y-10,10,H,'#6b7280');
  ctx.strokeStyle='#ea580c'; ctx.lineWidth=4; ctx.beginPath(); ctx.moveTo(hoop.x-22,hoop.y); ctx.lineTo(hoop.x+22,hoop.y); ctx.stroke();
  ctx.strokeStyle='#e5e7eb'; ctx.lineWidth=1; for(let i=0;i<5;i++){ ctx.beginPath(); ctx.moveTo(hoop.x-22+i*11,hoop.y); ctx.lineTo(hoop.x-14+i*7,hoop.y+26); ctx.stroke(); }
  circle(ball.x,ball.y,ball.r,'#ea580c'); ctx.strokeStyle='#7c2d12'; ctx.beginPath(); ctx.moveTo(ball.x-ball.r,ball.y); ctx.lineTo(ball.x+ball.r,ball.y); ctx.stroke();
  if(aim){ const dx=ball.x-mouseX, dy=ball.y-mouseY, d=Math.hypot(dx,dy)||1, p=Math.min(d,150); ctx.strokeStyle='rgba(0,0,0,.5)'; ctx.setLineDash([5,5]); ctx.beginPath(); ctx.moveTo(ball.x,ball.y); ctx.lineTo(ball.x+dx/d*p,ball.y+dy/d*p); ctx.stroke(); ctx.setLineDash([]); }
  else if(!ball.flying){ ctx.strokeStyle='rgba(0,0,0,.35)'; ctx.beginPath(); ctx.moveTo(ball.x,ball.y); ctx.lineTo(ball.x+Math.cos(kAng)*40,ball.y+Math.sin(kAng)*40); ctx.stroke(); if(kPow) rect(10,H-14,kPow,6,'#dc2626'); }
  text('Score '+score+'   Made '+made+'/'+shots, 10, 22, 15, '#78350f'); text('⏱ '+Math.max(0,Math.ceil(time)), W-10, 22, 15, '#78350f', 'right');
  if(state==='over') overlay('FINAL BUZZER! 🏀','Score '+score+' — tap to play again','#fde047');
}`,
});
GV(
  'hoops',
  'hoops',
  'Basketball Hoops',
  '🏀',
  'Racing & Sports',
  'Drag back from the ball and release to shoot (or aim with ↑↓ and hold SPACE). Three in a row puts you on fire for bonus points. 60 seconds!',
);
GV(
  'hoops',
  'hoops-moving',
  'Moving Hoop',
  '🏀',
  'Racing & Sports',
  'The hoop slides up and down — time your shot.',
  { MOVING_HOOP: true },
);

GK('penalty', {
  defaults: {
    KEEPER_SKILL: [0.45, '0 = keeper guesses, 1 = keeper reads you'],
    KICKS: [10, 'kicks per round'],
  },
  body: `
const NO_PAD = true;
const GX=W/2-150, GY=40, GW=300, GH=120;
let aimX, aimY, ball, keeper, kicks, goals, state, msg, msgT, roundN;
function start(){ kicks=0; goals=0; state='aim'; roundN=1; msg=''; msgT=0; resetKick(); newRound(); }
function resetKick(){ aimX=W/2; aimY=GY+GH/2; ball={x:W/2,y:H-40,t:0,tx:0,ty:0,flying:false}; keeper={x:W/2,y:GY+GH-36,tx:W/2,ty:GY+GH-36,w:52,h:60}; if(state!=='over') state='aim'; }
start();
function shoot(){
  if(state!=='aim') return;
  state='fly'; ball.flying=true; ball.t=0; ball.tx=aimX+rand(-8,8); ball.ty=aimY+rand(-6,6); beep(200,0.08);
  const read = Math.random()<KEEPER_SKILL;
  keeper.tx = read ? ball.tx : pick([GX+40,W/2,GX+GW-40]); keeper.ty = read ? clamp(ball.ty-20,GY,GY+GH-40) : GY+rand(20,GH-50);
}
function onClick(mx,my){ if(state==='over'){ start(); return; } if(state==='aim'){ aimX=mx; aimY=my; shoot(); } }
function onKey(k){ if(state==='over' && (k===' '||k==='Enter')){ start(); return; } if(k===' ') shoot(); }
function update(dt){
  if(state==='aim'){ if(keys.ArrowLeft) aimX-=200*dt; if(keys.ArrowRight) aimX+=200*dt; if(keys.ArrowUp) aimY-=160*dt; if(keys.ArrowDown) aimY+=160*dt; if(!keys.ArrowLeft&&!keys.ArrowRight&&!keys.ArrowUp&&!keys.ArrowDown){ aimX+=(mouseX-aimX)*Math.min(1,dt*10); aimY+=(Math.min(mouseY,H-80)-aimY)*Math.min(1,dt*10); } aimX=clamp(aimX,GX-40,GX+GW+40); aimY=clamp(aimY,GY-30,GY+GH+20); }
  if(state==='fly'){
    ball.t += dt/0.55; const k=Math.min(1,ball.t);
    ball.x = W/2 + (ball.tx-W/2)*k; ball.y = (H-40) + (ball.ty-(H-40))*k - Math.sin(k*Math.PI)*30;
    keeper.x += (keeper.tx-keeper.x)*Math.min(1,dt*7); keeper.y += (keeper.ty-keeper.y)*Math.min(1,dt*7);
    if(k>=1){
      kicks++;
      const inGoal = ball.tx>GX+8 && ball.tx<GX+GW-8 && ball.ty>GY+6 && ball.ty<GY+GH;
      const saved = Math.abs(ball.tx-keeper.x)<keeper.w/2+8 && Math.abs(ball.ty-(keeper.y+keeper.h/2))<keeper.h/2+8;
      if(!inGoal){ msg='MISSED! Wide of the post'; beep(150,0.3,'sawtooth'); }
      else if(saved){ msg='SAVED by the keeper!'; beep(180,0.3,'sawtooth'); }
      else { goals++; msg='GOOOAL! ⚽'; beep(990,0.4,'triangle'); }
      msgT=1.3; state='result';
    }
  }
  if(state==='result'){ msgT-=dt; if(msgT<=0){ if(kicks>=KICKS){ state='over'; gameOver(goals*100, goals+' goals from '+kicks+' penalties.'); } else resetKick(); } }
  clear('#16a34a');
  ctx.fillStyle='#15803d'; for(let y=0;y<H;y+=40) ctx.fillRect(0,y,W,20);
  rect(GX-6,GY-6,GW+12,6,'#f8fafc'); rect(GX-6,GY-6,6,GH+6,'#f8fafc'); rect(GX+GW,GY-6,6,GH+6,'#f8fafc');
  ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.lineWidth=1; for(let x=GX;x<=GX+GW;x+=15){ ctx.beginPath(); ctx.moveTo(x,GY); ctx.lineTo(x,GY+GH); ctx.stroke(); } for(let y=GY;y<=GY+GH;y+=15){ ctx.beginPath(); ctx.moveTo(GX,y); ctx.lineTo(GX+GW,y); ctx.stroke(); }
  ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.strokeRect(W/2-190,GY+GH,380,70);
  ctx.font='54px sans-serif'; ctx.textAlign='center'; ctx.fillText('🧤',keeper.x,keeper.y+46);
  circle(W/2,H-40,3,'#fff');
  ctx.font=Math.round(26-Math.min(1,ball.t)*10)+'px sans-serif'; ctx.fillText('⚽',ball.x,ball.y+8);
  if(state==='aim'){ ctx.strokeStyle='#facc15'; ctx.lineWidth=2; ctx.beginPath(); ctx.arc(aimX,aimY,10,0,Math.PI*2); ctx.moveTo(aimX-15,aimY); ctx.lineTo(aimX+15,aimY); ctx.moveTo(aimX,aimY-15); ctx.lineTo(aimX,aimY+15); ctx.stroke(); }
  text('Goals '+goals+' / Kicks '+kicks+' of '+KICKS, 10, H-10, 14); if(state==='aim') text('Aim and click (or arrows + SPACE)', W-10, H-10, 12, '#dcfce7', 'right');
  if(msgT>0) text(msg, W/2, H/2+40, 26, '#fff', 'center');
  if(state==='over') overlay('FULL TIME','Scored '+goals+' of '+KICKS+' — tap to take more penalties','#fde047');
}`,
});
GV(
  'penalty',
  'penalty',
  'Penalty Shootout',
  '⚽',
  'Racing & Sports',
  'Aim with the mouse (or arrow keys) and shoot. Pick the corners — the keeper is reading you! Ten kicks per round.',
);

GK('cricket', {
  defaults: {
    OVERS: [2, 'overs to bat'],
    WICKETS: [3, 'wickets you have'],
    PACE: [1, 'bowling speed (1 = medium, 1.5 = fast)'],
  },
  body: `
const NO_PAD = true;
const BAT_Y = H-62, STUMP_X = W/2;
let ball, runs, wkts, balls, state, msg, msgT, shot, swingT;
function start(){ runs=0; wkts=0; balls=0; state='bowl'; msg='Press SPACE or tap to swing when the ball reaches the bat'; msgT=3; nextBall(); newRound(); }
function nextBall(){ ball={x:W/2+rand(-30,30),y:60,vx:0,vy:0,line:STUMP_X+rand(-28,28),wait:1.1,live:false,hitAway:false}; shot=null; swingT=0; }
start();
function over(){ return Math.floor(balls/6)+'.'+(balls%6); }
function swing(){
  if(state==='over'){ start(); return; }
  if(!ball.live || swingT>0) return;
  swingT=0.25; beep(300,0.04,'square');
  const off = Math.abs(ball.y - BAT_Y);
  if(off>30) return;  // swung too early or too late — the ball keeps going
  let r = off<5?6:off<10?4:off<16?2:off<22?1:0;
  if(off>=22 && Math.random()<0.4){ result(-1,'Edged and CAUGHT!'); ball.live=false; return; }
  const ang = -Math.PI/2 + (ball.y<BAT_Y ? -1 : 1)*rand(0.2,1.2)*(r>=4?1:0.6);
  ball.vx = Math.cos(ang)*(150+r*70); ball.vy = Math.sin(ang)*(150+r*70); ball.hitAway=true; ball.live=false;
  result(r, r===6?'SIX! 🚀':r===4?'FOUR! 🏏':r ? r+' run'+(r>1?'s':'') : 'Defended');
}
function result(r,m){
  balls++; msg=m; msgT=1.4;
  if(r<0){ wkts++; beep(110,0.5,'sawtooth'); } else { runs+=r; if(r>=4) beep(990,0.3,'triangle'); }
  state='after';
}
function onKey(k){ if(k===' '||k==='Enter'||k==='ArrowUp') swing(); }
function onClick(){ swing(); }
function update(dt){
  swingT -= dt;
  if(state==='bowl'){
    ball.wait -= dt;
    if(ball.wait<=0 && !ball.live && !ball.hitAway){ ball.live=true; const sp=(260+rand(-30,40))*PACE; const d=dist(ball.x,ball.y,ball.line,H); ball.vx=(ball.line-ball.x)/d*sp; ball.vy=(H-ball.y)/d*sp; beep(500,0.03); }
    if(ball.live){ ball.x+=ball.vx*dt; ball.y+=ball.vy*dt;
      if(ball.y>BAT_Y+34){ ball.live=false; if(Math.abs(ball.x-STUMP_X)<14) result(-1,'BOWLED! The stumps are down'); else result(0,'Dot ball'); } }
  }
  if(ball.hitAway){ ball.x+=ball.vx*dt; ball.y+=ball.vy*dt; }
  if(state==='after'){ msgT-=dt; if(msgT<=0){ if(wkts>=WICKETS || balls>=OVERS*6){ state='over'; gameOver(runs, 'Innings over: '+runs+'/'+wkts+' in '+over()+' overs'); } else { state='bowl'; nextBall(); } } }
  clear('#15803d');
  ctx.fillStyle='#166534'; for(let r=40;r<W;r+=60){ ctx.beginPath(); ctx.arc(W/2,H/2,r,0,Math.PI*2); ctx.lineWidth=18; ctx.strokeStyle='rgba(0,0,0,.05)'; ctx.stroke(); }
  rect(W/2-36,30,72,H-30,'#d6b98c');
  ctx.strokeStyle='#fff'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(W/2-36,BAT_Y-6); ctx.lineTo(W/2+36,BAT_Y-6); ctx.stroke();
  [-8,0,8].forEach(o=>rect(STUMP_X+o-2,BAT_Y+10,4,28,'#f5f5f4')); [-8,0,8].forEach(o=>rect(STUMP_X+o-2,46,4,22,'#f5f5f4'));
  ctx.font='28px sans-serif'; ctx.textAlign='center'; ctx.fillText(ball.wait>0.4 && state==='bowl' ? '🏃' : '🧍', W/2+20, 60);
  ctx.save(); ctx.translate(STUMP_X-26,BAT_Y+8); ctx.rotate(swingT>0 ? -1.2+swingT*4 : 0.4); rect(-4,-40,8,44,'#a16207'); rect(-3,0,6,14,'#1f2937'); ctx.restore();
  if(ball.live || ball.hitAway) circle(ball.x,ball.y,5,'#dc2626');
  ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fillRect(W/2-36,BAT_Y-10,72,20);
  rect(8,8,150,46,'rgba(0,0,0,.45)'); text(runs+'/'+wkts, 16, 32, 22, '#fff'); text('Overs '+over()+' of '+OVERS, 16, 48, 12, '#d1fae5');
  if(msgT>0) text(msg, W/2, H/2, 20, '#fff', 'center');
  if(state==='over') overlay('INNINGS OVER','You scored '+runs+'/'+wkts+' — tap to bat again','#fde047');
}`,
});
GV(
  'cricket',
  'cricket',
  'Cricket Batting',
  '🏏',
  'Racing & Sports',
  "Time your shot! Press SPACE or tap as the ball reaches the white zone: perfect timing hits a SIX. Miss a straight ball and you're bowled. Two overs, three wickets.",
);
GV(
  'cricket',
  'cricket-t20',
  'Cricket: Power Play',
  '🔥',
  'Racing & Sports',
  'Fast bowling for five overs — how many can you score?',
  { OVERS: 5, WICKETS: 5, PACE: 1.45 },
);

GK('colorclash', {
  defaults: { TIME: [30, 'seconds'] },
  body: `
const NO_PAD = true;
const C = [['RED','#ef4444'],['BLUE','#3b82f6'],['GREEN','#22c55e'],['YELLOW','#eab308'],['PURPLE','#a855f7'],['ORANGE','#f97316']];
let word, ink, score, time, state, streak, flashC='', flashT=0;
function next(){ word=pick(C); ink = Math.random()<0.5 ? word : pick(C); }
function start(){ score=0; time=TIME; state='play'; streak=0; next(); newRound(); }
start();
function answer(yes){
  if(state!=='play'){ start(); return; }
  const match = word[0]===ink[0];
  if(yes===match){ streak++; score += 1 + Math.floor(streak/5); flashC='#22c55e'; beep(800,0.04,'triangle'); }
  else { streak=0; score=Math.max(0,score-1); flashC='#ef4444'; beep(160,0.1,'sawtooth'); }
  flashT=0.2; next();
}
function onKey(k){ if(k==='ArrowRight'||k==='y'||k==='Y') answer(true); if(k==='ArrowLeft'||k==='n'||k==='N') answer(false); if(state!=='play' && (k===' '||k==='Enter')) start(); }
function onClick(mx){ answer(mx>W/2); }
function update(dt){
  if(state==='play'){ time-=dt; if(time<=0){ state='over'; gameOver(score); } }
  flashT-=dt;
  clear(flashT>0 ? flashC : '#f8fafc');
  text('Does the COLOUR of the word match what it SAYS?', W/2, 40, 14, '#334155', 'center');
  text(word[0], W/2, 150, 64, ink[1], 'center');
  rect(30,210,190,70,'#fecaca'); text('◀ NO', 125, 254, 24, '#991b1b', 'center');
  rect(W-220,210,190,70,'#bbf7d0'); text('YES ▶', W-125, 254, 24, '#166534', 'center');
  text('Score '+score+(streak>=5?'  🔥'+streak:''), 10, H-10, 14, '#0f172a'); text('⏱ '+Math.max(0,Math.ceil(time)), W-10, H-10, 14, '#0f172a', 'right');
  if(state==='over') overlay('TIME!','Score '+score+' — tap to play again','#fde047');
}`,
});
GV(
  'colorclash',
  'colorclash',
  'Colour Clash',
  '🎨',
  'Learning',
  'A brain test (the Stroop effect): does the ink colour match the word? Answer fast with ← (no) and → (yes), or tap.',
);

GK('typing', {
  defaults: {
    WORDS: [
      [
        'the',
        'and',
        'you',
        'that',
        'was',
        'for',
        'are',
        'with',
        'his',
        'they',
        'this',
        'have',
        'from',
        'word',
        'what',
        'some',
        'other',
        'time',
        'could',
        'people',
        'water',
        'first',
        'great',
        'learn',
        'school',
        'friend',
        'happy',
        'world',
        'light',
        'river',
        'music',
        'study',
        'teacher',
        'mountain',
        'computer',
        'language',
        'science',
        'history',
      ],
      'words that fall',
    ],
    SPEED: [30, 'falling speed'],
    LIVES: [5, 'words you may miss'],
  },
  body: `
const NO_PAD = true, TYPING = true;
let words, typed, score, lives, state, spawn, t, wpmChars;
function start(){ words=[]; typed=''; score=0; lives=LIVES; state='play'; spawn=0; t=0; wpmChars=0; newRound(); }
start();
function onKey(k){
  if(state!=='play'){ if(k==='Enter'||k===' ') start(); return; }
  if(k==='Backspace'){ typed=typed.slice(0,-1); return; }
  if(k==='Escape'){ typed=''; return; }
  if(k.length!==1 || k===' ') return;
  const nt = typed + k.toLowerCase();
  if(words.some(w=>w.w.startsWith(nt))){ typed=nt; beep(700,0.01,'square',0.02);
    const done = words.find(w=>w.w===typed);
    if(done){ done.dead=true; score+=done.w.length; wpmChars+=done.w.length+1; typed=''; beep(1000,0.05,'triangle'); } }
  else beep(150,0.04);
}
function update(dt){
  if(state==='play'){
    t+=dt; spawn-=dt;
    if(spawn<=0){ spawn=Math.max(0.9, 2.4-t*0.02); ctx.font='bold 18px monospace'; const w=pick(WORDS).toLowerCase(); words.push({w,x:rand(10,W-ctx.measureText(w).width-10),y:-10,v:(SPEED+t*0.6)*rand(0.8,1.2)}); }
    words.forEach(w=>{ w.y+=w.v*dt; if(w.y>H-30 && !w.dead){ w.dead=true; lives--; beep(120,0.3,'sawtooth'); if(lives<=0){ state='over'; gameOver(score, 'About '+Math.round(wpmChars/5/(t/60))+' words per minute'); } if(typed && w.w.startsWith(typed)) typed=''; } });
    words=words.filter(w=>!w.dead);
  }
  clear('#0f172a');
  ctx.font='bold 18px monospace'; ctx.textAlign='left';
  words.forEach(w=>{ const m = typed && w.w.startsWith(typed); ctx.fillStyle='#e2e8f0'; ctx.fillText(w.w,w.x,w.y); if(m){ ctx.fillStyle='#22c55e'; ctx.fillText(typed,w.x,w.y); } });
  rect(0,H-30,W,30,'#1e293b'); ctx.fillStyle='#facc15'; ctx.fillText('> '+typed+(Math.floor(t*2)%2?'_':''),10,H-10);
  text('Score '+score, W-10, H-10, 14, '#fff', 'right'); text('❤ '+lives, W-10, 20, 14, '#fca5a5', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press ENTER to try again');
}`,
});
GV(
  'typing',
  'typing',
  'Typing Rain',
  '⌨️',
  'Learning',
  'Type the falling words before they hit the ground. Build real typing speed! (Needs a keyboard.)',
);
GV(
  'typing',
  'typing-code',
  'Code Typing',
  '💻',
  'Learning',
  'Type programming keywords: function, const, return, while…',
  {
    WORDS: [
      'function',
      'const',
      'let',
      'return',
      'while',
      'for',
      'if',
      'else',
      'class',
      'import',
      'export',
      'true',
      'false',
      'null',
      'array',
      'object',
      'string',
      'number',
      'console',
      'print',
      'def',
      'async',
      'await',
      'switch',
      'break',
      'loop',
      'variable',
      'boolean',
      'python',
      'html',
      'css',
      'javascript',
      'div',
      'style',
      'event',
    ],
  },
);
GV(
  'typing',
  'typing-science',
  'Science Typing',
  '🧪',
  'Learning',
  'Type science words like photosynthesis and electricity.',
  {
    WORDS: [
      'atom',
      'cell',
      'energy',
      'force',
      'gravity',
      'magnet',
      'oxygen',
      'carbon',
      'planet',
      'orbit',
      'neutron',
      'proton',
      'electron',
      'energy',
      'fossil',
      'volcano',
      'climate',
      'genetics',
      'evolution',
      'bacteria',
      'molecule',
      'reaction',
      'acid',
      'enzyme',
      'nucleus',
      'velocity',
      'friction',
      'photosynthesis',
      'ecosystem',
      'electricity',
    ],
    SPEED: 24,
  },
);

GK('mathrain', {
  defaults: {
    OPS: [['+'], 'which sums: + − × ÷'],
    MAX: [10, 'biggest number in a sum'],
    SPEED: [22, 'falling speed'],
    LIVES: [5, 'sums you may miss'],
  },
  body: `
const NO_PAD = true, TYPING = true;
let probs, typed, score, lives, state, spawn, t;
function make(){ const op=pick(OPS); let a=randInt(1,MAX), b=randInt(1,MAX), ans;
  if(op==='+') ans=a+b; else if(op==='−'){ if(b>a) [a,b]=[b,a]; ans=a-b; } else if(op==='×') ans=a*b; else { ans=a; a=a*b; }
  return {q:a+' '+op+' '+b, ans, x:rand(20,W-120), y:-10, v:(SPEED+t*0.5)*rand(0.8,1.2)}; }
function start(){ probs=[]; typed=''; score=0; lives=LIVES; state='play'; spawn=0; t=0; newRound(); }
start();
function check(){ const n=parseInt(typed,10); const p = probs.filter(p=>p.ans===n).sort((a,b)=>b.y-a.y)[0]; if(p){ p.dead=true; score+=10; beep(1000,0.06,'triangle'); } else if(typed){ beep(150,0.08); } typed=''; }
function onKey(k){
  if(state!=='play'){ if(k==='Enter'||k===' ') start(); return; }
  if(k>='0'&&k<='9' && typed.length<4){ typed+=k; const n=parseInt(typed,10); if(probs.some(p=>p.ans===n) && !probs.some(p=>String(p.ans).startsWith(typed) && p.ans!==n)) check(); }
  if(k==='Backspace') typed=typed.slice(0,-1);
  if(k==='Enter') check();
}
function onClick(mx,my){ if(state!=='play'){ start(); return; } for(let d=0;d<10;d++){ const x=W/2-200+d*40; if(my>H-34 && mx>x && mx<x+36) onKey(String(d)); } if(my>H-34 && mx>W/2+205) onKey('Enter'); }
function update(dt){
  if(state==='play'){
    t+=dt; spawn-=dt;
    if(spawn<=0){ spawn=Math.max(1.4, 3.2-t*0.02); probs.push(make()); }
    probs.forEach(p=>{ p.y+=p.v*dt; if(p.y>H-44 && !p.dead){ p.dead=true; lives--; beep(120,0.3,'sawtooth'); log(p.q+' = '+p.ans); if(lives<=0){ state='over'; gameOver(score); } } });
    probs=probs.filter(p=>!p.dead);
  }
  clear('#1e1b4b');
  probs.forEach(p=>{ rect(p.x-6,p.y-20,ctx.measureText(p.q).width+40,28,'#4338ca'); text(p.q+' = ?', p.x, p.y, 18, '#fff'); });
  rect(0,H-40,W,40,'#312e81');
  for(let d=0;d<10;d++){ const x=W/2-200+d*40; rect(x,H-34,36,28,'#4f46e5'); text(d,x+18,H-14,15,'#fff','center'); }
  rect(W/2+205,H-34,30,28,'#16a34a'); text('↵',W/2+220,H-14,15,'#fff','center');
  text('Answer: '+typed, 10, 22, 16, '#facc15'); text('Score '+score+'   ❤ '+lives, W-10, 22, 14, '#fff', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press ENTER or tap');
}`,
});
GV(
  'mathrain',
  'math-add',
  'Addition Attack',
  '➕',
  'Learning',
  'Sums fall from the sky — type the answer to blast them. Numbers up to 10, then faster and faster. Works with the on-screen number pad too.',
);
GV(
  'mathrain',
  'math-times',
  'Times Tables Rain',
  '✖️',
  'Learning',
  'Practise your times tables up to 12 × 12.',
  { OPS: ['×'], MAX: 12, SPEED: 18 },
);
GV(
  'mathrain',
  'math-mixed',
  'Mixed Maths Storm',
  '🧮',
  'Learning',
  'Add, subtract, multiply and divide — all at once.',
  { OPS: ['+', '−', '×', '÷'], MAX: 12, SPEED: 18 },
);

GK('quiz', {
  defaults: {
    TITLE: ['World Capitals', 'quiz name'],
    PER_ROUND: [10, 'questions per round'],
    SECONDS: [15, 'seconds per question'],
    QUESTIONS: [
      [
        ['Capital of Bangladesh?', 'Dhaka', 'Chattogram', 'Khulna', 'Sylhet'],
        ['Capital of Japan?', 'Tokyo', 'Osaka', 'Kyoto', 'Seoul'],
        ['Capital of Australia?', 'Canberra', 'Sydney', 'Melbourne', 'Perth'],
        ['Capital of Canada?', 'Ottawa', 'Toronto', 'Vancouver', 'Montreal'],
        ['Capital of Brazil?', 'Brasília', 'Rio de Janeiro', 'São Paulo', 'Lima'],
        ['Capital of Türkiye?', 'Ankara', 'Istanbul', 'Izmir', 'Baku'],
        ['Capital of Egypt?', 'Cairo', 'Alexandria', 'Giza', 'Tunis'],
        ['Capital of Nigeria?', 'Abuja', 'Lagos', 'Accra', 'Kano'],
        ['Capital of India?', 'New Delhi', 'Mumbai', 'Kolkata', 'Bengaluru'],
        ['Capital of Pakistan?', 'Islamabad', 'Karachi', 'Lahore', 'Peshawar'],
        ['Capital of Nepal?', 'Kathmandu', 'Pokhara', 'Thimphu', 'Lhasa'],
        ['Capital of Bhutan?', 'Thimphu', 'Paro', 'Kathmandu', 'Gangtok'],
        ['Capital of China?', 'Beijing', 'Shanghai', 'Hong Kong', 'Guangzhou'],
        ['Capital of France?', 'Paris', 'Lyon', 'Marseille', 'Brussels'],
        ['Capital of Germany?', 'Berlin', 'Munich', 'Hamburg', 'Vienna'],
        ['Capital of Italy?', 'Rome', 'Milan', 'Venice', 'Naples'],
        ['Capital of Spain?', 'Madrid', 'Barcelona', 'Seville', 'Lisbon'],
        ['Capital of Kenya?', 'Nairobi', 'Mombasa', 'Kampala', 'Dodoma'],
        ['Capital of Saudi Arabia?', 'Riyadh', 'Jeddah', 'Mecca', 'Doha'],
        ['Capital of Indonesia?', 'Jakarta', 'Bali', 'Surabaya', 'Manila'],
        ['Capital of Malaysia?', 'Kuala Lumpur', 'Penang', 'Singapore', 'Johor Bahru'],
        ['Capital of Myanmar?', 'Naypyidaw', 'Yangon', 'Mandalay', 'Bangkok'],
        ['Capital of Sri Lanka (commercial)?', 'Colombo', 'Kandy', 'Galle', 'Jaffna'],
        ['Capital of Russia?', 'Moscow', 'Saint Petersburg', 'Kyiv', 'Minsk'],
        ['Capital of the USA?', 'Washington, D.C.', 'New York', 'Los Angeles', 'Chicago'],
        ['Capital of Argentina?', 'Buenos Aires', 'Santiago', 'Montevideo', 'Córdoba'],
        ['Capital of South Korea?', 'Seoul', 'Busan', 'Pyongyang', 'Incheon'],
      ],
      'each question: [question, correct answer, wrong, wrong, wrong]',
    ],
  },
  body: `
const NO_PAD = true;
let qs, qi, opts, chosen, time, score, correct, state, wait;
function start(){ qs=shuffle(QUESTIONS.slice()).slice(0,PER_ROUND); qi=0; score=0; correct=0; state='play'; load(); newRound(); }
function load(){ const q=qs[qi]; opts=shuffle(q.slice(1).map((a,i)=>({a,ok:i===0}))); chosen=-1; time=SECONDS; wait=0; }
start();
function choose(i){
  if(state!=='play' || chosen>=0 || !opts[i]) return;
  chosen=i;
  if(opts[i].ok){ correct++; score += 10 + Math.ceil(time); beep(900,0.12,'triangle'); } else beep(150,0.25,'sawtooth');
  wait=1.3;
}
function onKey(k){ if(state!=='play'){ if(k===' '||k==='Enter') start(); return; } if(k>='1'&&k<='4') choose(+k-1); }
function onClick(mx,my){ if(state!=='play'){ start(); return; } opts.forEach((o,i)=>{ const x=20+(i%2)*(W/2-10), y=150+Math.floor(i/2)*78; if(mx>x&&mx<x+W/2-30&&my>y&&my<y+66) choose(i); }); }
function wrapText(s,x,y,max,size,color){ ctx.font='bold '+size+'px sans-serif'; const words=s.split(' '); let line='', yy=y; words.forEach(w=>{ const t=line?line+' '+w:w; if(ctx.measureText(t).width>max){ text(line,x,yy,size,color,'center'); line=w; yy+=size+4; } else line=t; }); text(line,x,yy,size,color,'center'); }
function update(dt){
  if(state==='play'){
    if(chosen<0){ time-=dt; if(time<=0){ chosen=99; wait=1.3; beep(150,0.25,'sawtooth'); } }
    else { wait-=dt; if(wait<=0){ qi++; if(qi>=qs.length){ state='over'; gameOver(score, correct+' of '+qs.length+' correct'); } else load(); } }
  }
  clear('#eef2ff');
  text(TITLE, 14, 24, 14, '#4338ca'); text('Question '+Math.min(qi+1,qs.length)+'/'+qs.length+'   Score '+score, W-14, 24, 14, '#4338ca', 'right');
  if(state==='play'){
    rect(14,34,(W-28)*Math.max(0,time)/SECONDS,6,time<5?'#ef4444':'#6366f1');
    wrapText(qs[qi][0], W/2, 80, W-60, 20, '#1e1b4b');
    opts.forEach((o,i)=>{ const x=20+(i%2)*(W/2-10), y=150+Math.floor(i/2)*78;
      let bg='#fff'; if(chosen>=0){ if(o.ok) bg='#86efac'; else if(i===chosen) bg='#fca5a5'; }
      rect(x,y,W/2-30,66,bg); ctx.strokeStyle='#c7d2fe'; ctx.strokeRect(x+0.5,y+0.5,W/2-31,65);
      text((i+1)+'', x+16, y+38, 14, '#a5b4fc', 'center'); wrapText(o.a, x+(W/2-30)/2+8, y+30, W/2-70, 15, '#1e1b4b'); });
  }
  if(state==='over') overlay('QUIZ COMPLETE','You got '+correct+'/'+qs.length+' — tap to play again', correct>=qs.length*0.7?'#16a34a':'#f59e0b');
}`,
});
GV(
  'quiz',
  'quiz-capitals',
  'Capital Cities Quiz',
  '🏛️',
  'Learning',
  'Ten quick questions on world capitals. Click an answer or press 1–4. Faster answers score more.',
);
GV(
  'quiz',
  'quiz-science',
  'Science Quiz',
  '🔬',
  'Learning',
  'Test what you learned in the Science lessons.',
  {
    TITLE: 'Science Quiz',
    QUESTIONS: [
      [
        'What gas do plants take in for photosynthesis?',
        'Carbon dioxide',
        'Oxygen',
        'Nitrogen',
        'Hydrogen',
      ],
      ['What is H₂O?', 'Water', 'Salt', 'Hydrogen peroxide', 'Oxygen'],
      ['Which planet is closest to the Sun?', 'Mercury', 'Venus', 'Mars', 'Earth'],
      ['What is the centre of an atom called?', 'Nucleus', 'Electron', 'Shell', 'Molecule'],
      ['Which organ pumps blood around the body?', 'Heart', 'Lungs', 'Liver', 'Brain'],
      ['What force pulls objects towards Earth?', 'Gravity', 'Friction', 'Magnetism', 'Tension'],
      ['Water boils at what temperature at sea level?', '100 °C', '90 °C', '50 °C', '120 °C'],
      ['Which part of a plant makes food?', 'Leaves', 'Roots', 'Flowers', 'Stem'],
      ['What is the largest planet in the Solar System?', 'Jupiter', 'Saturn', 'Neptune', 'Earth'],
      [
        'What do we call animals that eat only plants?',
        'Herbivores',
        'Carnivores',
        'Omnivores',
        'Decomposers',
      ],
      ['Light travels fastest through…', 'A vacuum', 'Water', 'Glass', 'Air at night'],
      [
        'Which blood cells fight infection?',
        'White blood cells',
        'Red blood cells',
        'Platelets',
        'Plasma',
      ],
      ['What is the chemical symbol for gold?', 'Au', 'Ag', 'Gd', 'Go'],
      ["DNA is found mainly in the cell's…", 'Nucleus', 'Cell wall', 'Vacuole', 'Membrane'],
      [
        'What kind of energy does a moving car have?',
        'Kinetic energy',
        'Potential energy',
        'Nuclear energy',
        'Sound energy',
      ],
      ['Sound cannot travel through…', 'A vacuum', 'Water', 'Steel', 'Air'],
      ["Which gas makes up most of Earth's air?", 'Nitrogen', 'Oxygen', 'Carbon dioxide', 'Argon'],
      ['What is the hardest natural substance?', 'Diamond', 'Iron', 'Quartz', 'Granite'],
      [
        'Which vitamin does sunlight help your body make?',
        'Vitamin D',
        'Vitamin C',
        'Vitamin A',
        'Vitamin B12',
      ],
      ['What is the boiling point of water in Fahrenheit?', '212 °F', '100 °F', '180 °F', '32 °F'],
    ],
  },
);
GV(
  'quiz',
  'quiz-bangladesh',
  'Bangladesh Quiz',
  '🇧🇩',
  'Learning',
  'How well do you know Bangladesh — its history, geography and culture?',
  {
    TITLE: 'Bangladesh Quiz',
    QUESTIONS: [
      [
        "When is Bangladesh's Independence Day?",
        '26 March',
        '16 December',
        '21 February',
        '14 April',
      ],
      ['When is Victory Day?', '16 December', '26 March', '15 August', '1 May'],
      [
        '21 February is now known worldwide as…',
        'International Mother Language Day',
        'World Peace Day',
        'Earth Day',
        "Teachers' Day",
      ],
      [
        'What is the national animal of Bangladesh?',
        'Royal Bengal tiger',
        'Elephant',
        'Deer',
        'Dolphin',
      ],
      ['What is the national flower?', 'Water lily (shapla)', 'Rose', 'Lotus', 'Jasmine'],
      ['What is the national fish?', 'Hilsa (ilish)', 'Rohu', 'Pangas', 'Catla'],
      [
        "The world's largest mangrove forest is…",
        'The Sundarbans',
        'Lawachara',
        'Madhupur',
        'Bhawal',
      ],
      [
        'Which city has one of the longest natural sea beaches?',
        "Cox's Bazar",
        'Khulna',
        'Barishal',
        'Rajshahi',
      ],
      ['What is the national game of Bangladesh?', 'Kabaddi', 'Cricket', 'Football', 'Hockey'],
      [
        'Who wrote the national anthem "Amar Shonar Bangla"?',
        'Rabindranath Tagore',
        'Kazi Nazrul Islam',
        'Jasimuddin',
        'Lalon',
      ],
      [
        'Who is known as the national poet?',
        'Kazi Nazrul Islam',
        'Rabindranath Tagore',
        'Jibanananda Das',
        'Shamsur Rahman',
      ],
      ['How many divisions does Bangladesh have?', '8', '7', '6', '10'],
      ['The Padma Bridge opened in…', '2022', '2018', '2015', '2024'],
      ['Which division is famous for tea gardens?', 'Sylhet', 'Rajshahi', 'Khulna', 'Rangpur'],
      ['The currency of Bangladesh is the…', 'Taka', 'Rupee', 'Rupiah', 'Dinar'],
      [
        'Who founded Grameen Bank?',
        'Muhammad Yunus',
        'Fazle Hasan Abed',
        'Amartya Sen',
        'Jamal Nazrul Islam',
      ],
      ['What is the national bird?', 'Magpie robin (doel)', 'Kingfisher', 'Crow', 'Myna'],
      ['Which river joins the Padma at Chandpur?', 'Meghna', 'Teesta', 'Karnaphuli', 'Surma'],
      [
        'The Bengali new year festival is called…',
        'Pohela Boishakh',
        'Nabanna',
        'Eid',
        'Basanta Utsab',
      ],
      [
        "Bangladesh's first satellite was named…",
        'Bangabandhu-1',
        'Shonar Bangla-1',
        'Padma-1',
        'Bangla Star',
      ],
    ],
  },
);
GV(
  'quiz',
  'quiz-inventions',
  'Inventions & History Quiz',
  '💡',
  'Learning',
  'Who invented what, and when? Questions from the Inventions and History lessons.',
  {
    TITLE: 'Inventions & History',
    QUESTIONS: [
      [
        'Who invented the World Wide Web?',
        'Tim Berners-Lee',
        'Bill Gates',
        'Steve Jobs',
        'Alan Turing',
      ],
      ['The Wright brothers first flew in…', '1903', '1876', '1927', '1969'],
      [
        'Who developed alternating-current (AC) power systems?',
        'Nikola Tesla',
        'Thomas Edison',
        'James Watt',
        'Michael Faraday',
      ],
      [
        'Who patented the telephone in 1876?',
        'Alexander Graham Bell',
        'Guglielmo Marconi',
        'Samuel Morse',
        'Thomas Edison',
      ],
      [
        'Gutenberg is famous for…',
        'Movable-type printing',
        'The steam engine',
        'The telescope',
        'Vaccines',
      ],
      [
        'Penicillin was discovered by…',
        'Alexander Fleming',
        'Louis Pasteur',
        'Marie Curie',
        'Edward Jenner',
      ],
      [
        'Which ancient people built the pyramids of Giza?',
        'Egyptians',
        'Romans',
        'Greeks',
        'Mayans',
      ],
      ['Paper was first made in…', 'China', 'Egypt', 'Greece', 'India'],
      [
        'Who first landed on the Moon (1969)?',
        'Neil Armstrong',
        'Yuri Gagarin',
        'Buzz Aldrin',
        'Valentina Tereshkova',
      ],
      [
        'Who was the first human in space?',
        'Yuri Gagarin',
        'Neil Armstrong',
        'John Glenn',
        'Alan Shepard',
      ],
      [
        'Who invented the first practical steam engine improvements (separate condenser)?',
        'James Watt',
        'George Stephenson',
        'Isaac Newton',
        'Henry Ford',
      ],
      [
        'The word "algorithm" comes from the name of…',
        'Al-Khwarizmi',
        'Ibn Sina',
        'Archimedes',
        'Euclid',
      ],
      [
        'Who invented the Braille reading system?',
        'Louis Braille',
        'Helen Keller',
        'Samuel Morse',
        'Anne Sullivan',
      ],
      [
        'What did Edward Jenner create in 1796?',
        'The first vaccine (smallpox)',
        'The microscope',
        'Anaesthesia',
        'X-rays',
      ],
      [
        'The first fully electronic general-purpose computer (1945) was…',
        'ENIAC',
        'Colossus',
        'UNIVAC',
        'Apple I',
      ],
      ['The Indus Valley city with great baths is…', 'Mohenjo-daro', 'Babylon', 'Rome', 'Athens'],
      [
        'Who discovered radioactivity research and won two Nobel Prizes?',
        'Marie Curie',
        'Rosalind Franklin',
        'Ada Lovelace',
        'Lise Meitner',
      ],
      [
        'Which Bengali scientist pioneered microwave research in the 1890s?',
        'Jagadish Chandra Bose',
        'Satyendra Nath Bose',
        'C. V. Raman',
        'Meghnad Saha',
      ],
      ["Ford's moving assembly line began in…", '1913', '1850', '1945', '1890'],
      [
        'The first programmable "Analytical Engine" was designed by…',
        'Charles Babbage',
        'Alan Turing',
        'Blaise Pascal',
        'Grace Hopper',
      ],
    ],
  },
);

GK('reaction', {
  defaults: { ROUNDS: [5, 'tries'] },
  body: `
const NO_PAD = true;
let state, wait, t0, times, msg;
function start(){ times=[]; msg=''; ready(); newRound(); }
function ready(){ state='wait'; wait=rand(1.5,4); }
start();
function press(){
  if(state==='done'){ start(); return; }
  if(state==='wait'){ msg='Too soon! Wait for green.'; beep(150,0.2,'sawtooth'); ready(); return; }
  if(state==='go'){ const ms=Math.round(performance.now()-t0); times.push(ms); msg=ms+' ms'; beep(900,0.08,'triangle');
    if(times.length>=ROUNDS){ state='done'; const avg=Math.round(times.reduce((a,b)=>a+b,0)/times.length); gameOver(Math.max(0,700-avg), 'Average reaction time: '+avg+' ms'); }
    else { state='show'; wait=1.2; } }
}
function onClick(){ press(); }
function onKey(k){ if(k===' '||k==='Enter') press(); }
function update(dt){
  if(state==='wait'){ wait-=dt; if(wait<=0){ state='go'; t0=performance.now(); } }
  if(state==='show'){ wait-=dt; if(wait<=0) ready(); }
  clear(state==='go' ? '#16a34a' : state==='done' ? '#1e3a8a' : '#b91c1c');
  if(state==='wait') text('Wait for green…', W/2, H/2, 30, '#fff', 'center');
  if(state==='go') text('CLICK!', W/2, H/2, 48, '#fff', 'center');
  if(state==='show') text(msg, W/2, H/2, 36, '#fff', 'center');
  if(state==='done'){ const avg=Math.round(times.reduce((a,b)=>a+b,0)/times.length); text('Average: '+avg+' ms', W/2, H/2-10, 32, '#fff', 'center'); text(avg<250?'Lightning fast! ⚡':avg<350?'Very good!':'Keep practising', W/2, H/2+26, 16, '#bfdbfe', 'center'); text('Tap to try again', W/2, H/2+56, 13, '#bfdbfe', 'center'); }
  if(msg && state==='wait') text(msg, W/2, H/2+40, 16, '#fecaca', 'center');
  text('Try '+Math.min(times.length+1,ROUNDS)+'/'+ROUNDS+'   '+times.map(t=>t+'ms').join('  '), 10, 22, 13, '#fff');
}`,
});
GV(
  'reaction',
  'reaction',
  'Reaction Test',
  '⚡',
  'Learning',
  'How fast are your reflexes? Wait for the screen to turn green, then click or press SPACE. Most people score 200–300 ms.',
);
