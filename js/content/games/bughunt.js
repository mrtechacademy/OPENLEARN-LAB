/* ==================== GAME LAB — 🐞 BUG HUNT: broken games to fix (Game Development practice) ====================
   Each game below has deliberate bugs, like the ones real game developers meet every day.
   Every bug has: what you SEE when playing (the symptom), two hints, and the solution.
   "Check my fixes" looks at your code: a bug counts as fixed when its broken code is gone (or the fix is there). */

GK('bughunt', { defaults: {}, body: '' });
GK('bughunt3d', { three: true, defaults: {}, body: '' });
function BH(id, n, e, d, code, bugs, is3D) {
  GAMES.push({
    id,
    n,
    e,
    cat: 'Fix the Bugs',
    d,
    kind: is3D ? 'bughunt3d' : 'bughunt',
    cfg: {},
    code: code.trim() + '\n',
    bugs,
  });
}

BH(
  'bug-flappy',
  'Bug Hunt: Broken Bird',
  '🐦',
  'A Flappy-style game with 3 bugs. Play it, read the bug list and fix the code!',
  `
// 🐞 BUG HUNT — this Flappy-style game has 3 bugs. Play it, read the bug list, then fix the code.
const GRAVITY = -900;   // how fast the bird falls
const FLAP = -300;      // jump strength
const GAP = 110;        // space between the pipes
let bird={x:90,y:H/2,vy:0,w:24,h:20}, pipes=[], score=0, state='ready', timer=0;
function onKey(k){
  if(k===' '||k==='tap'||k==='ArrowUp'){
    if(state==='over'){ bird.y=H/2; bird.vy=0; pipes=[]; score=0; state='ready'; newRound(); return; }
    state='play'; bird.vy=FLAP;
  }
}
function update(dt){
  if(state==='play'){
    bird.vy += GRAVITY*dt; bird.y += bird.vy*dt;
    timer += dt; if(timer>1.5){ timer=0; pipes.push({x:W, top:rand(30,H-GAP-30), passed:false}); }
    pipes.forEach(p=>{
      p.x -= 140*dt;
      if(!p.passed && p.x+52 < bird.x){ p.passed=true; }
      if(hit(bird,{x:p.x,y:0,w:52,h:p.top}) || hit(bird,{x:p.x,y:p.top+GAP+GAP,w:52,h:H})) state='over';
    });
    if(bird.y>H || bird.y<0) state='over';
    if(state==='over') gameOver(score);
  }
  clear('#38bdf8');
  pipes.forEach(p=>{ rect(p.x,0,52,p.top,'#22c55e'); rect(p.x,p.top+GAP,52,H,'#22c55e'); });
  rect(bird.x,bird.y,bird.w,bird.h,'#facc15');
  text(score, W/2, 46, 34, '#fff', 'center');
  if(state==='ready') text('Press SPACE or tap to flap', W/2, H/2+60, 16, '#fff', 'center');
  if(state==='over') overlay('GAME OVER','Flap to try again');
}`,
  [
    {
      t: 'The bird falls UP',
      s: 'As soon as you start, the bird shoots up into the sky instead of falling down.',
      h: [
        'Which setting controls falling?',
        'On a canvas, y gets BIGGER as you go DOWN the screen. Should gravity be negative or positive?',
      ],
      bad: 'GRAVITY\\s*=\\s*-',
      fix: 'Change GRAVITY = -900 to GRAVITY = 900. Positive gravity pulls the bird down the screen.',
    },
    {
      t: 'The score never goes up',
      s: 'You fly past pipes but the big number stays at 0.',
      h: [
        'Find the line that notices you have passed a pipe.',
        'It marks the pipe as passed… but does it add to score?',
      ],
      bad: 'p\\.passed\\s*=\\s*true\\s*;?\\s*\\}',
      fix: 'In the "passed" line, add score++ : if(!p.passed && p.x+52 < bird.x){ p.passed=true; score++; }',
    },
    {
      t: 'You can fly through the bottom pipes',
      s: 'Hitting the lower green pipe does nothing — you only crash on the top pipe.',
      h: [
        'Compare where the bottom pipe is DRAWN with where it is CHECKED for a hit.',
        'The drawing uses p.top+GAP. What does the hit check use?',
      ],
      bad: 'GAP\\s*\\+\\s*GAP',
      fix: 'The hit box should start at p.top+GAP, the same place the pipe is drawn — remove the extra +GAP.',
    },
  ],
);

