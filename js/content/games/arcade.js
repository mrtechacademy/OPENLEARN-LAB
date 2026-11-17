/* ==================== GAME LAB — ARCADE CLASSICS ==================== */

GK('snake', {
  defaults: {
    SPEED: [8, 'moves per second'],
    SPEEDUP: [0, 'extra speed for every apple'],
    CELL: [16, 'size of one square'],
    WRAP: [false, 'true = go through walls and come out the other side'],
    ROCKS: [0, 'number of rocks to avoid'],
    POISON: [false, 'true = purple apples make you shorter'],
    COLOR: ['#22c55e', 'snake colour'],
  },
  body: `
const COLS = Math.floor(W/CELL), ROWS = Math.floor(H/CELL);
let snake, dir, queue, food, bad, rocks, score, dead, acc, speed;
function taken(p){ return snake.some(s=>s.x===p.x&&s.y===p.y) || rocks.some(r=>r.x===p.x&&r.y===p.y) || (food&&food.x===p.x&&food.y===p.y) || (bad&&bad.x===p.x&&bad.y===p.y); }
function free(){ let p, n=0; do{ p={x:randInt(0,COLS-1), y:randInt(1,ROWS-1)}; n++; } while(taken(p) && n<500); return p; }
function start(){
  const y = Math.floor(ROWS/2);
  snake = [{x:5,y},{x:4,y},{x:3,y}]; dir = {x:1,y:0}; queue = []; rocks = []; food = null; bad = null;
  for(let i=0;i<ROCKS;i++){ const p = free(); if(Math.abs(p.y-y)>1 || p.x>14) rocks.push(p); }
  food = free(); bad = POISON ? free() : null;
  score = 0; dead = false; acc = 0; speed = SPEED; newRound();
}
start();
function onKey(k){
  if(dead){ if(isStart(k)) start(); return; }
  const last = queue.length ? queue[queue.length-1] : dir; let n = null;
  if(k==='ArrowUp') n={x:0,y:-1}; if(k==='ArrowDown') n={x:0,y:1};
  if(k==='ArrowLeft') n={x:-1,y:0}; if(k==='ArrowRight') n={x:1,y:0};
  if(k==='tap') n = mouseX < W/2 ? {x:last.y, y:-last.x} : {x:-last.y, y:last.x};   // tap left/right half to turn
  // Queue turns so quick presses are never lost, and never allow reversing into yourself.
  if(n && !(n.x===-last.x&&n.y===-last.y) && !(n.x===last.x&&n.y===last.y) && queue.length<3) queue.push(n);
}
function step(){
  if(queue.length) dir = queue.shift();
  const h = {x:snake[0].x+dir.x, y:snake[0].y+dir.y};
  if(WRAP){ h.x=(h.x+COLS)%COLS; h.y=(h.y+ROWS)%ROWS; }
  const eating = food && h.x===food.x && h.y===food.y;
  const body = eating ? snake : snake.slice(0,-1);
  if(h.x<0||h.y<0||h.x>=COLS||h.y>=ROWS || rocks.some(r=>r.x===h.x&&r.y===h.y) || body.some(s=>s.x===h.x&&s.y===h.y)){
    dead = true; beep(110,0.35,'sawtooth'); gameOver(score); return;
  }
  snake.unshift(h);
  if(eating){ score++; beep(660,0.06); food = free(); speed += SPEEDUP; if(POISON) bad = free(); }
  else if(bad && h.x===bad.x && h.y===bad.y){ snake.pop(); snake.pop(); bad = free(); beep(200,0.12,'triangle'); if(snake.length<2){ dead=true; gameOver(score); } }
  else snake.pop();
}
function update(dt){
  if(!dead){ acc += dt; while(acc > 1/speed){ acc -= 1/speed; step(); if(dead) break; } }
  clear('#0b1220');
  ctx.fillStyle='#111a2e'; for(let x=0;x<COLS;x++) for(let y=0;y<ROWS;y++) if((x+y)%2) ctx.fillRect(x*CELL,y*CELL,CELL,CELL);
  rocks.forEach(r=>rect(r.x*CELL,r.y*CELL,CELL-1,CELL-1,'#64748b'));
  circle(food.x*CELL+CELL/2, food.y*CELL+CELL/2, CELL/2-1, '#ef4444');
  if(bad) circle(bad.x*CELL+CELL/2, bad.y*CELL+CELL/2, CELL/2-1, '#a855f7');
  snake.forEach((s,i)=>rect(s.x*CELL+1,s.y*CELL+1,CELL-2,CELL-2, i===0 ? '#bbf7d0' : COLOR));
  text('Score '+score, 8, 16, 13);
  if(dead) overlay('GAME OVER', 'Score '+score+' — press SPACE or tap to restart');
}`,
});
GV(
  'snake',
  'snake',
  'Classic Snake',
  '🐍',
  'Arcade',
  "Eat apples, grow longer, don't bite yourself. Arrow keys / WASD, or tap the left or right half to turn.",
);
GV(
  'snake',
  'snake-speed',
  'Speed Snake',
  '⚡',
  'Arcade',
  'Every apple makes you faster. How long can you last?',
  { SPEED: 6, SPEEDUP: 0.6, COLOR: '#facc15' },
);
GV(
  'snake',
  'snake-wrap',
  'Wrap-Around Snake',
  '🌀',
  'Arcade',
  'No walls: leave one side and appear on the other.',
  { WRAP: true, COLOR: '#38bdf8' },
);
GV(
  'snake',
  'snake-rocks',
  'Rocky Snake',
  '🪨',
  'Arcade',
  'Rocks are scattered across the field — steer around them.',
  { ROCKS: 28, COLOR: '#f97316' },
);
GV(
  'snake',
  'snake-poison',
  'Poison Snake',
  '☠️',
  'Arcade',
  'Red apples grow you, purple apples shrink you. Choose carefully!',
  { POISON: true, SPEED: 9, COLOR: '#10b981' },
);

