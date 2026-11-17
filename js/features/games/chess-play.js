import { Chess } from '../../vendor/chess-1.4.0.mjs';
import { getRoomSession, saveRoomSession, roomRequest } from './chess-online.js?v=1';
import { chooseMove } from './chess-bot.js?v=elo-1';
import { botLevels, stockfishMove } from './chess-engine.js?v=elo-1';
import { chessResult } from './chess-game-rules.mjs?v=1';

const pieces = {
  k: ['♚', 'king'],
  q: ['♛', 'queen'],
  r: ['♜', 'rook'],
  b: ['♝', 'bishop'],
  n: ['♞', 'knight'],
  p: ['♟', 'pawn'],
};
const challenges = [
  {
    fen: '7k/5Q2/6K1/8/8/8/8/8 w - - 0 1',
    goal: 'White to move. Can you checkmate in one move?',
    solved: (game) => game.isCheckmate(),
    success: 'Checkmate! You covered every escape square.',
  },
  {
    fen: '7k/8/8/3r4/8/5B2/8/4K3 w - - 0 1',
    goal: 'Use your bishop to capture the black rook.',
    solved: (_game, move) => move.piece === 'b' && move.captured === 'r',
    success: 'You spotted the bishop’s diagonal path.',
  },
  {
    fen: '4r2k/8/8/8/8/8/8/R3K3 w - - 0 1',
    goal: 'Your white king is in check. Find a safe move.',
    solved: () => true,
    success: 'Good! The white king is safe now.',
  },
];
const byId = (id) => document.getElementById(id);
const botNames = ['You', 'Chess Bot'];
const defaults = ['Player 1', 'Player 2'];
const cleanName = (name, index) =>
  String(name || '')
    .trim()
    .slice(0, 24) || defaults[index];
const newGameId = () =>
  Array.from(crypto.getRandomValues(new Uint8Array(16)), (value) =>
    value.toString(16).padStart(2, '0'),
  ).join('');
const gameKeys = { offline: 'olab-chess-bot-match', device: 'olab-chess-device-match' };

function loadLocalGame(kind) {
  const board = new Chess();
  let saved;
  try {
    saved = JSON.parse(
      localStorage.getItem(gameKeys[kind]) ||
        (kind === 'device' ? localStorage.getItem('olab-chess-match') : null) ||
        'null',
    );
    if (saved?.pgn) board.loadPgn(saved.pgn);
  } catch {
    board.reset();
    saved = null;
  }
  const moves = board.history({ verbose: true });
  const rules =
    saved?.rules === 'race' || (!saved?.rules && !moves.length && kind === 'device')
      ? 'race'
      : 'standard';
  return {
    board,
    id: saved?.id || newGameId(),
    rules,
    names:
      kind === 'offline'
        ? botNames
        : defaults.map((_, index) => cleanName(saved?.names?.[index], index)),
    result: chessResult(board, rules, moves.at(-1)),
  };
}

const localGames = { offline: loadLocalGame('offline'), device: loadLocalGame('device') };
let results = [];
try {
  const records = JSON.parse(localStorage.getItem('olab-chess-results') || '[]');
  if (Array.isArray(records))
    results = records
      .filter(
        (record) =>
          record?.id &&
          Array.isArray(record.names) &&
          ['white', 'black', 'draw'].includes(record.outcome),
      )
      .slice(-200);
} catch {}
let game = localGames.offline.board,
  chosen = null,
  flipped = false,
  mode = 'offline',
  puzzle = 0,
  complete = false;
let roomSession = getRoomSession(),
  room = null,
  roomBusy = false,
  roomTimer;
let botTurn, lastResultKey;
const board = byId('board');
const resultPanel = byId('game-result');
const announce = (text) => {
  byId('status').textContent = text;
};