BH(
  'bug-snake',
  'Bug Hunt: Slippery Snake',
  '🐍',
  'A Snake game with 3 bugs: lost apples, a self-eating snake and a snake that never grows.',
  `
// 🐞 BUG HUNT — this Snake game has 3 bugs.
const CELL = 16, SPEED = 8;
const COLS = W/CELL, ROWS = H/CELL;
let snake=[{x:5,y:10},{x:4,y:10},{x:3,y:10}], dir={x:1,y:0}, food, score=0, dead=false, acc=0;
function spawn(){ return {x:randInt(0,W), y:randInt(0,H)}; }
food = spawn();
function onKey(k){
  if(dead){ if(isStart(k)){ snake=[{x:5,y:10},{x:4,y:10},{x:3,y:10}]; dir={x:1,y:0}; score=0; dead=false; newRound(); } return; }
  if(k==='ArrowUp') dir={x:0,y:-1};
  if(k==='ArrowDown') dir={x:0,y:1};
  if(k==='ArrowLeft') dir={x:-1,y:0};
  if(k==='ArrowRight') dir={x:1,y:0};
}
function step(){
  const h={x:snake[0].x+dir.x, y:snake[0].y+dir.y};
  if(h.x<0||h.y<0||h.x>=COLS||h.y>=ROWS||snake.some(s=>s.x===h.x&&s.y===h.y)){ dead=true; gameOver(score); return; }
  snake.unshift(h);
  const eat = h.x===food.x && h.y===food.y;
  if(eat){ score++; food=spawn(); }
  snake.pop();
}
function update(dt){
  if(!dead){ acc+=dt; while(acc>1/SPEED){ acc-=1/SPEED; step(); if(dead) break; } }
  clear('#0b1220');
  rect(food.x*CELL,food.y*CELL,CELL-2,CELL-2,'#ef4444');
  snake.forEach(s=>rect(s.x*CELL,s.y*CELL,CELL-2,CELL-2,'#22c55e'));
  text('Score '+score,8,16,13);
  if(dead) overlay('GAME OVER','Press SPACE to restart');
}`,
  [
    {
      t: 'Apples appear off the screen',
      s: 'After the first apple, new apples are often invisible — they are outside the play area.',
      h: [
        'Look at spawn().',
        'The grid has COLS columns and ROWS rows, but spawn() picks a number up to W and H (pixels).',
      ],
      bad: 'randInt\\(0,\\s*(W|H)\\)',
      fix: 'Use grid sizes: return {x:randInt(0,COLS-1), y:randInt(0,ROWS-1)};',
    },
    {
      t: 'The snake can turn back into itself',
      s: 'Moving right and pressing ← makes the snake crash into its own body instantly.',
      h: [
        'Look at onKey: every arrow changes dir with no check.',
        'Only allow turning LEFT if you are not moving RIGHT (dir.x===0).',
      ],
      bad: "k==='Arrow(Up|Down|Left|Right)'\\)\\s*dir\\s*=",
      fix: "Add a check to each line, e.g. if(k==='ArrowLeft' && dir.x===0) dir={x:-1,y:0}; (use dir.y===0 for up and down).",
    },
    {
      t: 'The snake never grows',
      s: 'You eat apples and the score goes up, but the snake stays the same length.',
      h: [
        'Look at the end of step().',
        'The tail is removed with snake.pop() every time — even when you have just eaten.',
      ],
      bad: '\\}\\s*\\n?\\s*snake\\.pop\\(\\)',
      fix: 'Only remove the tail when you did NOT eat: if(eat){ score++; food=spawn(); } else snake.pop();',
    },
  ],
);

