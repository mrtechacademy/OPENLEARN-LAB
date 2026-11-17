/* ==================== GAME LAB — PUZZLE, BOARD & WORD GAMES ==================== */

GK('blocks', {
  defaults: {
    DROP_SPEED: [0.8, 'seconds per row at level 1'],
    BOARD_W: [10, 'board width'],
    BOARD_H: [20, 'board height'],
    START_LEVEL: [1, 'starting level'],
    GHOST: [true, 'true = show where the piece will land'],
  },
  body: `
const SH = {I:[[1,1,1,1]], O:[[1,1],[1,1]], T:[[0,1,0],[1,1,1]], S:[[0,1,1],[1,1,0]], Z:[[1,1,0],[0,1,1]], J:[[1,0,0],[1,1,1]], L:[[0,0,1],[1,1,1]]};
const COL = {I:'#22d3ee', O:'#facc15', T:'#a855f7', S:'#22c55e', Z:'#ef4444', J:'#3b82f6', L:'#f97316'};
const C = Math.floor(Math.min(15, 300/BOARD_H)), OX = Math.floor(W/2 - BOARD_W*C/2) - 50, OY = Math.floor((H-BOARD_H*C)/2);
let grid, cur, next, bag, score, lines, level, state, acc, paused=false;
function piece(){ if(!bag.length) bag = shuffle(Object.keys(SH)); const k = bag.pop(); return {k, m:SH[k].map(r=>r.slice()), x:Math.floor(BOARD_W/2)-1, y:0}; }
const rot = m => m[0].map((_,i)=>m.map(r=>r[i]).reverse());
const fits = (m,x,y) => m.every((r,j)=>r.every((v,i)=>!v || (x+i>=0 && x+i<BOARD_W && y+j<BOARD_H && (y+j<0 || !grid[y+j][x+i]))));
function lock(){
  cur.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v && cur.y+j>=0) grid[cur.y+j][cur.x+i]=cur.k; }));
  let n = 0;
  for(let y=BOARD_H-1;y>=0;y--) if(grid[y].every(c=>c)){ grid.splice(y,1); grid.unshift(Array(BOARD_W).fill(0)); n++; y++; }
  if(n){ lines += n; score += [0,100,300,500,800][n]*level; level = START_LEVEL + Math.floor(lines/10); beep(600+n*120,0.12,'triangle'); } else beep(180,0.03);
  cur = next; next = piece();
  if(!fits(cur.m,cur.x,cur.y)){ state='over'; gameOver(score); }
}
function start(){ grid = Array.from({length:BOARD_H},()=>Array(BOARD_W).fill(0)); bag=[]; cur=piece(); next=piece(); score=0; lines=0; level=START_LEVEL; state='play'; acc=0; newRound(); }
start();
function tryMove(dx,dy){ if(fits(cur.m,cur.x+dx,cur.y+dy)){ cur.x+=dx; cur.y+=dy; return true; } return false; }
function rotate(){ const m = rot(cur.m); for(const k of [0,-1,1,-2,2]) if(fits(m,cur.x+k,cur.y)){ cur.m=m; cur.x+=k; beep(500,0.02); return; } }
function onKey(k){
  if(state==='over'){ if(isStart(k)) start(); return; }
  if(k==='p'||k==='P'){ paused=!paused; return; } if(paused) return;
  if(k==='ArrowLeft') tryMove(-1,0); if(k==='ArrowRight') tryMove(1,0);
  if(k==='ArrowUp' || k==='x') rotate();
  if(k==='ArrowDown'){ if(tryMove(0,1)) score++; }
  if(k===' '){ while(tryMove(0,1)) score+=2; lock(); acc=0; }
  if(k==='tap'){ const bx = OX + (cur.x+1)*C; if(mouseY > H*0.75) { while(tryMove(0,1)) score+=2; lock(); } else if(mouseX < bx-C) tryMove(-1,0); else if(mouseX > bx+2*C) tryMove(1,0); else rotate(); }
}
function cell(x,y,c){ rect(OX+x*C, OY+y*C, C-1, C-1, c); }
function update(dt){
  if(state==='play' && !paused){
    acc += dt;
    if(acc > Math.max(0.05, DROP_SPEED*Math.pow(0.85, level-1))){ acc = 0; if(!tryMove(0,1)) lock(); }
  }
  clear('#0b1220');
  rect(OX-2,OY-2,BOARD_W*C+3,BOARD_H*C+3,'#1e293b');
  for(let y=0;y<BOARD_H;y++) for(let x=0;x<BOARD_W;x++) cell(x,y, grid[y][x] ? COL[grid[y][x]] : '#0f172a');
  if(GHOST && state==='play'){ let gy=cur.y; while(fits(cur.m,cur.x,gy+1)) gy++; cur.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v) cell(cur.x+i,gy+j,'#334155'); })); }
  cur.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v && cur.y+j>=0) cell(cur.x+i,cur.y+j,COL[cur.k]); }));
  const px = OX + BOARD_W*C + 24;
  text('NEXT', px, OY+14, 13, '#94a3b8');
  next.m.forEach((r,j)=>r.forEach((v,i)=>{ if(v) rect(px+i*C, OY+24+j*C, C-1, C-1, COL[next.k]); }));
  text('Score', px, OY+100, 13, '#94a3b8'); text(score, px, OY+120, 18);
  text('Lines', px, OY+150, 13, '#94a3b8'); text(lines, px, OY+170, 18);
  text('Level', px, OY+200, 13, '#94a3b8'); text(level, px, OY+220, 18);
  text('← → move  ↑ rotate  ↓ soft  SPACE drop  P pause', W/2, H-4, 10, '#64748b', 'center');
  if(paused) overlay('PAUSED','Press P to continue','#facc15');
  if(state==='over') overlay('GAME OVER','Score '+score+' — press SPACE or tap to restart');
}`,
});
GV(
  'blocks',
  'blocks',
  'Falling Blocks',
  '🟦',
  'Puzzle',
  'Fit the falling pieces together to clear lines. ← → move, ↑ rotate, ↓ soft drop, SPACE hard drop. Tap: sides move, middle rotates, bottom drops.',
);
GV(
  'blocks',
  'blocks-turbo',
  'Falling Blocks Turbo',
  '🏎️',
  'Puzzle',
  'Starts at level 5 — the pieces fall fast.',
  { START_LEVEL: 5, DROP_SPEED: 0.6 },
);
GV(
  'blocks',
  'blocks-wide',
  'Wide Well',
  '🧊',
  'Puzzle',
  'A 14-wide well: easier to place, harder to clear.',
  { BOARD_W: 14, GHOST: true },
);