function renderLeaders() {
  const players = new Map();
  for (const record of results)
    for (const [index, side] of ['white', 'black'].entries()) {
      const name = cleanName(record.names[index], index);
      const key = name.toLocaleLowerCase();
      const player = players.get(key) || { name, wins: 0, draws: 0 };
      if (record.outcome === side) player.wins++;
      if (record.outcome === 'draw') player.draws++;
      players.set(key, player);
    }
  const list = [...players.values()].map((player) => ({
    ...player,
    points: player.wins * 3 + player.draws,
  }));
  list.sort((a, b) => b.points - a.points || b.wins - a.wins || a.name.localeCompare(b.name));
  const table = byId('leader-rows');
  table.replaceChildren();
  if (!list.length) {
    const cell = table.insertRow().insertCell();
    cell.colSpan = 4;
    cell.textContent = 'Finish a game to see a score here.';
  }
  for (const player of list) {
    const row = table.insertRow();
    for (const value of [player.name, player.wins, player.draws, player.points])
      row.insertCell().textContent = String(value);
  }
}

function saveMatch(kind) {
  const { id, board, rules, names } = localGames[kind];
  try {
    localStorage.setItem(gameKeys[kind], JSON.stringify({ id, rules, names, pgn: board.pgn() }));
  } catch {}
}

function recordResult(id, names, outcome) {
  if (!['white', 'black', 'draw'].includes(outcome)) return;
  try {
    const latest = JSON.parse(localStorage.getItem('olab-chess-results') || '[]');
    if (Array.isArray(latest))
      results = latest.filter(
        (record) =>
          record?.id &&
          Array.isArray(record.names) &&
          ['white', 'black', 'draw'].includes(record.outcome),
      );
  } catch {}
  if (results.some((record) => record.id === id)) return;
  results = [...results, { id, names, outcome }].slice(-200);
  try {
    localStorage.setItem('olab-chess-results', JSON.stringify(results));
  } catch {}
  renderLeaders();
}

function finishLocalMove(move) {
  const current = localGames[mode];
  current.result = chessResult(current.board, current.rules, move);
  saveMatch(mode);
  recordResult(current.id, current.names, current.result.outcome);
  showRules();
}

function activeResult() {
  const result = mode === 'online' ? room : localGames[mode]?.result;
  return ['white', 'black', 'draw'].includes(result?.outcome) ? result : null;
}

function renderGameResult(result) {
  const key = result && (mode === 'online' ? room.code : localGames[mode].id);
  resultPanel.hidden = !result;
  byId('status').hidden = !!result;
  if (key === lastResultKey) return false;
  lastResultKey = key;
  if (!result) return false;

  const draw = result.outcome === 'draw';
  const whiteWon = result.outcome === 'white';
  const side = whiteWon ? 'White' : 'Black';
  const youWon = mode === 'offline' ? whiteWon : room?.side === result.outcome[0];
  const title = draw
    ? 'Draw'
    : mode === 'device'
      ? `${localGames.device.names[whiteWon ? 0 : 1]} wins!`
      : youWon
        ? 'You win!'
        : 'You lost';
  const details = {
    race: `${side} reached the other side of the board.`,
    mate: `${side} won by checkmate.`,
    resign: `${whiteWon ? 'Black' : 'White'} left the match.`,
    stalemate: 'The player to move has no legal moves and is out of check.',
    draw: 'The position is a draw under the rules of chess.',
  };
  resultPanel.dataset.tone = draw || mode === 'device' ? 'neutral' : youWon ? 'win' : 'loss';
  byId('result-title').textContent = title;
  byId('result-detail').textContent = details[result.reason] || 'The match has ended.';
  byId('result-action').textContent = mode === 'online' ? 'Return to lobby' : 'Play again';
  return true;
}

function status() {
  if (mode === 'challenge') return challenges[puzzle].goal;
  if (activeResult()) return '';
  if (mode === 'online') {
    if (!room)
      return roomSession ? 'Connecting to your room…' : 'Create a room or join your friend’s room.';
    if (room.outcome === 'closed') return 'The room was closed.';
    if (!room.joined) return 'Waiting for your friend. Share the room code with them.';
  }
  const turn = game.turn() === 'w' ? 'White' : 'Black';
  const next =
    mode === 'offline'
      ? game.turn() === 'w'
        ? 'Your turn. You play White.'
        : 'The bot is thinking…'
      : mode === 'device'
        ? `${turn} to move. Pass the device to ${turn}.`
        : game.turn() === room.side
          ? `Your turn. You play ${turn}.`
          : `Waiting for ${turn} to move.`;
  return next + (game.inCheck() ? ` ${turn} is in check.` : '');
}