BH(
  'bug-breakout',
  'Bug Hunt: Leaky Breakout',
  '🧱',
  'A Breakout game where the paddle leaks, bricks are unbreakable and lives vanish twice as fast.',
  `
// 🐞 BUG HUNT — this Breakout game has 3 bugs.
let paddle={x:W/2-40,y:H-20,w:80,h:10}, ball={x:W/2,y:H-60,vx:150,vy:-220,r:5}, bricks=[], lives=3, score=0, over=false;
for(let r=0;r<4;r++) for(let c=0;c<8;c++) bricks.push({x:20+c*56,y:30+r*20,w:50,h:14,dead:false});
function onKey(k){ if(over && isStart(k)){ location.reload(); } }
function update(dt){
  if(keys.ArrowLeft) mouseX-=400*dt; if(keys.ArrowRight) mouseX+=400*dt;
  paddle.x = clamp(mouseX-paddle.w/2, 0, W-paddle.w);
  if(!over){
    ball.x+=ball.vx*dt; ball.y+=ball.vy*dt;
    if(ball.x<0||ball.x>W) ball.vx*=-1;
    if(ball.y<0) ball.vy*=-1;
    const bb={x:ball.x-5,y:ball.y-5,w:10,h:10};
    if(hit(bb,paddle)) ball.vy = Math.abs(ball.vy);
    bricks.forEach(b=>{ if(!b.dead && hit(bb,b)){ ball.vy*=-1; score+=10; } });
    if(ball.y>H){ lives--; lives--; ball.x=W/2; ball.y=H-60; ball.vy=-220; if(lives<=0){ over=true; gameOver(score); } }
  }
  clear('#020617');
  bricks.forEach(b=>{ if(!b.dead) rect(b.x,b.y,b.w,b.h,'#f97316'); });
  rect(paddle.x,paddle.y,paddle.w,paddle.h,'#e2e8f0'); circle(ball.x,ball.y,ball.r,'#fde047');
  text('Score '+score,10,20,14); text('Lives '+lives,W-10,20,14,'#fca5a5','right');
  if(over) overlay('GAME OVER','Score '+score);
}`,
  [
    {
      t: 'The ball goes straight through the paddle',
      s: 'The ball touches the paddle but keeps falling.',
      h: [
        'Find the paddle hit line.',
        'Math.abs() makes a number positive — and positive vy means moving DOWN.',
      ],
      bad: 'ball\\.vy\\s*=\\s*Math\\.abs\\(ball\\.vy\\)',
      fix: 'Bounce upwards with a negative speed: if(hit(bb,paddle)) ball.vy = -Math.abs(ball.vy);',
    },
    {
      t: 'Bricks never break',
      s: 'The ball bounces off bricks and you get points, but the bricks never disappear.',
      h: [
        'Look at the bricks.forEach line.',
        'Each brick has a dead flag. Is it ever set to true?',
      ],
      ok: 'b\\.dead\\s*=\\s*true',
      fix: 'Mark the brick as broken: if(!b.dead && hit(bb,b)){ b.dead=true; ball.vy*=-1; score+=10; }',
    },
    {
      t: 'You lose two lives at once',
      s: 'Missing the ball once takes away 2 lives.',
      h: ['Find what happens when ball.y > H.', 'Count how many times lives goes down.'],
      bad: 'lives--\\s*;\\s*lives--',
      fix: 'Remove the second lives-- so each miss costs one life.',
    },
  ],
);

BH(
  'bug-platform',
  'Bug Hunt: Bouncy Platformer',
  '🏃',
  'A platformer where you can fly forever, fall through floors and run off the screen.',
  `
// 🐞 BUG HUNT — this platformer has 3 bugs.
const GRAVITY = 1500, JUMP = -560, RUN = 200;
const PLATFORMS = [{x:0,y:300,w:480,h:20},{x:80,y:240,w:90,h:12},{x:220,y:190,w:90,h:12},{x:350,y:140,w:100,h:12}];
let p={x:20,y:250,w:20,h:26,vy:0,ground:false};
function onKey(k){ if(k===' '||k==='ArrowUp') p.vy=JUMP; }
function update(dt){
  p.x += ((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*RUN*dt;
  p.vy += GRAVITY*dt; p.y += p.vy*dt; p.ground=false;
  PLATFORMS.forEach(pl=>{ if(hit(p,pl) && p.vy<0 && p.y+p.h-p.vy*dt<=pl.y+2){ p.y=pl.y-p.h; p.vy=0; p.ground=true; } });
  if(p.y>H){ p.x=20; p.y=250; p.vy=0; }
  clear('#7dd3fc');
  PLATFORMS.forEach(pl=>rect(pl.x,pl.y,pl.w,pl.h,'#78716c'));
  rect(p.x,p.y,p.w,p.h,'#2563eb');
  text('Climb to the top platform!',10,20,14,'#0f172a');
}`,
  [
    {
      t: 'You can jump forever in the air',
      s: 'Pressing jump again and again lets you fly to the top of the screen.',
      h: [
        'Look at onKey.',
        'A real jump should only happen when you are standing on something (p.ground).',
      ],
      bad: "'ArrowUp'\\)\\s*p\\.vy\\s*=\\s*JUMP",
      fix: "Only jump from the ground: if((k===' '||k==='ArrowUp') && p.ground) p.vy=JUMP;",
    },
    {
      t: 'You fall through the platforms',
      s: 'The blue player drops straight through every platform, even the floor.',
      h: [
        'Look at the landing check inside PLATFORMS.forEach.',
        'You can only LAND while moving DOWN. Moving down means vy is positive.',
      ],
      bad: 'p\\.vy\\s*<\\s*0\\s*&&',
      fix: 'Change p.vy<0 to p.vy>=0 so landing works while falling.',
    },
    {
      t: 'You can run off the screen',
      s: 'Holding ← or → takes the player off the edge and out of sight.',
      h: [
        'Nothing stops p.x from going below 0 or above W.',
        'The wrapper has a clamp(value, min, max) helper.',
      ],
      ok: 'clamp\\(\\s*p\\.x|p\\.x\\s*=\\s*Math\\.(max|min)|p\\.x\\s*<\\s*0',
      fix: 'After moving, keep the player inside: p.x = clamp(p.x, 0, W-p.w);',
    },
  ],
);