GK('g2048', {
  defaults: { SIZE: [4, 'board size'], GOAL: [2048, 'the tile you are aiming for'] },
  body: `
const NO_PAD = true;
let g, score, state, reached, sx=0, sy=0;
const S = Math.floor(Math.min(W,H-20)/SIZE) - 4, OX = Math.floor((W-SIZE*(S+4))/2), OY = 20 + Math.floor((H-20-SIZE*(S+4))/2);
function add(){ const e=[]; g.forEach((r,y)=>r.forEach((v,x)=>{ if(!v) e.push([x,y]); })); if(e.length){ const [x,y]=pick(e); g[y][x] = Math.random()<0.9 ? 2 : 4; } }
function start(){ g = Array.from({length:SIZE},()=>Array(SIZE).fill(0)); score=0; state='play'; reached=false; add(); add(); newRound(); }
start();
function slideLine(a){ a = a.filter(v=>v); for(let i=0;i<a.length-1;i++) if(a[i]===a[i+1]){ a[i]*=2; score+=a[i]; a.splice(i+1,1); } while(a.length<SIZE) a.push(0); return a; }
function canMove(){ for(let y=0;y<SIZE;y++) for(let x=0;x<SIZE;x++){ const v=g[y][x]; if(!v || (x<SIZE-1&&g[y][x+1]===v) || (y<SIZE-1&&g[y+1][x]===v)) return true; } return false; }
function move(d){            // 0 left, 1 right, 2 up, 3 down
  if(state!=='play') return;
  const before = JSON.stringify(g);
  for(let i=0;i<SIZE;i++){
    let line = d<2 ? g[i].slice() : g.map(r=>r[i]);
    if(d===1||d===3) line.reverse();
    line = slideLine(line);
    if(d===1||d===3) line.reverse();
    if(d<2) g[i] = line; else line.forEach((v,j)=>g[j][i]=v);
  }
  if(JSON.stringify(g)!==before){
    add(); beep(380,0.03,'triangle');
    if(!reached && g.some(r=>r.includes(GOAL))){ reached=true; beep(990,0.3,'triangle'); log('You made '+GOAL+'! Keep going for a higher score.'); }
    if(!canMove()){ state='over'; gameOver(score); }
  }
}
function onKey(k){
  if(state==='over'){ if(isStart(k)) start(); return; }
  ({ArrowLeft:()=>move(0), ArrowRight:()=>move(1), ArrowUp:()=>move(2), ArrowDown:()=>move(3)}[k]||(()=>{}))();
}
canvas.addEventListener('pointerdown', e=>{ sx=e.clientX; sy=e.clientY; });
canvas.addEventListener('pointerup', e=>{ const dx=e.clientX-sx, dy=e.clientY-sy; if(Math.max(Math.abs(dx),Math.abs(dy))<25) return; if(Math.abs(dx)>Math.abs(dy)) move(dx<0?0:1); else move(dy<0?2:3); });
const TILE = {2:'#eee4da',4:'#ede0c8',8:'#f2b179',16:'#f59563',32:'#f67c5f',64:'#f65e3b',128:'#edcf72',256:'#edcc61',512:'#edc850',1024:'#edc53f',2048:'#edc22e'};
function update(){
  clear('#faf8ef');
  text('Score '+score, 10, 15, 13, '#776e65'); text(reached ? '🏆 '+GOAL+' made!' : 'Goal: '+GOAL, W-10, 15, 13, '#776e65', 'right');
  rect(OX-4,OY-4,SIZE*(S+4)+4,SIZE*(S+4)+4,'#bbada0');
  g.forEach((r,y)=>r.forEach((v,x)=>{
    const px=OX+x*(S+4), py=OY+y*(S+4);
    rect(px,py,S,S, v ? (TILE[v]||'#3c3a32') : '#cdc1b4');
    if(v) text(v, px+S/2, py+S/2+S*0.14, Math.floor(S*(v<100?0.42:v<1000?0.34:0.26)), v<=4?'#776e65':'#f9f6f2', 'center');
  }));
  if(state==='over') overlay('NO MORE MOVES','Score '+score+' — press SPACE to play again');
}`,
});
GV(
  'g2048',
  'g2048',
  '2048',
  '🔢',
  'Puzzle',
  'Slide tiles with the arrow keys (or swipe). Matching numbers merge. Can you make 2048?',
);
GV('g2048', 'g2048-big', '2048 Big Board', '🧮', 'Puzzle', 'A 5×5 board and a goal of 4096.', {
  SIZE: 5,
  GOAL: 4096,
});
GV('g2048', 'g2048-mini', 'Mini 2048', '🔸', 'Puzzle', 'A tight 3×3 board. Reach 256 if you can.', {
  SIZE: 3,
  GOAL: 256,
});

GK('mines', {
  defaults: { COLS: [12, 'columns'], ROWS: [8, 'rows'], MINES: [14, 'number of mines'] },
  body: `
const NO_PAD = true;
const S = Math.floor(Math.min(W/COLS, (H-26)/ROWS)), OX = Math.floor((W-COLS*S)/2), OY = 26;
let cells, state, first, opened, flags, time, flagMode=false, pressT=null, pressCell=null;
function start(){ cells=[]; for(let y=0;y<ROWS;y++) for(let x=0;x<COLS;x++) cells.push({x,y,mine:false,open:false,flag:false,n:0}); state='play'; first=true; opened=0; flags=0; time=0; newRound(); }
start();
const at = (x,y) => (x<0||y<0||x>=COLS||y>=ROWS) ? null : cells[y*COLS+x];
const around = c => { const a=[]; for(let dy=-1;dy<=1;dy++) for(let dx=-1;dx<=1;dx++) if(dx||dy){ const n=at(c.x+dx,c.y+dy); if(n) a.push(n); } return a; };
function plant(safe){ const ban = new Set([safe, ...around(safe)]); const pool = shuffle(cells.filter(c=>!ban.has(c))); pool.slice(0,MINES).forEach(c=>c.mine=true); cells.forEach(c=>c.n=around(c).filter(n=>n.mine).length); }
function reveal(c){
  if(c.open||c.flag) return;
  if(first){ plant(c); first=false; }
  if(c.mine){ c.open=true; state='over'; cells.forEach(m=>{ if(m.mine) m.open=true; }); beep(90,0.5,'sawtooth'); gameOver(opened*5, 'Boom! You hit a mine.'); return; }
  const stack=[c];
  while(stack.length){ const k=stack.pop(); if(k.open||k.flag) continue; k.open=true; opened++; if(k.n===0) around(k).forEach(n=>{ if(!n.open && !n.mine) stack.push(n); }); }
  beep(600,0.02);
  if(opened === COLS*ROWS-MINES){ state='won'; beep(990,0.4,'triangle'); gameOver(opened*5 + Math.max(0, 600-Math.floor(time))*2, 'You cleared the field in '+Math.floor(time)+' seconds!'); }
}
function flag(c){ if(c.open) return; c.flag=!c.flag; flags += c.flag?1:-1; beep(300,0.03); }
function cellAt(mx,my){ const x=Math.floor((mx-OX)/S), y=Math.floor((my-OY)/S); return at(x,y); }
canvas.addEventListener('pointerdown', e=>{
  if(state!=='play'){ start(); return; }
  if(mouseY < OY){ flagMode = !flagMode; return; }
  const c = cellAt(mouseX, mouseY); if(!c) return;
  if(e.button===2){ flag(c); return; }
  pressCell = c; pressT = setTimeout(()=>{ if(pressCell){ flag(pressCell); pressCell=null; } }, 450);   // long press = flag
});
canvas.addEventListener('pointerup', ()=>{ clearTimeout(pressT); if(pressCell && state==='play'){ flagMode ? flag(pressCell) : reveal(pressCell); } pressCell=null; });
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); if(k==='f'||k==='F') flagMode=!flagMode; }
const NUM = ['','#2563eb','#16a34a','#dc2626','#7c3aed','#b45309','#0891b2','#111827','#6b7280'];
function update(dt){
  if(state==='play' && !first) time += dt;
  clear('#e2e8f0');
  text('💣 '+(MINES-flags), 10, 18, 14, '#0f172a'); text('⏱ '+Math.floor(time), W-10, 18, 14, '#0f172a', 'right');
  text(flagMode ? '🚩 Flag mode ON (tap here)' : 'Tap here for 🚩 flag mode · right-click or hold = flag', W/2, 18, 11, flagMode?'#dc2626':'#475569', 'center');
  cells.forEach(c=>{
    const px=OX+c.x*S, py=OY+c.y*S;
    rect(px,py,S-1,S-1, c.open ? (c.mine ? '#fca5a5' : '#f8fafc') : '#94a3b8');
    if(!c.open && c.flag) text('🚩', px+S/2, py+S*0.72, Math.floor(S*0.6), '#000', 'center');
    if(c.open && c.mine) text('💣', px+S/2, py+S*0.72, Math.floor(S*0.6), '#000', 'center');
    if(c.open && !c.mine && c.n) text(c.n, px+S/2, py+S*0.7, Math.floor(S*0.55), NUM[c.n], 'center');
  });
  if(state==='over') overlay('BOOM! 💥','Tap to try again');
  if(state==='won') overlay('FIELD CLEARED! 🏆','Tap to play again','#86efac');
}`,
});
GV(
  'mines',
  'mines-easy',
  'Minesweeper Easy',
  '💣',
  'Puzzle',
  'Numbers show how many mines touch a square. Click to open, right-click or hold to flag. Your first click is always safe.',
  { COLS: 9, ROWS: 7, MINES: 8 },
);
GV('mines', 'mines', 'Minesweeper', '🚩', 'Puzzle', 'The classic 12×8 field with 14 mines.', {});
GV('mines', 'mines-hard', 'Minesweeper Hard', '☢️', 'Puzzle', 'A big 16×10 field with 30 mines.', {
  COLS: 16,
  ROWS: 10,
  MINES: 30,
});