function render(focus) {
  const result = activeResult();
  const focusResult = renderGameResult(result);
  const legal = new Set(
    chosen && !result ? game.moves({ square: chosen, verbose: true }).map((move) => move.to) : [],
  );
  const files = flipped ? 'hgfedcba' : 'abcdefgh';
  const ranks = flipped ? '12345678' : '87654321';
  board.replaceChildren();
  for (let row = 0; row < 8; row++)
    for (let col = 0; col < 8; col++) {
      const square = files[col] + ranks[row],
        piece = game.get(square);
      const button = document.createElement('button');
      button.disabled = !!result;
      button.className = 'square';
      button.dataset.square = square;
      if ((row + col) % 2) button.classList.add('dark');
      if (chosen === square) button.classList.add('selected');
      if (legal.has(square)) button.classList.add('legal');
      if (piece) {
        button.classList.add('capture');
        const icon = document.createElement('span');
        icon.className = 'piece-' + (piece.color === 'w' ? 'white' : 'black');
        icon.setAttribute('aria-hidden', 'true');
        icon.textContent = pieces[piece.type][0];
        button.append(icon);
      }
      const name = piece
        ? `${piece.color === 'w' ? 'white' : 'black'} ${pieces[piece.type][1]}`
        : 'empty';
      button.setAttribute(
        'aria-label',
        `${square}, ${name}${legal.has(square) ? ', legal move' : ''}`,
      );
      if (col === 0 || row === 7) {
        const coordinate = document.createElement('span');
        coordinate.className = 'coordinate';
        coordinate.textContent = square;
        button.append(coordinate);
      }
      button.onclick = () => selectSquare(square);
      button.onkeydown = (event) => {
        const movement = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -8, ArrowDown: 8 }[event.key];
        if (!movement) return;
        event.preventDefault();
        board.children[row * 8 + col + movement]?.focus();
      };
      board.append(button);
    }
  byId('history').textContent = game.history().join(' ') || 'No moves yet.';
  if (focusResult) byId('result-title').focus();
  else if (focus && !result) board.querySelector(`[data-square="${focus}"]`)?.focus();
}

function selectSquare(square) {
  if (complete || game.isGameOver()) return;
  if (localGames[mode]?.result.outcome) return;
  if (mode === 'offline' && game.turn() !== 'w') return;
  if (mode === 'online' && (!room?.joined || room.outcome || roomBusy || game.turn() !== room.side))
    return;
  const piece = game.get(square);
  if (piece?.color === game.turn()) {
    chosen = chosen === square ? null : square;
    render(square);
    return;
  }
  if (!chosen) {
    announce('Choose one of your pieces first.');
    return;
  }
  const available = game.moves({ square: chosen, verbose: true });
  const candidate = available.find(
    (move) => move.to === square && (!move.promotion || move.promotion === byId('promotion').value),
  );
  if (!candidate) {
    announce('That piece cannot move there. Choose a marked square.');
    return;
  }
  if (mode === 'device' && !game.history().length) {
    const names = [cleanName(byId('white-name').value, 0), cleanName(byId('black-name').value, 1)];
    if (names[0].toLocaleLowerCase() === names[1].toLocaleLowerCase()) {
      announce('Choose two different nicknames.');
      return;
    }
    localGames.device.names = names;
  }
  const next = { from: chosen, to: square };
  if (candidate.promotion) next.promotion = candidate.promotion;
  chosen = null;
  if (mode === 'online') {
    sendRoomMove(next);
    return;
  }
  const move = game.move(next);
  if (mode === 'challenge') {
    if (challenges[puzzle].solved(game, move)) {
      complete = true;
      announce(challenges[puzzle].success);
    } else {
      game.undo();
      announce('Try another move. ' + challenges[puzzle].goal);
    }
  } else {
    finishLocalMove(move);
    announce(status());
  }
  render(square);
  if (mode === 'offline') queueBot();
}