BH(
  'bug-shooter',
  'Bug Hunt: Upside-Down Shooter',
  '🚀',
  'A space shooter whose bullets fall down, rocks flood the screen and game-over never comes.',
  `
// 🐞 BUG HUNT — this space shooter has 3 bugs.
let ship={x:W/2-15,y:H-34,w:30,h:20}, bullets=[], rocks=[], score=0, lives=3, timer=0, cool=0, over=false;
function onKey(k){ if(over && isStart(k)){ bullets=[]; rocks=[]; score=0; lives=3; over=false; newRound(); } }
function update(dt){
  if(!over){
    if(keys.ArrowLeft) ship.x-=300*dt; if(keys.ArrowRight) ship.x+=300*dt; ship.x=clamp(ship.x,0,W-ship.w);
    cool-=dt; if(keys[' '] && cool<=0){ cool=0.2; bullets.push({x:ship.x+13,y:ship.y,w:4,h:10}); }
    timer += dt;
    if(timer > 1){ rocks.push({x:rand(0,W-28),y:-30,w:28,h:28}); }
    bullets.forEach(b=>b.y += 400*dt);
    rocks.forEach(r=>{ r.y+=100*dt; bullets.forEach(b=>{ if(!r.dead&&!b.dead&&hit(r,b)){ r.dead=b.dead=true; score+=10; } }); if(!r.dead && (hit(r,ship)||r.y>H)){ r.dead=true; lives--; } });
    bullets=bullets.filter(b=>!b.dead&&b.y>-10&&b.y<H); rocks=rocks.filter(r=>!r.dead);
    if(lives === '0'){ over=true; gameOver(score); }
  }
  clear('#020617');
  rect(ship.x,ship.y,ship.w,ship.h,'#38bdf8');
  bullets.forEach(b=>rect(b.x,b.y,b.w,b.h,'#fde047')); rocks.forEach(r=>circle(r.x+14,r.y+14,14,'#a8a29e'));
  text('Score '+score,10,20,14); text('Lives '+lives,W-10,20,14,'#fca5a5','right');
  if(over) overlay('GAME OVER','Press SPACE to restart');
}`,
  [
    {
      t: 'Bullets fly DOWN',
      s: 'Your shots fall down off the bottom of the screen instead of flying up at the rocks.',
      h: ['Find where bullets move.', 'Up the screen means y gets SMALLER.'],
      bad: 'b\\.y\\s*\\+=\\s*400',
      fix: 'Use bullets.forEach(b=>b.y -= 400*dt); to move them upwards.',
    },
    {
      t: 'A flood of rocks after one second',
      s: 'After the first second, rocks pour down every frame and fill the screen.',
      h: ['Look at the timer.', 'After a rock spawns, the timer is never started again from 0.'],
      bad: 'if\\(timer\\s*>\\s*1\\)\\s*\\{\\s*rocks\\.push',
      fix: 'Reset the timer when a rock appears: if(timer > 1){ timer=0; rocks.push(...); }',
    },
    {
      t: 'Game over never happens',
      s: 'Lives go down to 0, then -1, -2… and the game keeps going.',
      h: [
        'Look at the game-over check.',
        "lives is a number, but it is being compared with the text '0'.",
      ],
      bad: "lives\\s*===\\s*'0'",
      fix: 'Compare with a number and catch anything below one: if(lives <= 0){ over=true; gameOver(score); }',
    },
  ],
);