GK('memory', {
  defaults: {
    PAIRS: [8, 'number of pairs'],
    ICONS: [
      ['🐶', '🐱', '🐭', '🐹', '🐰', '🦊', '🐻', '🐼', '🐨', '🐯', '🦁', '🐮'],
      'the pictures on the cards',
    ],
    PEEK: [0.8, 'seconds a wrong pair stays open'],
  },
  body: `
const NO_PAD = true;
let cards, open, matched, moves, state, wait, time;
const n = PAIRS*2, colsN = Math.ceil(Math.sqrt(n*1.5)), rowsN = Math.ceil(n/colsN);
const S = Math.floor(Math.min((W-20)/colsN, (H-34)/rowsN)) - 6, OX = Math.floor((W-colsN*(S+6))/2), OY = 30;
function start(){ const icons = shuffle(ICONS.slice()).slice(0,PAIRS); cards = shuffle(icons.concat(icons)).map((ic,i)=>({ic,i,up:false,done:false,flip:0})); open=[]; matched=0; moves=0; state='play'; wait=0; time=0; newRound(); }
start();
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  if(wait>0 || open.length>=2) return;
  const cx=Math.floor((mx-OX)/(S+6)), cy=Math.floor((my-OY)/(S+6));
  if(cx<0||cy<0||cx>=colsN) return;
  const c = cards[cy*colsN+cx]; if(!c || c.up || c.done) return;
  c.up = true; open.push(c); beep(500,0.03,'triangle');
  if(open.length===2){
    moves++;
    if(open[0].ic===open[1].ic){ open.forEach(o=>o.done=true); open=[]; matched++; beep(880,0.1,'triangle');
      if(matched===PAIRS){ state='won'; gameOver(Math.max(10, PAIRS*100 - (moves-PAIRS)*15 - Math.floor(time)), 'All pairs found in '+moves+' moves!'); } }
    else wait = PEEK;
  }
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function update(dt){
  if(state==='play') time += dt;
  if(wait>0){ wait -= dt; if(wait<=0){ open.forEach(o=>o.up=false); open=[]; } }
  clear('#1e1b4b');
  text('Moves '+moves, 10, 20, 14); text('Pairs '+matched+'/'+PAIRS, W/2, 20, 14, '#c7d2fe', 'center'); text('⏱ '+Math.floor(time), W-10, 20, 14, '#fff', 'right');
  cards.forEach((c,i)=>{
    c.flip += ((c.up||c.done?1:0) - c.flip)*Math.min(1,dt*14);
    const x=OX+(i%colsN)*(S+6), y=OY+Math.floor(i/colsN)*(S+6), w=S*Math.abs(c.flip*2-1);
    ctx.save(); ctx.translate(x+S/2,y);
    rect(-w/2,0,w,S, c.flip>0.5 ? (c.done?'#bbf7d0':'#f8fafc') : '#6366f1');
    if(c.flip>0.5){ ctx.font=Math.floor(S*0.6)+'px sans-serif'; ctx.textAlign='center'; ctx.fillText(c.ic,0,S*0.72); }
    else text('?',0,S*0.65,Math.floor(S*0.45),'#c7d2fe','center');
    ctx.restore();
  });
  if(state==='won') overlay('ALL PAIRS FOUND! 🎉', moves+' moves — tap to play again', '#86efac');
}`,
});
GV(
  'memory',
  'memory-animals',
  'Animal Memory',
  '🐶',
  'Puzzle',
  'Flip two cards at a time and find all the matching animal pairs in as few moves as possible.',
);
GV(
  'memory',
  'memory-fruit',
  'Fruit Memory XL',
  '🍎',
  'Puzzle',
  'Twelve pairs of fruit — a bigger challenge.',
  {
    PAIRS: 12,
    ICONS: ['🍎', '🍌', '🍇', '🍓', '🍒', '🍍', '🥭', '🍉', '🍑', '🍋', '🥝', '🍐', '🥥', '🫐'],
  },
);
GV('memory', 'memory-space', 'Space Memory', '🪐', 'Puzzle', 'Planets, rockets and stars.', {
  PAIRS: 8,
  ICONS: ['🪐', '🚀', '🌍', '🌙', '⭐', '☄️', '🛰️', '👽', '🌞', '🔭'],
});
GV(
  'memory',
  'memory-bd',
  'Bangladesh Memory',
  '🇧🇩',
  'Puzzle',
  'Tigers, water lilies, mangoes, hilsa, rickshaws, cricket and more from Bangladesh.',
  { PAIRS: 10, ICONS: ['🐅', '🪷', '🥭', '🐟', '🛺', '🏏', '🌾', '🕌', '🚣', '🌧️', '🍵', '🇧🇩'] },
);

GK('ttt', {
  defaults: {
    MODE: ['ai', 'ai = vs computer, two = two players'],
    SKILL: ['perfect', 'perfect (unbeatable) or easy'],
  },
  body: `
const NO_PAD = true;
const S = 84, OX = W/2 - S*1.5, OY = 24;
let b, turn, state, winLine, wins=0, losses=0, draws=0, thinking=0;
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
function winner(B){ for(const l of LINES) if(B[l[0]] && B[l[0]]===B[l[1]] && B[l[1]]===B[l[2]]) return {p:B[l[0]], l}; return B.every(v=>v) ? {p:'draw'} : null; }
function start(){ b = Array(9).fill(''); turn='X'; state='play'; winLine=null; newRound(); }
start();
function minimax(B, player){
  const w = winner(B); if(w) return {s: w.p==='O' ? 10 : w.p==='X' ? -10 : 0};
  let best = {s: player==='O' ? -99 : 99, i:-1};
  B.forEach((v,i)=>{ if(v) return; B[i]=player; const r = minimax(B, player==='O'?'X':'O'); B[i]='';
    const s = r.s - Math.sign(r.s)*0.1;
    if(player==='O' ? s>best.s : s<best.s) best={s,i}; });
  return best;
}
function finish(){
  const w = winner(b); if(!w) return false;
  state='over'; winLine = w.l;
  if(w.p==='draw'){ draws++; beep(400,0.2); } else if(w.p==='X' || MODE==='two'){ wins += w.p==='X'?1:0; beep(880,0.3,'triangle'); } else { losses++; beep(150,0.3,'sawtooth'); }
  gameOver(wins*100 + draws*30, w.p==='draw' ? 'Draw!' : (w.p+' wins!'));
  return true;
}
function play(i){
  if(state!=='play' || b[i] || thinking>0) return;
  b[i] = turn; beep(520,0.04);
  if(finish()) return;
  turn = turn==='X' ? 'O' : 'X';
  if(MODE==='ai' && turn==='O') thinking = 0.35;
}
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  const cx=Math.floor((mx-OX)/S), cy=Math.floor((my-OY)/S);
  if(cx>=0&&cx<3&&cy>=0&&cy<3) play(cy*3+cx);
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); if(k>='1'&&k<='9') play(+k-1); }
function update(dt){
  if(thinking>0){ thinking -= dt; if(thinking<=0 && state==='play'){
    const free = b.map((v,i)=>v?-1:i).filter(i=>i>=0);
    const i = SKILL==='easy' && Math.random()<0.6 ? pick(free) : minimax(b.slice(),'O').i;
    b[i]='O'; beep(330,0.04); if(!finish()) turn='X'; } }
  clear('#0f172a');
  ctx.strokeStyle='#475569'; ctx.lineWidth=4;
  for(let i=1;i<3;i++){ ctx.beginPath(); ctx.moveTo(OX+i*S,OY+6); ctx.lineTo(OX+i*S,OY+3*S-6); ctx.stroke(); ctx.beginPath(); ctx.moveTo(OX+6,OY+i*S); ctx.lineTo(OX+3*S-6,OY+i*S); ctx.stroke(); }
  b.forEach((v,i)=>{ if(v) text(v, OX+(i%3)*S+S/2, OY+Math.floor(i/3)*S+S*0.7, 56, v==='X'?'#38bdf8':'#f472b6', 'center'); });
  if(winLine){ ctx.strokeStyle='#facc15'; ctx.lineWidth=6; const c=i=>[OX+(i%3)*S+S/2, OY+Math.floor(i/3)*S+S/2]; const [a,z]=[c(winLine[0]),c(winLine[2])]; ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.lineTo(z[0],z[1]); ctx.stroke(); }
  text(MODE==='ai' ? 'You (X) '+wins+'  ·  Draws '+draws+'  ·  Computer (O) '+losses : 'Turn: '+turn, W/2, H-14, 14, '#cbd5e1', 'center');
  if(state==='over') text('Tap or press SPACE for a new game', W/2, H-34, 13, '#facc15', 'center');
}`,
});
GV(
  'ttt',
  'ttt',
  'Tic-Tac-Toe (Unbeatable)',
  '❌',
  'Board & Cards',
  'Three in a row wins. The computer uses the minimax algorithm — can you at least force a draw? Click a square or press 1–9.',
);
GV(
  'ttt',
  'ttt-easy',
  'Tic-Tac-Toe Easy',
  '⭕',
  'Board & Cards',
  'A friendlier computer that makes mistakes.',
  { SKILL: 'easy' },
);
GV(
  'ttt',
  'ttt-two',
  'Tic-Tac-Toe: 2 Players',
  '🤝',
  'Board & Cards',
  'Take turns with a friend on the same screen.',
  { MODE: 'two' },
);