function switchMode(next) {
  clearTimeout(roomTimer);
  botTurn?.abort();
  byId('retry-bot').hidden = true;
  byId('bot-engine-note').hidden = true;
  mode = next;
  chosen = null;
  complete = false;
  const practice = mode === 'challenge';
  const online = mode === 'online';
  game = practice
    ? new Chess(challenges[puzzle].fen)
    : online
      ? new Chess()
      : localGames[mode].board;
  flipped = online && room?.side === 'b';
  byId('challenge').setAttribute('aria-pressed', String(practice));
  byId('multiplayer').setAttribute('aria-pressed', String(online));
  byId('offline').setAttribute('aria-pressed', String(mode === 'offline'));
  byId('same-device').setAttribute('aria-pressed', String(mode === 'device'));
  byId('new-game').hidden = practice || online;
  byId('next').hidden = !practice;
  byId('bot-settings').hidden = mode !== 'offline';
  byId('mode-title').textContent = practice
    ? `Challenge ${puzzle + 1} of ${challenges.length}`
    : online
      ? 'Online with a friend'
      : mode === 'device'
        ? 'Two players on this device'
        : 'Play the bot';
  byId('instructions').textContent = practice
    ? 'Take your time. Tap a piece and choose a marked square.'
    : online
      ? 'Open this website in both browsers. Create a private room and give your friend the code.'
      : mode === 'device'
        ? 'White moves first. Pass the device after each move.'
        : 'You play White. Tap a piece, then a marked square. The bot plays Black.';
  byId('white-name').value = localGames.device.names[0];
  byId('black-name').value = localGames.device.names[1];
  showRoomControls();
  if (online && room) {
    applyRoom(room);
    schedulePoll();
    return;
  }
  announce(status());
  render();
  if (online && roomSession) pollRoom();
  if (mode === 'offline') queueBot();
}

function showRoomControls() {
  byId('room-lobby').hidden = mode !== 'online' || !!roomSession;
  byId('room-active').hidden = mode !== 'online' || !roomSession;
  byId('create-room').disabled = roomBusy;
  byId('join-room').disabled = roomBusy;
  byId('leave-room').disabled = roomBusy;
  byId('room-code').textContent = roomSession?.code || '';
  byId('room-players').textContent = room?.joined
    ? `${room.names[0]} (White) · ${room.names[1]} (Black)`
    : 'Waiting for a second player.';
  showRules();
}

function showRules() {
  const current = localGames[mode];
  byId('local-settings').hidden = !current;
  byId('device-players').hidden = mode !== 'device';
  byId('device-players').disabled = mode === 'device' && !!current.board.history().length;
  if (current) {
    byId('local-rules').value = current.rules;
    byId('local-rules').disabled = !!current.board.history().length;
  }
  const rules =
    current?.rules || (mode === 'online' ? room?.rules || byId('room-rules').value : null);
  if (mode === 'offline') {
    for (const option of byId('difficulty').options) {
      const { label, elo } = botLevels[option.value];
      option.textContent = rules === 'standard' ? `${label} · ${elo} Elo` : label;
    }
    byId('bot-strength-note').textContent =
      rules === 'standard'
        ? 'Elo values are strength targets. Easy and Normal are estimates.'
        : 'This race uses its own bot difficulty. Select Standard Chess to play with Elo targets.';
  }
  byId('rule-note').textContent =
    rules === 'race'
      ? 'Move any piece to the other player’s back row to win. Checkmate still wins.'
      : rules === 'standard'
        ? 'Win by checkmate. Standard draw rules apply.'
        : '';
}