GK('flappy', {
  defaults: {
    GRAVITY: [900, 'how fast you fall'],
    FLAP: [-300, 'jump strength (more negative = higher)'],
    GAP: [110, 'space between pipes'],
    PIPE_SPEED: [140, 'pixels per second'],
    PIPE_EVERY: [1.5, 'seconds between pipes'],
    HOLD: [false, 'true = hold to rise (helicopter)'],
    SKY: ['#38bdf8', 'background colour'],
    PIPE: ['#22c55e', 'pipe colour'],
    HERO: ['🐤', 'the flyer'],
  },
  body: `
let bird, pipes, score, state, timer, t = 0;
function start(){ bird={x:90,y:H/2,vy:0,w:24,h:20}; pipes=[]; score=0; state='ready'; timer=PIPE_EVERY; newRound(); }
start();
function onKey(k){
  if(k===' '||k==='ArrowUp'||k==='tap'){
    if(state==='over'){ start(); return; }
    state = 'play';
    if(!HOLD){ bird.vy = FLAP; beep(520,0.05,'triangle'); }
  }
}
function update(dt){
  t += dt;
  if(state==='ready') bird.y = H/2 + Math.sin(t*4)*8;
  if(state==='play'){
    const up = HOLD && (keys[' ']||keys.ArrowUp||mouseDown);
    bird.vy += (up ? -GRAVITY*0.9 : GRAVITY) * dt;
    if(HOLD) bird.vy = clamp(bird.vy, -240, 300);
    bird.y += bird.vy * dt;
    timer += dt;
    if(timer > PIPE_EVERY){ timer = 0; pipes.push({x:W, top:rand(30, H-GAP-30), passed:false}); }
    pipes.forEach(p=>{
      p.x -= PIPE_SPEED*dt;
      if(!p.passed && p.x+52 < bird.x){ p.passed=true; score++; beep(880,0.05); }
      if(hit(bird,{x:p.x,y:0,w:52,h:p.top}) || hit(bird,{x:p.x,y:p.top+GAP,w:52,h:H})) state='over';
    });
    pipes = pipes.filter(p=>p.x>-60);
    if(bird.y > H-bird.h || bird.y < 0) state='over';
    if(state==='over'){ beep(150,0.3,'sawtooth'); gameOver(score); }
  }
  clear(SKY);
  pipes.forEach(p=>{ rect(p.x,0,52,p.top,PIPE); rect(p.x,p.top+GAP,52,H,PIPE); rect(p.x-3,p.top-14,58,14,PIPE); rect(p.x-3,p.top+GAP,58,14,PIPE); });
  ctx.save(); ctx.translate(bird.x+12, bird.y+10); ctx.rotate(clamp(bird.vy/600,-0.5,0.8)); ctx.font='24px sans-serif'; ctx.textAlign='center'; ctx.textBaseline='middle'; ctx.fillText(HERO,0,0); ctx.restore();
  text(score, W/2, 46, 34, '#fff', 'center');
  if(state==='ready') text(HOLD ? 'Hold SPACE or touch to rise' : 'Press SPACE or tap to flap', W/2, H/2+60, 16, '#fff', 'center');
  if(state==='over') overlay('GAME OVER', 'Score '+score+' — flap to try again');
}`,
});
GV(
  'flappy',
  'flappy',
  'Flappy Bird',
  '🐤',
  'Arcade',
  'Fly through the gaps. SPACE, ↑ or tap to flap.',
);
GV(
  'flappy',
  'flappy-space',
  'Flappy Rocket',
  '🚀',
  'Arcade',
  'Low gravity in deep space — gentle taps work best.',
  { GRAVITY: 520, FLAP: -230, SKY: '#0b1026', PIPE: '#6366f1', HERO: '🚀' },
);
GV(
  'flappy',
  'flappy-heli',
  'Helicopter Cave',
  '🚁',
  'Arcade',
  'Hold to rise, let go to fall. Fly through the cave.',
  { HOLD: true, GAP: 140, SKY: '#1c1917', PIPE: '#78716c', HERO: '🚁', PIPE_EVERY: 1.2 },
);
GV(
  'flappy',
  'flappy-hard',
  'Flappy Hard Mode',
  '🦅',
  'Arcade',
  'Smaller gaps and faster pipes — for experts.',
  { GAP: 88, PIPE_SPEED: 175, PIPE_EVERY: 1.25, HERO: '🦅', SKY: '#fb923c' },
);

GK('breakout', {
  defaults: {
    ROWS: [5, 'rows of bricks'],
    COLS: [9, 'columns of bricks'],
    BALL_SPEED: [260, 'pixels per second'],
    PADDLE_W: [80, 'paddle width'],
    LIVES: [3, 'lives'],
    LAYOUT: ['grid', 'grid, pyramid, checker or tough'],
  },
  body: `
const COLORS = ['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#a855f7'];
let paddle, ball, bricks, lives, score, state, level;
function build(){
  bricks = []; const bw = (W-20)/COLS;
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){
    if(LAYOUT==='pyramid' && (c<r || c>=COLS-r)) continue;
    if(LAYOUT==='checker' && (r+c)%2) continue;
    bricks.push({x:10+c*bw+2, y:34+r*18, w:bw-4, h:14, color:COLORS[r%COLORS.length], hp:(LAYOUT==='tough'&&r<2)?2:1});
  }
}
function serve(){ const sp = BALL_SPEED*(1+(level-1)*0.1); ball = {x:W/2, y:H-44, vx:sp*0.6*(Math.random()<0.5?-1:1), vy:-sp*0.8, r:5, stuck:true}; }
function start(){ paddle={x:W/2-PADDLE_W/2,y:H-22,w:PADDLE_W,h:10}; lives=LIVES; score=0; level=1; state='play'; build(); serve(); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)){ start(); return; } if(ball.stuck && (isStart(k)||k==='ArrowUp')) ball.stuck=false; }
function update(dt){
  if(keys.ArrowLeft) mouseX -= 420*dt; if(keys.ArrowRight) mouseX += 420*dt; mouseX = clamp(mouseX,0,W);
  paddle.x = clamp(mouseX-paddle.w/2, 0, W-paddle.w);
  if(state==='play'){
    if(ball.stuck){ ball.x = paddle.x+paddle.w/2; ball.y = paddle.y-8; }
    else for(let s=0;s<4;s++){           // small steps so the ball never skips through a brick
      ball.x += ball.vx*dt/4; ball.y += ball.vy*dt/4;
      if(ball.x<ball.r){ ball.x=ball.r; ball.vx=Math.abs(ball.vx); }
      if(ball.x>W-ball.r){ ball.x=W-ball.r; ball.vx=-Math.abs(ball.vx); }
      if(ball.y<ball.r){ ball.y=ball.r; ball.vy=Math.abs(ball.vy); }
      const bb = {x:ball.x-ball.r, y:ball.y-ball.r, w:ball.r*2, h:ball.r*2};
      if(ball.vy>0 && hit(bb,paddle)){
        const off = (ball.x-(paddle.x+paddle.w/2))/(paddle.w/2), sp = Math.hypot(ball.vx,ball.vy), a = clamp(off,-1,1)*1.05;
        ball.vx = sp*Math.sin(a); ball.vy = -sp*Math.cos(a); beep(440,0.03);
      }
      for(const b of bricks){
        if(b.dead || !hit(bb,b)) continue;
        b.hp--; if(b.hp<=0){ b.dead=true; score += 10*level; }
        const ox = Math.min(bb.x+bb.w-b.x, b.x+b.w-bb.x), oy = Math.min(bb.y+bb.h-b.y, b.y+b.h-bb.y);
        if(ox<oy) ball.vx *= -1; else ball.vy *= -1;
        beep(660,0.03); break;
      }
    }
    if(ball.y > H+10){ lives--; beep(150,0.3,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } else serve(); }
    if(bricks.every(b=>b.dead)){ level++; build(); serve(); beep(990,0.2); log('Level '+level+'!'); }
  }
  clear('#020617');
  bricks.forEach(b=>{ if(!b.dead) rect(b.x,b.y,b.w,b.h, b.hp>1 ? '#e2e8f0' : b.color); });
  rect(paddle.x,paddle.y,paddle.w,paddle.h,'#e2e8f0'); circle(ball.x,ball.y,ball.r,'#fde047');
  text('Score '+score,10,20,14); text('Level '+level,W/2,20,14,'#94a3b8','center'); text('❤ '+lives,W-10,20,14,'#fca5a5','right');
  if(ball.stuck && state==='play') text('Press SPACE or tap to launch', W/2, H/2+40, 14, '#cbd5e1', 'center');
  if(state!=='play') overlay('GAME OVER', 'Score '+score+' — press SPACE or tap to play again');
}`,
});
GV(
  'breakout',
  'breakout',
  'Breakout',
  '🧱',
  'Arcade',
  'Bounce the ball to smash every brick. Mouse or ← → to move, SPACE or tap to launch. Clear a wall to reach the next level.',
);
GV(
  'breakout',
  'breakout-pyramid',
  'Pyramid Breakout',
  '🔺',
  'Arcade',
  'The bricks form an upside-down pyramid.',
  { LAYOUT: 'pyramid', ROWS: 5, COLS: 11 },
);
GV(
  'breakout',
  'breakout-checker',
  'Checker Breakout',
  '🏁',
  'Arcade',
  'A chessboard of bricks with gaps to sneak the ball through.',
  { LAYOUT: 'checker', ROWS: 6 },
);
GV('breakout', 'breakout-tough', 'Tough Bricks', '🛡️', 'Arcade', 'White bricks need two hits.', {
  LAYOUT: 'tough',
  ROWS: 6,
});
GV(
  'breakout',
  'breakout-speed',
  'Speed Breakout',
  '💨',
  'Arcade',
  'A fast ball and a small paddle.',
  { BALL_SPEED: 340, PADDLE_W: 60 },
);