GK('connect4', {
  defaults: {
    MODE: ['ai', 'ai = vs computer, two = two players'],
    DEPTH: [4, 'how many moves ahead the computer thinks (1–5)'],
  },
  body: `
const NO_PAD = true;
const COLS=7, ROWS=6, S=44, OX=W/2-COLS*S/2, OY=30;
let b, turn, state, win, drop=null, hover=3, think=0;
function start(){ b = Array.from({length:ROWS},()=>Array(COLS).fill(0)); turn=1; state='play'; win=null; newRound(); }
start();
const rowFor = (B,c) => { for(let r=ROWS-1;r>=0;r--) if(!B[r][c]) return r; return -1; };
function fourAt(B){
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++){ const p=B[r][c]; if(!p) continue;
    for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){ const cells=[[r,c]]; for(let k=1;k<4;k++){ const rr=r+dr*k, cc=c+dc*k; if(rr<0||rr>=ROWS||cc<0||cc>=COLS||B[rr][cc]!==p) break; cells.push([rr,cc]); } if(cells.length===4) return {p,cells}; } }
  return null;
}
function score(B){            // how good the board looks for the computer (player 2)
  let s=0; for(let r=0;r<ROWS;r++) if(B[r][3]===2) s+=3; else if(B[r][3]===1) s-=3;
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++) for(const [dr,dc] of [[0,1],[1,0],[1,1],[1,-1]]){
    let a=0,h=0,ok=true; for(let k=0;k<4;k++){ const rr=r+dr*k, cc=c+dc*k; if(rr<0||rr>=ROWS||cc<0||cc>=COLS){ ok=false; break; } if(B[rr][cc]===2) a++; else if(B[rr][cc]===1) h++; }
    if(!ok || (a&&h)) continue; s += [0,1,4,20,1000][a] - [0,1,5,40,1000][h]; }
  return s;
}
function negamax(B, depth, player, alpha, beta){
  const f = fourAt(B); if(f) return (f.p===2?1:-1)*(100000+depth) * (player===2?1:-1);
  if(depth===0 || B[0].every(v=>v)) return score(B)*(player===2?1:-1);
  let best=-Infinity;
  for(const c of [3,2,4,1,5,0,6]){ const r=rowFor(B,c); if(r<0) continue; B[r][c]=player; const v=-negamax(B,depth-1,3-player,-beta,-alpha); B[r][c]=0; if(v>best) best=v; alpha=Math.max(alpha,v); if(alpha>=beta) break; }
  return best;
}
function aiMove(){ let best=-Infinity, pickC=3; for(const c of [3,2,4,1,5,0,6]){ const r=rowFor(b,c); if(r<0) continue; b[r][c]=2; const v=-negamax(b,clamp(DEPTH,1,5)-1,1,-Infinity,Infinity); b[r][c]=0; if(v>best){ best=v; pickC=c; } } return pickC; }
function play(c){
  if(state!=='play' || drop || (MODE==='ai' && turn===2)) return;
  put(c);
}
function put(c){ const r=rowFor(b,c); if(r<0) return; drop={c,r,y:-S,p:turn}; beep(400,0.03); }
function onClick(mx){ if(state!=='play'){ start(); return; } const c=Math.floor((mx-OX)/S); if(c>=0&&c<COLS) play(c); }
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')){ start(); return; } if(k==='ArrowLeft') hover=Math.max(0,hover-1); if(k==='ArrowRight') hover=Math.min(COLS-1,hover+1); if(k===' '||k==='ArrowDown') play(hover); if(k>='1'&&k<='7') play(+k-1); }
function update(dt){
  if(mouseX>OX && mouseX<OX+COLS*S) hover=Math.floor((mouseX-OX)/S);
  if(drop){ drop.y += 900*dt; if(drop.y >= OY+drop.r*S){ b[drop.r][drop.c]=drop.p; drop=null; beep(250,0.05,'triangle');
      const f=fourAt(b);
      if(f){ state='over'; win=f; const youWon = f.p===1; gameOver(youWon?200:0, MODE==='two' ? (f.p===1?'Red':'Yellow')+' wins!' : (youWon?'You win!':'The computer wins.')); }
      else if(b[0].every(v=>v)){ state='over'; gameOver(60,'Draw!'); }
      else { turn=3-turn; if(MODE==='ai' && turn===2) think=0.3; } } }
  if(think>0){ think-=dt; if(think<=0 && state==='play') put(aiMove()); }
  clear('#0f172a');
  if(state==='play' && !drop && !(MODE==='ai'&&turn===2)) circle(OX+hover*S+S/2, OY-12, S/2-8, turn===1?'#ef4444':'#facc15');
  if(drop) circle(OX+drop.c*S+S/2, drop.y+S/2, S/2-5, drop.p===1?'#ef4444':'#facc15');
  rect(OX-6,OY-4,COLS*S+12,ROWS*S+10,'#1d4ed8');
  for(let r=0;r<ROWS;r++) for(let c=0;c<COLS;c++) circle(OX+c*S+S/2, OY+r*S+S/2, S/2-5, b[r][c]===1?'#ef4444':b[r][c]===2?'#facc15':'#0f172a');
  if(win) win.cells.forEach(([r,c])=>{ ctx.strokeStyle='#fff'; ctx.lineWidth=3; ctx.beginPath(); ctx.arc(OX+c*S+S/2,OY+r*S+S/2,S/2-7,0,Math.PI*2); ctx.stroke(); });
  text(state==='play' ? (MODE==='ai' ? (turn===1?'Your turn (red)':'Computer is thinking…') : (turn===1?'Red':'Yellow')+"'s turn") : 'Tap or press SPACE to play again', W/2, H-6, 13, '#cbd5e1', 'center');
}`,
});
GV(
  'connect4',
  'connect4',
  'Connect Four',
  '🔴',
  'Board & Cards',
  'Drop discs to get four in a row — across, down or diagonal. The computer plans moves ahead with the minimax algorithm. Click a column or use ← → and SPACE.',
);
GV(
  'connect4',
  'connect4-two',
  'Connect Four: 2 Players',
  '🟡',
  'Board & Cards',
  'Red against yellow on one screen.',
  { MODE: 'two' },
);

GK('slide', {
  defaults: {
    SIZE: [4, 'board size (3 = 8-puzzle, 4 = 15-puzzle)'],
    SHUFFLE: [200, 'random moves used to mix it up'],
  },
  body: `
const NO_PAD = true;
let t, moves, state, time, sx=0;
const S = Math.floor((H-40)/SIZE), OX = Math.floor((W-SIZE*S)/2), OY = 30;
const solved = () => t.every((v,i)=>v===(i+1)%(SIZE*SIZE));
function neighbours(z){ const x=z%SIZE, y=Math.floor(z/SIZE), n=[]; if(x>0) n.push(z-1); if(x<SIZE-1) n.push(z+1); if(y>0) n.push(z-SIZE); if(y<SIZE-1) n.push(z+SIZE); return n; }
function start(){ t = Array.from({length:SIZE*SIZE},(_,i)=>(i+1)%(SIZE*SIZE)); let z=t.length-1, prev=-1; for(let i=0;i<SHUFFLE;i++){ const n=neighbours(z).filter(v=>v!==prev); const k=pick(n); [t[z],t[k]]=[t[k],t[z]]; prev=z; z=k; } if(solved()) return start(); moves=0; state='play'; time=0; newRound(); }
start();
function slideTile(i){
  if(state!=='play') return; const z=t.indexOf(0);
  if(!neighbours(z).includes(i)) return;
  [t[z],t[i]]=[t[i],t[z]]; moves++; beep(420,0.02);
  if(solved()){ state='won'; beep(990,0.4,'triangle'); gameOver(Math.max(20, 1500 - moves*3 - Math.floor(time)), 'Solved in '+moves+' moves!'); }
}
function onClick(mx,my){ if(state!=='play'){ start(); return; } const cx=Math.floor((mx-OX)/S), cy=Math.floor((my-OY)/S); if(cx>=0&&cx<SIZE&&cy>=0&&cy<SIZE) slideTile(cy*SIZE+cx); }
function onKey(k){
  if(state!=='play'){ if(k===' '||k==='Enter') start(); return; }
  const z=t.indexOf(0), x=z%SIZE, y=Math.floor(z/SIZE);
  if(k==='ArrowLeft' && x<SIZE-1) slideTile(z+1); if(k==='ArrowRight' && x>0) slideTile(z-1);
  if(k==='ArrowUp' && y<SIZE-1) slideTile(z+SIZE); if(k==='ArrowDown' && y>0) slideTile(z-SIZE);
}
function update(dt){
  if(state==='play') time += dt;
  clear('#0c4a6e');
  text('Moves '+moves, 10, 20, 14); text('⏱ '+Math.floor(time), W-10, 20, 14, '#fff', 'right');
  t.forEach((v,i)=>{ if(!v) return; const x=OX+(i%SIZE)*S, y=OY+Math.floor(i/SIZE)*S, ok = v===i+1;
    rect(x+2,y+2,S-4,S-4, ok?'#22c55e':'#f59e0b'); text(v, x+S/2, y+S/2+S*0.15, Math.floor(S*0.42), '#0f172a', 'center'); });
  if(state==='won') overlay('SOLVED! 🧩', moves+' moves — tap to play again', '#86efac');
}`,
});
GV(
  'slide',
  'slide-8',
  '8-Puzzle',
  '🧩',
  'Puzzle',
  'Slide the tiles into order 1–8. Click a tile next to the gap, or use the arrow keys.',
  { SIZE: 3, SHUFFLE: 80 },
);
GV(
  'slide',
  'slide-15',
  '15-Puzzle',
  '🔢',
  'Puzzle',
  'The famous 1870s puzzle: order the tiles 1 to 15.',
  { SIZE: 4 },
);
GV('slide', 'slide-24', '24-Puzzle', '🧠', 'Puzzle', 'A 5×5 sliding puzzle for patient thinkers.', {
  SIZE: 5,
  SHUFFLE: 400,
});