function applyRoom(view, focus) {
  if (room && view.code === room.code && view.revision < room.revision) return;
  if (!room || room.code !== view.code) flipped = view.side === 'b';
  room = view;
  recordResult('room-' + room.code, room.names, room.outcome);
  if (mode !== 'online') return;
  game = new Chess();
  for (const move of room.history) game.move(move);
  chosen = null;
  showRoomControls();
  announce(status());
  render(focus);
}

function schedulePoll() {
  clearTimeout(roomTimer);
  if (mode === 'online' && roomSession && !room?.outcome) roomTimer = setTimeout(pollRoom, 1300);
}

async function pollRoom() {
  if (mode !== 'online' || !roomSession) return;
  if (roomBusy) {
    schedulePoll();
    return;
  }
  const session = roomSession;
  try {
    const view = await roomRequest('state', { revision: room?.revision }, session);
    if (session !== roomSession) return;
    if (!view.unchanged) applyRoom(view);
    else if (mode === 'online' && !roomBusy) announce(status());
  } catch (error) {
    if (session !== roomSession || mode !== 'online') return;
    if ([403, 404].includes(error.status)) forgetRoom();
    announce(
      [403, 404].includes(error.status)
        ? error.message
        : 'Connection interrupted. Trying to reconnect…',
    );
  } finally {
    schedulePoll();
  }
}

function forgetRoom() {
  roomSession = null;
  room = null;
  saveRoomSession(null);
  switchMode('online');
}

async function enterRoom(action) {
  if (roomBusy || roomSession) return;
  const code = byId('join-code').value.toUpperCase().replace(/[\s-]/g, '');
  if (action === 'join' && !/^[A-F0-9]{12}$/.test(code)) {
    announce('Enter the 12-character room code.');
    return;
  }
  roomBusy = true;
  showRoomControls();
  announce(action === 'create' ? 'Creating your room…' : 'Joining your friend…');
  try {
    const { key, ...view } = await roomRequest(action, {
      name: byId('room-name').value,
      code,
      rules: byId('room-rules').value,
    });
    roomSession = { code: view.code, key };
    saveRoomSession(roomSession);
    flipped = view.side === 'b';
    applyRoom(view);
  } catch (error) {
    if (mode === 'online') announce(error.message);
  } finally {
    roomBusy = false;
    showRoomControls();
    schedulePoll();
  }
}

async function sendRoomMove(move) {
  roomBusy = true;
  const session = roomSession;
  announce('Sending your move…');
  render();
  try {
    const view = await roomRequest('move', { ...move, revision: room.revision }, session);
    if (session === roomSession) applyRoom(view, move.to);
  } catch (error) {
    if (mode === 'online' && session === roomSession) announce(error.message);
  } finally {
    roomBusy = false;
    showRoomControls();
    schedulePoll();
  }
}

async function leaveRoom() {
  if (!roomSession || roomBusy) return;
  if (room?.joined && !room.outcome && !window.confirm('Leave and give your friend the win?'))
    return;
  if (room?.outcome) {
    forgetRoom();
    return;
  }
  roomBusy = true;
  showRoomControls();
  try {
    const view = await roomRequest('resign', {}, roomSession);
    if (view.outcome === 'closed') forgetRoom();
    else applyRoom(view);
  } catch (error) {
    if (mode === 'online') {
      if ([403, 404].includes(error.status)) forgetRoom();
      announce(error.message);
    }
  } finally {
    roomBusy = false;
    showRoomControls();
    schedulePoll();
  }
}

function moveInWorker(current, difficulty, signal) {
  return new Promise((resolve, reject) => {
    const worker = new Worker(new URL('./chess-bot.js?v=elo-1', import.meta.url), {
      type: 'module',
    });
    const timer = setTimeout(() => finish(new Error('Bot search took too long')), 5500);
    function finish(error, move) {
      clearTimeout(timer);
      signal.removeEventListener('abort', cancel);
      worker.terminate();
      if (error) reject(error);
      else resolve(move);
    }
    function cancel() {
      finish(signal.reason);
    }
    signal.addEventListener('abort', cancel, { once: true });
    worker.onmessage = ({ data }) => finish(null, data);
    worker.onerror = (event) => {
      event.preventDefault();
      finish(new Error('Bot worker could not run'));
    };
    worker.postMessage({ pgn: current.board.pgn(), difficulty, rules: current.rules });
  });
}

