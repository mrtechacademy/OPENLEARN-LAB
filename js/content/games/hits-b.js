/* ==================== GAME LAB — HITS (original games in the style of popular web games), 2D ==================== */

GK('knife', {
  defaults: {
    KNIVES: [7, 'knives in the first stage'],
    SPEED: [1.6, 'log spin speed'],
    APPLES: [0.5, 'chance of an apple on the log'],
  },
  body: `
const NO_PAD = true;
const CX = W/2, CY = 110, R = 62;
let rot, stuck, apples, left, stage, score, state, flying, fx, fy, t, bounce, shake, speedFn, applesGot=0;
function stageSetup(){
  rot = 0; stuck = []; apples = []; flying = false; bounce = null; t = 0;
  const boss = stage%5===0;
  left = KNIVES + Math.floor(stage/2) + (boss?2:0);
  for(let i=0;i<Math.min(4,Math.floor(stage/2));i++) stuck.push(rand(0,Math.PI*2));
  if(Math.random()<APPLES || boss){ let a; do{ a=rand(0,Math.PI*2); } while(stuck.some(s=>Math.abs(angDiff(s,a))<0.4)); apples.push(a); }
  const base = SPEED*(1+stage*0.08), pattern = boss ? 3 : stage%4;
  speedFn = [ ()=>base, ()=>base*(1+Math.sin(t*1.5)*0.8), ()=>(Math.floor(t/2.2)%2?-1:1)*base*1.2, ()=>base*(0.4+Math.abs(Math.sin(t*2))*1.6)*(Math.floor(t/3)%2?-1:1) ][pattern];
}
const angDiff = (a,b) => Math.atan2(Math.sin(a-b),Math.cos(a-b));
function start(){ stage=1; score=0; state='play'; applesGot=0; stageSetup(); newRound(); }
start();
function throwK(){ if(state==='over'){ start(); return; } if(state!=='play' || flying || bounce) return; flying=true; fx=CX; fy=H-60; beep(700,0.03,'square',0.03); }
function onKey(k){ if(k===' '||k==='tap'||k==='ArrowUp'||k==='Enter') throwK(); }
function update(dt){
  t += dt; shake = Math.max(0,(shake||0)-dt*4);
  if(state==='play') rot += speedFn()*dt;
  if(flying){
    fy -= 1900*dt;
    if(fy <= CY+R+30){
      flying=false; const a = Math.PI/2 - rot;
      if(stuck.some(s=>Math.abs(angDiff(s,a))<0.17)){ bounce={x:CX,y:CY+R+30,vx:rand(-200,200),vy:200,r:0}; state='fail'; beep(110,0.4,'sawtooth'); setTimeout(()=>{ state='over'; gameOver(score,'Stage '+stage+' — your knife hit another knife!'); },700); }
      else { stuck.push(a); left--; score++; shake=1; beep(300,0.05,'triangle');
        apples = apples.filter(ap=>{ if(Math.abs(angDiff(ap,a))<0.22){ applesGot++; score+=5; beep(990,0.1,'triangle'); return false; } return true; });
        if(left<=0){ state='clear'; beep(1200,0.3,'triangle'); setTimeout(()=>{ stage++; state='play'; stageSetup(); },900); } }
    }
  }
  if(bounce){ bounce.vy += 1200*dt; bounce.x += bounce.vx*dt; bounce.y += bounce.vy*dt; bounce.r += dt*12; }
  clear('#1e1b4b');
  const boss = stage%5===0;
  ctx.save(); ctx.translate(CX + (Math.random()-0.5)*shake*4, CY - shake*6); ctx.rotate(rot);
  stuck.forEach(a=>{ ctx.save(); ctx.rotate(a); ctx.fillStyle='#cbd5e1'; ctx.fillRect(R-4,-3,26,6); ctx.fillStyle='#78350f'; ctx.fillRect(R+22,-5,34,10); ctx.restore(); });
  apples.forEach(a=>{ ctx.save(); ctx.rotate(a); ctx.font='24px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.translate(R+14,0); ctx.rotate(-a-rot); ctx.fillText('🍎',0,0); ctx.restore(); });
  circle(0,0,R, boss?'#7c2d12':'#a16207'); circle(0,0,R*0.75, boss?'#9a3412':'#b45309'); circle(0,0,R*0.45,boss?'#7c2d12':'#a16207'); circle(0,0,R*0.15,'#78350f');
  ctx.restore();
  const drawKnife=(x,y,r)=>{ ctx.save(); ctx.translate(x,y); ctx.rotate(r||0); ctx.fillStyle='#e2e8f0'; ctx.beginPath(); ctx.moveTo(0,-30); ctx.lineTo(5,-6); ctx.lineTo(-5,-6); ctx.fill(); ctx.fillRect(-4,-6,8,4); ctx.fillStyle='#78350f'; ctx.fillRect(-5,-2,10,30); ctx.restore(); };
  if(state==='play' && !flying) drawKnife(CX,H-60);
  if(flying) drawKnife(fx,fy);
  if(bounce) drawKnife(bounce.x,bounce.y,bounce.r);
  for(let i=0;i<left-(flying?1:0);i++) rect(16, H-30-i*14, 12, 8, '#e2e8f0');
  text('Stage '+stage+(boss?' · BOSS':''), W/2, 24, 16, boss?'#fca5a5':'#c7d2fe', 'center'); text(score, 16, 28, 22); text('🍎 '+applesGot, W-16, 28, 16, '#fecaca', 'right');
  if(state==='clear') text('STAGE CLEAR!', W/2, H/2+40, 30, '#86efac', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — tap to play again');
}`,
});
GV(
  'knife',
  'knife',
  'Knife Hit',
  '🔪',
  'Hits',
  'Tap (or SPACE) to throw knives into the spinning log. Never hit a knife that is already there! Hit apples for bonus points; every fifth stage is a boss log.',
);
GV(
  'knife',
  'knife-hard',
  'Knife Hit: Wild Spin',
  '🪓',
  'Hits',
  'A faster, crazier log from stage one.',
  { SPEED: 2.4, KNIVES: 8 },
);

