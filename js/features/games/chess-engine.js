const engineUrl = new URL(
  '../../vendor/stockfish-19.0.1/stockfish-19-lite-single.js',
  import.meta.url,
);
const wasmUrl = new URL('stockfish-19-lite-single.wasm', engineUrl);

export const botLevels = {
  easy: { label: 'Easy', elo: 800, time: 260, mistakeChance: 0.58, maxLoss: 260 },
  normal: { label: 'Normal', elo: 1200, time: 420, mistakeChance: 0.23, maxLoss: 140 },
  hard: { label: 'Hard', elo: 1800, time: 850 },
  impossible: { label: 'Impossible', elo: 2500, time: 1600 },
};

const minimumElo = 1320;
let engine;
let engineBinary;

function getEngineBinary() {
  // Fetch through the page so its offline cache also covers the worker's WASM.
  // A typed Blob lets the worker compile it on hosts with generic binary MIME types.
  engineBinary ??= fetch(wasmUrl, { signal: AbortSignal.timeout(8000) })
    .then((response) => {
      if (!response.ok) throw new Error('Stockfish download failed');
      return response.arrayBuffer();
    })
    .then((bytes) => new Blob([bytes], { type: 'application/wasm' }))
    .catch((error) => {
      engineBinary = undefined;
      throw error;
    });
  return engineBinary;
}

export function stockfishPosition(game) {
  const history = game.history({ verbose: true });
  const start = history[0]?.before || game.fen();
  return `position fen ${start}${history.length ? ' moves ' + history.map((move) => move.lan).join(' ') : ''}`;
}

function collectLine(line, lines) {
  const match = /^info depth (\d+) .*?\bmultipv (\d+) score (cp|mate) (-?\d+).*?\bpv (\S+)/.exec(
    line,
  );
  if (!match) return;
  const [, depth, rank, type, score, move] = match;
  if (line.includes(' lowerbound') || line.includes(' upperbound')) return;
  lines.set(Number(rank), { depth: Number(depth), type, score: Number(score), move });
}

function chooseBelowEngineRange(best, lines, level) {
  const top = lines.get(1);
  if (!top || top.type !== 'cp' || Math.random() >= level.mistakeChance) return best;
  const alternatives = [...lines.values()].filter((line) => {
    const loss = top.score - line.score;
    return (
      line.depth === top.depth &&
      line.move !== best &&
      line.type === 'cp' &&
      loss >= 15 &&
      loss <= level.maxLoss
    );
  });
  return alternatives[Math.floor(Math.random() * alternatives.length)]?.move || best;
}

export async function stockfishMove(game, difficulty, signal) {
  const level = botLevels[difficulty] || botLevels.normal;
  const weaker = level.elo < minimumElo;
  const position = stockfishPosition(game);
  const legal = new Set(game.moves({ verbose: true }).map((move) => move.lan));
  if (!legal.size) return null;
  signal.throwIfAborted();
  const binary = await getEngineBinary();
  signal.throwIfAborted();

  return new Promise((resolve, reject) => {
    const initializing = !engine;
    const binaryUrl = initializing ? URL.createObjectURL(binary) : null;
    const workerUrl = new URL(engineUrl);
    if (binaryUrl) workerUrl.hash = encodeURIComponent(binaryUrl);
    try {
      engine ??= new Worker(workerUrl);
    } catch (error) {
      if (binaryUrl) URL.revokeObjectURL(binaryUrl);
      reject(error);
      return;
    }
    const worker = engine;
    const lines = new Map();
    const send = (command) => worker.postMessage(command);
    const timer = setTimeout(() => finish(new Error('Stockfish took too long')), 9000);

    function finish(error, move) {
      clearTimeout(timer);
      signal.removeEventListener('abort', cancel);
      worker.removeEventListener('message', receive);
      worker.removeEventListener('error', fail);
      if (binaryUrl) URL.revokeObjectURL(binaryUrl);
      if (error) {
        worker.terminate();
        engine = undefined;
        reject(error);
      } else {
        resolve(move);
      }
    }

    function cancel() {
      finish(signal.reason);
    }

    function fail(event) {
      event.preventDefault();
      finish(new Error('Stockfish could not start'));
    }

    function configure() {
      send('setoption name UCI_LimitStrength value true');
      send(`setoption name UCI_Elo value ${Math.max(minimumElo, level.elo)}`);
      send(`setoption name MultiPV value ${weaker ? 6 : 1}`);
      send('isready');
    }

    function receive({ data }) {
      for (const line of String(data).split(/\r?\n/)) {
        if (line === 'uciok') configure();
        else if (line === 'readyok') {
          send(position);
          send(`go movetime ${level.time}`);
        } else if (weaker && line.startsWith('info depth ')) {
          collectLine(line, lines);
        } else if (line.startsWith('bestmove ')) {
          const best = line.split(/\s+/)[1];
          const move = weaker ? chooseBelowEngineRange(best, lines, level) : best;
          if (!legal.has(best)) finish(new Error('Stockfish did not return a legal move'));
          else finish(null, legal.has(move) ? move : best);
          return;
        }
      }
    }

    signal.addEventListener('abort', cancel, { once: true });
    worker.addEventListener('message', receive);
    worker.addEventListener('error', fail);
    if (initializing) send('uci');
    else configure();
  });
}