GK('simon', {
  defaults: {
    SPEED: [0.55, 'seconds each colour flashes'],
    START_LENGTH: [1, 'length of the first pattern'],
  },
  body: `
const NO_PAD = true;
const PADS = [{c:'#22c55e',on:'#86efac',f:330},{c:'#ef4444',on:'#fca5a5',f:392},{c:'#eab308',on:'#fde047',f:494},{c:'#3b82f6',on:'#93c5fd',f:587}];
let seq, idx, state, showI, timer, lit=-1, litT=0, best=0;
function start(){ seq=[]; for(let i=0;i<START_LENGTH;i++) seq.push(randInt(0,3)); nextRound(); newRound(); }
function nextRound(){ seq.push(randInt(0,3)); state='show'; showI=0; timer=0.7; idx=0; }
start();
function flash(i){ lit=i; litT=SPEED*0.8; beep(PADS[i].f, SPEED*0.7, 'sine', 0.08); }
function press(i){
  if(state!=='input') return;
  flash(i);
  if(i!==seq[idx]){ state='over'; beep(110,0.6,'sawtooth'); gameOver((seq.length-1)*10, 'You remembered '+(seq.length-1)+' steps.'); return; }
  idx++;
  if(idx===seq.length){ best=Math.max(best,seq.length); state='wait'; timer=0.8; }
}
function padAt(mx,my){ const cx=W/2, cy=H/2+8; if(dist(mx,my,cx,cy)>140) return -1; return (my<cy?0:2) + (mx<cx?0:1); }
function onClick(mx,my){ if(state==='over'){ start(); return; } const p=padAt(mx,my); if(p>=0) press(p); }
function onKey(k){ if(state==='over' && (k===' '||k==='Enter')){ start(); return; } const m={'1':0,'2':1,'3':2,'4':3,q:0,w:1,a:2,s:3}; if(k in m) press(m[k]); }
function update(dt){
  litT -= dt; if(litT<=0) lit=-1;
  if(state==='show'){ timer -= dt; if(timer<=0){ if(showI<seq.length){ flash(seq[showI]); showI++; timer=SPEED; } else state='input'; } }
  if(state==='wait'){ timer -= dt; if(timer<=0) nextRound(); }
  clear('#111827');
  const cx=W/2, cy=H/2+8;
  PADS.forEach((p,i)=>{ const a0=[Math.PI,Math.PI*1.5,Math.PI*0.5,0][i]; ctx.fillStyle = lit===i ? p.on : p.c; ctx.beginPath(); ctx.moveTo(cx,cy); ctx.arc(cx,cy,135,a0+0.04,a0+Math.PI/2-0.04); ctx.closePath(); ctx.fill(); });
  circle(cx,cy,48,'#111827');
  text(state==='input'?'Your turn':'Watch', cx, cy-4, 14, '#e5e7eb', 'center'); text(seq.length+' steps', cx, cy+16, 12, '#9ca3af', 'center');
  text('Best '+best, 10, 20, 14);
  if(state==='over') overlay('WRONG COLOUR', 'You reached '+(seq.length-1)+' — tap to try again');
}`,
});
GV(
  'simon',
  'simon',
  'Simon Says',
  '🔴',
  'Puzzle',
  'Watch the colours light up, then repeat the pattern. It grows by one every round. Click the colours or press 1–4.',
);
GV(
  'simon',
  'simon-fast',
  'Simon Says: Fast',
  '⚡',
  'Puzzle',
  'Same game, double speed — a real memory test.',
  { SPEED: 0.32, START_LENGTH: 3 },
);

GK('lights', {
  defaults: { SIZE: [5, 'grid size'], PRESSES: [8, 'random presses used to set the puzzle'] },
  body: `
const NO_PAD = true;
let g, moves, state;
const S = Math.floor((H-40)/SIZE), OX = Math.floor((W-SIZE*S)/2), OY = 30;
function toggle(x,y){ [[0,0],[1,0],[-1,0],[0,1],[0,-1]].forEach(([dx,dy])=>{ const a=x+dx, b=y+dy; if(a>=0&&b>=0&&a<SIZE&&b<SIZE) g[b][a]=!g[b][a]; }); }
function start(){ g=Array.from({length:SIZE},()=>Array(SIZE).fill(false)); for(let i=0;i<PRESSES;i++) toggle(randInt(0,SIZE-1),randInt(0,SIZE-1)); if(g.every(r=>r.every(v=>!v))) return start(); moves=0; state='play'; newRound(); }
start();
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  const x=Math.floor((mx-OX)/S), y=Math.floor((my-OY)/S); if(x<0||y<0||x>=SIZE||y>=SIZE) return;
  toggle(x,y); moves++; beep(g[y][x]?660:330,0.03);
  if(g.every(r=>r.every(v=>!v))){ state='won'; beep(990,0.4,'triangle'); gameOver(Math.max(10, 500 - moves*10), 'All lights off in '+moves+' moves!'); }
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function update(){
  clear('#111827');
  text('Moves '+moves, 10, 20, 14); text('Turn every light OFF', W/2, 20, 14, '#fde68a', 'center');
  g.forEach((r,y)=>r.forEach((v,x)=>rect(OX+x*S+3, OY+y*S+3, S-6, S-6, v ? '#facc15' : '#374151')));
  if(state==='won') overlay('LIGHTS OUT! 💡', moves+' moves — tap to play again', '#86efac');
}`,
});
GV(
  'lights',
  'lights',
  'Lights Out',
  '💡',
  'Puzzle',
  'Clicking a light flips it and its four neighbours. Turn every light off.',
);
GV('lights', 'lights-7', 'Lights Out 7×7', '🔦', 'Puzzle', 'A bigger, harder grid.', {
  SIZE: 7,
  PRESSES: 14,
});