GK('colorswitch', {
  defaults: {
    JUMP: [-380, 'jump strength'],
    GRAVITY: [1150, 'gravity'],
    SPIN: [1.4, 'how fast obstacles spin'],
  },
  body: `
const NO_PAD = true;
const COLS = ['#22d3ee','#f472b6','#facc15','#a855f7'];
let ball, obs, camY, score, state, nextY, t=0;
function addObs(){
  const y = nextY, type = pick(score<3?['ring']:['ring','ring','double','cross','bars']);
  obs.push({type, y, a:rand(0,Math.PI*2), dir:pick([-1,1]), star:true, sw:true});
  nextY -= type==='double' ? 300 : 250;
}
function start(){ ball={y:0,vy:0,c:randInt(0,3),r:9}; obs=[]; camY=-H*0.6; score=0; state='ready'; nextY=-220; for(let i=0;i<5;i++) addObs(); newRound(); }
start();
function jump(){ if(state==='over'){ start(); return; } state='play'; ball.vy=JUMP; beep(660,0.03,'triangle',0.04); }
function onKey(k){ if(k===' '||k==='tap'||k==='ArrowUp') jump(); }
function colorAt(o, ang, rad){
  if(o.type==='ring' || o.type==='double'){ const rings = o.type==='double' ? [[78,o.a],[58,-o.a]] : [[70,o.a]];
    for(const [rr,aa] of rings){ if(Math.abs(rad-rr) < 9+ball.r){ const local = ((ang-aa)%(Math.PI*2)+Math.PI*2)%(Math.PI*2); return Math.floor(local/(Math.PI/2)); } } }
  return -1;
}
function update(dt){
  t += dt;
  if(state==='play'){
    ball.vy += GRAVITY*dt; ball.y += ball.vy*dt;
    camY = Math.min(camY, ball.y - H*0.55);
    obs.forEach(o=>{ o.a += o.dir*SPIN*(1+score*0.02)*dt; });
    for(const o of obs){
      const dy = ball.y - o.y;
      if(o.type==='ring'||o.type==='double'){ const ang = Math.atan2(dy, 0)*-1, rad = Math.abs(dy); const ang2 = dy<0 ? -Math.PI/2 : Math.PI/2; const c = colorAt(o, ang2, rad); if(c>=0 && c!==ball.c) die(); }
      if(o.type==='cross'){ const arms=[0,1,2,3].map(i=>o.a+i*Math.PI/2); const cx=W/2-50; arms.forEach((a,i)=>{ for(let d=0;d<80;d+=6){ const px=cx+Math.cos(a)*d, py=o.y+Math.sin(a)*d; if(Math.hypot(px-W/2,py-ball.y)<ball.r+6 && i!==ball.c) die(); } }); }
      if(o.type==='bars'){ if(Math.abs(dy)<ball.r+7){ const off=(t*120*(1+score*0.02))%(W); const seg=W/4; const x=((W/2 - off)%W+W)%W; const c=Math.floor(x/seg)%4; if(c!==ball.c) die(); } }
      if(o.star && Math.abs(dy)<16){ o.star=false; score++; beep(990,0.06,'triangle'); }
      const swY = o.y - 125;
      if(o.sw && Math.abs(ball.y-swY)<14){ o.sw=false; let n; do{ n=randInt(0,3); } while(n===ball.c); ball.c=n; beep(520,0.06,'sine'); }
    }
    if(ball.y - camY > H+20) die();
    if(obs[0] && obs[0].y - camY > H+150) obs.shift();
    while(obs.length<6) addObs();
  }
  clear('#18181b');
  const sy = y => y - camY;
  obs.forEach(o=>{
    const cx=W/2, cy=sy(o.y); ctx.lineWidth=14; ctx.lineCap='butt';
    if(o.type==='ring'||o.type==='double'){ (o.type==='double'?[[78,o.a],[58,-o.a]]:[[70,o.a]]).forEach(([rr,aa])=>{ for(let i=0;i<4;i++){ ctx.strokeStyle=COLS[i]; ctx.beginPath(); ctx.arc(cx,cy,rr,aa+i*Math.PI/2,aa+(i+1)*Math.PI/2); ctx.stroke(); } }); }
    if(o.type==='cross'){ const ox=W/2-50; ctx.lineWidth=12; ctx.lineCap='round'; for(let i=0;i<4;i++){ const a=o.a+i*Math.PI/2; ctx.strokeStyle=COLS[i]; ctx.beginPath(); ctx.moveTo(ox,cy); ctx.lineTo(ox+Math.cos(a)*80,cy+Math.sin(a)*80); ctx.stroke(); } }
    if(o.type==='bars'){ const off=(t*120*(1+score*0.02))%W; for(let k=-1;k<5;k++){ const x=k*W/4 + off - W; for(let j=0;j<2;j++) rect(x+j*W, cy-7, W/4, 14, COLS[((k%4)+4)%4]); } }
    if(o.star){ ctx.font='22px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText('⭐',cx,cy); }
    if(o.sw){ const swy=sy(o.y-125); for(let i=0;i<4;i++){ ctx.fillStyle=COLS[i]; ctx.beginPath(); ctx.moveTo(cx,swy); ctx.arc(cx,swy,11,i*Math.PI/2+t*2,(i+1)*Math.PI/2+t*2); ctx.fill(); } }
  });
  circle(W/2, sy(ball.y), ball.r, COLS[ball.c]);
  text(score, 16, 34, 28, '#fff');
  if(state==='ready') text('Tap or press SPACE to jump · pass only through your colour', W/2, H-24, 14, '#a1a1aa', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — tap to play again');
  function die(){ if(state!=='play') return; state='over'; beep(110,0.4,'sawtooth'); gameOver(score); }
}`,
});
GV(
  'colorswitch',
  'colorswitch',
  'Color Switch',
  '🎨',
  'Hits',
  'Tap to bounce your ball upwards. You can only pass through parts that match your colour — touch a colour wheel to change it. Grab the stars!',
);
GV(
  'colorswitch',
  'colorswitch-fast',
  'Color Switch: Turbo',
  '🌈',
  'Hits',
  'Obstacles spin much faster.',
  { SPIN: 2.3 },
);

GK('swing', {
  defaults: {
    GRAVITY: [900, 'gravity'],
    REACH: [260, 'how far the rope reaches'],
    LEVEL_LEN: [2400, 'level length (pixels)'],
  },
  body: `
let p, anchors, rope, camX, level, state, best, finishX, trail=[], t=0;
function build(){ anchors=[]; let x=260; finishX = LEVEL_LEN + level*500; while(x<finishX-100){ anchors.push({x, y:rand(40,130)}); x += rand(150, 230) + level*8; } p={x:60,y:200,vx:240,vy:-250}; rope=null; camX=0; trail=[]; }
function start(){ level=1; state='play'; best=0; build(); newRound(); }
start();
function nearest(){ let b=null, bd=1e9; anchors.forEach(a=>{ if(a.x < p.x-30) return; const d=Math.hypot(a.x-p.x,a.y-p.y); if(d<REACH && d<bd){ bd=d; b=a; } }); return b; }
function grab(){ const a=nearest(); if(a){ rope={a,len:Math.hypot(a.x-p.x,a.y-p.y)}; beep(500,0.03,'triangle'); } }
function onKey(k){ if(state!=='play'){ if(isStart(k)){ if(state==='won'){ level++; state='play'; build(); } else start(); } return; } if((k===' '||k==='tap'||k==='ArrowUp') && !rope) grab(); }
function update(dt){
  t += dt;
  const hold = keys[' ']||keys.ArrowUp||mouseDown;
  if(state==='play'){
    if(!hold && rope){ rope=null; p.vx*=1.05; p.vy-=40; }
    p.vy += GRAVITY*dt; p.x += p.vx*dt; p.y += p.vy*dt;
    if(rope){ const dx=p.x-rope.a.x, dy=p.y-rope.a.y, d=Math.hypot(dx,dy); if(d>rope.len){ const nx=dx/d, ny=dy/d; p.x=rope.a.x+nx*rope.len; p.y=rope.a.y+ny*rope.len; const vr=p.vx*nx+p.vy*ny; if(vr>0){ p.vx-=vr*nx; p.vy-=vr*ny; } } p.vx*=1+0.15*dt; }
    p.vx = clamp(p.vx,-700,900);
    if(p.y < 10){ p.y=10; p.vy=Math.abs(p.vy)*0.3; }
    trail.push({x:p.x,y:p.y}); if(trail.length>24) trail.shift();
    best = Math.max(best, p.x);
    if(p.y > H+60){ state='over'; beep(110,0.4,'sawtooth'); gameOver(Math.floor(best/10)+(level-1)*300,'You fell!'); }
    if(p.x > finishX){ state='won'; beep(1200,0.4,'triangle'); gameOver(Math.floor(finishX/10)+level*300,'Level '+level+' complete!'); }
    camX += (p.x - W*0.35 - camX)*Math.min(1,dt*5);
  }
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#38bdf8'); g.addColorStop(1,'#bae6fd'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(255,255,255,.6)'; for(let i=0;i<6;i++){ const cx=((i*230 - camX*0.3)%(W+200)+W+200)%(W+200)-100; circle(cx,50+i%3*30,26,'rgba(255,255,255,.6)'); circle(cx+24,48+i%3*30,20,'rgba(255,255,255,.6)'); }
  ctx.save(); ctx.translate(-camX,0);
  rect(-100,250,300,H,'#16a34a'); rect(finishX,230,400,H,'#16a34a'); rect(finishX,170,6,60,'#f8fafc'); ctx.fillStyle='#ef4444'; ctx.beginPath(); ctx.moveTo(finishX+6,170); ctx.lineTo(finishX+34,182); ctx.lineTo(finishX+6,194); ctx.fill();
  const near = state==='play' && !rope ? nearest() : null;
  anchors.forEach(a=>{ circle(a.x,a.y,8,a===near?'#facc15':'#334155'); circle(a.x,a.y,4,'#f8fafc'); });
  if(rope){ ctx.strokeStyle='#1f2937'; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(rope.a.x,rope.a.y); ctx.lineTo(p.x,p.y); ctx.stroke(); }
  trail.forEach((q,i)=>circle(q.x,q.y,2+i*0.12,'rgba(255,255,255,'+(i/24*0.6)+')'));
  ctx.strokeStyle='#111827'; ctx.lineWidth=3; ctx.lineCap='round';
  const ang = Math.atan2(p.vy,p.vx), lg=Math.sin(t*14)*0.6;
  ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(rope ? Math.atan2(rope.a.y-p.y, rope.a.x-p.x)+Math.PI/2 : ang*0.3);
  circle(0,-14,6,'#111827'); ctx.beginPath(); ctx.moveTo(0,-8); ctx.lineTo(0,8); ctx.moveTo(0,8); ctx.lineTo(-6+lg*6,20); ctx.moveTo(0,8); ctx.lineTo(6-lg*6,20); ctx.moveTo(0,-4); ctx.lineTo(rope?0:-8,rope?-22:4); ctx.moveTo(0,-4); ctx.lineTo(8,4); ctx.stroke();
  ctx.restore(); ctx.restore();
  rect(10,10,W-20,6,'rgba(0,0,0,.2)'); rect(10,10,(W-20)*clamp(p.x/finishX,0,1),6,'#f8fafc');
  text('Level '+level, 12, 34, 16, '#0f172a');
  if(state==='play' && p.x<300) text('Hold SPACE / the screen to grab the yellow hook, let go to fly!', W/2, H-14, 14, '#0f172a', 'center');
  if(state==='won') overlay('LEVEL '+level+' COMPLETE! 🎉','Press SPACE or tap for a longer level','#86efac');
  if(state==='over') overlay('YOU FELL!','Press SPACE or tap to try again');
}`,
});
GV(
  'swing',
  'swing',
  'Stickman Swing',
  '🕸️',
  'Hits',
  'Swing like a superhero! Hold SPACE (or the screen) to hook onto the nearest yellow anchor, let go to fly forward. Keep your momentum and reach the flag.',
);
GV(
  'swing',
  'swing-long',
  'Stickman Swing: Marathon',
  '🦸',
  'Hits',
  'Longer levels with lower gravity — big, floaty swings.',
  { GRAVITY: 700, LEVEL_LEN: 4200 },
);