GK('platformer', {
  defaults: {
    GRAVITY: [1500, 'pull down (pixels per second²)'],
    JUMP: [-560, 'jump power'],
    RUN: [200, 'running speed'],
    LIVES: [3, 'lives'],
    LEVELS: [
      [],
      'hand-made levels: rows of tiles (# ground, = platform, o coin, ^ spike, E enemy, S spring, F flag, P start)',
    ],
    MORE_LEVELS: [5, 'extra levels the game builds for you'],
    GAP_CHANCE: [0.2, 'how often pits appear'],
    LAVA: [false, 'true = lava in pits'],
    SPIKES: [0.08, 'how often spikes appear'],
    ENEMIES: [0.3, 'how often enemies appear'],
    SKY: ['#7dd3fc', 'sky colour'],
    GROUND: ['#16a34a', 'grass colour'],
  },
  body: `
const T = 20;
let map, rows, cols, p, enemies, camX, camY, score, lives, state, lvl, levelScore, t = 0;
const total = LEVELS.length + MORE_LEVELS;
function gen(n){
  const R=16, C=44+n*10, m=[]; for(let y=0;y<R;y++) m.push(Array(C).fill('.'));
  let h=12, x=0;
  while(x<C){
    const safe = x<6 || x>C-8;
    if(!safe && Math.random()<GAP_CHANCE){ const w=randInt(2,3); for(let i=0;i<w && x<C;i++,x++) if(LAVA) m[R-1][x]='~'; continue; }
    if(!safe && Math.random()<0.3) h = clamp(h+pick([-2,-1,1,2]), 8, 13);
    const len = randInt(3,6), s0 = x;
    for(let i=0;i<len && x<C;i++,x++){
      for(let y=h;y<R;y++) m[y][x]='#';
      if(!safe && i>0 && i<len-1 && Math.random()<SPIKES) m[h-1][x]='^';
      else if(Math.random()<0.3) m[h-2][x]='o';
    }
    if(!safe && len>=4 && Math.random()<ENEMIES && m[h-1][s0+1]==='.') m[h-1][s0+1]='E';
    if(!safe && Math.random()<0.35){ const py=h-randInt(3,4), px=s0+randInt(0,2); for(let i=0;i<3;i++) if(m[py][px+i]==='.'){ m[py][px+i]='='; if(m[py-1][px+i]==='.') m[py-1][px+i]='o'; } }
  }
  let hs=R-1; while(hs>0 && m[hs-1][2]==='#') hs--; m[hs-1][2]='P';
  let he=R-1; while(he>0 && m[he-1][C-3]==='#') he--; m[he-1][C-3]='F';
  return m.map(r=>r.join(''));
}
function load(i){
  const src = i < LEVELS.length ? LEVELS[i] : gen(i-LEVELS.length);
  map = src.map(r=>r.split('')); rows = map.length; cols = Math.max(...src.map(r=>r.length));
  enemies = []; let sx=40, sy=40;
  map.forEach((r,y)=>r.forEach((c,x)=>{
    if(c==='P'){ sx=x*T+3; sy=y*T+1; r[x]='.'; }
    if(c==='E'){ enemies.push({x:x*T+1,y:y*T+4,w:18,h:16,vx:-50,vy:0}); r[x]='.'; }
  }));
  p = {x:sx,y:sy,w:14,h:18,vx:0,vy:0,ground:false,coy:0,buf:0,face:1};
  camX = 0; camY = 0; levelScore = score;
}
function start(){ score=0; lives=LIVES; lvl=0; state='play'; load(0); newRound(); }
start();
const solid = (cx,cy)=> cx<0 || cx>=cols ? true : (cy<0||cy>=rows ? false : (map[cy][cx]==='#'||map[cy][cx]==='='));
const tile = (px,py)=> (map[Math.floor(py/T)]||[])[Math.floor(px/T)];
function moveX(o,dx){
  o.x += dx; const y0=Math.floor(o.y/T), y1=Math.floor((o.y+o.h-1)/T);
  const cx = dx>0 ? Math.floor((o.x+o.w-1)/T) : Math.floor(o.x/T);
  for(let y=y0;y<=y1;y++) if(dx!==0 && solid(cx,y)){ o.x = dx>0 ? cx*T-o.w : (cx+1)*T; return true; }
  return false;
}
function moveY(o,dy){
  o.y += dy; const x0=Math.floor(o.x/T), x1=Math.floor((o.x+o.w-1)/T);
  const cy = dy>0 ? Math.floor((o.y+o.h-1)/T) : Math.floor(o.y/T);
  for(let x=x0;x<=x1;x++) if(dy!==0 && solid(x,cy)){ o.y = dy>0 ? cy*T-o.h : (cy+1)*T; return dy>0 ? 'down' : 'up'; }
  return '';
}
function slide(o,dx,dy){
  const n = Math.max(1, Math.ceil(Math.max(Math.abs(dx),Math.abs(dy))/6)); let hx=false, hy='';
  for(let i=0;i<n;i++){ if(moveX(o,dx/n)){ hx=true; dx=0; } const r=moveY(o,dy/n); if(r){ hy=r; dy=0; } }
  return {hx,hy};
}
function die(){ lives--; beep(130,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } else { score=levelScore; load(lvl); } }
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  if(k===' '||k==='ArrowUp'||k==='tap') p.buf = 0.15;     // remember the jump for a moment (jump buffering)
}
function update(dt){
  t += dt;
  if(state==='play'){
    const dir = (keys.ArrowRight?1:0) - (keys.ArrowLeft?1:0);
    if(dir) p.face = dir;
    p.vx = dir*RUN;
    const holding = keys[' ']||keys.ArrowUp||mouseDown;
    p.vy = Math.min(p.vy + GRAVITY*dt*(p.vy<0 && !holding ? 2.2 : 1), 800);   // let go early for a short hop
    p.coy = p.ground ? 0.1 : p.coy-dt; p.buf -= dt;
    if(p.buf>0 && p.coy>0){ p.vy = JUMP; p.coy = 0; p.buf = 0; beep(520,0.06,'triangle'); }
    const r = slide(p, p.vx*dt, p.vy*dt);
    p.ground = r.hy==='down'; if(r.hy) p.vy = 0;
    if(p.ground && tile(p.x+p.w/2, p.y+p.h+2)==='S'){ p.vy = JUMP*1.45; p.ground=false; beep(700,0.1,'triangle'); }
    [[0,0],[p.w-1,0],[0,p.h-1],[p.w-1,p.h-1],[p.w/2,p.h/2]].forEach(([ox,oy])=>{
      const cx=Math.floor((p.x+ox)/T), cy=Math.floor((p.y+oy)/T), c=(map[cy]||[])[cx];
      if(c==='o'){ map[cy][cx]='.'; score+=10; beep(990,0.04); }
      if((c==='^'||c==='~') && state==='play') die();
      if(c==='F' && state==='play'){ score += 100; beep(880,0.25,'triangle'); lvl++; if(lvl>=total){ state='won'; gameOver(score+lives*50,'You finished every level!'); } else { log('Level '+(lvl+1)+'!'); load(lvl); } }
    });
    if(p.y > rows*T+40) die();
    enemies.forEach(e=>{
      if(e.dead) return;
      e.vy = Math.min(e.vy+GRAVITY*dt,800);
      const front = e.vx<0 ? e.x-2 : e.x+e.w+2;
      if(slide(e, e.vx*dt, 0).hx || !solid(Math.floor(front/T), Math.floor((e.y+e.h+2)/T))) e.vx *= -1;
      if(slide(e, 0, e.vy*dt).hy) e.vy = 0;
      if(hit(p,e)){ if(p.vy>0 && p.y+p.h-e.y < 12){ e.dead=true; p.vy=JUMP*0.6; score+=50; beep(300,0.1); } else if(state==='play') die(); }
    });
    camX = clamp(p.x - W/2, 0, Math.max(0, cols*T - W));
    camY = clamp(p.y - H/2, 0, Math.max(0, rows*T - H));
  }
  clear(SKY);
  ctx.save(); ctx.translate(-Math.round(camX), -Math.round(camY));
  const x0=Math.floor(camX/T), x1=x0+Math.ceil(W/T)+1, y0=Math.floor(camY/T), y1=y0+Math.ceil(H/T)+1;
  for(let y=y0;y<=y1;y++) for(let x=x0;x<=x1;x++){
    const c=(map[y]||[])[x]; if(!c||c==='.') continue; const px=x*T, py=y*T;
    if(c==='#'){ rect(px,py,T,T,'#92400e'); if((map[y-1]||[])[x]!=='#') rect(px,py,T,5,GROUND); }
    else if(c==='=') rect(px,py,T,8,'#78716c');
    else if(c==='o') circle(px+10,py+10,5+Math.sin(t*6+x)*1.2,'#facc15');
    else if(c==='^'){ ctx.fillStyle='#cbd5e1'; ctx.beginPath(); ctx.moveTo(px,py+T); ctx.lineTo(px+T/2,py+4); ctx.lineTo(px+T,py+T); ctx.fill(); }
    else if(c==='~') rect(px,py+4+Math.sin(t*3+x)*2,T,T,'#f97316');
    else if(c==='S'){ rect(px+2,py+12,T-4,8,'#ef4444'); rect(px+5,py+8,T-10,4,'#fca5a5'); }
    else if(c==='F'){ rect(px+8,py-20,3,40,'#e2e8f0'); ctx.fillStyle='#ef4444'; ctx.beginPath(); ctx.moveTo(px+11,py-20); ctx.lineTo(px+28,py-13); ctx.lineTo(px+11,py-6); ctx.fill(); }
  }
  enemies.forEach(e=>{ if(!e.dead){ rect(e.x,e.y,e.w,e.h,'#7c3aed'); rect(e.x+3,e.y+4,4,4,'#fff'); rect(e.x+11,e.y+4,4,4,'#fff'); } });
  rect(p.x,p.y,p.w,p.h,'#2563eb'); rect(p.x+(p.face>0?8:2),p.y+4,4,4,'#fff');
  ctx.restore();
  text('Level '+(lvl+1)+'/'+total+'   Score '+score, 8, 18, 14, '#0f172a'); text('❤ '+lives, W-8, 18, 14, '#b91c1c', 'right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap to restart');
  if(state==='won') overlay('YOU WIN! 🏆','Score '+score+' — press SPACE or tap to play again','#86efac');
}`,
});
const COIN_HILLS_1 = [
  '........................',
  '........................',
  '........................',
  '..................o.o...',
  '.................=====..',
  '........................',
  '...........o.o..........',
  '..........=====.........',
  '........................',
  '....o.o.............o...',
  '...=====...........====.',
  '........................',
  '.P..........E.........F.',
  '########################',
  '########################',
  '########################',
];
const COIN_HILLS_2 = [
  '............................................',
  '............................................',
  '............................................',
  '............................................',
  '............................................',
  '..........................o.o...............',
  '.........................=====..............',
  '............................................',
  '...............o.o.o.........................',
  '..............======.........o..o...........',
  '.....o.o.....................=====...........',
  '....=====...........................o.o.o....',
  '..........................................F.',
  '.P..........E.....S......^.......E.....######',
  '##########.....##########..###########.######',
  '##########.....##########..###########.######',
];
GV(
  'platformer',
  'platformer',
  'Platformer Adventure',
  '🏃',
  'Platform',
  'Run, jump and stomp enemies to reach the flag. ← → to move, SPACE/↑ (or tap) to jump — hold for a higher jump. 7 levels.',
  { LEVELS: [COIN_HILLS_1, COIN_HILLS_2] },
);
GV(
  'platformer',
  'plat-hills',
  'Coin Hills',
  '🪙',
  'Platform',
  'Gentle hills full of coins — a perfect first platformer.',
  { MORE_LEVELS: 6, SPIKES: 0, ENEMIES: 0.15, GAP_CHANCE: 0.12 },
);
GV(
  'platformer',
  'plat-lava',
  'Lava Leap',
  '🌋',
  'Platform',
  'Pits of lava everywhere. Time your jumps!',
  { LAVA: true, GAP_CHANCE: 0.35, SKY: '#451a03', GROUND: '#b45309' },
);
GV(
  'platformer',
  'plat-spikes',
  'Spike Valley',
  '🔺',
  'Platform',
  'Spikes and enemies guard every path.',
  { SPIKES: 0.25, ENEMIES: 0.55, SKY: '#c4b5fd', GROUND: '#7c3aed' },
);
GV(
  'platformer',
  'plat-moon',
  'Moon Jump',
  '🌙',
  'Platform',
  'Low gravity on the Moon: float across huge gaps.',
  { GRAVITY: 700, JUMP: -380, RUN: 170, GAP_CHANCE: 0.3, SKY: '#0f172a', GROUND: '#94a3b8' },
);
GV(
  'platformer',
  'plat-ninja',
  'Ninja Gauntlet',
  '🥷',
  'Platform',
  'Fast, tough and long: 10 levels of everything.',
  {
    MORE_LEVELS: 10,
    RUN: 240,
    SPIKES: 0.2,
    ENEMIES: 0.5,
    GAP_CHANCE: 0.3,
    LAVA: true,
    LIVES: 5,
    SKY: '#1e1b4b',
    GROUND: '#be123c',
  },
);