BH(
  'bug-pong',
  'Bug Hunt: Backwards Pong',
  '🏓',
  'A Pong game where the computer runs away from the ball, points go to the wrong player and the ball never comes back.',
  `
// 🐞 BUG HUNT — this Pong game has 3 bugs.
const AI = 240, SPEED = 260;
let L={x:16,y:H/2-30,w:10,h:60}, R={x:W-26,y:H/2-30,w:10,h:60}, ball={x:W/2,y:H/2,vx:SPEED,vy:120,r:6}, sl=0, sr=0;
function serve(d){ ball.vx = SPEED*d; ball.vy = rand(-150,150); }
function update(dt){
  if(keys.ArrowUp) L.y-=320*dt; if(keys.ArrowDown) L.y+=320*dt; if(clicked) L.y += (mouseY-L.h/2-L.y)*Math.min(1,dt*12);
  R.y -= clamp(ball.y-R.h/2-R.y, -AI*dt, AI*dt);
  L.y=clamp(L.y,0,H-L.h); R.y=clamp(R.y,0,H-R.h);
  ball.x+=ball.vx*dt; ball.y+=ball.vy*dt;
  if(ball.y<6||ball.y>H-6) ball.vy*=-1;
  const bb={x:ball.x-6,y:ball.y-6,w:12,h:12};
  if(ball.vx<0 && hit(bb,L)) ball.vx*=-1.05; if(ball.vx>0 && hit(bb,R)) ball.vx*=-1.05;
  if(ball.x < -10){ sl++; serve(1); }
  if(ball.x > W+10){ sl++; serve(-1); }
  clear('#0b1220');
  rect(L.x,L.y,L.w,L.h,'#38bdf8'); rect(R.x,R.y,R.w,R.h,'#f472b6'); circle(ball.x,ball.y,ball.r,'#fde047');
  text(sl, W/2-50, 46, 36, '#38bdf8', 'center'); text(sr, W/2+50, 46, 36, '#f472b6', 'center');
}`,
  [
    {
      t: 'The computer paddle runs away from the ball',
      s: 'The pink paddle moves the opposite way to the ball.',
      h: ['Look at the line that moves R.y.', 'It subtracts the movement instead of adding it.'],
      bad: 'R\\.y\\s*-=\\s*clamp',
      fix: 'Use R.y += clamp(...) so the paddle moves towards the ball.',
    },
    {
      t: 'Points go to the wrong player',
      s: 'When the computer scores, YOUR score (the blue number) goes up.',
      h: [
        'Look at the two lines that check ball.x.',
        'If the ball leaves on the LEFT, who scored?',
      ],
      bad: 'x\\s*<\\s*-10\\)\\s*\\{\\s*sl\\+\\+',
      fix: 'When the ball goes past the left edge, the computer scores: if(ball.x < -10){ sr++; serve(1); }',
    },
    {
      t: 'The ball never comes back',
      s: 'After the first point, the ball flies off and disappears.',
      h: ['Look at serve().', 'It sets a new speed, but does it put the ball back in the middle?'],
      ok: 'ball\\.x\\s*=\\s*W\\s*\\/\\s*2',
      fix: 'Reset the position inside serve(): function serve(d){ ball.x=W/2; ball.y=H/2; ball.vx=SPEED*d; ball.vy=rand(-150,150); }',
    },
  ],
);