GK('reversi', {
  defaults: { SKILL: ['smart', 'smart or greedy'] },
  body: `
const NO_PAD = true;
const N=8, S=37, OX=W/2-N*S/2-60, OY=(H-N*S)/2;
let b, turn, state, think=0, last=null;
const DIRS=[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
const WEIGHT=[[100,-20,10,5,5,10,-20,100],[-20,-50,-2,-2,-2,-2,-50,-20],[10,-2,1,1,1,1,-2,10],[5,-2,1,0,0,1,-2,5],[5,-2,1,0,0,1,-2,5],[10,-2,1,1,1,1,-2,10],[-20,-50,-2,-2,-2,-2,-50,-20],[100,-20,10,5,5,10,-20,100]];
function start(){ b=Array.from({length:N},()=>Array(N).fill(0)); b[3][3]=b[4][4]=2; b[3][4]=b[4][3]=1; turn=1; state='play'; last=null; newRound(); }
start();
function flips(B,x,y,p){ if(B[y][x]) return []; const out=[]; for(const [dx,dy] of DIRS){ const line=[]; let cx=x+dx, cy=y+dy; while(cx>=0&&cy>=0&&cx<N&&cy<N&&B[cy][cx]===3-p){ line.push([cx,cy]); cx+=dx; cy+=dy; } if(line.length && cx>=0&&cy>=0&&cx<N&&cy<N && B[cy][cx]===p) out.push(...line); } return out; }
function movesFor(p){ const m=[]; for(let y=0;y<N;y++) for(let x=0;x<N;x++){ const f=flips(b,x,y,p); if(f.length) m.push({x,y,f}); } return m; }
function place(m,p){ b[m.y][m.x]=p; m.f.forEach(([x,y])=>b[y][x]=p); last=m; beep(p===1?500:350,0.04); }
const count = p => b.flat().filter(v=>v===p).length;
function nextTurn(){
  const o=3-turn;
  if(movesFor(o).length){ turn=o; }
  else if(!movesFor(turn).length){ state='over'; const you=count(1), cpu=count(2); gameOver(you*5+(you>cpu?100:0), you>cpu?'You win '+you+'–'+cpu+'!':you<cpu?'Computer wins '+cpu+'–'+you+'.':'Draw!'); return; }
  else log(turn===1?'Computer has no move — your turn again.':'You have no move — computer plays again.');
  if(turn===2) think=0.45;
}
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  if(turn!==1) return;
  const x=Math.floor((mx-OX)/S), y=Math.floor((my-OY)/S); if(x<0||y<0||x>=N||y>=N) return;
  const f=flips(b,x,y,1); if(!f.length) return;
  place({x,y,f},1); nextTurn();
}
function onKey(k){ if(state!=='play' && (k===' '||k==='Enter')) start(); }
function update(dt){
  if(think>0){ think-=dt; if(think<=0 && state==='play' && turn===2){ const ms=movesFor(2); if(ms.length){ let best=ms[0], bs=-1e9; ms.forEach(m=>{ const s = SKILL==='greedy' ? m.f.length : WEIGHT[m.y][m.x]*3 + m.f.length; if(s>bs){ bs=s; best=m; } }); place(best,2); } nextTurn(); } }
  clear('#14532d');
  rect(OX-4,OY-4,N*S+8,N*S+8,'#052e16');
  const hints = turn===1 && state==='play' ? movesFor(1) : [];
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    rect(OX+x*S+1,OY+y*S+1,S-2,S-2,'#16a34a');
    if(b[y][x]) circle(OX+x*S+S/2,OY+y*S+S/2,S/2-4,b[y][x]===1?'#111827':'#f8fafc');
  }
  hints.forEach(m=>circle(OX+m.x*S+S/2,OY+m.y*S+S/2,4,'rgba(255,255,255,.45)'));
  if(last) { ctx.strokeStyle='#facc15'; ctx.lineWidth=2; ctx.strokeRect(OX+last.x*S+2,OY+last.y*S+2,S-4,S-4); }
  const px=OX+N*S+24;
  circle(px+8,OY+30,9,'#111827'); text('You '+count(1), px+24, OY+35, 15);
  circle(px+8,OY+64,9,'#f8fafc'); text('CPU '+count(2), px+24, OY+69, 15);
  text(state==='play' ? (turn===1?'Your move':'Thinking…') : 'Tap to play again', px, OY+110, 13, '#bbf7d0');
  text('Dots show', px, OY+140, 11, '#86efac'); text('legal moves', px, OY+154, 11, '#86efac');
}`,
});
GV(
  'reversi',
  'reversi',
  'Reversi (Othello)',
  '⚫',
  'Board & Cards',
  "Trap the computer's discs between yours to flip them. Whoever has more discs at the end wins. Corners are powerful!",
);

GK('sokoban', {
  defaults: {
    LEVELS: [
      [
        ['#######', '#     #', '# $ . #', '#  @  #', '#######'],
        ['########', '#  .   #', '# $ #  #', '# @ $ .#', '########'],
        ['#######', '#.  $ #', '# ## @#', '#. $  #', '#  $ .#', '#######'],
        ['########', '#  ..  #', '# $$   #', '#  @ ###', '#   ##', '#####'],
      ],
      'levels: # wall, $ box, . goal, @ you, * box on goal',
    ],
  },
  body: `
let lv, map, px, py, moves, history, state;
function load(i){ map = LEVELS[i].map(r=>r.split('')); map.forEach((r,y)=>r.forEach((c,x)=>{ if(c==='@'||c==='+'){ px=x; py=y; r[x] = c==='+' ? '.' : ' '; } })); moves=0; history=[]; }
function start(){ lv=0; state='play'; load(0); newRound(); }
start();
const cell = (x,y) => (map[y]||[])[x] || '#';
const isBox = c => c==='$' || c==='*';
function goals(){ return map.flat().filter(c=>c==='.'||c==='*').length; }
function done(){ return !map.flat().includes('$'); }
function step(dx,dy){
  if(state!=='play') return;
  const nx=px+dx, ny=py+dy, c=cell(nx,ny);
  if(c==='#') return;
  if(isBox(c)){ const bx=nx+dx, by=ny+dy, b=cell(bx,by); if(b==='#'||isBox(b)) return;
    history.push(JSON.stringify([map,px,py]));
    map[by][bx] = b==='.' ? '*' : '$'; map[ny][nx] = c==='*' ? '.' : ' '; beep(260,0.04); }
  else history.push(JSON.stringify([map,px,py]));
  px=nx; py=ny; moves++;
  if(done()){ beep(990,0.3,'triangle'); lv++; if(lv>=LEVELS.length){ state='won'; gameOver(lv*200, 'You solved every level!'); } else { log('Level '+(lv+1)); load(lv); } }
}
function undo(){ if(!history.length) return; const h=JSON.parse(history.pop()); map=h[0]; px=h[1]; py=h[2]; moves--; }
function onKey(k){
  if(state!=='play'){ if(isStart(k)) start(); return; }
  if(k==='ArrowLeft') step(-1,0); if(k==='ArrowRight') step(1,0); if(k==='ArrowUp') step(0,-1); if(k==='ArrowDown') step(0,1);
  if(k==='z'||k==='u'||k==='Backspace') undo(); if(k==='r') load(lv);
  if(k==='tap'){ const T=size(); const ox=(W-maxW()*T)/2, oy=30; const dx=mouseX-(ox+px*T+T/2), dy=mouseY-(oy+py*T+T/2); if(Math.abs(dx)>Math.abs(dy)) step(Math.sign(dx),0); else step(0,Math.sign(dy)); }
}
const maxW = () => Math.max(...map.map(r=>r.length));
const size = () => Math.floor(Math.min((W-20)/maxW(), (H-50)/map.length));
function update(){
  clear('#292524');
  const T=size(), ox=(W-maxW()*T)/2, oy=30;
  map.forEach((r,y)=>r.forEach((c,x)=>{
    const X=ox+x*T, Y=oy+y*T;
    if(c==='#') rect(X,Y,T,T,'#78716c');
    else { rect(X,Y,T,T,'#44403c'); if(c==='.'||c==='*') circle(X+T/2,Y+T/2,T/6,'#f87171'); }
    if(isBox(c)){ rect(X+3,Y+3,T-6,T-6, c==='*'?'#22c55e':'#d97706'); ctx.strokeStyle='#0003'; ctx.strokeRect(X+6,Y+6,T-12,T-12); }
  }));
  circle(ox+px*T+T/2, oy+py*T+T/2, T/2-4, '#38bdf8');
  text('Level '+(lv+1)+'/'+LEVELS.length+'   Moves '+moves, 10, 20, 14);
  text('Arrows move · Z undo · R restart', W-10, 20, 12, '#a8a29e', 'right');
  if(state==='won') overlay('ALL BOXES HOME! 📦','Press SPACE to play again','#86efac');
}`,
});
GV(
  'sokoban',
  'sokoban',
  'Box Pusher',
  '📦',
  'Puzzle',
  'Push every box onto a red goal. You can only push, never pull — plan ahead! Arrow keys (or tap beside you), Z to undo, R to restart the level.',
);