GK('territory', {
  defaults: {
    BOTS: [4, 'computer players'],
    SPEED: [11, 'your speed (squares per second)'],
    TIME: [180, 'seconds'],
  },
  body: `
const C = 5, GW = Math.floor(W/C), GH = Math.floor(H/C), N = GW*GH;
const owner = new Int8Array(N), trail = new Int8Array(N);
const COLORS = ['', '#3b82f6','#ef4444','#22c55e','#f59e0b','#a855f7','#ec4899','#14b8a6'];
const LIGHT = ['', '#bfdbfe','#fecaca','#bbf7d0','#fde68a','#e9d5ff','#fbcfe8','#99f6e4'];
let players, state, time, acc;
const id = (x,y) => y*GW+x;
function home(p,x,y){ for(let dy=-2;dy<=2;dy++) for(let dx=-2;dx<=2;dx++){ const xx=x+dx, yy=y+dy; if(xx>=0&&yy>=0&&xx<GW&&yy<GH) owner[id(xx,yy)]=p.id; } p.x=x; p.y=y; p.trailN=0; }
function spawn(p){ let x,y,tries=0; do{ x=randInt(4,GW-5); y=randInt(4,GH-5); tries++; } while(tries<200 && players.some(q=>q!==p && q.alive && Math.abs(q.x-x)<10 && Math.abs(q.y-y)<10)); home(p,x,y); p.alive=true; p.dir=pick([[1,0],[-1,0],[0,1],[0,-1]]); p.plan=[]; p.next=[]; }
function start(){ owner.fill(0); trail.fill(0); players=[]; for(let i=0;i<=BOTS;i++){ const p={id:i+1, bot:i>0, alive:true, acc:0, dir:[1,0], plan:[], respawn:0, name:i?['Ruby','Lime','Sunny','Violet','Rose','Teal'][(i-1)%6]:'You'}; players.push(p); } players.forEach(spawn); state='play'; time=TIME; newRound(); }
start();
function share(p){ let n=0; for(let i=0;i<N;i++) if(owner[i]===p.id) n++; return n/N*100; }
function kill(p){ p.alive=false; for(let i=0;i<N;i++){ if(trail[i]===p.id) trail[i]=0; if(owner[i]===p.id) owner[i]=0; } if(p.bot) p.respawn=2.5; else { state='over'; beep(110,0.5,'sawtooth'); gameOver(Math.round(players[0].peak*10),'Best territory: '+players[0].peak.toFixed(1)+'%'); } }
function capture(p){
  for(let i=0;i<N;i++) if(trail[i]===p.id){ trail[i]=0; owner[i]=p.id; }
  const seen = new Uint8Array(N), q = [];
  for(let x=0;x<GW;x++){ [id(x,0),id(x,GH-1)].forEach(i=>{ if(owner[i]!==p.id && !seen[i]){ seen[i]=1; q.push(i); } }); }
  for(let y=0;y<GH;y++){ [id(0,y),id(GW-1,y)].forEach(i=>{ if(owner[i]!==p.id && !seen[i]){ seen[i]=1; q.push(i); } }); }
  while(q.length){ const i=q.pop(), x=i%GW, y=(i/GW)|0; [[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{ const xx=x+dx, yy=y+dy; if(xx<0||yy<0||xx>=GW||yy>=GH) return; const j=id(xx,yy); if(!seen[j] && owner[j]!==p.id){ seen[j]=1; q.push(j); } }); }
  for(let i=0;i<N;i++) if(!seen[i] && owner[i]!==p.id){ owner[i]=p.id; if(trail[i]){ const v=players[trail[i]-1]; if(v&&v.alive&&v!==p) kill(v); } }
  players.forEach(o=>{ if(o!==p && o.alive && owner[id(o.x,o.y)]===p.id && o.trailN===0 && share(o)===0) kill(o); });
  p.trailN=0; if(!p.bot) beep(880,0.1,'triangle');
}
function stepP(p){
  if(p.bot) botThink(p);
  const nx=p.x+p.dir[0], ny=p.y+p.dir[1];
  if(nx<0||ny<0||nx>=GW||ny>=GH){ if(p.bot){ p.dir=[-p.dir[0],-p.dir[1]]; p.plan=[]; return; } kill(p); return; }
  const j=id(nx,ny);
  if(trail[j]===p.id){ kill(p); return; }
  if(trail[j] && trail[j]!==p.id){ const v=players[trail[j]-1]; if(v.alive) kill(v); if(!p.bot) beep(1200,0.15,'square',0.05); }
  p.x=nx; p.y=ny;
  if(owner[j]===p.id){ if(p.trailN>0) capture(p); }
  else { trail[j]=p.id; p.trailN++; }
}
function botThink(p){
  const inside = owner[id(p.x,p.y)]===p.id;
  if(!p.plan.length){
    if(inside){ const L=randInt(3,9), M=randInt(3,9), turn=pick([1,-1]); const d=pick([[1,0],[-1,0],[0,1],[0,-1]]); const r=[-d[1]*turn, d[0]*turn]; p.plan=[...Array(L).fill(d), ...Array(M).fill(r), ...Array(L+1).fill([-d[0],-d[1]])]; }
    else { let best=null, bd=1e9; for(let i=0;i<N;i+=3){ if(owner[i]===p.id){ const x=i%GW, y=(i/GW)|0, dd=Math.abs(x-p.x)+Math.abs(y-p.y); if(dd<bd){ bd=dd; best=[x,y]; } } } if(best){ const dx=Math.sign(best[0]-p.x), dy=Math.sign(best[1]-p.y); p.plan=[dx&&(Math.abs(best[0]-p.x)>=Math.abs(best[1]-p.y)||!dy)?[dx,0]:[0,dy||1]]; } else p.plan=[p.dir]; }
  }
  let d=p.plan.shift(); const nx=p.x+d[0], ny=p.y+d[1];
  if(nx<0||ny<0||nx>=GW||ny>=GH || trail[id(clamp(nx,0,GW-1),clamp(ny,0,GH-1))]===p.id || (d[0]===-p.dir[0]&&d[1]===-p.dir[1])){ const opts=[[1,0],[-1,0],[0,1],[0,-1]].filter(o=>!(o[0]===-p.dir[0]&&o[1]===-p.dir[1])).filter(o=>{ const xx=p.x+o[0], yy=p.y+o[1]; return xx>=0&&yy>=0&&xx<GW&&yy<GH&&trail[id(xx,yy)]!==p.id; }); if(opts.length) d=pick(opts); p.plan=[]; }
  p.dir=d;
}
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  const me=players[0], d=me.dir, m={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[k];
  if(m && !(m[0]===-d[0]&&m[1]===-d[1])) me.dir=m;
  if(k==='tap'){ const turnLeft = mouseX < W/2; me.dir = turnLeft ? [d[1],-d[0]] : [-d[1],d[0]]; }
}
function update(dt){
  if(state==='play'){
    time -= dt; if(time<=0){ state='over'; const s=share(players[0]); gameOver(Math.round(s*10),'Time up! You own '+s.toFixed(1)+'% of the map'); }
    players.forEach(p=>{
      if(!p.alive){ if(p.bot){ p.respawn-=dt; if(p.respawn<=0) spawn(p); } return; }
      p.acc += dt*(p.bot ? SPEED*0.85 : SPEED);
      while(p.acc>=1 && p.alive){ p.acc-=1; stepP(p); }
    });
    const me=players[0]; if(me.alive){ me.peak=Math.max(me.peak||0, share(me)); }
  }
  clear('#f1f5f9');
  for(let i=0;i<N;i++){ const o=owner[i], tr=trail[i]; if(!o && !tr) continue; ctx.fillStyle = tr ? COLORS[tr] : LIGHT[o]; ctx.fillRect((i%GW)*C,((i/GW)|0)*C,C,C); }
  players.forEach(p=>{ if(!p.alive) return; rect(p.x*C-2,p.y*C-2,C+4,C+4,COLORS[p.id]); rect(p.x*C,p.y*C,C,C,'#fff'); });
  const board = players.filter(p=>p.alive).map(p=>({p,s:share(p)})).sort((a,b)=>b.s-a.s).slice(0,5);
  rect(W-118,6,112,12+board.length*14,'rgba(15,23,42,.6)'); board.forEach((b,i)=>text((i+1)+'. '+b.p.name+' '+b.s.toFixed(1)+'%', W-112, 20+i*14, 11, LIGHT[b.p.id]));
  text('⏱ '+Math.max(0,Math.ceil(time)), 8, 16, 13, '#0f172a');
  if(state==='play' && time>TIME-4) text('Arrow keys turn (or tap left/right side). Leave your land and come back to capture it!', W/2, H-8, 11, '#0f172a', 'center');
  if(state==='over') overlay('GAME OVER','Best '+(players[0].peak||0).toFixed(1)+'% of the map — press SPACE or tap');
}`,
});
GV(
  'territory',
  'territory',
  'Paper Territory',
  '🟦',
  'Hits',
  "Grab the biggest piece of the map! Leave your land to draw a line, then return to capture everything inside. Cut through other players' lines to knock them out — but if anyone crosses YOUR line, you're out.",
);
GV(
  'territory',
  'territory-crowd',
  'Paper Territory: Crowded',
  '🟥',
  'Hits',
  'Six aggressive computer players on one map.',
  { BOTS: 6, SPEED: 12 },
);