async function queueBot() {
  const current = localGames.offline;
  if (mode !== 'offline' || current.board.turn() !== 'b' || current.result.outcome) return;
  botTurn?.abort();
  botTurn = new AbortController();
  const { signal } = botTurn;
  const difficulty = byId('difficulty').value;
  byId('retry-bot').hidden = true;
  byId('bot-engine-note').hidden = true;
  announce(status());
  try {
    let move;
    if (current.rules === 'standard') {
      try {
        move = await stockfishMove(current.board, difficulty, signal);
      } catch {
        if (signal.aborted) return;
        const note = byId('bot-engine-note');
        note.textContent = 'Stockfish is unavailable. The backup bot is playing this turn.';
        note.hidden = false;
      }
    }
    if (!move) {
      try {
        move = await moveInWorker(current, difficulty, signal);
      } catch {
        if (signal.aborted) return;
        move = chooseMove(current.board, difficulty, current.rules);
      }
    }
    if (signal.aborted) return;
    if (!move) throw new Error('No bot move returned');
    const played = current.board.move(move);
    finishLocalMove(played);
    announce(status());
    render();
  } catch {
    if (signal.aborted) return;
    announce('The bot could not move. Retry to continue the game.');
    byId('retry-bot').hidden = false;
  }
}

byId('offline').onclick = () => switchMode('offline');
const difficultySelect = byId('difficulty');
try {
  const saved = localStorage.getItem('olab-chess-difficulty');
  if ([...difficultySelect.options].some((option) => option.value === saved))
    difficultySelect.value = saved;
} catch {}
difficultySelect.onchange = () => {
  try {
    localStorage.setItem('olab-chess-difficulty', difficultySelect.value);
  } catch {}
  queueBot();
};
const staticEdition = Boolean(document.querySelector('meta[name="openlearn-mode"][content="static"]'));
byId('multiplayer').hidden = staticEdition;
if (staticEdition) byId('chess-intro').textContent = 'Play the bot, take turns with a friend on one device, or try a brain challenge.';
byId('multiplayer').onclick = () => switchMode('online');
byId('same-device').onclick = () => switchMode('device');
byId('room-rules').onchange = showRules;
byId('local-rules').onchange = (event) => {
  const current = localGames[mode];
  if (!current || current.board.history().length) return;
  current.rules = event.target.value;
  saveMatch(mode);
  showRules();
};
byId('create-room').onclick = () => enterRoom('create');
byId('room-form').onsubmit = (event) => {
  event.preventDefault();
  enterRoom('join');
};
byId('leave-room').onclick = leaveRoom;
byId('challenge').onclick = () => switchMode('challenge');
byId('next').onclick = () => {
  puzzle = (puzzle + 1) % challenges.length;
  switchMode('challenge');
};
byId('flip').onclick = () => {
  flipped = !flipped;
  render();
};
byId('retry-bot').onclick = queueBot;
byId('result-action').onclick = () => {
  if (mode === 'online') {
    forgetRoom();
    byId('create-room').focus();
  } else {
    byId('new-game').click();
    byId('new-game').focus();
  }
};
byId('new-game').onclick = () => {
  const current = localGames[mode];
  if (!current) return;
  if (
    current.board.history().length &&
    !current.result.outcome &&
    !window.confirm('Start a new game and clear these moves?')
  )
    return;
  current.board.reset();
  current.id = newGameId();
  current.result = { outcome: '', reason: '' };
  saveMatch(mode);
  switchMode(mode);
};
renderLeaders();
for (const current of Object.values(localGames))
  recordResult(current.id, current.names, current.result.outcome);
switchMode(roomSession && !staticEdition ? 'online' : 'offline');
if ('serviceWorker' in navigator)
  navigator.serviceWorker.register('./chess-offline.js', { scope: './chess.html' }).catch(() => {});