GK('hangman', {
  defaults: {
    WORDS: [
      [
        'TIGER',
        'ELEPHANT',
        'GIRAFFE',
        'DOLPHIN',
        'PENGUIN',
        'KANGAROO',
        'CROCODILE',
        'BUTTERFLY',
        'CHEETAH',
        'OCTOPUS',
        'RHINOCEROS',
        'SQUIRREL',
        'FLAMINGO',
        'TORTOISE',
        'PEACOCK',
      ],
      'words to guess',
    ],
    TOPIC: ['Animals', 'shown as the hint'],
    LIVES: [7, 'wrong guesses allowed'],
  },
  body: `
const NO_PAD = true, TYPING = true;
let word, guessed, wrong, state, wins=0, streak=0;
const ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');
function start(){ word = pick(WORDS).toUpperCase(); guessed = new Set(); wrong = 0; state='play'; newRound(); }
start();
function guess(ch){
  if(state!=='play' || guessed.has(ch) || !ABC.includes(ch)) return;
  guessed.add(ch);
  if(!word.includes(ch)){ wrong++; beep(180,0.12,'sawtooth'); if(wrong>=LIVES){ state='lost'; streak=0; gameOver(wins*100, 'The word was '+word); } }
  else { beep(700,0.05,'triangle'); if(word.split('').every(c=>!ABC.includes(c)||guessed.has(c))){ state='won'; wins++; streak++; beep(990,0.3,'triangle'); gameOver(wins*100, 'You got it: '+word); } }
}
function onKey(k){ if(state!=='play'){ if(k===' '||k==='Enter') start(); return; } guess(k.toUpperCase()); }
function onClick(mx,my){ if(state!=='play'){ start(); return; } ABC.forEach((c,i)=>{ const x=24+(i%13)*33, y=234+Math.floor(i/13)*38; if(mx>x&&mx<x+28&&my>y&&my<y+30) guess(c); }); }
function update(){
  clear('#f8fafc');
  text('Topic: '+TOPIC, 12, 22, 14, '#475569'); text('Wins '+wins+'  ·  Streak '+streak, W-12, 22, 14, '#475569', 'right');
  ctx.strokeStyle='#334155'; ctx.lineWidth=3;
  const parts=[()=>{ctx.moveTo(40,200);ctx.lineTo(140,200);},()=>{ctx.moveTo(70,200);ctx.lineTo(70,50);},()=>{ctx.moveTo(70,50);ctx.lineTo(130,50);},()=>{ctx.moveTo(130,50);ctx.lineTo(130,70);},
    ()=>{ctx.moveTo(142,82);ctx.arc(130,82,12,0,Math.PI*2);},()=>{ctx.moveTo(130,94);ctx.lineTo(130,140);},()=>{ctx.moveTo(130,105);ctx.lineTo(112,125);ctx.moveTo(130,105);ctx.lineTo(148,125);ctx.moveTo(130,140);ctx.lineTo(115,170);ctx.moveTo(130,140);ctx.lineTo(145,170);}];
  const shown = Math.ceil(wrong/LIVES*parts.length);
  ctx.beginPath(); parts.slice(0, state==='lost'?parts.length:shown).forEach(f=>f()); ctx.stroke();
  const letters = word.split('').map(c=>!ABC.includes(c)||guessed.has(c)||state==='lost' ? c : '_').join(' ');
  text(letters, 300, 130, word.length>9?22:28, state==='lost'?'#dc2626':'#0f172a', 'center');
  text('Wrong guesses left: '+(LIVES-wrong), 300, 170, 14, '#64748b', 'center');
  ABC.forEach((c,i)=>{ const x=24+(i%13)*33, y=234+Math.floor(i/13)*38, used=guessed.has(c);
    rect(x,y,28,30, used ? (word.includes(c)?'#bbf7d0':'#fecaca') : '#e2e8f0'); text(c, x+14, y+21, 15, used?'#94a3b8':'#0f172a', 'center'); });
  if(state==='won') text('🎉 Correct! Press SPACE or tap for the next word', W/2, 214, 14, '#16a34a', 'center');
  if(state==='lost') text('The word was '+word+' — press SPACE or tap to try another', W/2, 214, 14, '#dc2626', 'center');
}`,
});
GV(
  'hangman',
  'hangman-animals',
  'Hangman: Animals',
  '🐘',
  'Learning',
  'Guess the animal one letter at a time. Type letters or click them.',
);
GV(
  'hangman',
  'hangman-countries',
  'Hangman: Countries',
  '🌍',
  'Learning',
  'Guess countries from around the world.',
  {
    TOPIC: 'Countries',
    WORDS: [
      'BANGLADESH',
      'JAPAN',
      'BRAZIL',
      'CANADA',
      'EGYPT',
      'NEPAL',
      'KENYA',
      'MEXICO',
      'FRANCE',
      'GERMANY',
      'AUSTRALIA',
      'INDONESIA',
      'ARGENTINA',
      'PAKISTAN',
      'VIETNAM',
      'MALAYSIA',
      'NIGERIA',
      'SWEDEN',
      'TURKEY',
      'BHUTAN',
    ],
  },
);
GV(
  'hangman',
  'hangman-science',
  'Hangman: Science Words',
  '🔬',
  'Learning',
  'Words from your science lessons.',
  {
    TOPIC: 'Science',
    WORDS: [
      'ATOM',
      'MOLECULE',
      'GRAVITY',
      'ENERGY',
      'PHOTOSYNTHESIS',
      'ELECTRON',
      'VOLCANO',
      'MAGNET',
      'OXYGEN',
      'GALAXY',
      'BACTERIA',
      'CHROMOSOME',
      'FRICTION',
      'EVAPORATION',
      'NUCLEUS',
      'TELESCOPE',
      'ECOSYSTEM',
      'VELOCITY',
      'PROTEIN',
      'HYDROGEN',
    ],
  },
);

GK('wordguess', {
  defaults: {
    LENGTH: [5, 'letters per word'],
    TRIES: [6, 'guesses allowed'],
    WORDS: [
      [
        'APPLE',
        'BRAIN',
        'CHAIR',
        'DREAM',
        'EARTH',
        'FLAME',
        'GRAPE',
        'HEART',
        'LIGHT',
        'MONEY',
        'NIGHT',
        'OCEAN',
        'PLANT',
        'QUEEN',
        'RIVER',
        'SMILE',
        'TIGER',
        'WATER',
        'YOUTH',
        'ZEBRA',
        'BREAD',
        'CLOUD',
        'DANCE',
        'FIELD',
        'GHOST',
        'HOUSE',
        'JUICE',
        'KNIFE',
        'LEMON',
        'MUSIC',
        'NURSE',
        'PIANO',
        'ROBOT',
        'SPACE',
        'TRAIN',
        'VOICE',
        'WORLD',
        'STONE',
        'SHARK',
        'MANGO',
        'STORM',
        'BEACH',
        'CLOCK',
        'EAGLE',
        'HONEY',
        'LASER',
        'MAGIC',
        'PAPER',
        'SUGAR',
        'TABLE',
      ],
      'possible secret words',
    ],
  },
  body: `
const NO_PAD = true, TYPING = true;
let secret, rows, cur, state, used, wins=0;
const KB = ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM'];
function start(){ secret = pick(WORDS).toUpperCase(); rows=[]; cur=''; state='play'; used={}; newRound(); }
start();
function mark(g){ const res=Array(LENGTH).fill('b'), left=secret.split('');
  g.split('').forEach((c,i)=>{ if(c===secret[i]){ res[i]='g'; left[i]=null; } });
  g.split('').forEach((c,i)=>{ if(res[i]==='g') return; const k=left.indexOf(c); if(k>=0){ res[i]='y'; left[k]=null; } });
  return res; }
function submit(){
  if(cur.length!==LENGTH){ beep(150,0.08); log('Type '+LENGTH+' letters first.'); return; }
  const m = mark(cur); rows.push({g:cur,m});
  cur.split('').forEach((c,i)=>{ const r={g:3,y:2,b:1}[m[i]]; used[c]=Math.max(used[c]||0,r); });
  if(cur===secret){ state='won'; wins++; beep(990,0.3,'triangle'); gameOver(wins*100+(TRIES-rows.length)*20, 'Solved in '+rows.length+' guesses!'); }
  else if(rows.length>=TRIES){ state='lost'; beep(120,0.4,'sawtooth'); gameOver(wins*100, 'The word was '+secret); }
  else beep(500,0.04);
  cur='';
}
function type(k){
  if(state!=='play'){ if(k==='Enter'||k===' ') start(); return; }
  if(k==='Enter') submit(); else if(k==='Backspace') cur=cur.slice(0,-1);
  else if(/^[a-zA-Z]$/.test(k) && cur.length<LENGTH) cur += k.toUpperCase();
}
function onKey(k){ type(k); }
const S = 30, OX = W/2 - LENGTH*(S+4)/2;
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  KB.forEach((row,ri)=>row.split('').forEach((c,i)=>{ const x=W/2-row.length*17+i*34, y=226+ri*31; if(mx>x&&mx<x+31&&my>y&&my<y+28) type(c); }));
  if(my>226+62 && my<226+90){ if(mx<W/2-120) type('Enter'); if(mx>W/2+120) type('Backspace'); }
}
const COLR = {g:'#22c55e',y:'#eab308',b:'#475569'};
function update(){
  clear('#0f172a');
  for(let r=0;r<TRIES;r++) for(let i=0;i<LENGTH;i++){
    const x=OX+i*(S+4), y=8+r*(S+4), row=rows[r], ch = row ? row.g[i] : (r===rows.length ? (cur[i]||'') : '');
    rect(x,y,S,S, row ? COLR[row.m[i]] : '#1e293b'); if(!row){ ctx.strokeStyle='#334155'; ctx.strokeRect(x+0.5,y+0.5,S-1,S-1); }
    if(ch) text(ch, x+S/2, y+S*0.7, 18, '#fff', 'center');
  }
  KB.forEach((row,ri)=>row.split('').forEach((c,i)=>{ const x=W/2-row.length*17+i*34, y=226+ri*31, u=used[c];
    rect(x,y,31,28, u===3?COLR.g:u===2?COLR.y:u===1?'#1e293b':'#64748b'); text(c, x+15.5, y+19, 13, '#fff', 'center'); }));
  rect(W/2-170,290,60,26,'#334155'); text('ENTER',W/2-140,308,11,'#fff','center');
  rect(W/2+110,290,60,26,'#334155'); text('⌫',W/2+140,309,14,'#fff','center');
  if(state==='won') text('🎉 '+secret+'! Press ENTER or tap for a new word', W/2, 224, 13, '#86efac', 'center');
  if(state==='lost') text('The word was '+secret+' — press ENTER or tap', W/2, 224, 13, '#fca5a5', 'center');
}`,
});
GV(
  'wordguess',
  'wordguess',
  'Word Guess',
  '🟩',
  'Learning',
  'Guess the secret 5-letter word in 6 tries. Green = right letter, right place. Yellow = in the word, wrong place. Type, then press Enter.',
);
GV(
  'wordguess',
  'wordguess-4',
  'Word Guess: 4 Letters',
  '🟨',
  'Learning',
  'A quicker version with 4-letter words.',
  {
    LENGTH: 4,
    WORDS: [
      'BOOK',
      'TREE',
      'FISH',
      'STAR',
      'MOON',
      'RAIN',
      'SHIP',
      'BIRD',
      'CAKE',
      'GOLD',
      'KITE',
      'LAMP',
      'MILK',
      'NEST',
      'RICE',
      'SAND',
      'TIME',
      'WIND',
      'YEAR',
      'ZERO',
      'FROG',
      'DOOR',
      'HAND',
      'LION',
      'ROAD',
      'SNOW',
      'WOLF',
      'LEAF',
      'SALT',
      'WAVE',
    ],
  },
);