BH(
  'bug-runner',
  'Bug Hunt: Dino Glitch',
  '🦖',
  'An endless runner where jumping only works in the air, obstacles are impossible and the score runs backwards.',
  `
// 🐞 BUG HUNT — this endless runner has 3 bugs.
const GROUND = H-50, JUMP = -720, GRAV = 2200;
let p={x:60,y:GROUND-36,w:30,h:36,vy:0}, obs=[], t=1, score=0, over=false, speed=300;
function onKey(k){
  if(over){ if(isStart(k)){ obs=[]; score=0; speed=300; over=false; newRound(); } return; }
  if((k===' '||k==='tap'||k==='ArrowUp') && p.y < GROUND-p.h-1) p.vy=JUMP;
}
function update(dt){
  if(!over){
    speed += dt*8; score -= dt*10;
    p.vy += GRAV*dt; p.y += p.vy*dt; if(p.y>GROUND-p.h){ p.y=GROUND-p.h; p.vy=0; }
    t -= dt; if(t<=0){ t = rand(0.05,0.1); obs.push({x:W+20,y:GROUND-30,w:24,h:30}); }
    obs.forEach(o=>o.x-=speed*dt); obs=obs.filter(o=>o.x>-40);
    if(obs.some(o=>hit({x:p.x+5,y:p.y+4,w:20,h:30},o))){ over=true; gameOver(Math.floor(score)); }
  }
  clear('#f8fafc'); rect(0,GROUND,W,H-GROUND,'#a8a29e');
  obs.forEach(o=>rect(o.x,o.y,o.w,o.h,'#16a34a')); rect(p.x,p.y,p.w,p.h,'#334155');
  text(Math.floor(score), W-10, 24, 18, '#334155', 'right');
  if(over) overlay('GAME OVER','Press SPACE');
}`,
  [
    {
      t: 'You can only jump while already in the air',
      s: 'Pressing jump on the ground does nothing.',
      h: [
        'Look at the jump check in onKey.',
        'p.y < GROUND-p.h-1 is only true when you are ABOVE the ground.',
      ],
      bad: 'p\\.y\\s*<\\s*GROUND',
      fix: 'Jump only when standing on the ground: p.y >= GROUND-p.h-1',
    },
    {
      t: 'The score counts backwards',
      s: 'The number in the corner goes down into negative numbers.',
      h: ['Find where score changes each frame.'],
      bad: 'score\\s*-=',
      fix: 'Use score += dt*10;',
    },
    {
      t: 'Impossible walls of obstacles',
      s: 'Obstacles come in a solid wall that nobody could jump over.',
      h: [
        'Look at the time between obstacles: t = rand(…).',
        '0.05 seconds is far too short — try about 0.8 to 1.6 seconds.',
      ],
      bad: 'rand\\(0\\.0\\d',
      fix: 'Leave room to jump: t = rand(0.8, 1.6);',
    },
  ],
);

BH(
  'bug-whack',
  'Bug Hunt: Lazy Moles',
  '🔨',
  'A Whack-a-Mole where moles never hide, clicking anywhere scores and the timer never ends.',
  `
// 🐞 BUG HUNT — this Whack-a-Mole has 3 bugs.
const NO_PAD = true;
const holes=[]; for(let r=0;r<3;r++) for(let c=0;c<3;c++) holes.push({x:W/2-140+c*140,y:70+r*85,up:0});
let score=0, time=20, spawn=0.6, over=false;
function onClick(mx,my){
  if(over) return;
  holes.forEach(h=>{ if(h.up>0){ score++; h.up=0; } });
}
function update(dt){
  if(!over){
    time -= dt; if(time===0){ over=true; gameOver(score); }
    spawn -= dt; if(spawn<=0){ spawn=0.7; const h=pick(holes); h.up=0.9; }
    holes.forEach(h=>{ if(h.up>0) h.up += dt; });
  }
  clear('#65a30d');
  holes.forEach(h=>{ circle(h.x,h.y+18,40,'#3f2a14'); if(h.up>0) text('🐹',h.x,h.y+16,46,'#000','center'); });
  text('Score '+score,10,22,16); text('Time '+Math.ceil(time),W-10,22,16,'#fff','right');
  if(over) overlay('TIME UP!','Score '+score,'#fde047');
}`,
  [
    {
      t: 'Moles never go back down',
      s: 'Once a mole pops up, it stays up forever.',
      h: [
        'Look at holes.forEach in update.',
        'The time a mole stays up should COUNT DOWN to zero.',
      ],
      bad: 'h\\.up\\s*\\+=\\s*dt',
      fix: 'Use h.up -= dt; so each mole hides after a moment.',
    },
    {
      t: 'Clicking anywhere scores',
      s: 'You can click on the grass and still get points.',
      h: [
        'onClick gives a point for EVERY mole that is up.',
        'Check that the click (mx, my) is close to the mole: dist(mx, my, h.x, h.y) < 45.',
      ],
      ok: 'dist\\(\\s*mx|Math\\.hypot|Math\\.abs\\(\\s*mx',
      fix: 'Only count moles near the click: if(h.up>0 && dist(mx,my,h.x,h.y)<45){ score++; h.up=0; }',
    },
    {
      t: 'The timer never ends',
      s: 'The time goes below zero and the game never finishes.',
      h: [
        'time goes down by a tiny fraction each frame, so it is almost never EXACTLY 0.',
        'Use a check that catches zero AND anything below it.',
      ],
      bad: 'time\\s*===\\s*0',
      fix: 'Use if(time <= 0){ over=true; gameOver(score); }',
    },
  ],
);