GK('blob', {
  defaults: {
    BOTS: [14, 'computer blobs'],
    PELLETS: [420, 'food pellets'],
    WORLD: [2400, 'world size'],
  },
  body: `
const NO_PAD = true;
let me, bots, pellets, cam, state, t=0, peak;
const rad = m => Math.sqrt(m)*4;
const NAMES = ['Nova','Pixel','Mango','Bolt','Echo','Blue','Ziggy','Kiwi','Luna','Rex','Tofu','Comet','Juno','Moss','Fizz','Orbit'];
function blob(m, isMe){ return {x:rand(100,WORLD-100), y:rand(100,WORLD-100), m, c:'hsl('+randInt(0,359)+' 75% 55%)', name: isMe?'You':pick(NAMES), me:isMe, tx:0, ty:0, think:0}; }
function start(){ me=blob(20,true); me.c='#3b82f6'; bots=[]; for(let i=0;i<BOTS;i++) bots.push(blob(rand(10,90),false)); pellets=[]; for(let i=0;i<PELLETS;i++) pellets.push({x:rand(0,WORLD),y:rand(0,WORLD),c:'hsl('+randInt(0,359)+' 80% 60%)'}); cam={x:me.x,y:me.y,z:1}; state='play'; peak=20; newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function move(b,dx,dy,dt){ const d=Math.hypot(dx,dy)||1, sp = 260/Math.pow(rad(b.m),0.42); b.x=clamp(b.x+dx/d*sp*dt*Math.min(1,d/30),0,WORLD); b.y=clamp(b.y+dy/d*sp*dt*Math.min(1,d/30),0,WORLD); }
function update(dt){
  t += dt;
  if(state==='play'){
    let dx=(mouseX-W/2)/cam.z, dy=(mouseY-H/2)/cam.z;
    const kx=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0), ky=(keys.ArrowDown?1:0)-(keys.ArrowUp?1:0); if(kx||ky){ dx=kx*100; dy=ky*100; }
    move(me,dx,dy,dt);
    const all=[me,...bots];
    bots.forEach(b=>{ b.think-=dt; if(b.think<=0){ b.think=rand(0.2,0.6); const rb=rad(b.m); let fx=0, fy=0, best=null, bd=1e9;
      all.forEach(o=>{ if(o===b) return; const d=Math.hypot(o.x-b.x,o.y-b.y); if(d>420) return; if(o.m > b.m*1.15){ fx -= (o.x-b.x)/d*3; fy -= (o.y-b.y)/d*3; } else if(b.m > o.m*1.15 && d<bd){ bd=d; best=o; } });
      if(best && !fx){ b.tx=best.x-b.x; b.ty=best.y-b.y; } else if(fx||fy){ b.tx=fx*100; b.ty=fy*100; } else { let pb=null, pd=1e9; for(let i=0;i<pellets.length;i+=4){ const p=pellets[i], d=Math.hypot(p.x-b.x,p.y-b.y); if(d<pd){ pd=d; pb=p; } } if(pb){ b.tx=pb.x-b.x; b.ty=pb.y-b.y; } } }
      move(b,b.tx,b.ty,dt); });
    all.forEach(b=>{ const r=rad(b.m); for(let i=pellets.length-1;i>=0;i--){ const p=pellets[i]; if(Math.abs(p.x-b.x)<r && Math.abs(p.y-b.y)<r && Math.hypot(p.x-b.x,p.y-b.y)<r){ b.m+=1; pellets[i]={x:rand(0,WORLD),y:rand(0,WORLD),c:p.c}; if(b.me && Math.random()<0.3) beep(800,0.01,'sine',0.02); } } });
    for(const a of all) for(const b of all){ if(a===b || a.dead || b.dead) continue; if(a.m > b.m*1.15 && Math.hypot(a.x-b.x,a.y-b.y) < rad(a.m)-rad(b.m)*0.4){ a.m += b.m*0.8; b.dead=true; if(a.me) beep(400,0.12,'triangle'); } }
    if(me.dead){ state='over'; beep(100,0.5,'sawtooth'); gameOver(Math.floor(peak),'You were eaten! Biggest size: '+Math.floor(peak)); }
    bots = bots.filter(b=>!b.dead); while(bots.length<BOTS) bots.push(blob(rand(10,40+t*0.3),false));
    [me,...bots].forEach(b=>{ if(b.m>60) b.m -= b.m*0.002*dt; });
    peak = Math.max(peak, me.m);
  }
  cam.x += (me.x-cam.x)*Math.min(1,dt*6); cam.y += (me.y-cam.y)*Math.min(1,dt*6); cam.z += (clamp(1.4/Math.pow(rad(me.m)/18,0.55),0.35,1.4)-cam.z)*Math.min(1,dt*2);
  clear('#f8fafc');
  ctx.save(); ctx.translate(W/2,H/2); ctx.scale(cam.z,cam.z); ctx.translate(-cam.x,-cam.y);
  ctx.strokeStyle='#e2e8f0'; ctx.lineWidth=1/cam.z; const g0=Math.floor((cam.x-W/cam.z)/50)*50; for(let x=g0;x<cam.x+W/cam.z;x+=50){ ctx.beginPath(); ctx.moveTo(x,cam.y-H/cam.z); ctx.lineTo(x,cam.y+H/cam.z); ctx.stroke(); } const g1=Math.floor((cam.y-H/cam.z)/50)*50; for(let y=g1;y<cam.y+H/cam.z;y+=50){ ctx.beginPath(); ctx.moveTo(cam.x-W/cam.z,y); ctx.lineTo(cam.x+W/cam.z,y); ctx.stroke(); }
  ctx.strokeStyle='#ef4444'; ctx.lineWidth=4; ctx.strokeRect(0,0,WORLD,WORLD);
  pellets.forEach(p=>{ if(Math.abs(p.x-cam.x)<W/cam.z && Math.abs(p.y-cam.y)<H/cam.z){ ctx.fillStyle=p.c; ctx.beginPath(); ctx.arc(p.x,p.y,4,0,Math.PI*2); ctx.fill(); } });
  [...bots,me].sort((a,b)=>a.m-b.m).forEach(b=>{ if(b.dead) return; const r=rad(b.m); ctx.fillStyle=b.c; ctx.beginPath(); ctx.arc(b.x,b.y,r,0,Math.PI*2); ctx.fill(); ctx.strokeStyle='rgba(0,0,0,.15)'; ctx.lineWidth=r*0.08; ctx.stroke(); ctx.fillStyle='#fff'; ctx.font='bold '+Math.max(10,r*0.4)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText(b.name,b.x,b.y+r*0.14); });
  ctx.restore();
  const board=[me,...bots].sort((a,b)=>b.m-a.m).slice(0,5);
  rect(W-130,6,124,14+board.length*14,'rgba(15,23,42,.55)'); board.forEach((b,i)=>text((i+1)+'. '+b.name+' '+Math.floor(b.m), W-124, 22+i*14, 11, b.me?'#93c5fd':'#fff'));
  text('Size '+Math.floor(me.m), 10, 22, 16, '#0f172a');
  if(t<4 && state==='play') text('Move the mouse to steer. Eat pellets and smaller blobs — run from bigger ones!', W/2, H-10, 12, '#334155', 'center');
  if(state==='over') overlay('EATEN!','Biggest size '+Math.floor(peak)+' — press SPACE or tap');
}`,
});
GV(
  'blob',
  'blob',
  'Blob Arena',
  '🟣',
  'Hits',
  'You are a hungry blob. Steer with the mouse (or arrow keys), eat the coloured pellets and any blob smaller than you — but bigger blobs can eat you! Climb the leaderboard.',
);
GV('blob', 'blob-crowd', 'Blob Arena: Big Map', '🌐', 'Hits', 'A bigger world with more blobs.', {
  BOTS: 22,
  PELLETS: 700,
  WORLD: 3600,
});

