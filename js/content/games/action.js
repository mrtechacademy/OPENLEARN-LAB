/* ==================== GAME LAB — ACTION & SKILL GAMES ==================== */

GK('frogger', {
  defaults: {
    MODE: ['frog', 'frog = road and river, chicken = a very busy road'],
    SPEED: [1, 'traffic speed multiplier'],
    LIVES: [3, 'lives'],
    HERO: ['🐸', 'the hero'],
  },
  body: `
const R = 32, ROWS = 10;
let lanes, hero, score, lives, level, state, timeLeft, best;
function makeLanes(){
  lanes = [];
  for(let r=0;r<ROWS;r++){
    let type = 'safe';
    if(MODE==='frog'){ if(r>=1&&r<=4) type='river'; if(r>=6&&r<=8) type='road'; }
    else if(r>=1&&r<=8 && r!==5) type='road';
    const dir = r%2 ? 1 : -1, sp = (40 + ((r*37)%60)) * SPEED * (1+(level-1)*0.15) * dir;
    const items = [];
    if(type!=='safe'){ const w = type==='river' ? randInt(70,120) : randInt(34,60), gap = type==='river' ? randInt(70,110) : randInt(90,160); for(let x=rand(0,80); x<W+200; x+=w+gap) items.push({x,w}); }
    lanes.push({type,sp,items,car:pick(['🚗','🚙','🚌','🚚','🛻','🚕'])});
  }
}
function reset(){ hero = {c:Math.floor(W/R/2), r:ROWS-1, x:Math.floor(W/R/2)*R}; timeLeft = 30; }
function start(){ score=0; lives=LIVES; level=1; state='play'; best=ROWS-1; makeLanes(); reset(); newRound(); }
start();
function die(why){ lives--; beep(120,0.35,'sawtooth'); log(why); if(lives<=0){ state='over'; gameOver(score); } else reset(); }
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  let dr=0, dc=0; if(k==='ArrowUp') dr=-1; if(k==='ArrowDown') dr=1; if(k==='ArrowLeft') dc=-1; if(k==='ArrowRight') dc=1;
  if(k==='tap'){ const hy=hero.r*R+16, hx=hero.x+16; if(Math.abs(mouseY-hy)>Math.abs(mouseX-hx)) dr = mouseY<hy?-1:1; else dc = mouseX<hx?-1:1; }
  if(!dr && !dc) return;
  hero.r = clamp(hero.r+dr, 0, ROWS-1); hero.x = clamp(hero.x+dc*R, 0, W-R); beep(600,0.02);
  if(hero.r<best){ best=hero.r; score+=10; }
  if(hero.r===0){ score += 100 + Math.floor(timeLeft)*5; level++; beep(990,0.3,'triangle'); log('Made it! Level '+level); best=ROWS-1; makeLanes(); reset(); }
}
function update(dt){
  if(state==='play'){
    timeLeft -= dt; if(timeLeft<=0) die('Out of time!');
    lanes.forEach(l=>l.items.forEach(it=>{ it.x += l.sp*dt; if(l.sp>0 && it.x>W+40) it.x -= W+260; if(l.sp<0 && it.x+it.w<-40) it.x += W+260; }));
    const lane = lanes[hero.r], hb = {x:hero.x+6, w:R-12};
    if(lane.type==='road' && lane.items.some(it=>hb.x<it.x+it.w && hb.x+hb.w>it.x)) die('Splat! Watch the traffic.');
    else if(lane.type==='river'){
      const log1 = lane.items.find(it=>hero.x+R/2>it.x && hero.x+R/2<it.x+it.w);
      if(!log1) die('Splash! Stay on the logs.'); else { hero.x += lane.sp*dt; if(hero.x<-8||hero.x>W-R+8) die('Swept away!'); }
    }
  }
  lanes.forEach((l,r)=>{
    const y=r*R;
    rect(0,y,W,R, r===0 ? '#15803d' : l.type==='river' ? '#1d4ed8' : l.type==='road' ? '#334155' : '#4d7c0f');
    if(l.type==='road'){ ctx.fillStyle='#94a3b8'; for(let x=0;x<W;x+=40) ctx.fillRect(x,y+R-2,20,2); }
    l.items.forEach(it=>{
      if(l.type==='river'){ rect(it.x,y+5,it.w,R-10,'#92400e'); rect(it.x+4,y+9,it.w-8,3,'#b45309'); }
      else { ctx.save(); ctx.font='26px sans-serif'; ctx.textBaseline='middle'; ctx.textAlign='center'; if(l.sp>0){ ctx.translate(it.x+it.w/2,y+R/2); ctx.scale(-1,1); ctx.fillText(l.car,0,0); } else ctx.fillText(l.car,it.x+it.w/2,y+R/2); ctx.restore(); }
    });
  });
  ctx.font='24px sans-serif'; ctx.textAlign='left'; ctx.textBaseline='alphabetic'; ctx.fillText(HERO, hero.x+3, hero.r*R+25);
  text('Score '+score+'   Level '+level, 6, 14, 12); text('❤ '+lives+'   ⏱ '+Math.ceil(timeLeft), W-6, 14, 12, '#fff', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'frogger',
  'frogger',
  'Frog Crossing',
  '🐸',
  'Arcade',
  'Hop across the busy road, then ride the logs over the river. Arrow keys or tap where you want to hop.',
);
GV(
  'frogger',
  'chicken',
  'Chicken Crossing',
  '🐔',
  'Arcade',
  'Why did the chicken cross the road? Seven lanes of traffic say: carefully!',
  { MODE: 'chicken', HERO: '🐔', SPEED: 1.2 },
);

GK('racer', {
  defaults: {
    LANES: [3, 'number of lanes'],
    SPEED: [220, 'starting speed'],
    NIGHT: [false, 'true = drive at night with headlights'],
    ROAD: ['#475569', 'road colour'],
    SIDE: ['#16a34a', 'roadside colour'],
    CAR: ['🏎️', 'your car'],
  },
  body: `
const RW = Math.min(W-80, LANES*70), RX = (W-RW)/2, LW = RW/LANES;
let car, cars, coins, dist2, speed, score, state, spawn, lineY, lives, inv;
function start(){ car={lane:Math.floor(LANES/2),x:0,y:H-60,w:34,h:46}; car.x=laneX(car.lane); cars=[]; coins=[]; dist2=0; speed=SPEED; score=0; state='play'; spawn=0; lineY=0; lives=3; inv=0; newRound(); }
const laneX = l => RX + l*LW + LW/2 - 17;
start();
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  if(k==='ArrowLeft') car.lane=Math.max(0,car.lane-1); if(k==='ArrowRight') car.lane=Math.min(LANES-1,car.lane+1);
  if(k==='tap') car.lane = clamp(Math.floor((mouseX-RX)/LW),0,LANES-1);
}
function update(dt){
  if(state==='play'){
    speed += dt*6; dist2 += speed*dt; score = Math.floor(dist2/10); inv -= dt;
    car.x += (laneX(car.lane)-car.x)*Math.min(1,dt*14);
    spawn -= dt;
    if(spawn<=0){ spawn = Math.max(0.35, 1.1 - speed/900); const lane=randInt(0,LANES-1);
      if(Math.random()<0.75) cars.push({x:laneX(lane),y:-60,w:34,h:46,v:rand(0.35,0.6),e:pick(['🚗','🚙','🚕','🚓','🚚','🚌'])});
      else coins.push({x:laneX(lane)+8,y:-30,w:18,h:18}); }
    cars.forEach(c=>{ c.y += speed*c.v*dt; if(inv<=0 && hit({x:car.x+4,y:car.y+4,w:26,h:38},c)){ lives--; inv=1.5; beep(110,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } } });
    coins.forEach(c=>{ c.y += speed*dt; if(hit(car,c)){ c.dead=true; score+=0; dist2+=500; beep(990,0.05); } });
    cars = cars.filter(c=>c.y<H+60); coins = coins.filter(c=>!c.dead && c.y<H+30);
  }
  lineY = (lineY + speed*dt) % 40;
  clear(NIGHT ? '#020617' : SIDE);
  rect(RX,0,RW,H,NIGHT?'#111827':ROAD);
  ctx.fillStyle='#e2e8f0'; for(let l=1;l<LANES;l++) for(let y=-40+lineY;y<H;y+=40) ctx.fillRect(RX+l*LW-2,y,4,20);
  rect(RX-6,0,6,H,'#f8fafc'); rect(RX+RW,0,6,H,'#f8fafc');
  coins.forEach(c=>text('🪙',c.x,c.y+16,18));
  ctx.textAlign='left';
  cars.forEach(c=>{ ctx.save(); ctx.translate(c.x+17,c.y+23); ctx.rotate(Math.PI/2); ctx.font='36px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(c.e,0,0); ctx.restore(); });
  if(NIGHT){ const g=ctx.createRadialGradient(car.x+17,car.y-60,10,car.x+17,car.y-60,150); g.addColorStop(0,'rgba(254,240,138,.35)'); g.addColorStop(1,'rgba(0,0,0,0)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H); ctx.fillStyle='rgba(2,6,23,.5)'; ctx.fillRect(0,0,W,H); }
  if(inv<=0 || Math.floor(inv*10)%2){ ctx.save(); ctx.translate(car.x+17,car.y+23); ctx.rotate(-Math.PI/2); ctx.font='38px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(CAR,0,0); ctx.restore(); }
  text('Score '+score, 8, 18, 14); text(Math.round(speed/2)+' km/h', 8, 36, 12, '#e2e8f0'); text('❤ '+lives, W-8, 18, 14, '#fca5a5', 'right');
  if(state==='over') overlay('CRASH!','Score '+score+' — press SPACE or tap to race again');
}`,
});
GV(
  'racer',
  'racer',
  'Highway Racer',
  '🏎️',
  'Racing & Sports',
  'Weave through traffic and grab coins. The road gets faster every second. ← → or tap a lane.',
);
GV(
  'racer',
  'racer-night',
  'Night Racer',
  '🌃',
  'Racing & Sports',
  'Racing in the dark: you can only see what your headlights show.',
  { NIGHT: true, LANES: 4 },
);
GV(
  'racer',
  'racer-desert',
  'Desert Rally',
  '🏜️',
  'Racing & Sports',
  'Four lanes on a dusty desert road, starting fast.',
  { LANES: 4, SPEED: 300, ROAD: '#a16207', SIDE: '#fcd34d', CAR: '🚙' },
);

GK('runner', {
  defaults: {
    SPEED: [300, 'starting run speed'],
    GRAVITY: [2200, 'gravity'],
    JUMP: [-720, 'jump power'],
    HERO: ['🦖', 'the runner'],
    OBSTACLES: [['🌵', '🌵', '🪨'], 'things to jump over'],
    FLYERS: [true, 'true = birds you must duck under (↓)'],
    SKY: ['#f8fafc', 'sky colour'],
    GROUND: ['#a8a29e', 'ground colour'],
    CUBE: [false, 'true = geometry-style spinning cube'],
  },
  body: `
const GY = H-50;
let p, obs, speed, dist2, state, t, spin=0;
function start(){ p={x:60,y:GY-36,w:30,h:36,vy:0,duck:false}; obs=[]; speed=SPEED; dist2=0; state='ready'; t=1; newRound(); }
start();
function jump(){ if(state==='over'){ start(); return; } if(state==='ready') state='play'; if(p.y>=GY-p.h-1){ p.vy=JUMP; beep(520,0.05,'triangle'); } }
function onKey(k){ if(k===' '||k==='ArrowUp'||k==='tap') jump(); }
function update(dt){
  if(state==='play'){
    speed += dt*8; dist2 += speed*dt; t -= dt;
    p.duck = !!keys.ArrowDown && p.y>=GY-p.h-1 && !CUBE;
    p.h = p.duck ? 20 : 36;
    p.vy += GRAVITY*dt*(keys.ArrowDown?1.8:1); p.y += p.vy*dt;
    if(p.y > GY-p.h){ p.y=GY-p.h; p.vy=0; }
    spin = p.y < GY-p.h-1 ? spin+dt*8 : Math.round(spin/(Math.PI/2))*(Math.PI/2);
    if(t<=0){
      t = rand(0.9,1.7)*(320/speed)*1.4;
      if(FLYERS && Math.random()<0.25 && dist2>1500) obs.push({x:W+20,y:GY-62,w:30,h:22,e:'🐦',fly:true});
      else { const n = CUBE ? randInt(1,3) : randInt(1,2); for(let i=0;i<n;i++) obs.push({x:W+20+i*26,y:GY-30,w:24,h:30,e:pick(OBSTACLES)}); }
    }
    obs.forEach(o=>o.x -= speed*dt); obs = obs.filter(o=>o.x>-40);
    const hb = {x:p.x+5,y:p.y+4,w:p.w-10,h:p.h-6};
    if(obs.some(o=>hit(hb,{x:o.x+4,y:o.y+4,w:o.w-8,h:o.h-6}))){ state='over'; beep(110,0.4,'sawtooth'); gameOver(Math.floor(dist2/10)); }
  }
  clear(SKY);
  rect(0,GY,W,H-GY,GROUND); ctx.fillStyle='rgba(0,0,0,.15)'; for(let x=-(dist2%60);x<W;x+=60) ctx.fillRect(x,GY+12,20,3);
  obs.forEach(o=>{ if(CUBE){ ctx.fillStyle='#ef4444'; ctx.beginPath(); ctx.moveTo(o.x,o.y+o.h); ctx.lineTo(o.x+o.w/2,o.y); ctx.lineTo(o.x+o.w,o.y+o.h); ctx.fill(); } else { ctx.font=(o.fly?26:30)+'px sans-serif'; ctx.textAlign='left'; ctx.fillText(o.e,o.x-2,o.y+o.h-2); } });
  if(CUBE){ ctx.save(); ctx.translate(p.x+15,p.y+18); ctx.rotate(spin); rect(-15,-15,30,30,'#facc15'); rect(-8,-8,16,16,'#f59e0b'); ctx.restore(); }
  else { ctx.save(); ctx.font=(p.duck?26:34)+'px sans-serif'; ctx.textAlign='left'; ctx.translate(p.x+30,0); ctx.scale(-1,1); ctx.fillText(HERO,0,p.y+p.h-2); ctx.restore(); }
  text(String(Math.floor(dist2/10)).padStart(5,'0'), W-10, 24, 18, '#334155', 'right');
  if(state==='ready') text('Press SPACE or tap to run'+(FLYERS&&!CUBE?' · ↓ to duck':''), W/2, H/2-30, 16, '#334155', 'center');
  if(state==='over') overlay('GAME OVER','Distance '+Math.floor(dist2/10)+' — press SPACE or tap');
}`,
});
GV(
  'runner',
  'runner',
  'Dino Run',
  '🦖',
  'Arcade',
  'Jump over cacti and duck under birds as the desert speeds up. SPACE/↑ or tap to jump, ↓ to duck.',
);
GV(
  'runner',
  'runner-ninja',
  'Ninja Run',
  '🥷',
  'Arcade',
  'A rooftop dash at night past barrels and bats.',
  { HERO: '🥷', OBSTACLES: ['🛢️', '📦', '🧱'], SKY: '#1e1b4b', GROUND: '#312e81', SPEED: 340 },
);
GV(
  'runner',
  'runner-cube',
  'Cube Dash',
  '🟨',
  'Arcade',
  'A spinning cube jumps over rows of spikes in time with the speed.',
  {
    CUBE: true,
    FLYERS: false,
    SPEED: 360,
    GRAVITY: 2600,
    JUMP: -780,
    SKY: '#312e81',
    GROUND: '#0f172a',
  },
);
GV(
  'runner',
  'runner-farm',
  'Village Run',
  '🐄',
  'Arcade',
  'Run through a Bangladeshi village, jumping haystacks and pots.',
  { HERO: '🐄', OBSTACLES: ['🌾', '🏺', '🪵'], SKY: '#bae6fd', GROUND: '#65a30d', FLYERS: true },
);

GK('catcher', {
  defaults: {
    GOOD: [['🍎', '🍌', '🍇', '🍓', '🥭', '🍊'], 'things to catch'],
    BAD: [['💣'], 'things to avoid'],
    BAD_CHANCE: [0.2, 'how often bad things fall'],
    MISSES: [5, 'how many good things you may drop'],
    SPEED: [110, 'starting fall speed'],
    BASKET: ['🧺', 'your basket'],
    BG: ['#bbf7d0', 'background'],
  },
  body: `
let bx, items, score, misses, state, spawn, t;
function start(){ bx=W/2; items=[]; score=0; misses=0; state='play'; spawn=0; t=0; newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  if(state==='play'){
    t += dt;
    if(keys.ArrowLeft) bx -= 360*dt; if(keys.ArrowRight) bx += 360*dt;
    if(clicked) bx += (mouseX-bx)*Math.min(1,dt*14);
    bx = clamp(bx,24,W-24);
    spawn -= dt;
    if(spawn<=0){ spawn = Math.max(0.3, 0.9 - t*0.01); const bad = Math.random()<BAD_CHANCE; items.push({x:rand(16,W-16),y:-20,v:(SPEED+t*3)*rand(0.8,1.3),e:bad?pick(BAD):pick(GOOD),bad}); }
    items.forEach(it=>{
      it.y += it.v*dt;
      if(it.y>H-46 && it.y<H-18 && Math.abs(it.x-bx)<30){ it.dead=true;
        if(it.bad){ state='over'; beep(90,0.5,'sawtooth'); gameOver(score,'You caught a '+it.e+'!'); } else { score++; beep(700+score%5*80,0.04,'triangle'); } }
      else if(it.y>H+10){ it.dead=true; if(!it.bad){ misses++; beep(200,0.1); if(misses>=MISSES){ state='over'; gameOver(score,'Too many dropped!'); } } }
    });
    items = items.filter(i=>!i.dead);
  }
  clear(BG);
  ctx.textAlign='center'; ctx.font='28px sans-serif'; items.forEach(i=>ctx.fillText(i.e,i.x,i.y));
  ctx.font='44px sans-serif'; ctx.fillText(BASKET,bx,H-14);
  text('Caught '+score, 10, 22, 16, '#14532d'); text('Dropped '+misses+'/'+MISSES, W-10, 22, 16, '#7f1d1d', 'right');
  if(state==='over') overlay('GAME OVER','Caught '+score+' — press SPACE or tap to play again');
}`,
});
GV(
  'catcher',
  'catch-fruit',
  'Fruit Catch',
  '🧺',
  'Arcade',
  'Move the basket to catch falling fruit — but never catch a bomb! ← → or move the mouse/finger.',
);
GV(
  'catcher',
  'catch-eggs',
  'Egg Catch',
  '🥚',
  'Arcade',
  'The hens are laying fast. Catch every egg; dodge the rotten ones.',
  { GOOD: ['🥚'], BAD: ['🦠'], BAD_CHANCE: 0.15, MISSES: 3, BASKET: '🪣', BG: '#fef3c7' },
);
GV(
  'catcher',
  'catch-stars',
  'Star Catch',
  '🌟',
  'Arcade',
  'Catch stars and planets in space; avoid the meteors.',
  {
    GOOD: ['⭐', '🌟', '🪐', '🌙'],
    BAD: ['☄️', '👾'],
    BAD_CHANCE: 0.28,
    BASKET: '🛸',
    BG: '#1e1b4b',
    SPEED: 140,
  },
);

GK('whack', {
  defaults: {
    TIME: [30, 'seconds per round'],
    UP_TIME: [0.9, 'how long a mole stays up'],
    BOMBS: [false, "true = don't whack the bombs!"],
  },
  body: `
const NO_PAD = true;
const holes = []; for(let r=0;r<3;r++) for(let c=0;c<3;c++) holes.push({x:W/2-140+c*140,y:70+r*85,up:0,e:'🐹',hit:0});
let score, time, state, spawn, combo;
function start(){ score=0; time=TIME; state='play'; spawn=0.5; combo=0; holes.forEach(h=>{h.up=0;h.hit=0;}); newRound(); }
start();
function whack(h){
  if(h.up<=0 || h.hit>0) return;
  h.hit = 0.3;
  if(h.e==='💣'){ score=Math.max(0,score-5); combo=0; beep(90,0.3,'sawtooth'); }
  else { combo++; score += 1 + Math.floor(combo/5); beep(600+combo*20,0.05,'square'); }
}
function onClick(mx,my){ if(state!=='play'){ start(); return; } let any=false; holes.forEach(h=>{ if(Math.abs(mx-h.x)<45 && my>h.y-40 && my<h.y+30){ any=true; whack(h); } }); if(!any) combo=0; }
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')){ start(); return; } if(k>='1'&&k<='9') whack(holes[[6,7,8,3,4,5,0,1,2][+k-1]]); }
function update(dt){
  if(state==='play'){
    time -= dt; if(time<=0){ state='over'; gameOver(score); }
    spawn -= dt;
    if(spawn<=0){ spawn = rand(0.35,0.8)*(0.6+time/TIME*0.6); const free=holes.filter(h=>h.up<=0); if(free.length){ const h=pick(free); h.up=UP_TIME*rand(0.8,1.2); h.hit=0; h.e = BOMBS && Math.random()<0.25 ? '💣' : pick(['🐹','🐹','🐭','🐰']); } }
    holes.forEach(h=>{ if(h.up>0){ h.up-=dt; if(h.up<=0 && !h.hit && h.e!=='💣') combo=0; } if(h.hit>0){ h.hit-=dt; if(h.hit<=0) h.up=0; } });
  }
  clear('#65a30d');
  holes.forEach(h=>{
    ctx.fillStyle='#3f2a14'; ctx.beginPath(); ctx.ellipse(h.x,h.y+18,46,16,0,0,Math.PI*2); ctx.fill();
    if(h.up>0){ ctx.font='46px sans-serif'; ctx.textAlign='center'; ctx.fillText(h.hit>0 ? '💥' : h.e, h.x, h.y+16); }
    ctx.fillStyle='#65a30d'; ctx.fillRect(h.x-50,h.y+22,100,30);
  });
  text('Score '+score+(combo>=5?'  🔥x'+combo:''), 10, 22, 16); text('⏱ '+Math.max(0,Math.ceil(time)), W-10, 22, 16, '#fff', 'right');
  if(state==='over') overlay('TIME UP!','Score '+score+' — tap to play again','#fde047');
}`,
});
GV(
  'whack',
  'whack',
  'Whack-a-Mole',
  '🔨',
  'Arcade',
  'Click the moles as they pop up. Hit five in a row for bonus points. Keys 1–9 work too (like a number pad).',
);
GV(
  'whack',
  'whack-bombs',
  'Whack-a-Mole: Bombs',
  '💣',
  'Arcade',
  'Faster moles — and bombs that cost you 5 points.',
  { BOMBS: true, UP_TIME: 0.7 },
);

GK('balloons', {
  defaults: {
    MATH: [false, 'true = pop the balloon with the right answer'],
    ESCAPES: [10, 'balloons you may let go'],
    SPEED: [60, 'rising speed'],
  },
  body: `
const NO_PAD = true;
let balloons, score, lost, state, spawn, t, q, pops=[];
const COLORS=['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7','#ec4899'];
function newQ(){ const a=randInt(2,12), b=randInt(2,12), op=pick(['+','−','×']); const ans = op==='+'?a+b:op==='−'?Math.max(a,b)-Math.min(a,b):a*b; q={text:(op==='−'?Math.max(a,b)+' − '+Math.min(a,b):a+' '+op+' '+b)+' = ?', ans}; }
function start(){ balloons=[]; score=0; lost=0; state='play'; spawn=0; t=0; if(MATH) newQ(); newRound(); }
start();
function spawnB(){
  let val = null;
  if(MATH){ const right = !balloons.some(b=>b.val===q.ans) && Math.random()<0.45; val = right ? q.ans : Math.max(0, q.ans + pick([-3,-2,-1,1,2,3,10])); }
  balloons.push({x:rand(30,W-30),y:H+40,r:rand(20,28),v:(SPEED+t*1.5)*rand(0.8,1.25),c:pick(COLORS),val,sway:rand(0,6),bomb:!MATH&&Math.random()<0.1});
}
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  for(let i=balloons.length-1;i>=0;i--){ const b=balloons[i]; if(dist(mx,my,b.x,b.y)<b.r+4){
    balloons.splice(i,1); pops.push({x:b.x,y:b.y,life:0.3});
    if(b.bomb){ state='over'; beep(90,0.5,'sawtooth'); gameOver(score,'You popped a bomb!'); return; }
    if(MATH){ if(b.val===q.ans){ score+=10; beep(990,0.1,'triangle'); newQ(); } else { score=Math.max(0,score-5); beep(160,0.15,'sawtooth'); } }
    else { score++; beep(800,0.04); }
    return; } }
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function update(dt){
  if(state==='play'){
    t += dt; spawn -= dt;
    if(spawn<=0){ spawn = Math.max(0.35, (MATH?1.1:0.9) - t*0.008); spawnB(); }
    balloons.forEach(b=>{ b.y -= b.v*dt; b.x += Math.sin(t*2+b.sway)*20*dt; });
    balloons.filter(b=>b.y<-40).forEach(b=>{ if(!b.bomb && (!MATH || b.val===q.ans)){ lost++; beep(220,0.08); } });
    balloons = balloons.filter(b=>b.y>=-40);
    if(lost>=ESCAPES){ state='over'; gameOver(score); }
  }
  pops.forEach(p=>p.life-=dt); pops=pops.filter(p=>p.life>0);
  clear('#bae6fd');
  balloons.forEach(b=>{
    ctx.strokeStyle='#64748b'; ctx.beginPath(); ctx.moveTo(b.x,b.y+b.r); ctx.lineTo(b.x+Math.sin(t*3+b.sway)*4,b.y+b.r+24); ctx.stroke();
    if(b.bomb){ ctx.font=(b.r*2)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText('💣',b.x,b.y+b.r*0.7); return; }
    ctx.fillStyle=b.c; ctx.beginPath(); ctx.ellipse(b.x,b.y,b.r*0.85,b.r,0,0,Math.PI*2); ctx.fill();
    circle(b.x-b.r*0.3,b.y-b.r*0.35,b.r*0.18,'rgba(255,255,255,.5)');
    if(b.val!==null) text(b.val, b.x, b.y+6, 16, '#fff', 'center');
  });
  pops.forEach(p=>text('💥',p.x-14,p.y+10,24));
  if(MATH){ rect(W/2-110,6,220,30,'#1e3a8a'); text(q.text, W/2, 28, 18, '#fff', 'center'); }
  text('Score '+score, 10, H-10, 15, '#0f172a'); text('Escaped '+lost+'/'+ESCAPES, W-10, H-10, 15, '#7f1d1d', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — tap to play again');
}`,
});
GV(
  'balloons',
  'balloons',
  'Balloon Pop',
  '🎈',
  'Arcade',
  "Click balloons before they float away — but don't pop the bombs!",
);
GV(
  'balloons',
  'balloons-math',
  'Maths Balloons',
  '➗',
  'Learning',
  'Solve the sum at the top, then pop the balloon with the right answer. Wrong balloons cost points.',
  { MATH: true, ESCAPES: 6, SPEED: 45 },
);

GK('tiles', {
  defaults: { SPEED: [260, 'starting scroll speed'], SPEEDUP: [6, 'extra speed per second'] },
  body: `
const COLS=4, TW=W/COLS, TH=80;
const KEYS={d:0,f:1,j:2,k:3,D:0,F:1,J:2,K:3,ArrowLeft:0,ArrowDown:1,ArrowUp:2,ArrowRight:3};
const NOTES=[262,294,330,349,392,440,494,523];
let rows, speed, score, state, offset, ni;
function start(){ rows=[]; for(let i=0;i<6;i++) rows.push({c:randInt(0,COLS-1),y:H-TH*(i+2),done:false}); speed=SPEED; score=0; state='ready'; offset=0; ni=0; newRound(); }
start();
function press(c){
  if(state==='over'){ start(); return; }
  const next = rows.find(r=>!r.done); if(!next) return;
  if(c===next.c){ next.done=true; score++; if(state==='ready') state='play'; beep(NOTES[ni++%NOTES.length],0.15,'sine',0.08); }
  else if(state==='play'){ state='over'; beep(100,0.5,'sawtooth'); gameOver(score,'Wrong tile!'); }
}
function onKey(k){ if(k in KEYS) press(KEYS[k]); else if(state==='over' && isStart(k) && k!=='tap') start(); }
function onClick(mx){ press(Math.floor(mx/TW)); }
function update(dt){
  if(state==='play'){
    speed += SPEEDUP*dt;
    rows.forEach(r=>r.y += speed*dt);
    const missed = rows.find(r=>!r.done && r.y>H);
    if(missed){ state='over'; beep(100,0.5,'sawtooth'); gameOver(score,'You missed a tile!'); }
    rows = rows.filter(r=>r.y<H+TH);
    while(rows.length<7){ const top=Math.min(...rows.map(r=>r.y)); rows.push({c:randInt(0,COLS-1),y:top-TH,done:false}); }
  }
  clear('#f8fafc');
  for(let c=1;c<COLS;c++) rect(c*TW,0,1,H,'#cbd5e1');
  rows.forEach(r=>rect(r.c*TW+1,r.y,TW-2,TH-2, r.done ? '#cbd5e1' : '#0f172a'));
  ['D','F','J','K'].forEach((k,i)=>text(k, i*TW+TW/2, H-8, 12, '#94a3b8', 'center'));
  text(score, W/2, 40, 32, '#ef4444', 'center');
  if(state==='ready') text('Tap the lowest black tile to start', W/2, H/2, 16, '#ef4444', 'center');
  if(state==='over') overlay('GAME OVER','Score '+score+' — tap to play again');
}`,
});
GV(
  'tiles',
  'tiles',
  'Piano Tiles',
  '🎹',
  'Arcade',
  'Tap only the black tiles, from the bottom up, and play a tune. Keys D F J K or click the columns.',
);
GV(
  'tiles',
  'tiles-fast',
  'Piano Tiles: Presto',
  '🎼',
  'Arcade',
  'Starts fast and speeds up twice as quickly.',
  { SPEED: 380, SPEEDUP: 12 },
);

GK('stacker', {
  defaults: {
    SPEED: [160, 'how fast the block slides'],
    SPEEDUP: [8, 'extra speed per floor'],
    BLOCK_W: [160, 'starting width'],
  },
  body: `
const BH = 18;
let stack, cur, dir, cam, state, score, perfects, debris;
function start(){ stack=[{x:W/2-BLOCK_W/2,w:BLOCK_W,c:0}]; spawnBlock(); cam=0; state='play'; score=0; perfects=0; debris=[]; newRound(); }
function spawnBlock(){ const top=stack[stack.length-1]; dir = stack.length%2 ? 1 : -1; cur={x: dir>0 ? -top.w : W, w:top.w, c:stack.length}; }
start();
function drop(){
  if(state!=='play'){ start(); return; }
  const top = stack[stack.length-1], l = Math.max(cur.x, top.x), r = Math.min(cur.x+cur.w, top.x+top.w);
  if(r<=l){ state='over'; debris.push({x:cur.x,w:cur.w,y:stack.length,vy:0}); beep(100,0.5,'sawtooth'); gameOver(score); return; }
  if(Math.abs(cur.x-top.x)<4){ cur.x=top.x; perfects++; beep(880+perfects*40,0.1,'triangle'); }
  else { perfects=0; const cut = cur.x<top.x ? {x:cur.x,w:top.x-cur.x} : {x:r,w:cur.x+cur.w-r}; debris.push({x:cut.x,w:cut.w,y:stack.length,vy:0}); cur.x=l; cur.w=r-l; beep(440,0.05); }
  stack.push({x:cur.x,w:cur.w,c:cur.c}); score++; spawnBlock();
}
function onKey(k){ if(k===' '||k==='tap'||k==='Enter'||k==='ArrowDown') drop(); }
function update(dt){
  if(state==='play'){ const sp = SPEED + stack.length*SPEEDUP; cur.x += dir*sp*dt; if(cur.x>W-cur.w*0.2 && dir>0) dir=-1; if(cur.x<-cur.w*0.8 && dir<0) dir=1; }
  cam += (Math.max(0, stack.length-10)*BH - cam)*Math.min(1,dt*5);
  debris.forEach(d=>{ d.vy+=900*dt; d.dy=(d.dy||0)+d.vy*dt; });
  debris = debris.filter(d=>d.dy<H);
  const g=ctx.createLinearGradient(0,0,0,H); g.addColorStop(0,'hsl('+(200+stack.length*4)%360+' 70% 25%)'); g.addColorStop(1,'hsl('+(240+stack.length*4)%360+' 60% 12%)'); ctx.fillStyle=g; ctx.fillRect(0,0,W,H);
  const yOf = i => H-30-(i+1)*BH+cam;
  stack.forEach((b,i)=>rect(b.x,yOf(i),b.w,BH-1,'hsl('+(b.c*12)%360+' 70% 55%)'));
  if(state==='play') rect(cur.x,yOf(stack.length),cur.w,BH-1,'hsl('+(cur.c*12)%360+' 70% 55%)');
  debris.forEach(d=>rect(d.x,yOf(d.y)+d.dy,d.w,BH-1,'rgba(255,255,255,.5)'));
  text(score, W/2, 50, 40, '#fff', 'center'); if(perfects>1) text('PERFECT x'+perfects, W/2, 74, 14, '#fde047', 'center');
  if(state==='over') overlay('TOWER FELL!','Height '+score+' — tap to build again');
}`,
});
GV(
  'stacker',
  'stacker',
  'Tower Stack',
  '🏗️',
  'Arcade',
  'Tap or press SPACE to drop each sliding block. Anything hanging over the edge is cut off — line them up perfectly!',
);
GV(
  'stacker',
  'stacker-speed',
  'Skyscraper Rush',
  '🏙️',
  'Arcade',
  'Narrow blocks that slide much faster.',
  { SPEED: 240, SPEEDUP: 12, BLOCK_W: 120 },
);

GK('jumper', {
  defaults: {
    GRAVITY: [1400, 'gravity'],
    BOUNCE: [-640, 'bounce power'],
    MOVE: [280, 'side speed'],
    HERO: ['🐸', 'the jumper'],
    SKY: ['#e0f2fe', 'sky colour'],
    MOVING: [0.15, 'share of moving platforms'],
  },
  body: `
let p, plats, cam, score, state, maxH;
function plat(y){ return {x:rand(10,W-80),y,w:70,move:Math.random()<MOVING?rand(40,90)*pick([-1,1]):0,spring:Math.random()<0.08,broken:false,weak:Math.random()<0.1}; }
function start(){ p={x:W/2-14,y:H-80,w:26,h:26,vy:BOUNCE}; plats=[{x:W/2-40,y:H-30,w:80,move:0,spring:false,weak:false}]; for(let y=H-90;y>-H;y-=55) plats.push(plat(y)); cam=0; score=0; state='play'; maxH=0; newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function update(dt){
  if(state==='play'){
    let dx = (keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0); if(mouseDown) dx = mouseX>p.x+13 ? 1 : -1;
    p.x += dx*MOVE*dt; if(p.x>W) p.x=-p.w; if(p.x<-p.w) p.x=W;
    p.vy += GRAVITY*dt; p.y += p.vy*dt;
    plats.forEach(pl=>{ if(pl.move){ pl.x+=pl.move*dt; if(pl.x<0||pl.x>W-pl.w) pl.move*=-1; } });
    if(p.vy>0) for(const pl of plats){ if(!pl.broken && p.x+p.w>pl.x && p.x<pl.x+pl.w && p.y+p.h>pl.y && p.y+p.h-p.vy*dt<=pl.y+4){
      if(pl.weak){ pl.broken=true; beep(200,0.1); continue; }
      p.y=pl.y-p.h; p.vy = pl.spring ? BOUNCE*1.7 : BOUNCE; beep(pl.spring?900:520,0.05,'triangle'); break; } }
    if(p.y < cam+H*0.4) cam = p.y - H*0.4;
    maxH = Math.max(maxH, Math.floor(-(p.y-(H-80))/10)); score = maxH;
    plats = plats.filter(pl=>pl.y < cam+H+20);
    let top = Math.min(...plats.map(pl=>pl.y)); while(top > cam-60){ top -= rand(45, 55+Math.min(40,score/40)); plats.push(plat(top)); }
    if(p.y > cam+H+40){ state='over'; beep(110,0.5,'sawtooth'); gameOver(score); }
  }
  clear(SKY);
  ctx.save(); ctx.translate(0,-cam);
  plats.forEach(pl=>{ if(pl.broken) return; rect(pl.x,pl.y,pl.w,10, pl.weak?'#a16207':pl.move?'#2563eb':'#16a34a'); if(pl.spring) rect(pl.x+pl.w/2-8,pl.y-8,16,8,'#ef4444'); });
  ctx.font='28px sans-serif'; ctx.textAlign='left'; ctx.fillText(HERO,p.x-2,p.y+24);
  ctx.restore();
  text('Height '+score, 10, 22, 16, '#0f172a');
  if(state==='over') overlay('YOU FELL!','Height '+score+' — press SPACE or tap');
}`,
});
GV(
  'jumper',
  'jumper',
  'Sky Jumper',
  '🐸',
  'Platform',
  'Bounce up from platform to platform. ← → (or hold left/right) to steer; you wrap around the sides. Brown platforms break, red springs launch you!',
);
GV(
  'jumper',
  'jumper-space',
  'Space Jumper',
  '👨‍🚀',
  'Platform',
  'Lower gravity and more moving platforms among the stars.',
  { GRAVITY: 900, BOUNCE: -520, HERO: '👨‍🚀', SKY: '#0f172a', MOVING: 0.35 },
);

GK('lander', {
  defaults: {
    GRAVITY: [40, 'pull of the planet'],
    THRUST: [110, 'engine power'],
    FUEL: [100, 'starting fuel'],
    WIND: [0, 'sideways wind'],
    SAFE_SPEED: [45, 'fastest safe landing speed'],
    SKY: ['#020617', 'sky'],
    LAND: ['#64748b', 'ground colour'],
  },
  body: `
let ship, ground, pad, state, score, level;
function makeGround(){ ground=[]; let y=H-60; const padAt=randInt(2,9); for(let i=0;i<=12;i++){ if(i===padAt||i===padAt+1){ ground.push({x:i*W/12,y:pad?pad.y:y}); if(i===padAt) pad={x1:i*W/12,x2:(i+1)*W/12,y}; } else { y=clamp(y+rand(-50,50),H-140,H-20); ground.push({x:i*W/12,y}); } } }
function startLevel(){ pad=null; makeGround(); ship={x:60,y:40,vx:30,vy:0,a:0,fuel:FUEL}; state='fly'; }
function start(){ score=0; level=1; newRound(); startLevel(); }
start();
function groundY(x){ for(let i=0;i<ground.length-1;i++){ const a=ground[i], b=ground[i+1]; if(x>=a.x && x<=b.x) return a.y+(b.y-a.y)*(x-a.x)/(b.x-a.x); } return H; }
function onKey(k){ if(state==='crashed' && isStart(k)) start(); if(state==='landed' && isStart(k)){ level++; startLevel(); } }
function update(dt){
  if(state==='fly'){
    let rot=(keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0); ship.a = clamp(ship.a+rot*2.5*dt,-1.3,1.3);
    const burn = (keys.ArrowUp||keys[' ']||mouseDown) && ship.fuel>0;
    if(mouseDown) ship.a += clamp((mouseX-ship.x)/200 - ship.a, -2*dt, 2*dt);
    if(burn){ ship.vx += Math.sin(ship.a)*THRUST*dt; ship.vy -= Math.cos(ship.a)*THRUST*dt; ship.fuel -= 12*dt; if(Math.random()<0.3) beep(80,0.04,'sawtooth',0.02); }
    ship.vy += GRAVITY*(1+level*0.05)*dt; ship.vx += WIND*dt;
    ship.x += ship.vx*dt; ship.y += ship.vy*dt;
    if(ship.x<0||ship.x>W){ ship.vx*=-0.5; ship.x=clamp(ship.x,0,W); }
    if(ship.y+10 >= groundY(ship.x)){
      const sp = Math.hypot(ship.vx,ship.vy), onPad = ship.x>pad.x1+6 && ship.x<pad.x2-6;
      if(onPad && sp<SAFE_SPEED && Math.abs(ship.a)<0.3){ state='landed'; const pts = Math.round(100 + ship.fuel*2 + (SAFE_SPEED-sp)*2); score+=pts; beep(990,0.4,'triangle'); log('Perfect landing! +'+pts); }
      else { state='crashed'; beep(70,0.6,'sawtooth'); gameOver(score, onPad ? 'Too fast or too tilted!' : 'You missed the landing pad.'); }
    }
  }
  clear(SKY);
  for(let i=0;i<50;i++) rect((i*97)%W,(i*61)%(H-120),1,1,'#cbd5e1');
  ctx.fillStyle=LAND; ctx.beginPath(); ctx.moveTo(0,H); ground.forEach(g=>ctx.lineTo(g.x,g.y)); ctx.lineTo(W,H); ctx.fill();
  rect(pad.x1,pad.y-3,pad.x2-pad.x1,4,'#22c55e'); text('LAND', (pad.x1+pad.x2)/2, pad.y+16, 11, '#22c55e', 'center');
  ctx.save(); ctx.translate(ship.x,ship.y); ctx.rotate(ship.a);
  if(state!=='crashed'){ rect(-8,-10,16,14,'#e2e8f0'); rect(-10,4,4,6,'#94a3b8'); rect(6,4,4,6,'#94a3b8');
    if((keys.ArrowUp||keys[' ']||mouseDown) && ship.fuel>0 && state==='fly'){ ctx.fillStyle='#f97316'; ctx.beginPath(); ctx.moveTo(-5,6); ctx.lineTo(0,18+Math.random()*8); ctx.lineTo(5,6); ctx.fill(); } }
  else text('💥',-14,10,28);
  ctx.restore();
  const sp=Math.hypot(ship.vx,ship.vy);
  text('Fuel '+Math.max(0,Math.round(ship.fuel)), 10, 20, 13, ship.fuel<20?'#f87171':'#e2e8f0');
  text('Speed '+Math.round(sp), 10, 38, 13, sp<SAFE_SPEED?'#86efac':'#f87171');
  text('Level '+level+'   Score '+score, W-10, 20, 13, '#e2e8f0', 'right');
  if(state==='landed') overlay('LANDED! 🚀','Press SPACE or tap for the next landing','#86efac');
  if(state==='crashed') overlay('CRASHED','Score '+score+' — press SPACE or tap to restart');
}`,
});
GV(
  'lander',
  'lander',
  'Moon Lander',
  '🌙',
  'Action',
  'Land gently on the green pad. ↑ or SPACE fires the engine, ← → tilt. Land slowly and upright, and save fuel for bonus points.',
);
GV(
  'lander',
  'lander-mars',
  'Mars Lander',
  '🔴',
  'Action',
  'Stronger gravity and a gusty wind on Mars.',
  { GRAVITY: 62, THRUST: 135, WIND: -14, SKY: '#431407', LAND: '#c2410c', FUEL: 110 },
);

GK('missile', {
  defaults: {
    RATE: [1.2, 'enemy missiles per second at the start'],
    SPEED: [45, 'enemy missile speed'],
    BLAST: [42, 'size of your explosions'],
  },
  body: `
const NO_PAD = true;
let cities, bases, enemy, mine, blasts, score, state, t, wave;
function start(){ cities=[60,130,200,280,350,420].map(x=>({x,alive:true})); enemy=[]; mine=[]; blasts=[]; score=0; state='play'; t=0; wave=1; newRound(); }
start();
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  if(my>H-40) return;
  mine.push({sx:W/2,sy:H-30,x:W/2,y:H-30,tx:mx,ty:my}); beep(600,0.05);
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function update(dt){
  if(state==='play'){
    t += dt;
    if(Math.random() < (RATE+t*0.02)*dt){ const tgt=pick(cities.filter(c=>c.alive).concat([{x:W/2}])); const sx=rand(0,W); enemy.push({sx,sy:0,x:sx,y:0,tx:tgt.x,ty:H-30,v:SPEED+t*0.8}); }
    mine.forEach(m=>{ const d=dist(m.x,m.y,m.tx,m.ty); if(d<8){ m.done=true; blasts.push({x:m.tx,y:m.ty,r:2,grow:true}); beep(200,0.2,'sawtooth',0.05); } else { m.x += (m.tx-m.x)/d*420*dt; m.y += (m.ty-m.y)/d*420*dt; } });
    mine = mine.filter(m=>!m.done);
    blasts.forEach(b=>{ if(b.grow){ b.r+=90*dt; if(b.r>BLAST) b.grow=false; } else b.r-=60*dt; });
    blasts = blasts.filter(b=>b.r>0);
    enemy.forEach(e=>{
      const d=dist(e.x,e.y,e.tx,e.ty); e.x += (e.tx-e.x)/d*e.v*dt; e.y += (e.ty-e.y)/d*e.v*dt;
      if(blasts.some(b=>dist(b.x,b.y,e.x,e.y)<b.r)){ e.dead=true; score+=25; blasts.push({x:e.x,y:e.y,r:2,grow:true}); }
      else if(e.y>=H-34){ e.dead=true; blasts.push({x:e.x,y:e.y,r:2,grow:true}); cities.forEach(c=>{ if(c.alive && Math.abs(c.x-e.x)<26){ c.alive=false; beep(80,0.5,'sawtooth'); } }); }
    });
    enemy = enemy.filter(e=>!e.dead);
    if(!cities.some(c=>c.alive)){ state='over'; gameOver(score,'All cities destroyed.'); }
    if(t > wave*30){ wave++; const left=cities.filter(c=>c.alive).length; score += left*100; log('Wave '+wave+' — bonus '+left*100+' for surviving cities'); }
  }
  clear('#020617');
  rect(0,H-30,W,30,'#78350f');
  cities.forEach(c=>{ if(c.alive){ rect(c.x-14,H-46,8,16,'#38bdf8'); rect(c.x-4,H-54,8,24,'#60a5fa'); rect(c.x+6,H-42,8,12,'#38bdf8'); } else rect(c.x-14,H-36,28,6,'#57534e'); });
  rect(W/2-16,H-44,32,14,'#a3a3a3');
  ctx.lineWidth=1.5;
  enemy.forEach(e=>{ ctx.strokeStyle='#f87171'; ctx.beginPath(); ctx.moveTo(e.sx,e.sy); ctx.lineTo(e.x,e.y); ctx.stroke(); rect(e.x-1.5,e.y-1.5,3,3,'#fff'); });
  mine.forEach(m=>{ ctx.strokeStyle='#60a5fa'; ctx.beginPath(); ctx.moveTo(m.sx,m.sy); ctx.lineTo(m.x,m.y); ctx.stroke(); text('×',m.tx,m.ty+4,14,'#60a5fa','center'); });
  blasts.forEach(b=>circle(b.x,b.y,b.r,'rgba(253,224,71,'+(0.4+Math.random()*0.4)+')'));
  text('Score '+score, 10, 20, 14); text('Wave '+wave, W-10, 20, 14, '#94a3b8', 'right');
  if(state==='over') overlay('THE END','Score '+score+' — tap to defend again');
}`,
});
GV(
  'missile',
  'missile',
  'Missile Command',
  '🎯',
  'Action',
  'Protect your six cities. Click where you want your interceptor to explode — the blast destroys incoming missiles.',
);
GV(
  'missile',
  'missile-hard',
  'Missile Command: Siege',
  '💥',
  'Action',
  'Twice as many missiles and smaller blasts.',
  { RATE: 2.2, SPEED: 60, BLAST: 34 },
);

GK('muncher', {
  defaults: {
    GHOSTS: [3, 'number of ghosts'],
    GHOST_SPEED: [5, 'ghost speed (squares per second)'],
    SPEED: [6.5, 'your speed'],
    MAZE: [
      [
        '###################',
        '#........#........#',
        '#O##.###.#.###.##O#',
        '#.................#',
        '#.##.#.#####.#.##.#',
        '#....#...#...#....#',
        '####.### # ###.####',
        '   #.#   G   #.#   ',
        '####.# ##### #.####',
        '#.......P.........#',
        '#.##.###.#.###.##.#',
        '#O.#.....#.....#.O#',
        '##.#.#.#####.#.#.##',
        '#....#...#...#....#',
        '#.######.#.######.#',
        '#.................#',
        '###################',
      ],
      'the maze: # wall, . dot, O power pellet, P you, G ghost home',
    ],
  },
  body: `
let maze, rows, cols, pac, ghosts, score, lives, state, power, dotsLeft, T;
function load(){
  maze = MAZE.map(r=>r.split('')); rows=maze.length; cols=Math.max(...MAZE.map(r=>r.length));
  T = Math.floor(Math.min(W/cols, (H-20)/rows));
  let gh={x:9,y:7}; dotsLeft=0;
  maze.forEach((r,y)=>r.forEach((c,x)=>{ if(c==='P'){ pac={x,y,fx:x,fy:y,dx:0,dy:0,want:{x:0,y:0},sx:x,sy:y}; r[x]=' '; } if(c==='G'){ gh={x,y}; r[x]=' '; } if(c==='.'||c==='O') dotsLeft++; }));
  ghosts=[]; for(let i=0;i<GHOSTS;i++) ghosts.push({x:gh.x,y:gh.y,fx:gh.x,fy:gh.y,dx:0,dy:0,hx:gh.x,hy:gh.y,c:['#ef4444','#f472b6','#22d3ee','#f97316','#a3e635'][i%5],wait:i*2,eaten:false});
}
function start(){ score=0; lives=3; state='play'; power=0; load(); newRound(); }
start();
const open = (x,y) => { if(x<0||x>=cols) return true; const c=(maze[y]||[])[x]; return c!==undefined && c!=='#'; };
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  const m={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[k];
  if(m) pac.want={x:m[0],y:m[1]};
  if(k==='tap'){ const px=pac.fx*T+T/2, py=pac.fy*T+T/2+20, dx=mouseX-px, dy=mouseY-py; pac.want = Math.abs(dx)>Math.abs(dy) ? {x:Math.sign(dx),y:0} : {x:0,y:Math.sign(dy)}; }
}
function moveActor(a, sp, dt, choose){
  const step = sp*dt;
  const tx = a.x + a.dx, ty = a.y + a.dy;
  // move toward the next square; when reached, pick a new direction
  const ddx = tx - a.fx, ddy = ty - a.fy;
  if(Math.abs(ddx)+Math.abs(ddy) <= step || (!a.dx && !a.dy)){
    if(a.dx||a.dy){ a.x = tx; a.y = ty; a.fx = tx; a.fy = ty; }
    if(a.x<0){ a.x=cols-1; a.fx=a.x; } if(a.x>=cols){ a.x=0; a.fx=0; }
    choose(a);
  } else { a.fx += Math.sign(ddx)*step; a.fy += Math.sign(ddy)*step; }
}
function pacChoose(a){
  const c = maze[a.y][a.x];
  if(c==='.'){ maze[a.y][a.x]=' '; score+=10; dotsLeft--; if(dotsLeft%2) beep(500,0.02,'square',0.02); }
  if(c==='O'){ maze[a.y][a.x]=' '; score+=50; dotsLeft--; power=7; ghosts.forEach(g=>g.eaten=false); beep(300,0.3,'triangle'); }
  if(dotsLeft<=0){ beep(990,0.4,'triangle'); log('Maze cleared! Next round is faster.'); score+=500; const keepS=score, keepL=lives; load(); score=keepS; lives=keepL; return; }
  if(open(a.x+a.want.x, a.y+a.want.y)){ a.dx=a.want.x; a.dy=a.want.y; }
  else if(!open(a.x+a.dx, a.y+a.dy)){ a.dx=0; a.dy=0; }
}
function ghostChoose(g){
  const opts = [[1,0],[-1,0],[0,1],[0,-1]].filter(([x,y])=>open(g.x+x,g.y+y) && !(x===-g.dx && y===-g.dy && (g.dx||g.dy)));
  if(!opts.length){ g.dx=-g.dx; g.dy=-g.dy; return; }
  const scared = power>0 && !g.eaten;
  let best = opts[0], bd = scared ? -1 : 1e9;
  opts.forEach(o=>{ const d = Math.hypot(g.x+o[0]-pac.x, g.y+o[1]-pac.y) + (Math.random()<0.25?rand(0,6):0); if(scared ? d>bd : d<bd){ bd=d; best=o; } });
  g.dx=best[0]; g.dy=best[1];
}
function update(dt){
  if(state==='play'){
    power -= dt;
    moveActor(pac, SPEED, dt, pacChoose);
    ghosts.forEach(g=>{
      if(g.wait>0){ g.wait-=dt; return; }
      moveActor(g, (power>0&&!g.eaten ? GHOST_SPEED*0.55 : GHOST_SPEED), dt, ghostChoose);
      if(Math.hypot(g.fx-pac.fx, g.fy-pac.fy) < 0.7){
        if(power>0 && !g.eaten){ g.eaten=true; score+=200; beep(1200,0.15,'triangle'); g.x=g.hx; g.y=g.hy; g.fx=g.x; g.fy=g.y; g.dx=g.dy=0; g.wait=2; }
        else { lives--; beep(110,0.6,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } else { pac.x=pac.sx; pac.y=pac.sy; pac.fx=pac.x; pac.fy=pac.y; pac.dx=pac.dy=0; ghosts.forEach((q,i)=>{ q.x=q.hx; q.y=q.hy; q.fx=q.x; q.fy=q.y; q.dx=q.dy=0; q.wait=1+i; }); } }
      }
    });
  }
  clear('#000');
  const ox = (W-cols*T)/2, oy = 20;
  maze.forEach((r,y)=>r.forEach((c,x)=>{ const X=ox+x*T, Y=oy+y*T; if(c==='#') rect(X+1,Y+1,T-2,T-2,'#1d4ed8'); else if(c==='.') circle(X+T/2,Y+T/2,2,'#fde68a'); else if(c==='O') circle(X+T/2,Y+T/2,5,'#fde68a'); }));
  const mouth = Math.abs(Math.sin(performance.now()/90))*0.7, ang = Math.atan2(pac.dy,pac.dx);
  ctx.fillStyle='#facc15'; ctx.beginPath(); ctx.moveTo(ox+pac.fx*T+T/2, oy+pac.fy*T+T/2); ctx.arc(ox+pac.fx*T+T/2, oy+pac.fy*T+T/2, T/2-1, ang+mouth/2, ang+Math.PI*2-mouth/2); ctx.fill();
  ghosts.forEach(g=>{ const X=ox+g.fx*T+T/2, Y=oy+g.fy*T+T/2, col = power>0&&!g.eaten ? (power<2&&Math.floor(power*6)%2?'#fff':'#3b82f6') : g.c;
    ctx.fillStyle=col; ctx.beginPath(); ctx.arc(X,Y,T/2-1,Math.PI,0); ctx.lineTo(X+T/2-1,Y+T/2-1); ctx.lineTo(X-T/2+1,Y+T/2-1); ctx.fill(); rect(X-4,Y-3,3,3,'#fff'); rect(X+2,Y-3,3,3,'#fff'); });
  text('Score '+score, 8, 14, 13); text('❤ '+lives, W-8, 14, 13, '#fca5a5', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap');
}`,
});
GV(
  'muncher',
  'muncher',
  'Maze Muncher',
  '🟡',
  'Arcade',
  'Eat every dot in the maze while ghosts chase you. Big pellets let you eat the ghosts for a few seconds! Arrow keys or tap the direction.',
);
GV('muncher', 'muncher-panic', 'Ghost Panic', '👻', 'Arcade', 'Five fast ghosts. Good luck!', {
  GHOSTS: 5,
  GHOST_SPEED: 6.2,
});

GK('artillery', {
  defaults: {
    WIND_MAX: [0, 'strongest wind (0 = calm)'],
    AI_SKILL: [0.6, '0 = wild guesses, 1 = sharpshooter'],
    GRAVITY: [220, 'gravity'],
  },
  body: `
let terrain, me, cpu, shell, turn, state, wind, msg, score, aiMem;
function makeTerrain(){ terrain=[]; const a=rand(20,50), b=rand(0.008,0.02), c=rand(0,6); for(let x=0;x<=W;x+=4) terrain.push(H-70-Math.sin(x*b+c)*a-Math.sin(x*0.031+c*2)*15); }
const groundAt = x => terrain[clamp(Math.round(x/4),0,terrain.length-1)];
function start(){ makeTerrain(); me={x:60,ang:45,pow:60,hp:3}; cpu={x:W-60,ang:135,pow:60,hp:3}; me.y=groundAt(me.x); cpu.y=groundAt(cpu.x); shell=null; turn='me'; state='play'; wind=rand(-WIND_MAX,WIND_MAX); msg='Your turn: ↑↓ angle, ←→ power, SPACE fire'; score=0; aiMem=null; newRound(); }
start();
function fire(t){ const a=t.ang*Math.PI/180, v=t.pow*5; shell={x:t.x,y:t.y-10,vx:Math.cos(a)*v,vy:-Math.sin(a)*v,from:t}; beep(150,0.2,'sawtooth',0.06); }
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  if(turn!=='me' || shell) return;
  if(k==='ArrowUp') me.ang=clamp(me.ang+2,5,85); if(k==='ArrowDown') me.ang=clamp(me.ang-2,5,85);
  if(k==='ArrowRight') me.pow=clamp(me.pow+2,10,100); if(k==='ArrowLeft') me.pow=clamp(me.pow-2,10,100);
  if(k===' '||k==='Enter') fire(me);
  if(k==='tap'){ const dx=mouseX-me.x, dy=me.y-mouseY; if(dx>0&&dy>0){ me.ang=clamp(Math.round(Math.atan2(dy,dx)*180/Math.PI),5,85); me.pow=clamp(Math.round(Math.hypot(dx,dy)/3.5),10,100); fire(me); } }
}
function boom(x,y){
  beep(70,0.5,'sawtooth',0.08);
  for(let i=0;i<terrain.length;i++){ const tx=i*4, d=Math.abs(tx-x); if(d<26) terrain[i]=Math.max(terrain[i], y+Math.sqrt(26*26-d*d)*0.6); }
  [me,cpu].forEach(t=>{ if(dist(t.x,t.y,x,y)<30){ t.hp--; } t.y=groundAt(t.x); });
  if(me.hp<=0||cpu.hp<=0){ state='over'; const won=cpu.hp<=0; gameOver(won?300+me.hp*100:0, won?'Direct hit — you win!':'Your tank was destroyed.'); }
}
function cpuTurn(){
  if(!aiMem) aiMem={ang:135-randInt(0,25), pow:randInt(50,75)};
  cpu.ang=aiMem.ang; cpu.pow=aiMem.pow; fire(cpu);
}
function update(dt){
  if(shell){
    shell.vx += wind*dt; shell.vy += GRAVITY*dt; shell.x += shell.vx*dt; shell.y += shell.vy*dt;
    const target = shell.from===me ? cpu : me;
    if(shell.x<-50||shell.x>W+50||shell.y>H){ endShot(null); }
    else if(dist(shell.x,shell.y,target.x,target.y-6)<14 || shell.y>=groundAt(shell.x)){ endShot({x:shell.x,y:shell.y}); }
  }
  clear('#0c4a6e');
  ctx.fillStyle='#4d7c0f'; ctx.beginPath(); ctx.moveTo(0,H); terrain.forEach((y,i)=>ctx.lineTo(i*4,y)); ctx.lineTo(W,H); ctx.fill();
  [[me,'#38bdf8'],[cpu,'#f87171']].forEach(([t,c])=>{ if(t.hp<=0) return; rect(t.x-12,t.y-10,24,10,c); circle(t.x,t.y-10,6,c); const a=t.ang*Math.PI/180; ctx.strokeStyle=c; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(t.x,t.y-10); ctx.lineTo(t.x+Math.cos(a)*16,t.y-10-Math.sin(a)*16); ctx.stroke(); for(let i=0;i<t.hp;i++) rect(t.x-12+i*9,t.y-26,7,4,'#22c55e'); });
  if(shell) circle(shell.x,shell.y,3,'#fde047');
  text('Angle '+me.ang+'°  Power '+me.pow, 10, 20, 14, '#e0f2fe');
  text('Wind '+(wind>0?'→ ':wind<0?'← ':'')+Math.abs(Math.round(wind)), W-10, 20, 14, '#e0f2fe', 'right');
  text(msg, W/2, 40, 12, '#bae6fd', 'center');
  if(state==='over') overlay(cpu.hp<=0?'VICTORY! 🎖️':'DEFEAT','Press SPACE or tap for a new battle', cpu.hp<=0?'#86efac':'#f87171');
}
function endShot(at){
  const from = shell.from; const landX = at ? at.x : shell.x; shell=null;
  if(at) boom(at.x, at.y);
  if(state!=='play') return;
  if(from===cpu){ const miss = landX - me.x; aiMem.pow = clamp(aiMem.pow + clamp(miss/12,-10,10)*AI_SKILL*(at?1:0.5) + rand(-3,3)*(1-AI_SKILL), 15, 100); turn='me'; msg='Your turn: ↑↓ angle, ←→ power, SPACE fire (or tap where to aim)'; wind=rand(-WIND_MAX,WIND_MAX); }
  else { turn='cpu'; msg='Enemy is aiming…'; setTimeout(()=>{ if(state==='play') cpuTurn(); }, 900); }
}`,
});
GV(
  'artillery',
  'artillery',
  'Artillery Duel',
  '💣',
  'Action',
  'Take turns firing at the enemy tank across the hills. Set the angle (↑↓) and power (←→), then SPACE. Or tap to aim. Three hits wins.',
);
GV(
  'artillery',
  'artillery-wind',
  'Windy Artillery',
  '🌬️',
  'Action',
  'Strong, changing wind bends every shot — and the enemy is a good shot.',
  { WIND_MAX: 70, AI_SKILL: 0.85 },
);

GK('aim', {
  defaults: {
    TIME: [30, 'seconds'],
    SIZE: [26, 'target size'],
    MOVING: [false, 'true = targets drift'],
  },
  body: `
const NO_PAD = true;
let targets, score, misses, time, state, hits=[];
function spawnT(){ targets.push({x:rand(40,W-40),y:rand(50,H-30),r:SIZE,age:0,vx:MOVING?rand(-80,80):0,vy:MOVING?rand(-60,60):0}); }
function start(){ targets=[]; score=0; misses=0; time=TIME; state='ready'; for(let i=0;i<3;i++) spawnT(); newRound(); }
start();
function onClick(mx,my){
  if(state==='over'){ start(); return; }
  if(state==='ready') state='play';
  const i = targets.findIndex(t=>dist(mx,my,t.x,t.y)<t.r);
  if(i>=0){ const t=targets[i]; const pts = Math.max(1, Math.round(10 - dist(mx,my,t.x,t.y)/t.r*6 - t.age*2)); score+=pts; hits.push({x:t.x,y:t.y,p:pts,life:0.5}); targets.splice(i,1); spawnT(); beep(900,0.03); }
  else { misses++; score=Math.max(0,score-2); beep(200,0.05); }
}
function onKey(k){ if(state==='over' && (k===' '||k==='Enter')) start(); }
function update(dt){
  if(state==='play'){ time-=dt; if(time<=0){ state='over'; gameOver(score, 'Score '+score+' with '+misses+' misses'); }
    targets.forEach(t=>{ t.age+=dt; t.x+=t.vx*dt; t.y+=t.vy*dt; if(t.x<t.r||t.x>W-t.r) t.vx*=-1; if(t.y<40||t.y>H-t.r) t.vy*=-1; }); }
  hits.forEach(h=>h.life-=dt); hits=hits.filter(h=>h.life>0);
  clear('#0f172a');
  targets.forEach(t=>{ circle(t.x,t.y,t.r,'#ef4444'); circle(t.x,t.y,t.r*0.66,'#fff'); circle(t.x,t.y,t.r*0.33,'#ef4444'); });
  hits.forEach(h=>text('+'+h.p,h.x,h.y-(0.5-h.life)*40,16,'#fde047','center'));
  ctx.strokeStyle='#fff'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(mouseX-10,mouseY); ctx.lineTo(mouseX+10,mouseY); ctx.moveTo(mouseX,mouseY-10); ctx.lineTo(mouseX,mouseY+10); ctx.stroke();
  text('Score '+score, 10, 22, 16); text('Misses '+misses, W/2, 22, 14, '#fca5a5', 'center'); text('⏱ '+Math.ceil(Math.max(0,time)), W-10, 22, 16, '#fff', 'right');
  if(state==='ready') text('Click a target to start — hit the centre for more points', W/2, H-14, 13, '#94a3b8', 'center');
  if(state==='over') overlay('TIME!','Score '+score+' — click to try again','#fde047');
}`,
});
GV(
  'aim',
  'aim',
  'Aim Trainer',
  '🎯',
  'Action',
  'Click targets as fast and as close to the centre as you can in 30 seconds. Missing costs points.',
);
GV(
  'aim',
  'aim-moving',
  'Moving Targets',
  '🏹',
  'Action',
  'Smaller targets that drift around the screen.',
  { SIZE: 18, MOVING: true },
);

GK('fishing', {
  defaults: { TIME: [60, 'seconds'], FISH: [7, 'fish in the water'] },
  body: `
const NO_PAD = true;
const FISHES=[{e:'🐟',p:10,s:60},{e:'🐠',p:20,s:80},{e:'🐡',p:30,s:50},{e:'🦑',p:40,s:90},{e:'🦀',p:15,s:30},{e:'🐙',p:50,s:40}];
let boatX, hook, fish, score, time, state, caught;
function addFish(){ const f=pick(FISHES), dir=pick([-1,1]); fish.push({e:f.e,p:f.p,v:f.s*rand(0.8,1.4)*dir,x:dir>0?-30:W+30,y:rand(120,H-20)}); }
function start(){ boatX=W/2; hook={y:80,state:'up',fish:null}; fish=[]; for(let i=0;i<FISH;i++){ addFish(); fish[i].x=rand(0,W); } score=0; time=TIME; state='play'; caught=0; newRound(); }
start();
function cast(){ if(state!=='play'){ start(); return; } if(hook.state==='up') hook.state='down'; }
function onClick(){ cast(); }
function onKey(k){ if(k===' '||k==='ArrowDown') cast(); if(state!=='play' && k==='Enter') start(); }
function update(dt){
  if(state==='play'){
    time -= dt; if(time<=0){ state='over'; gameOver(score, 'You caught '+caught+' sea creatures.'); }
    if(hook.state==='up'){ if(keys.ArrowLeft) boatX-=180*dt; if(keys.ArrowRight) boatX+=180*dt; if(mouseX && !keys.ArrowLeft && !keys.ArrowRight) boatX += (mouseX-boatX)*Math.min(1,dt*3); boatX=clamp(boatX,30,W-30); }
    if(hook.state==='down'){ hook.y += 220*dt; if(hook.y>H-10) hook.state='reel'; const f=fish.find(f=>dist(f.x,f.y,boatX,hook.y)<18); if(f){ hook.fish=f; hook.state='reel'; f.hooked=true; beep(700,0.08,'triangle'); } }
    if(hook.state==='reel'){ hook.y -= (hook.fish?160:300)*dt; if(hook.fish){ hook.fish.x=boatX; hook.fish.y=hook.y+12; } if(hook.y<=80){ hook.y=80; hook.state='up'; if(hook.fish){ score+=hook.fish.p; caught++; beep(990,0.15,'triangle'); fish=fish.filter(f=>f!==hook.fish); addFish(); hook.fish=null; } } }
    fish.forEach(f=>{ if(!f.hooked){ f.x+=f.v*dt; f.y+=Math.sin(performance.now()/500+f.x*0.02)*10*dt; if(f.x<-40) f.x=W+30; if(f.x>W+40) f.x=-30; } });
  }
  clear('#bae6fd');
  const g=ctx.createLinearGradient(0,90,0,H); g.addColorStop(0,'#0ea5e9'); g.addColorStop(1,'#082f49'); ctx.fillStyle=g; ctx.fillRect(0,90,W,H-90);
  ctx.font='40px sans-serif'; ctx.textAlign='center'; ctx.fillText('🚣',boatX,92);
  ctx.strokeStyle='#1e293b'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(boatX+14,70); ctx.lineTo(boatX,hook.y); ctx.stroke(); text('⚓',boatX-8,hook.y+10,14);
  fish.forEach(f=>{ ctx.save(); ctx.translate(f.x,f.y); if(f.v>0 && !f.hooked) ctx.scale(-1,1); ctx.font='26px sans-serif'; ctx.textAlign='center'; ctx.fillText(f.e,0,8); ctx.restore(); });
  text('Score '+score, 10, 22, 16, '#0c4a6e'); text('⏱ '+Math.ceil(Math.max(0,time)), W-10, 22, 16, '#0c4a6e', 'right');
  if(state==='over') overlay('TIME UP! 🎣','Score '+score+' — click to fish again','#fde047');
}`,
});
GV(
  'fishing',
  'fishing',
  'Fishing Trip',
  '🎣',
  'Arcade',
  'Steer your boat, then click or press SPACE to drop the hook. Rarer creatures are worth more points. 60 seconds!',
);

GK('clicker', {
  defaults: { START_RICE: [0, 'rice to start with'] },
  body: `
const NO_PAD = true;
const UP = [{n:'Farmer',e:'👩‍🌾',cost:15,rate:0.5},{n:'Water buffalo',e:'🐃',cost:100,rate:3},{n:'Irrigation pump',e:'💧',cost:600,rate:12},{n:'Tractor',e:'🚜',cost:3000,rate:50},{n:'Rice mill',e:'🏭',cost:15000,rate:220},{n:'Research lab (new seeds)',e:'🔬',cost:80000,rate:1000}];
let rice=START_RICE, total=0, owned=UP.map(()=>0), perClick=1, pops=[], lastReport=0;
const cost = i => Math.floor(UP[i].cost*Math.pow(1.15, owned[i]));
const rate = () => UP.reduce((s,u,i)=>s+u.rate*owned[i],0);
function fmt(n){ return n>=1e6 ? (n/1e6).toFixed(2)+'M' : n>=1e4 ? (n/1e3).toFixed(1)+'k' : Math.floor(n).toString(); }
function onClick(mx,my){
  if(dist(mx,my,120,170)<80){ rice+=perClick; total+=perClick; pops.push({x:mx,y:my,life:0.6}); beep(600+Math.random()*200,0.02,'triangle'); return; }
  UP.forEach((u,i)=>{ const y=40+i*44; if(mx>250 && mx<W-10 && my>y && my<y+40 && rice>=cost(i)){ rice-=cost(i); owned[i]++; if(i===0 && owned[0]%10===0) perClick*=2; beep(880,0.08,'triangle'); } });
}
function onKey(k){ if(k===' ') onClick(120,170); }
function update(dt){
  rice += rate()*dt; total += rate()*dt;
  if(total-lastReport > 1000){ lastReport = total; gameOver(Math.floor(total), 'Total harvested: '+fmt(total)); newRound(); }
  pops.forEach(p=>p.life-=dt); pops=pops.filter(p=>p.life>0);
  clear('#fef9c3');
  text('🌾 '+fmt(rice)+' rice', 120, 34, 22, '#713f12', 'center'); text(fmt(rate())+' per second', 120, 54, 13, '#854d0e', 'center');
  circle(120,170,78,'#84cc16'); ctx.font='90px sans-serif'; ctx.textAlign='center'; ctx.fillText('🌾',120,200);
  text('Click the field to harvest!', 120, 276, 12, '#3f6212', 'center'); text('+'+perClick+' per click', 120, 294, 12, '#3f6212', 'center');
  pops.forEach(p=>text('+'+perClick,p.x,p.y-(0.6-p.life)*50,16,'#15803d','center'));
  UP.forEach((u,i)=>{ const y=40+i*44, can=rice>=cost(i); rect(250,y,W-260,40, can?'#bbf7d0':'#e7e5e4');
    ctx.font='22px sans-serif'; ctx.textAlign='left'; ctx.fillText(u.e,258,y+28);
    text(u.n+(owned[i]?'  ×'+owned[i]:''), 290, y+17, 12, '#1c1917'); text('Cost '+fmt(cost(i))+'  ·  +'+u.rate+'/s', 290, y+33, 11, can?'#166534':'#78716c'); });
  text('Every 10 farmers doubles your click!', 250+(W-260)/2, H-6, 11, '#854d0e', 'center');
}`,
});
GV(
  'clicker',
  'clicker',
  'Rice Farm Tycoon',
  '🌾',
  'Learning',
  'A clicker game about growing a farm: harvest rice by clicking, then buy farmers, buffalo, pumps, tractors and mills that harvest for you. Learn how investment and growth work!',
);