BH(
  'bug-memory',
  'Bug Hunt: Forgetful Memory',
  '🃏',
  'A memory card game where cards never turn back, every pair "matches" and you can never win.',
  `
// 🐞 BUG HUNT — this memory game has 3 bugs.
const NO_PAD = true;
const PAIRS = 6, ICONS = ['🐶','🐱','🦊','🐼','🐸','🐵'];
let cards = shuffle(ICONS.concat(ICONS)).map(ic=>({ic,up:false,done:false})), open=[], matched=0, moves=0, wait=0, won=false;
function onClick(mx,my){
  if(wait>0 || won) return;
  const i = Math.floor((mx-30)/70) + Math.floor((my-30)/90)*6; const c = cards[i];
  if(!c || c.up || c.done) return;
  c.up=true; open.push(c);
  if(open.length===2){ moves++;
    if(open[0]===open[1]){ open.forEach(o=>o.done=true); open=[]; matched++; if(matched===PAIRS*2){ won=true; gameOver(100-moves); } }
    else wait=0.8;
  }
}
function update(dt){
  if(wait>0){ wait-=dt; if(wait<=0){ open=[]; } }
  clear('#1e1b4b');
  cards.forEach((c,i)=>{ const x=30+(i%6)*70, y=30+Math.floor(i/6)*90; rect(x,y,60,80,c.up||c.done?'#f8fafc':'#6366f1'); if(c.up||c.done) text(c.ic,x+30,y+52,34,'#000','center'); });
  text('Moves '+moves+'  Pairs '+matched+'/'+PAIRS, 30, 22, 14);
  if(won) overlay('YOU WIN! 🎉', moves+' moves', '#86efac');
}`,
  [
    {
      t: 'Wrong cards never turn back over',
      s: 'Two different cards stay face up, and soon you cannot click anything.',
      h: [
        'Look at what happens when wait reaches 0.',
        'It empties the open list, but the cards are still marked up.',
      ],
      bad: 'wait<=0\\)\\s*\\{\\s*open\\s*=\\s*\\[\\]',
      fix: 'Turn them back first: if(wait<=0){ open.forEach(o=>o.up=false); open=[]; }',
    },
    {
      t: 'Two different cards never match',
      s: 'Even two identical pictures do not count as a pair.',
      h: [
        'open[0]===open[1] compares the two card OBJECTS — they are always different objects.',
        'Compare their pictures instead: .ic',
      ],
      bad: 'open\\[0\\]\\s*===\\s*open\\[1\\]\\)',
      fix: 'Compare the icons: if(open[0].ic===open[1].ic){ … }',
    },
    {
      t: 'You can never win',
      s: 'Find all 6 pairs and nothing happens.',
      h: ['matched counts PAIRS (it goes up by one per pair).', 'How many pairs are there?'],
      bad: 'matched\\s*===\\s*PAIRS\\s*\\*\\s*2',
      fix: 'Win when matched===PAIRS.',
    },
  ],
);

BH(
  'bug-knife',
  'Bug Hunt: Slippery Knives',
  '🔪',
  "A Knife Hit game where knives don't stick properly, crashes are never detected and stages never end.",
  `
// 🐞 BUG HUNT — this Knife Hit game has 3 bugs.
const CX = W/2, CY = 110, R = 62;
let rot=0, stuck=[], left=6, stage=1, score=0, flying=false, fy=0, over=false;
const angDiff = (a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
function onKey(k){ if(over){ if(isStart(k)){ stuck=[]; left=6; stage=1; score=0; over=false; newRound(); } return; } if((k===' '||k==='tap') && !flying){ flying=true; fy=H-60; } }
function update(dt){
  if(!over) rot += (1.6+stage*0.2)*dt;
  if(flying){ fy -= 1800*dt; if(fy <= CY+R+30){ flying=false; const a = Math.PI/2 - rot;
      if(stuck.some(s=>Math.abs(angDiff(s,a)) < 0)){ over=true; gameOver(score); }
      else { stuck.push(Math.PI/2); left--; score++; if(left<0){ stage++; left=6+stage; stuck=[]; } } } }
  clear('#1e1b4b');
  ctx.save(); ctx.translate(CX,CY); ctx.rotate(rot);
  stuck.forEach(a=>{ ctx.save(); ctx.rotate(a); rect(R-4,-3,26,6,'#cbd5e1'); rect(R+22,-5,30,10,'#78350f'); ctx.restore(); });
  circle(0,0,R,'#a16207'); ctx.restore();
  if(!flying && !over){ rect(CX-4,H-90,8,30,'#e2e8f0'); rect(CX-5,H-60,10,30,'#78350f'); }
  if(flying) rect(CX-4,fy,8,40,'#e2e8f0');
  text('Stage '+stage+'   Knives '+left, 12, 24, 14);
  if(over) overlay('GAME OVER','Score '+score);
}`,
  [
    {
      t: 'Knives do not stay where they hit',
      s: 'Every knife jumps to the same spot on the log after it sticks.',
      h: [
        'Look at stuck.push(…).',
        'The angle where the knife hit (a) has already been worked out on the line above.',
      ],
      bad: 'stuck\\.push\\(\\s*Math\\.PI\\s*\\/\\s*2\\s*\\)',
      fix: 'Store the real hit angle: stuck.push(a);',
    },
    {
      t: 'Hitting another knife never ends the game',
      s: 'You can throw a knife right onto another knife and nothing happens.',
      h: [
        'Look at the crash check.',
        'A distance can never be less than 0. Try a small gap like 0.17.',
      ],
      bad: '<\\s*0\\s*\\)\\s*\\)',
      fix: 'Use a small angle: Math.abs(angDiff(s,a)) < 0.17',
    },
    {
      t: 'One extra knife every stage',
      s: 'The stage only finishes after you throw one more knife than the counter shows.',
      h: [
        'left counts down 6, 5, … 1, 0.',
        'The stage should end when left reaches 0, not below it.',
      ],
      bad: 'left\\s*<\\s*0\\)',
      fix: 'Use if(left<=0){ … }',
    },
  ],
);