GK('sudoku', {
  defaults: { BLANKS: [40, 'empty squares (more = harder)'] },
  body: `
const NO_PAD = true;
const S = 32, OX = 40, OY = (H-9*S)/2;
let sol, grid, fixed, sel, state, mistakes, time;
function solveFill(g){
  for(let i=0;i<81;i++) if(!g[i]){
    for(const n of shuffle([1,2,3,4,5,6,7,8,9])) if(ok(g,i,n)){ g[i]=n; if(solveFill(g)) return true; g[i]=0; }
    return false;
  }
  return true;
}
function ok(g,i,n){ const r=Math.floor(i/9), c=i%9, br=r-r%3, bc=c-c%3;
  for(let k=0;k<9;k++){ if(g[r*9+k]===n || g[k*9+c]===n) return false; const rr=br+Math.floor(k/3), cc=bc+k%3; if(g[rr*9+cc]===n) return false; } return true; }
function start(){ sol=Array(81).fill(0); solveFill(sol); grid=sol.slice(); shuffle([...Array(81).keys()]).slice(0,BLANKS).forEach(i=>grid[i]=0); fixed=grid.map(v=>v>0); sel=grid.indexOf(0); state='play'; mistakes=0; time=0; newRound(); }
start();
function put(n){
  if(state!=='play' || sel<0 || fixed[sel]) return;
  grid[sel]=n;
  if(n && n!==sol[sel]){ mistakes++; beep(160,0.1,'sawtooth'); } else if(n) beep(620,0.03);
  if(grid.every((v,i)=>v===sol[i])){ state='won'; beep(990,0.4,'triangle'); gameOver(Math.max(50, BLANKS*20 - mistakes*25 - Math.floor(time/2)), 'Solved in '+Math.floor(time)+' seconds!'); }
}
function onKey(k){
  if(state!=='play'){ if(k===' '||k==='Enter') start(); return; }
  if(k>='1'&&k<='9') put(+k); if(k==='0'||k==='Backspace'||k==='Delete') put(0);
  const r=Math.floor(sel/9), c=sel%9;
  if(k==='ArrowLeft') sel=r*9+(c+8)%9; if(k==='ArrowRight') sel=r*9+(c+1)%9; if(k==='ArrowUp') sel=((r+8)%9)*9+c; if(k==='ArrowDown') sel=((r+1)%9)*9+c;
}
function onClick(mx,my){
  if(state!=='play'){ start(); return; }
  const c=Math.floor((mx-OX)/S), r=Math.floor((my-OY)/S);
  if(c>=0&&c<9&&r>=0&&r<9){ sel=r*9+c; return; }
  for(let n=1;n<=9;n++){ const x=OX+9*S+30+((n-1)%3)*44, y=OY+40+Math.floor((n-1)/3)*44; if(mx>x&&mx<x+40&&my>y&&my<y+40) put(n); }
  const ex=OX+9*S+30, ey=OY+40+3*44; if(mx>ex&&mx<ex+128&&my>ey&&my<ey+32) put(0);
}
function update(dt){
  if(state==='play') time+=dt;
  clear('#f8fafc');
  const sr = sel>=0 ? Math.floor(sel/9) : -1, sc = sel%9, sv = grid[sel];
  for(let i=0;i<81;i++){
    const r=Math.floor(i/9), c=i%9, x=OX+c*S, y=OY+r*S;
    let bg = '#fff';
    if(r===sr || c===sc || (Math.floor(r/3)===Math.floor(sr/3) && Math.floor(c/3)===Math.floor(sc/3))) bg='#eef2ff';
    if(sv && grid[i]===sv) bg='#c7d2fe'; if(i===sel) bg='#a5b4fc';
    rect(x,y,S,S,bg);
    if(grid[i]) text(grid[i], x+S/2, y+S*0.72, 19, fixed[i] ? '#0f172a' : (grid[i]===sol[i] ? '#2563eb' : '#dc2626'), 'center');
  }
  ctx.strokeStyle='#cbd5e1'; ctx.lineWidth=1; for(let k=0;k<=9;k++){ ctx.beginPath(); ctx.moveTo(OX+k*S,OY); ctx.lineTo(OX+k*S,OY+9*S); ctx.moveTo(OX,OY+k*S); ctx.lineTo(OX+9*S,OY+k*S); ctx.stroke(); }
  ctx.strokeStyle='#0f172a'; ctx.lineWidth=2; for(let k=0;k<=9;k+=3){ ctx.beginPath(); ctx.moveTo(OX+k*S,OY); ctx.lineTo(OX+k*S,OY+9*S); ctx.moveTo(OX,OY+k*S); ctx.lineTo(OX+9*S,OY+k*S); ctx.stroke(); }
  const px=OX+9*S+30;
  text('⏱ '+Math.floor(time)+'s   ❌ '+mistakes, px, OY+20, 14, '#334155');
  for(let n=1;n<=9;n++){ const x=px+((n-1)%3)*44, y=OY+40+Math.floor((n-1)/3)*44; rect(x,y,40,40,'#e0e7ff'); text(n,x+20,y+27,18,'#3730a3','center'); }
  rect(px,OY+40+132,128,32,'#fee2e2'); text('Erase', px+64, OY+40+153, 14, '#991b1b', 'center');
  if(state==='won') overlay('SOLVED! 🧠','Tap to play a new puzzle','#16a34a');
}`,
});
GV(
  'sudoku',
  'sudoku-easy',
  'Sudoku Easy',
  '🔢',
  'Puzzle',
  'Fill the grid so every row, column and 3×3 box has 1–9 exactly once. Click a square, then a number (or type it). Wrong numbers turn red.',
  { BLANKS: 36 },
);
GV(
  'sudoku',
  'sudoku-hard',
  'Sudoku Hard',
  '🧠',
  'Puzzle',
  'More empty squares — a real logic workout.',
  { BLANKS: 54 },
);