GK('shooter', {
  defaults: {
    SHIP_SPEED: [300, 'ship speed'],
    FIRE_DELAY: [0.2, 'seconds between shots'],
    ENEMY_SPEED: [90, 'falling speed'],
    SPAWN_EVERY: [0.8, 'seconds between enemies (gets faster)'],
    LIVES: [3, 'lives'],
    ENEMY: ['rock', 'rock, ufo or mix (UFOs shoot back)'],
    POWERUPS: [false, 'true = catch ⭐ for triple shot'],
    ESCAPE_COST: [true, 'lose a life when an enemy gets past'],
  },
  body: `
let ship, bullets, foes, shots, parts, score, lives, cool, timer, over, power, inv, t;
const stars = Array.from({length:70},()=>({x:rand(0,W),y:rand(0,H),s:rand(20,90)}));
function start(){ ship={x:W/2-15,y:H-34,w:30,h:20}; bullets=[]; foes=[]; shots=[]; parts=[]; score=0; lives=LIVES; cool=0; timer=0; over=false; power=0; inv=0; t=0; newRound(); }
start();
function onKey(k){ if(over && isStart(k)) start(); }
function boom(x,y,c){ for(let i=0;i<14;i++) parts.push({x,y,vx:rand(-140,140),vy:rand(-140,140),life:0.5,c}); beep(120,0.15,'sawtooth',0.04); }
function hurt(){ if(inv>0) return; lives--; inv=1.5; boom(ship.x+15,ship.y+10,'#38bdf8'); if(lives<=0){ over=true; gameOver(score); } }
function update(dt){
  t += dt;
  if(!over){
    if(keys.ArrowLeft) ship.x -= SHIP_SPEED*dt; if(keys.ArrowRight) ship.x += SHIP_SPEED*dt;
    if(mouseDown) ship.x += (mouseX-ship.w/2-ship.x)*Math.min(1,dt*10);
    ship.x = clamp(ship.x, 0, W-ship.w); cool -= dt; inv -= dt; power -= dt;
    if((keys[' ']||mouseDown) && cool<=0){
      cool = FIRE_DELAY; beep(880,0.03,'square',0.02);
      bullets.push({x:ship.x+13,y:ship.y,w:4,h:10,vx:0});
      if(power>0){ bullets.push({x:ship.x+13,y:ship.y,w:4,h:10,vx:-120}); bullets.push({x:ship.x+13,y:ship.y,w:4,h:10,vx:120}); }
    }
    timer += dt;
    if(timer > Math.max(0.25, SPAWN_EVERY - t*0.004)){
      timer = 0;
      const ufo = ENEMY==='ufo' || (ENEMY==='mix' && Math.random()<0.4);
      foes.push({x:rand(0,W-28),y:-30,w:28,h:ufo?18:28,v:(ENEMY_SPEED+t*0.8)*rand(0.8,1.3)*(ufo?0.6:1),hp:ufo?2:1,ufo,cool:rand(0.6,2)});
      if(POWERUPS && Math.random()<0.07) foes.push({x:rand(0,W-20),y:-20,w:20,h:20,v:80,star:true});
    }
    bullets.forEach(b=>{ b.y -= 480*dt; b.x += b.vx*dt; });
    shots.forEach(s=>s.y += 220*dt);
    foes.forEach(f=>{
      f.y += f.v*dt;
      if(f.ufo){ f.x = clamp(f.x + Math.sin(t*2+f.y*0.02)*90*dt, 0, W-f.w); f.cool -= dt; if(f.cool<0 && f.y>0){ shots.push({x:f.x+12,y:f.y+f.h,w:4,h:10}); f.cool=rand(1.2,2.6); } }
      if(f.star){ if(hit(f,ship)){ f.dead=true; power=8; beep(1200,0.2,'triangle'); log('Triple shot for 8 seconds!'); } return; }
      bullets.forEach(b=>{ if(!f.dead && !b.dead && hit(f,b)){ b.dead=true; f.hp--; if(f.hp<=0){ f.dead=true; score += f.ufo?20:10; boom(f.x+14,f.y+14,f.ufo?'#a3e635':'#a8a29e'); } } });
      if(!f.dead && hit(f,ship)){ f.dead=true; hurt(); }
      if(!f.dead && f.y>H){ f.dead=true; if(ESCAPE_COST) hurt(); }
    });
    shots.forEach(s=>{ if(!s.dead && hit(s,ship)){ s.dead=true; hurt(); } });
    bullets = bullets.filter(b=>!b.dead && b.y>-10); foes = foes.filter(f=>!f.dead && f.y<=H+40); shots = shots.filter(s=>!s.dead && s.y<H);
  }
  parts.forEach(q=>{ q.x+=q.vx*dt; q.y+=q.vy*dt; q.life-=dt; }); parts = parts.filter(q=>q.life>0);
  clear('#020617');
  stars.forEach(s=>{ s.y=(s.y+s.s*dt)%H; rect(s.x,s.y,1.5,1.5,'#e2e8f0'); });
  if(inv<=0 || Math.floor(t*10)%2){ ctx.fillStyle = power>0 ? '#facc15' : '#38bdf8'; ctx.beginPath(); ctx.moveTo(ship.x+15,ship.y); ctx.lineTo(ship.x+30,ship.y+20); ctx.lineTo(ship.x,ship.y+20); ctx.fill(); }
  bullets.forEach(b=>rect(b.x,b.y,b.w,b.h,'#fde047')); shots.forEach(s=>rect(s.x,s.y,s.w,s.h,'#f87171'));
  foes.forEach(f=>{
    if(f.star) text('⭐',f.x,f.y+18,18);
    else if(f.ufo){ ctx.fillStyle='#a3e635'; ctx.beginPath(); ctx.ellipse(f.x+14,f.y+11,14,7,0,0,Math.PI*2); ctx.fill(); circle(f.x+14,f.y+6,6,'#d9f99d'); }
    else circle(f.x+14,f.y+14,14,'#a8a29e');
  });
  parts.forEach(q=>rect(q.x,q.y,3,3,q.c));
  text('Score '+score,10,20,14); text('❤ '+lives,W-10,20,14,'#fca5a5','right');
  if(over) overlay('GAME OVER','Score '+score+' — press SPACE or tap to restart');
}`,
});
GV(
  'shooter',
  'shooter',
  'Space Shooter',
  '🚀',
  'Action',
  'Blast the falling asteroids. ← → to move, SPACE to fire. On touch, hold and drag.',
);
GV(
  'shooter',
  'shooter-ufo',
  'UFO Attack',
  '🛸',
  'Action',
  'Flying saucers weave and shoot back. Dodge their lasers!',
  { ENEMY: 'ufo', ESCAPE_COST: false, SPAWN_EVERY: 1.0 },
);
GV(
  'shooter',
  'shooter-storm',
  'Meteor Storm',
  '☄️',
  'Action',
  'A storm of fast meteors. Catch ⭐ for triple shot.',
  { SPAWN_EVERY: 0.45, ENEMY_SPEED: 130, POWERUPS: true, LIVES: 5 },
);
GV(
  'shooter',
  'shooter-galaxy',
  'Galaxy Defender',
  '🌌',
  'Action',
  'Rocks, UFOs and power-ups all at once.',
  { ENEMY: 'mix', POWERUPS: true, ESCAPE_COST: false },
);