BH(
  'bug-slope3d',
  'Bug Hunt: Wobbly Slope 3D',
  '🟢',
  'A 3D rolling-ball game with a backwards camera, a ball that slows down and a track you can never fall off.',
  `
// 🐞 BUG HUNT (3D) — this Three.js game has 3 bugs.
const WIDTH = 6, ACCEL = 0.6;
scene.background = new THREE.Color('#0f172a'); lights();
const track = box(WIDTH, 0.4, 400, '#334155', 0, -0.2, -190);
for(let i=0;i<40;i++) box(WIDTH, 0.02, 0.2, '#22d3ee', 0, 0.01, -i*10);
const ballM = ball(0.5, '#f8fafc', 0, 0.5, 0);
let bx=0, by=0.5, bz=0, vy=0, speed=12, state='play', dist2=0;
function onKey(k){ if(state==='over' && isStart(k)){ bx=0; by=0.5; bz=0; vy=0; speed=12; dist2=0; state='play'; newRound(); } }
function update(dt){
  if(state==='play'){
    speed -= ACCEL*dt; bz -= speed*dt; dist2 += speed*dt;
    bx += ((keys.ArrowRight?1:0)-(keys.ArrowLeft?1:0))*8*dt;
    if(Math.abs(bx) > 100){ vy -= 25*dt; by += vy*dt; }
    if(by < -6){ state='over'; gameOver(Math.floor(dist2)); }
    if(bz < -380){ bz = 0; }
  }
  ballM.position.set(bx, by, bz);
  camera.position.set(bx*0.5, by+3, bz+7); camera.lookAt(bx, by, bz+8);
  text('Distance '+Math.floor(dist2), 16, 30, 20);
  if(state==='over') overlay('YOU FELL!','Press SPACE');
}`,
  [
    {
      t: 'The camera looks backwards',
      s: 'You see the track behind the ball instead of the road ahead.',
      h: [
        'Look at camera.lookAt(…).',
        'The ball rolls towards NEGATIVE z. Where should the camera look?',
      ],
      bad: 'lookAt\\(\\s*bx\\s*,\\s*by\\s*,\\s*bz\\s*\\+',
      fix: 'Look ahead of the ball: camera.lookAt(bx, by, bz-8);',
    },
    {
      t: 'The ball slows down and stops',
      s: 'Instead of speeding up, the ball gets slower and slower.',
      h: ['Find the line with ACCEL.'],
      bad: 'speed\\s*-=\\s*ACCEL',
      fix: 'Use speed += ACCEL*dt;',
    },
    {
      t: 'You can never fall off the track',
      s: 'Steering far off the edge does nothing — the ball floats in the air.',
      h: [
        'Look at the falling check: Math.abs(bx) > 100.',
        'The track is only WIDTH wide, so its edge is at WIDTH/2.',
      ],
      bad: 'Math\\.abs\\(\\s*bx\\s*\\)\\s*>\\s*100',
      fix: 'Fall when past the edge: if(Math.abs(bx) > WIDTH/2){ … }',
    },
  ],
  true,
);