GK('worms', {
  defaults: { BOTS: [9, 'computer worms'], ORBS: [350, 'food orbs'], WORLD: [2200, 'world size'] },
  body: `
const NO_PAD = true;
let worms, orbs, me, state, cam, t=0, peak;
const NAMES=['Noodle','Zippy','Slinky','Wiggle','Spaghet','Bolt','Twisty','Sly','Mamba','Ribbon','Dash','Coil'];
function worm(isMe){ const x=rand(200,WORLD-200), y=rand(200,WORLD-200), a=rand(0,Math.PI*2); const segs=[]; for(let i=0;i<20;i++) segs.push({x:x-Math.cos(a)*i*6, y:y-Math.sin(a)*i*6}); return {segs, a, len:20, me:isMe, name:isMe?'You':pick(NAMES), hue: isMe?210:randInt(0,359), boost:false, think:0, ta:a}; }
function start(){ me=worm(true); worms=[me]; for(let i=0;i<BOTS;i++) worms.push(worm(false)); orbs=[]; for(let i=0;i<ORBS;i++) orbs.push({x:rand(0,WORLD),y:rand(0,WORLD),v:1,h:randInt(0,359)}); state='play'; cam={x:me.segs[0].x,y:me.segs[0].y}; peak=20; newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function die(w){ w.dead=true; w.segs.forEach((s,i)=>{ if(i%2===0) orbs.push({x:s.x+rand(-8,8),y:s.y+rand(-8,8),v:2,h:w.hue}); }); if(w.me){ state='over'; beep(100,0.5,'sawtooth'); gameOver(Math.floor(peak),'Your longest worm: '+Math.floor(peak)); } }
function update(dt){
  t += dt;
  if(state==='play'){
    const h=me.segs[0];
    me.ta = (keys.ArrowLeft||keys.ArrowRight) ? me.a + ((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*0.8 : Math.atan2(mouseY-H/2, mouseX-W/2);
    me.boost = (keys[' ']||mouseDown) && me.len>14;
    worms.forEach(w=>{
      if(w.dead) return;
      const hd=w.segs[0];
      if(!w.me){ w.think-=dt; if(w.think<=0){ w.think=rand(0.15,0.4); let best=null, bd=1e9; for(let i=0;i<orbs.length;i+=3){ const o=orbs[i], d=Math.hypot(o.x-hd.x,o.y-hd.y); if(d<bd){ bd=d; best=o; } } w.ta = best ? Math.atan2(best.y-hd.y,best.x-hd.x) : w.a; const ax=hd.x+Math.cos(w.a)*60, ay=hd.y+Math.sin(w.a)*60; if(ax<60||ay<60||ax>WORLD-60||ay>WORLD-60) w.ta=Math.atan2(WORLD/2-hd.y,WORLD/2-hd.x);
          worms.forEach(o=>{ if(o===w||o.dead) return; for(let i=0;i<o.segs.length;i+=3){ if(Math.hypot(o.segs[i].x-ax,o.segs[i].y-ay)<30){ w.ta = w.a + pick([-1.6,1.6]); return; } } }); w.boost = bd<120 && Math.random()<0.2 && w.len>30; } }
      let d=Math.atan2(Math.sin(w.ta-w.a),Math.cos(w.ta-w.a)); w.a += clamp(d,-4*dt,4*dt);
      const sp = w.boost ? 300 : 160;
      const nx=hd.x+Math.cos(w.a)*sp*dt, ny=hd.y+Math.sin(w.a)*sp*dt;
      w.segs.unshift({x:nx,y:ny});
      const wanted = Math.floor(w.len*6/ (sp*dt/1) ) ;
      let total=0; for(let i=1;i<w.segs.length;i++){ total += Math.hypot(w.segs[i].x-w.segs[i-1].x, w.segs[i].y-w.segs[i-1].y); if(total > w.len*6){ w.segs.length=i+1; break; } }
      if(w.boost){ w.len -= dt*6; if(Math.random()<0.3){ const tl=w.segs[w.segs.length-1]; orbs.push({x:tl.x,y:tl.y,v:1,h:w.hue}); } }
      if(nx<0||ny<0||nx>WORLD||ny>WORLD) die(w);
    });
    worms.forEach(w=>{ if(w.dead) return; const hd=w.segs[0], r=4+Math.sqrt(w.len)*0.9;
      for(let i=orbs.length-1;i>=0;i--){ const o=orbs[i]; if(Math.abs(o.x-hd.x)<r+8 && Math.abs(o.y-hd.y)<r+8 && Math.hypot(o.x-hd.x,o.y-hd.y)<r+6){ w.len+=o.v; orbs.splice(i,1); if(w.me && Math.random()<0.4) beep(900,0.01,'sine',0.02); } }
      worms.forEach(o=>{ if(o===w || o.dead || w.dead) return; const orr=4+Math.sqrt(o.len)*0.9; for(let i=2;i<o.segs.length;i+=2){ if(Math.hypot(o.segs[i].x-hd.x,o.segs[i].y-hd.y) < orr+r*0.6){ die(w); if(o.me) beep(1200,0.15,'triangle'); break; } } });
    });
    worms = worms.filter(w=>!w.dead || w.me); while(worms.filter(w=>!w.me).length<BOTS) worms.push(worm(false));
    while(orbs.length<ORBS) orbs.push({x:rand(0,WORLD),y:rand(0,WORLD),v:1,h:randInt(0,359)});
    peak = Math.max(peak, me.len);
    cam.x += (me.segs[0].x-cam.x)*Math.min(1,dt*8); cam.y += (me.segs[0].y-cam.y)*Math.min(1,dt*8);
  }
  clear('#0f172a');
  ctx.save(); ctx.translate(W/2-cam.x, H/2-cam.y);
  ctx.fillStyle='#1e293b'; for(let x=Math.floor((cam.x-W)/40)*40;x<cam.x+W;x+=40) for(let y=Math.floor((cam.y-H)/40)*40;y<cam.y+H;y+=40) if(((x+y)/40)%2===0) ctx.fillRect(x,y,40,40);
  ctx.strokeStyle='#ef4444'; ctx.lineWidth=6; ctx.strokeRect(0,0,WORLD,WORLD);
  orbs.forEach(o=>{ if(Math.abs(o.x-cam.x)<W && Math.abs(o.y-cam.y)<H){ ctx.fillStyle='hsl('+o.h+' 90% 60%)'; ctx.beginPath(); ctx.arc(o.x,o.y,o.v>1?6:4,0,Math.PI*2); ctx.fill(); } });
  worms.forEach(w=>{ if(w.dead) return; const r=4+Math.sqrt(w.len)*0.9; for(let i=w.segs.length-1;i>=0;i-=2){ const s=w.segs[i]; if(Math.abs(s.x-cam.x)>W||Math.abs(s.y-cam.y)>H) continue; ctx.fillStyle='hsl('+w.hue+' 75% '+(i%8<4?55:45)+'%)'; ctx.beginPath(); ctx.arc(s.x,s.y,r,0,Math.PI*2); ctx.fill(); }
    const hd=w.segs[0]; [-0.5,0.5].forEach(o=>{ const ex=hd.x+Math.cos(w.a+o)*r*0.6, ey=hd.y+Math.sin(w.a+o)*r*0.6; circle(ex,ey,r*0.35,'#fff'); circle(ex+Math.cos(w.a)*r*0.12,ey+Math.sin(w.a)*r*0.12,r*0.18,'#000'); });
    ctx.fillStyle='#fff'; ctx.font='bold 11px sans-serif'; ctx.textAlign='center'; ctx.fillText(w.name,hd.x,hd.y-r-6); });
  ctx.restore();
  const board=worms.filter(w=>!w.dead).sort((a,b)=>b.len-a.len).slice(0,5);
  rect(W-128,6,122,14+board.length*14,'rgba(0,0,0,.5)'); board.forEach((w,i)=>text((i+1)+'. '+w.name+' '+Math.floor(w.len), W-122, 22+i*14, 11, w.me?'#93c5fd':'#fff'));
  text('Length '+Math.floor(me.len), 10, 22, 16);
  if(t<4 && state==='play') text('Steer with the mouse · hold the button or SPACE to boost · make others crash into you!', W/2, H-10, 12, '#cbd5e1', 'center');
  if(state==='over') overlay('CRASHED!','Longest '+Math.floor(peak)+' — press SPACE or tap');
}`,
});
GV(
  'worms',
  'worms',
  'Worm Arena',
  '🐛',
  'Hits',
  'Steer a glowing worm with your mouse, eat orbs to grow, and boost (hold the mouse button or SPACE) to cut in front of others. If your head touches another worm, you crash — make them crash into you instead!',
);
GV(
  'worms',
  'worms-crowd',
  'Worm Arena: Packed',
  '🐍',
  'Hits',
  'Fifteen worms in a smaller arena.',
  { BOTS: 15, WORLD: 1800 },
);