GK('invaders', {
  defaults: {
    ROWS: [4, 'rows of aliens'],
    COLS: [8, 'aliens per row'],
    ALIEN_SPEED: [28, 'starting march speed'],
    DROP: [14, 'how far they drop at the edge'],
    FIRE_RATE: [1.0, 'alien shots per second'],
    SHIELDS: [true, 'true = bunkers to hide behind'],
    LIVES: [3, 'lives'],
  },
  body: `
let player, shot, aliens, ashots, dir, score, lives, state, shields, wave, ufo, t=0;
function build(){ aliens=[]; for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++) aliens.push({x:50+c*42,y:36+r*28,w:26,h:18,row:r}); dir=1; }
function makeShields(){ shields=[]; if(!SHIELDS) return; [80,200,320].forEach(sx=>{ for(let i=0;i<10;i++) for(let j=0;j<4;j++) if(!(j===3&&i>2&&i<7)) shields.push({x:sx+i*6,y:250+j*6,w:6,h:6}); }); }
function start(){ player={x:W/2-14,y:H-24,w:28,h:14}; shot=null; ashots=[]; score=0; lives=LIVES; wave=1; state='play'; ufo=null; build(); makeShields(); newRound(); }
start();
function fire(){ if(!shot && state==='play'){ shot={x:player.x+12,y:player.y-8,w:4,h:10}; beep(900,0.04); } }
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); return; } if(k===' '||k==='ArrowUp'||k==='tap') fire(); }
function update(dt){
  t += dt;
  if(state==='play'){
    if(keys.ArrowLeft) player.x -= 220*dt; if(keys.ArrowRight) player.x += 220*dt;
    if(mouseDown) player.x += (mouseX-14-player.x)*Math.min(1,dt*8);
    player.x = clamp(player.x, 0, W-player.w);
    const alive = aliens.filter(a=>!a.dead);
    const sp = ALIEN_SPEED*(1+(wave-1)*0.25)*(1+(1-alive.length/(ROWS*COLS))*2.5);
    let edge = false;
    alive.forEach(a=>{ a.x += dir*sp*dt; if(a.x<8 || a.x+a.w>W-8) edge=true; });
    if(edge){ dir *= -1; alive.forEach(a=>{ a.y += DROP; a.x += dir*3; }); }
    if(Math.random() < FIRE_RATE*dt*(1+wave*0.2) && alive.length){ const a=pick(alive); ashots.push({x:a.x+11,y:a.y+a.h,w:4,h:10}); }
    if(!ufo && Math.random()<0.002) ufo={x:-40,y:16,w:34,h:12};
    if(ufo){ ufo.x += 90*dt; if(ufo.x>W) ufo=null; }
    if(shot){ shot.y -= 420*dt; if(shot.y<0) shot=null; }
    ashots.forEach(s=>s.y += 200*dt);
    if(shot){
      for(const a of alive) if(hit(shot,a)){ a.dead=true; shot=null; score += (ROWS-a.row)*10; beep(220,0.06,'sawtooth',0.04); break; }
      if(shot && ufo && hit(shot,ufo)){ score += 150; ufo=null; shot=null; beep(1200,0.2,'triangle'); log('UFO bonus +150!'); }
      if(shot) for(const b of shields) if(!b.dead && hit(shot,b)){ b.dead=true; shot=null; break; }
    }
    ashots.forEach(s=>{
      for(const b of shields) if(!b.dead && hit(s,b)){ b.dead=true; s.dead=true; break; }
      if(!s.dead && hit(s,player)){ s.dead=true; lives--; beep(120,0.4,'sawtooth'); if(lives<=0){ state='over'; gameOver(score); } }
    });
    ashots = ashots.filter(s=>!s.dead && s.y<H);
    alive.forEach(a=>{ shields.forEach(b=>{ if(!b.dead && hit(a,b)) b.dead=true; }); if(a.y+a.h >= player.y && state==='play'){ state='over'; gameOver(score,'The invaders landed!'); } });
    if(!aliens.some(a=>!a.dead)){ wave++; build(); log('Wave '+wave+'!'); beep(990,0.25,'triangle'); }
  }
  clear('#030712');
  aliens.forEach(a=>{ if(a.dead) return; ctx.font='20px sans-serif'; ctx.textAlign='left'; ctx.fillText(a.row===0?'👽':(Math.floor(t*2)%2?'👾':'🛸'), a.x, a.y+17); });
  if(ufo){ ctx.font='18px sans-serif'; ctx.fillText('🛸', ufo.x, ufo.y+12); }
  shields.forEach(b=>{ if(!b.dead) rect(b.x,b.y,b.w,b.h,'#22c55e'); });
  rect(player.x,player.y+6,player.w,8,'#38bdf8'); rect(player.x+11,player.y,6,8,'#38bdf8');
  if(shot) rect(shot.x,shot.y,shot.w,shot.h,'#fde047'); ashots.forEach(s=>rect(s.x,s.y,s.w,s.h,'#f87171'));
  text('Score '+score,10,14,13); text('Wave '+wave,W/2,14,13,'#94a3b8','center'); text('❤ '+lives,W-10,14,13,'#fca5a5','right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap to restart');
}`,
});
GV(
  'invaders',
  'invaders',
  'Space Invaders',
  '👾',
  'Action',
  'Stop the marching aliens before they land. ← → to move, SPACE or tap to fire. Hide behind the green bunkers.',
);
GV(
  'invaders',
  'invaders-rush',
  'Invader Rush',
  '🛸',
  'Action',
  'Faster aliens that fire twice as often.',
  { ALIEN_SPEED: 50, FIRE_RATE: 2 },
);
GV(
  'invaders',
  'invaders-hard',
  'Invaders: No Bunkers',
  '💥',
  'Action',
  'Five rows of aliens and nowhere to hide.',
  { ROWS: 5, SHIELDS: false, LIVES: 5 },
);

GK('asteroids', {
  defaults: {
    ROCKS: [4, 'big rocks in the first wave'],
    THRUST: [220, 'engine power'],
    TURN: [4, 'turning speed'],
    DRAG: [0.5, 'how quickly you slow down'],
    LIVES: [3, 'lives'],
  },
  body: `
let ship, rocks, bullets, parts, score, lives, state, wave, cool;
const wrap = o=>{ o.x=(o.x+W)%W; o.y=(o.y+H)%H; };
function rock(x,y,r){ const v=[]; for(let i=0;i<10;i++) v.push(rand(0.75,1.15)); const a=rand(0,Math.PI*2), s=rand(30,70)*(40/r); return {x,y,r,vx:Math.cos(a)*s,vy:Math.sin(a)*s,v,rot:rand(-1,1),ang:0}; }
function waveStart(){ rocks=[]; for(let i=0;i<ROCKS+wave-1;i++){ let x,y; do{ x=rand(0,W); y=rand(0,H); } while(dist(x,y,W/2,H/2)<120); rocks.push(rock(x,y,36)); } }
function spawn(){ ship={x:W/2,y:H/2,a:-Math.PI/2,vx:0,vy:0,inv:2}; }
function start(){ score=0; lives=LIVES; wave=1; state='play'; bullets=[]; parts=[]; cool=0; spawn(); waveStart(); newRound(); }
start();
function onKey(k){ if(state!=='play'){ if(isStart(k)) start(); } }
function boom(x,y,n){ for(let i=0;i<n;i++) parts.push({x,y,vx:rand(-120,120),vy:rand(-120,120),life:rand(0.3,0.8)}); beep(90,0.2,'sawtooth',0.05); }
function update(dt){
  if(state==='play'){
    if(keys.ArrowLeft) ship.a -= TURN*dt; if(keys.ArrowRight) ship.a += TURN*dt;
    if(mouseDown){ const want=Math.atan2(mouseY-ship.y,mouseX-ship.x); let d=want-ship.a; d=Math.atan2(Math.sin(d),Math.cos(d)); ship.a += clamp(d,-TURN*dt,TURN*dt); }
    const thrust = keys.ArrowUp || mouseDown;
    if(thrust){ ship.vx += Math.cos(ship.a)*THRUST*dt; ship.vy += Math.sin(ship.a)*THRUST*dt; }
    ship.vx *= 1-DRAG*dt; ship.vy *= 1-DRAG*dt; ship.x += ship.vx*dt; ship.y += ship.vy*dt; wrap(ship); ship.inv -= dt; cool -= dt;
    if((keys[' ']||mouseDown) && cool<=0 && bullets.length<6){ cool=0.22; bullets.push({x:ship.x+Math.cos(ship.a)*12,y:ship.y+Math.sin(ship.a)*12,vx:Math.cos(ship.a)*420+ship.vx,vy:Math.sin(ship.a)*420+ship.vy,life:1.1}); beep(800,0.03,'square',0.02); }
    if(keys.ArrowDown && cool<=0){ cool=1; ship.x=rand(0,W); ship.y=rand(0,H); ship.vx=ship.vy=0; log('Hyperspace jump!'); }
    bullets.forEach(b=>{ b.x+=b.vx*dt; b.y+=b.vy*dt; wrap(b); b.life-=dt; });
    rocks.forEach(r=>{ r.x+=r.vx*dt; r.y+=r.vy*dt; r.ang+=r.rot*dt; wrap(r); });
    const born=[];
    rocks.forEach(r=>{
      bullets.forEach(b=>{ if(!r.dead && b.life>0 && dist(b.x,b.y,r.x,r.y)<r.r){ b.life=0; r.dead=true; score += r.r>30?20:r.r>15?50:100; boom(r.x,r.y,8); if(r.r>12){ born.push(rock(r.x,r.y,r.r/2)); born.push(rock(r.x,r.y,r.r/2)); } } });
      if(!r.dead && ship.inv<=0 && dist(ship.x,ship.y,r.x,r.y)<r.r+8){ lives--; boom(ship.x,ship.y,20); if(lives<=0){ state='over'; gameOver(score); } else spawn(); }
    });
    rocks = rocks.filter(r=>!r.dead).concat(born); bullets = bullets.filter(b=>b.life>0);
    if(!rocks.length){ wave++; waveStart(); log('Wave '+wave); }
  }
  parts.forEach(q=>{ q.x+=q.vx*dt; q.y+=q.vy*dt; q.life-=dt; }); parts=parts.filter(q=>q.life>0);
  clear('#000');
  ctx.strokeStyle='#e2e8f0'; ctx.lineWidth=1.5;
  rocks.forEach(r=>{ ctx.beginPath(); r.v.forEach((m,i)=>{ const a=r.ang+i/r.v.length*Math.PI*2; const x=r.x+Math.cos(a)*r.r*m, y=r.y+Math.sin(a)*r.r*m; i?ctx.lineTo(x,y):ctx.moveTo(x,y); }); ctx.closePath(); ctx.stroke(); });
  if(state==='play' && (ship.inv<=0 || Math.floor(ship.inv*10)%2)){
    ctx.save(); ctx.translate(ship.x,ship.y); ctx.rotate(ship.a); ctx.beginPath(); ctx.moveTo(12,0); ctx.lineTo(-8,-7); ctx.lineTo(-5,0); ctx.lineTo(-8,7); ctx.closePath(); ctx.stroke();
    if(keys.ArrowUp||mouseDown){ ctx.strokeStyle='#f97316'; ctx.beginPath(); ctx.moveTo(-6,-3); ctx.lineTo(-13-Math.random()*5,0); ctx.lineTo(-6,3); ctx.stroke(); }
    ctx.restore();
  }
  bullets.forEach(b=>rect(b.x-1,b.y-1,3,3,'#fff')); parts.forEach(q=>rect(q.x,q.y,2,2,'#fbbf24'));
  text('Score '+score,10,20,14); text('Wave '+wave,W/2,20,14,'#94a3b8','center'); text('❤ '+lives,W-10,20,14,'#fca5a5','right');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap to restart');
}`,
});
GV(
  'asteroids',
  'asteroids',
  'Asteroids',
  '🌑',
  'Action',
  'Classic space survival. ← → turn, ↑ thrust, SPACE fire, ↓ hyperspace. Big rocks split into smaller ones. On touch, hold to fly toward your finger.',
);
GV(
  'asteroids',
  'asteroids-field',
  'Asteroid Field',
  '🪐',
  'Action',
  'Start with seven big rocks and five lives.',
  { ROCKS: 7, LIVES: 5 },
);