GK('moto', {
  defaults: {
    POWER: [620, 'engine power'],
    HILLS: [1, 'how hilly the track is'],
    LEVEL_LEN: [3200, 'track length'],
  },
  body: `
let ground, P, cons, state, camX, camY, level, flips, airT, angAcc, lastAng, score, timeT;
function makeGround(){ ground=[]; let y=230; for(let x=-200;x<=LEVEL_LEN+level*600+400;x+=40){ const k=x/40; if(x<200) y=230; else if(k%37===0) y-=70*HILLS; else y = clamp(y + Math.sin(k*0.3+level)*16*HILLS + Math.sin(k*0.09)*10*HILLS, 120, 300); ground.push({x,y}); } }
function gy(x){ for(let i=0;i<ground.length-1;i++){ const a=ground[i], b=ground[i+1]; if(x>=a.x && x<b.x) return a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x); } return 400; }
function pt(x,y){ return {x,y,px:x,py:y}; }
function build(){ makeGround(); const y=gy(60); P = { r:pt(40,y-16), f:pt(92,y-16), b:pt(62,y-50), h:pt(58,y-78) };
  cons = [['r','f',52],['r','b',40],['f','b',42],['b','h',28],['r','h',66],['f','h',60]].map(([a,b,l])=>({a,b,l})); state='play'; camX=0; camY=0; flips=0; airT=0; angAcc=0; lastAng=angle(); timeT=0; }
function angle(){ return Math.atan2(P.f.y-P.r.y, P.f.x-P.r.x); }
function start(){ level=1; score=0; build(); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)){ if(state==='won'){ level++; build(); } else start(); } }
const WR = 14;
function wheelGround(w, drive, brake, dt){
  let touching=false;
  for(let i=0;i<ground.length-1;i++){ const a=ground[i], b=ground[i+1]; if(b.x < w.x-WR-40 || a.x > w.x+WR+40) continue;
    const ex=b.x-a.x, ey=b.y-a.y, L=Math.hypot(ex,ey), ux=ex/L, uy=ey/L; let tt=((w.x-a.x)*ux+(w.y-a.y)*uy); tt=clamp(tt,0,L); const cx=a.x+ux*tt, cy=a.y+uy*tt, dx=w.x-cx, dy=w.y-cy, d=Math.hypot(dx,dy);
    if(d<WR){ touching=true; const nx=d? dx/d : -uy, ny=d? dy/d : ux; w.x=cx+nx*WR; w.y=cy+ny*WR;
      let vx=w.x-w.px, vy=w.y-w.py; const vt=vx*ux+vy*uy; let vn=vx*nx+vy*ny; if(vn<0) vn*=-0.15;
      let nvt = vt*0.995 + drive*dt*dt; if(brake) nvt *= 0.9;
      w.px = w.x - (ux*nvt + nx*vn); w.py = w.y - (uy*nvt + ny*vn); }
  }
  return touching;
}
function update(dt){
  dt = Math.min(dt, 1/30);
  if(state==='play'){
    timeT += dt;
    const thr = keys.ArrowUp||keys[' ']||(mouseDown&&mouseX>W/2), brk = keys.ArrowDown||(mouseDown&&mouseX<=W/2&&mouseY>H/2);
    const lean = (keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0) + (mouseDown&&mouseY<H/2 ? (mouseX>W/2?1:-1):0);
    const SUB=3, sdt=dt/SUB;
    let rt=false, ft=false;
    for(let s=0;s<SUB;s++){
      Object.values(P).forEach(p=>{ const vx=(p.x-p.px)*0.999, vy=(p.y-p.py)*0.999; p.px=p.x; p.py=p.y; p.x+=vx; p.y+=vy+900*sdt*sdt; });
      const a=angle(), ax=Math.cos(a), ay=Math.sin(a), nx=-ay, ny=ax;
      if(lean){ const L=lean*240*sdt*sdt; P.h.x += ax*L*1.5; P.h.y += ay*L*1.5; P.r.x += nx*L*0.6*(-1); P.r.y += ny*L*0.6*(-1); P.f.x += nx*L*0.6; P.f.y += ny*L*0.6; }
      for(let it=0;it<4;it++) cons.forEach(c=>{ const A=P[c.a], B=P[c.b], dx=B.x-A.x, dy=B.y-A.y, d=Math.hypot(dx,dy)||1, diff=(d-c.l)/d*0.5; A.x+=dx*diff; A.y+=dy*diff; B.x-=dx*diff; B.y-=dy*diff; });
      rt = wheelGround(P.r, thr?POWER*(1+level*0.05):0, brk, sdt) || rt; ft = wheelGround(P.f, 0, brk, sdt) || ft;
    }
    const a=angle(); let da=Math.atan2(Math.sin(a-lastAng),Math.cos(a-lastAng)); lastAng=a;
    if(!rt && !ft){ airT+=dt; angAcc+=da; } else { if(airT>0.4 && Math.abs(angAcc)>Math.PI*1.6){ const n=Math.round(Math.abs(angAcc)/(Math.PI*2)); if(n>0){ flips+=n; score+=n*500; log((n>1?n+'x ':'')+'FLIP! +'+n*500); beep(990,0.25,'triangle'); } } airT=0; angAcc=0; }
    if(P.h.y > gy(P.h.x)-6 || P.b.y > gy(P.b.x)-4){ state='over'; beep(80,0.6,'sawtooth'); gameOver(score+Math.floor(P.r.x/10),'You crashed!'); }
    const end = LEVEL_LEN+level*600;
    if(P.r.x > end){ state='won'; score += Math.max(0, 1000-Math.floor(timeT)*10); beep(1200,0.4,'triangle'); gameOver(score+Math.floor(end/10),'Level '+level+' done in '+timeT.toFixed(1)+' s'); }
    if(thr && rt && Math.random()<0.3) beep(70+Math.random()*30,0.03,'sawtooth',0.02);
  }
  camX += (P.b.x - W*0.35 - camX)*Math.min(1,dt*5); camY += (P.b.y - H*0.55 - camY)*Math.min(1,dt*3);
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'#fb923c'); g.addColorStop(1,'#fde68a'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  ctx.fillStyle='rgba(124,45,18,.25)'; ctx.beginPath(); ctx.moveTo(0,H); for(let x=0;x<=W;x+=20) ctx.lineTo(x, 200+Math.sin((x+camX*0.3)*0.01)*40 - camY*0.3); ctx.lineTo(W,H); ctx.fill();
  ctx.save(); ctx.translate(-camX,-camY);
  ctx.fillStyle='#78350f'; ctx.beginPath(); ctx.moveTo(ground[0].x,600); ground.forEach(q=>ctx.lineTo(q.x,q.y)); ctx.lineTo(ground[ground.length-1].x,600); ctx.fill();
  ctx.strokeStyle='#65a30d'; ctx.lineWidth=6; ctx.beginPath(); ground.forEach((q,i)=>i?ctx.lineTo(q.x,q.y):ctx.moveTo(q.x,q.y)); ctx.stroke();
  const end=LEVEL_LEN+level*600; for(let i=0;i<8;i++) rect(end+(i%2)*10, gy(end)-80+i*10, 10, 10, i%2?'#111':'#fff'); rect(end-2,gy(end)-80,4,80,'#111');
  ctx.strokeStyle='#111827'; ctx.lineWidth=4; ctx.lineCap='round';
  [P.r,P.f].forEach(w=>{ circle(w.x,w.y,WR,'#111827'); circle(w.x,w.y,WR-5,'#9ca3af'); });
  ctx.strokeStyle='#dc2626'; ctx.lineWidth=6; ctx.beginPath(); ctx.moveTo(P.r.x,P.r.y); ctx.lineTo(P.b.x,P.b.y); ctx.lineTo(P.f.x,P.f.y); ctx.stroke();
  ctx.strokeStyle='#1d4ed8'; ctx.lineWidth=5; ctx.beginPath(); ctx.moveTo(P.b.x,P.b.y); ctx.lineTo(P.h.x,P.h.y); ctx.stroke();
  ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo((P.b.x+P.h.x)/2,(P.b.y+P.h.y)/2); ctx.lineTo(P.f.x*0.7+P.b.x*0.3, P.f.y*0.7+P.b.y*0.3-10); ctx.stroke();
  circle(P.h.x,P.h.y,8,'#facc15');
  ctx.restore();
  rect(10,10,W-20,6,'rgba(0,0,0,.2)'); rect(10,10,(W-20)*clamp(P.r.x/end,0,1),6,'#16a34a');
  text('Level '+level+'   Flips '+flips+'   Score '+score, 12, 34, 14, '#431407');
  if(timeT<4 && state==='play') text('↑ / SPACE gas · ↓ brake · ← → lean (flip in the air for points!) · don\\'t land on your head', W/2, H-10, 12, '#431407', 'center');
  if(state==='won') overlay('LEVEL COMPLETE! 🏁','Press SPACE or tap for a longer track','#86efac');
  if(state==='over') overlay('CRASHED!','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'moto',
  'moto',
  'Moto Trials',
  '🏍️',
  'Hits',
  "Ride a dirt bike with real physics over a hilly desert track. ↑/SPACE gas, ↓ brake, ← → lean back and forward. Lean to balance on the bumps — and spin in the air for flip points. Don't land on your head!",
);
GV(
  'moto',
  'moto-extreme',
  'Moto Trials: Extreme',
  '🔥',
  'Hits',
  'Much steeper hills and longer tracks.',
  { HILLS: 1.7, LEVEL_LEN: 4200, POWER: 720 },
);

GK('ballsort', {
  defaults: { START_COLORS: [3, 'colours in the first level'], CAP: [4, 'balls per tube'] },
  body: `
const NO_PAD = true;
const COLS = ['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316','#ec4899','#14b8a6','#a16207','#64748b'];
let tubes, sel, level, moves, hist, state;
function solved(){ return tubes.every(t=>t.length===0 || (t.length===CAP && t.every(c=>c===t[0]))); }
function build(){ const n = Math.min(COLS.length, START_COLORS+level-1); let balls=[]; for(let c=0;c<n;c++) for(let k=0;k<CAP;k++) balls.push(c); do{ shuffle(balls); tubes=[]; for(let i=0;i<n;i++) tubes.push(balls.slice(i*CAP,(i+1)*CAP)); tubes.push([],[]); } while(solved()); sel=-1; moves=0; hist=[]; state='play'; }
function start(){ level=1; build(); newRound(); }
start();
const layout = () => { const n=tubes.length, perRow=Math.min(n, 7), rows=Math.ceil(n/perRow), TW=40, gap=(W-perRow*TW)/(perRow+1), th=CAP*30+20; return tubes.map((t,i)=>{ const r=Math.floor(i/perRow), c=i%perRow, inRow=Math.min(perRow, n-r*perRow), g2=(W-inRow*TW)/(inRow+1); return {x:g2+(c)*(TW+g2), y: rows===1 ? 70 : 30+r*(th+20), w:TW, h:th}; }); };
function onClick(mx,my){
  if(state==='won'){ level++; build(); return; }
  const L=layout(); const i=L.findIndex(b=>mx>b.x-6&&mx<b.x+b.w+6&&my>b.y-20&&my<b.y+b.h+10); if(i<0){ sel=-1; return; }
  if(sel<0){ if(tubes[i].length){ sel=i; beep(500,0.03); } return; }
  if(i===sel){ sel=-1; return; }
  const from=tubes[sel], to=tubes[i], ball=from[from.length-1];
  if(to.length<CAP && (!to.length || to[to.length-1]===ball)){ let n=0; while(from.length && from[from.length-1]===ball && to.length<CAP){ to.push(from.pop()); n++; } hist.push([sel,i,n]); moves++; beep(700,0.04,'triangle'); if(solved()){ state='won'; beep(1200,0.4,'triangle'); gameOver(level*100+Math.max(0,100-moves*2),'Level '+level+' sorted in '+moves+' moves!'); } }
  else beep(180,0.08,'sawtooth');
  sel=-1;
}
function onKey(k){ if(k==='z'||k==='u'||k==='Backspace'){ const h=hist.pop(); if(h){ for(let j=0;j<h[2];j++) tubes[h[0]].push(tubes[h[1]].pop()); moves--; } } if(k==='r') build(); if(state==='won' && (k===' '||k==='Enter')){ level++; build(); } }
function update(){
  clear('#1e1b4b');
  const L=layout();
  tubes.forEach((t,i)=>{ const b=L[i]; const lift = i===sel ? -18 : 0;
    ctx.fillStyle='rgba(255,255,255,.12)'; ctx.fillRect(b.x,b.y,b.w,b.h); ctx.strokeStyle=i===sel?'#facc15':'rgba(255,255,255,.5)'; ctx.lineWidth=2; ctx.strokeRect(b.x,b.y,b.w,b.h);
    t.forEach((c,k)=>{ const top = k===t.length-1; circle(b.x+b.w/2, b.y+b.h-18-k*30 + (top?lift:0), 13, COLS[c]); circle(b.x+b.w/2-4, b.y+b.h-22-k*30 + (top?lift:0), 4, 'rgba(255,255,255,.45)'); }); });
  text('Level '+level+'   Moves '+moves, 12, 20, 14, '#e0e7ff'); text('Z undo · R restart', W-12, 20, 12, '#a5b4fc', 'right');
  if(state==='won') overlay('SORTED! 🎉','Tap for level '+(level+1),'#86efac');
}`,
});
GV(
  'ballsort',
  'ballsort',
  'Ball Sort Puzzle',
  '🧪',
  'Hits',
  'Sort the coloured balls so each tube holds one colour. Click a tube to pick up its top ball(s), then click another tube to drop them — only onto the same colour or an empty tube. Z undoes a move.',
);

GK('bubble', {
  defaults: {
    COLORS: [5, 'bubble colours'],
    ROWS: [6, 'starting rows'],
    DROP_EVERY: [6, 'shots before a new row appears'],
  },
  body: `
const NO_PAD = true;
const R=14, D=R*2, COLSN=13, RH=D*0.87, OX=(W-COLSN*D-R)/2, OY=8, MAXR=10;
const PAL=['#ef4444','#3b82f6','#22c55e','#facc15','#a855f7','#f97316'].slice(0,COLORS);
let grid, parity, shot, next, cur, score, state, shots, aim, falling=[], popping=[];
const cx=(r,c)=>OX+R+c*D+(((r+parity)%2)?R:0), cy=r=>OY+R+r*RH;
function neigh(r,c){ const odd=((r+parity)%2)===1; const d = odd ? [[0,-1],[0,1],[-1,0],[-1,1],[1,0],[1,1]] : [[0,-1],[0,1],[-1,-1],[-1,0],[1,-1],[1,0]]; return d.map(([dr,dc])=>[r+dr,c+dc]).filter(([rr,cc])=>rr>=0&&rr<MAXR+2&&cc>=0&&cc<COLSN); }
function present(){ const s=new Set(); grid.forEach(row=>row.forEach(v=>{ if(v>=0) s.add(v); })); return [...s]; }
function newColor(){ const p=present(); return p.length ? pick(p) : randInt(0,PAL.length-1); }
function start(){ grid=Array.from({length:MAXR+2},()=>Array(COLSN).fill(-1)); parity=0; for(let r=0;r<ROWS;r++) for(let c=0;c<COLSN;c++) grid[r][c]=randInt(0,PAL.length-1); cur=newColor(); next=newColor(); shot=null; score=0; state='play'; shots=0; aim=-Math.PI/2; newRound(); }
start();
function addRow(){ grid.pop(); grid.unshift(Array(COLSN).fill(0).map(()=>randInt(0,PAL.length-1))); parity=1-parity; if(grid.slice(MAXR).some(r=>r.some(v=>v>=0))) lose(); }
function lose(){ if(state!=='play') return; state='over'; beep(100,0.5,'sawtooth'); gameOver(score); }
function fire(){ if(state!=='play'){ start(); return; } if(shot) return; shot={x:W/2,y:H-24,vx:Math.cos(aim)*620,vy:Math.sin(aim)*620,c:cur}; cur=next; next=newColor(); beep(500,0.03,'triangle'); }
function onClick(mx,my){ aim=clamp(Math.atan2(my-(H-24), mx-W/2), -Math.PI+0.15, -0.15); fire(); }
function onKey(k){ if(k===' '||k==='ArrowUp') fire(); if(k==='Tab'||k==='x'){ const t=cur; cur=next; next=t; } }
function snap(){
  let best=null, bd=1e9;
  for(let r=0;r<MAXR+1;r++) for(let c=0;c<COLSN;c++){ if(grid[r][c]>=0) continue; const ok = r===0 || neigh(r,c).some(([rr,cc])=>grid[rr][cc]>=0); if(!ok) continue; const d=Math.hypot(cx(r,c)-shot.x, cy(r)-shot.y); if(d<bd){ bd=d; best=[r,c]; } }
  if(!best) return;
  const [r,c]=best; grid[r][c]=shot.c; shot=null; shots++;
  const same=[[r,c]], seen=new Set([r+','+c]);
  for(let i=0;i<same.length;i++) neigh(...same[i]).forEach(([rr,cc])=>{ const k=rr+','+cc; if(!seen.has(k) && grid[rr][cc]===grid[r][c]){ seen.add(k); same.push([rr,cc]); } });
  if(same.length>=3){
    same.forEach(([rr,cc])=>{ popping.push({x:cx(rr,cc),y:cy(rr),c:grid[rr][cc],t:0.25}); grid[rr][cc]=-1; }); score += same.length*10; beep(880,0.1,'triangle');
    const att=new Set(), q=[]; for(let cc=0;cc<COLSN;cc++) if(grid[0][cc]>=0){ att.add('0,'+cc); q.push([0,cc]); }
    while(q.length){ const [a,b]=q.pop(); neigh(a,b).forEach(([rr,cc])=>{ const k=rr+','+cc; if(!att.has(k) && grid[rr][cc]>=0){ att.add(k); q.push([rr,cc]); } }); }
    let dropped=0; for(let rr=0;rr<grid.length;rr++) for(let cc=0;cc<COLSN;cc++) if(grid[rr][cc]>=0 && !att.has(rr+','+cc)){ falling.push({x:cx(rr,cc),y:cy(rr),vy:0,c:grid[rr][cc]}); grid[rr][cc]=-1; dropped++; }
    if(dropped){ score += dropped*20; beep(1100,0.15,'triangle'); }
    if(!present().length){ score+=500; log('Board cleared! +500'); for(let rr=0;rr<ROWS;rr++) for(let cc=0;cc<COLSN;cc++) grid[rr][cc]=randInt(0,PAL.length-1); }
  } else beep(300,0.04);
  if(shots%DROP_EVERY===0) addRow();
  if(grid.slice(MAXR).some(rw=>rw.some(v=>v>=0))) lose();
}
function update(dt){
  if(!mouseDown && state==='play' && clicked) aim=clamp(Math.atan2(mouseY-(H-24), mouseX-W/2), -Math.PI+0.15, -0.15);
  if(keys.ArrowLeft) aim=Math.max(-Math.PI+0.15, aim-2*dt); if(keys.ArrowRight) aim=Math.min(-0.15, aim+2*dt);
  if(shot){ for(let s=0;s<3 && shot;s++){ shot.x+=shot.vx*dt/3; shot.y+=shot.vy*dt/3; if(shot.x<OX+R){ shot.x=OX+R; shot.vx*=-1; } if(shot.x>OX+COLSN*D){ shot.x=OX+COLSN*D; shot.vx*=-1; }
    if(shot.y<OY+R){ snap(); break; } let hitB=false; for(let r=0;r<grid.length && !hitB;r++) for(let c=0;c<COLSN;c++) if(grid[r][c]>=0 && Math.hypot(cx(r,c)-shot.x,cy(r)-shot.y)<D-4){ hitB=true; break; } if(hitB) snap(); } }
  falling.forEach(f=>{ f.vy+=900*dt; f.y+=f.vy*dt; }); falling=falling.filter(f=>f.y<H+30); popping.forEach(p=>p.t-=dt); popping=popping.filter(p=>p.t>0);
  clear('#0c4a6e');
  rect(OX,0,COLSN*D+R,H,'#075985'); rect(OX, cy(MAXR)-R, COLSN*D+R, 2, '#f87171');
  grid.forEach((row,r)=>row.forEach((v,c)=>{ if(v>=0){ circle(cx(r,c),cy(r),R-1,PAL[v]); circle(cx(r,c)-4,cy(r)-4,4,'rgba(255,255,255,.4)'); } }));
  falling.forEach(f=>circle(f.x,f.y,R-1,PAL[f.c])); popping.forEach(p=>circle(p.x,p.y,(R-1)*(1+(0.25-p.t)*3),'rgba(255,255,255,'+p.t*3+')'));
  if(state==='play' && !shot){ ctx.strokeStyle='rgba(255,255,255,.35)'; ctx.setLineDash([4,6]); ctx.beginPath(); ctx.moveTo(W/2,H-24); ctx.lineTo(W/2+Math.cos(aim)*140,H-24+Math.sin(aim)*140); ctx.stroke(); ctx.setLineDash([]); }
  if(shot) circle(shot.x,shot.y,R-1,PAL[shot.c]);
  circle(W/2,H-24,R,PAL[cur]); circle(W/2+46,H-18,R*0.7,PAL[next]); text('next', W/2+46, H-2, 10, '#bae6fd', 'center');
  text('Score '+score, 8, H-10, 14); text('Row in '+(DROP_EVERY-shots%DROP_EVERY), W-8, H-10, 12, '#bae6fd', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — click to play again');
}`,
});
GV(
  'bubble',
  'bubble',
  'Bubble Shooter',
  '🫧',
  'Hits',
  'Aim with the mouse and click to shoot. Match three or more bubbles of the same colour to pop them — bubbles left hanging fall for bonus points. A new row appears every few shots. Press X to swap your bubble.',
);
GV(
  'bubble',
  'bubble-hard',
  'Bubble Shooter: Six Colours',
  '🔵',
  'Hits',
  'Six colours and rows that drop faster.',
  { COLORS: 6, DROP_EVERY: 4 },
);