GK('pong', {
  defaults: {
    MODE: ['ai', 'ai = vs computer, two = two players (W/S and ↑/↓), squash = solo against a wall'],
    AI_SPEED: [250, 'computer paddle speed'],
    BALL_SPEED: [300, 'starting ball speed'],
    WIN_SCORE: [7, 'points to win'],
    PADDLE_H: [60, 'paddle height'],
  },
  body: `
const TYPING = true;   // W and S are player 1's keys, so they are not used as arrow keys here
let L, R, ball, sl, sr, state, rally, pause;
function serve(dir){ const a=rand(-0.5,0.5); ball={x:W/2,y:H/2,vx:Math.cos(a)*BALL_SPEED*dir,vy:Math.sin(a)*BALL_SPEED,r:6}; pause=0.8; rally=0; }
function start(){ L={x:16,y:H/2-PADDLE_H/2,w:10,h:PADDLE_H}; R={x:W-26,y:H/2-PADDLE_H/2,w:10,h:PADDLE_H}; sl=0; sr=0; state='play'; serve(MODE==='squash'?1:pick([-1,1])); newRound(); }
start();
function onKey(k){ if(state!=='play' && isStart(k)) start(); }
function bounce(p){ const off=(ball.y-(p.y+p.h/2))/(p.h/2), sp=Math.min(Math.hypot(ball.vx,ball.vy)*1.05, 750), dir=p===L?1:-1, a=clamp(off,-1,1)*0.9; ball.vx=Math.cos(a)*sp*dir; ball.vy=Math.sin(a)*sp; rally++; beep(p===L?440:520,0.04); }
function update(dt){
  if(state==='play'){
    const up1 = keys.w||keys.W||(MODE!=='two'&&keys.ArrowUp), dn1 = keys.s||keys.S||(MODE!=='two'&&keys.ArrowDown);
    if(up1) L.y -= 360*dt; if(dn1) L.y += 360*dt;
    if(mouseDown || clicked) L.y += (mouseY-L.h/2-L.y)*Math.min(1,dt*12);
    if(MODE==='two'){ if(keys.ArrowUp) R.y -= 360*dt; if(keys.ArrowDown) R.y += 360*dt; }
    else if(MODE==='ai'){ const target = ball.vx>0 ? ball.y-R.h/2 : H/2-R.h/2; R.y += clamp(target-R.y, -AI_SPEED*dt, AI_SPEED*dt); }
    L.y = clamp(L.y,0,H-L.h); R.y = clamp(R.y,0,H-R.h);
    pause -= dt;
    if(pause<=0){
      ball.x += ball.vx*dt; ball.y += ball.vy*dt;
      if(ball.y<ball.r){ ball.y=ball.r; ball.vy=Math.abs(ball.vy); } if(ball.y>H-ball.r){ ball.y=H-ball.r; ball.vy=-Math.abs(ball.vy); }
      const bb={x:ball.x-ball.r,y:ball.y-ball.r,w:ball.r*2,h:ball.r*2};
      if(ball.vx<0 && hit(bb,L)) bounce(L);
      if(MODE==='squash'){ if(ball.x>W-ball.r){ ball.x=W-ball.r; ball.vx=-Math.abs(ball.vx)*1.03; sl++; beep(330,0.03); } }
      else if(ball.vx>0 && hit(bb,R)) bounce(R);
      if(ball.x < -20){ if(MODE==='squash'){ state='over'; gameOver(sl,'Rally over: '+sl+' hits'); } else { sr++; beep(200,0.2,'sawtooth'); serve(1); } }
      if(ball.x > W+20){ sl++; beep(700,0.2,'triangle'); serve(-1); }
      if(MODE!=='squash' && (sl>=WIN_SCORE || sr>=WIN_SCORE)){ state='over'; gameOver(sl*10 + (sl>sr?50:0), sl>sr?'You win!':(MODE==='two'?'Player 2 wins!':'The computer wins.')); }
    }
  }
  clear('#0b1220');
  ctx.setLineDash([8,8]); ctx.strokeStyle='#334155'; ctx.beginPath(); ctx.moveTo(W/2,0); ctx.lineTo(W/2,H); ctx.stroke(); ctx.setLineDash([]);
  rect(L.x,L.y,L.w,L.h,'#38bdf8'); if(MODE!=='squash') rect(R.x,R.y,R.w,R.h,'#f472b6'); else rect(W-6,0,6,H,'#475569');
  circle(ball.x,ball.y,ball.r,'#fde047');
  if(MODE==='squash') text('Hits: '+sl, W/2, 40, 30, '#e2e8f0', 'center');
  else { text(sl, W/2-50, 46, 36, '#38bdf8', 'center'); text(sr, W/2+50, 46, 36, '#f472b6', 'center'); }
  if(state==='over') overlay(MODE==='squash' ? 'RALLY OVER' : (sl>sr ? (MODE==='two'?'PLAYER 1 WINS':'YOU WIN! 🏆') : (MODE==='two'?'PLAYER 2 WINS':'COMPUTER WINS')), 'Press SPACE or tap to play again', sl>sr?'#86efac':'#f87171');
}`,
});
GV(
  'pong',
  'pong',
  'Pong',
  '🏓',
  'Racing & Sports',
  'The first video-game hit (1972). ↑ ↓ or W S — or drag — to move your paddle. First to 7 wins.',
);
GV(
  'pong',
  'pong-pro',
  'Pong Pro',
  '🎾',
  'Racing & Sports',
  'A faster ball and a sharper computer opponent.',
  { AI_SPEED: 390, BALL_SPEED: 380 },
);
GV(
  'pong',
  'pong-two',
  'Two-Player Pong',
  '👥',
  'Racing & Sports',
  'Play a friend on one keyboard: W/S against ↑/↓.',
  { MODE: 'two' },
);
GV(
  'pong',
  'pong-squash',
  'Squash',
  '🥎',
  'Racing & Sports',
  'Solo practice: keep hitting the ball against the wall. It gets faster every hit.',
  { MODE: 'squash', BALL_SPEED: 280 },
);
