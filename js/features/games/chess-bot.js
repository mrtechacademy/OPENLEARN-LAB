import { Chess } from '../../vendor/chess-1.4.0.mjs';

// The back-rank variant needs a search that treats a race win as a terminal move.
// This search also provides a local fallback when Stockfish is unavailable.
const material = { p: 100, n: 310, b: 330, r: 500, q: 900, k: 0 };
const levels = {
  easy: { depth: 2, time: 150, variation: 100 },
  normal: { depth: 4, time: 440, variation: 20 },
  hard: { depth: 6, time: 850, variation: 0 },
  impossible: { depth: 8, time: 1600, variation: 0 },
};
const win = 100000;
const timeout = Symbol('search deadline');

function evaluate(game, race) {
  const side = game.turn();
  let score = 0;
  for (const [row, rank] of game.board().entries()) {
    for (const [file, piece] of rank.entries()) {
      if (!piece) continue;
      const center = 7 - Math.abs(3.5 - row) - Math.abs(3.5 - file);
      const advance = piece.color === 'w' ? 7 - row : row;
      const raceBonus = race && piece.type !== 'k' ? Math.max(0, advance - 1) ** 2 * 5 : 0;
      const value = material[piece.type] + (piece.type === 'k' ? 0 : 6 * center) + raceBonus;
      score += piece.color === side ? value : -value;
    }
  }
  return score;
}

const whiteGoal = /[a-h]8(?:=[NBRQ])?[+#]?$/;
const blackGoal = /[a-h]1(?:=[NBRQ])?[+#]?$/;

function winsImmediately(move, side, race) {
  return move.endsWith('#') || (race && (side === 'w' ? whiteGoal : blackGoal).test(move));
}

function movePriority(move, previousBest) {
  if (move === previousBest) return 100;
  return (
    (move.includes('=') ? 20 : 0) + (move.includes('x') ? 10 : 0) + (move.endsWith('+') ? 2 : 0)
  );
}

function order(moves, previousBest) {
  return moves.sort(
    (left, right) => movePriority(right, previousBest) - movePriority(left, previousBest),
  );
}

function search(game, race, depth, ply, alpha, beta, deadline) {
  if (performance.now() >= deadline) throw timeout;
  if (game.isInsufficientMaterial() || game.isThreefoldRepetition() || game.isDrawByFiftyMoves())
    return 0;
  if (!race && depth === 0) return evaluate(game, false);

  const moves = game.moves();
  if (!moves.length) return game.inCheck() ? -win + ply : 0;
  if (moves.some((move) => winsImmediately(move, game.turn(), race))) return win - ply - 1;
  if (depth === 0) return evaluate(game, race);

  let best = -Infinity;
  for (const next of order(moves)) {
    game.move(next);
    try {
      const score = -search(game, race, depth - 1, ply + 1, -beta, -alpha, deadline);
      best = Math.max(best, score);
      alpha = Math.max(alpha, best);
    } finally {
      game.undo();
    }
    if (alpha >= beta) break;
  }
  return best;
}

export function chooseMove(game, difficulty, rules) {
  if (game.isGameOver()) return null;
  const race = rules === 'race';
  const choices = order(game.moves());
  const immediate = choices.find((move) => winsImmediately(move, game.turn(), race));
  if (immediate) return immediate;
  const level = levels[difficulty] || levels.normal;
  const deadline = performance.now() + level.time;
  const variation = new Map(choices.map((move) => [move, Math.random() * level.variation]));
  let best = choices[0];

  // Keep the last complete iteration if the time budget expires mid-search.
  for (let depth = 1; depth <= level.depth; depth++) {
    let nextBest = best;
    let bestScore = -Infinity;
    try {
      for (const move of order(choices, best)) {
        game.move(move);
        try {
          const bias = variation.get(move);
          let score = -search(game, race, depth - 1, 1, -Infinity, -bestScore + bias, deadline);
          if (Math.abs(score) < win - 100) score += bias;
          if (score > bestScore) {
            bestScore = score;
            nextBest = move;
          }
        } finally {
          game.undo();
        }
      }
    } catch (error) {
      if (error === timeout) break;
      throw error;
    }
    best = nextBest;
    if (bestScore >= win - depth) break;
  }
  return best;
}

if (typeof WorkerGlobalScope !== 'undefined' && self instanceof WorkerGlobalScope) {
  self.onmessage = ({ data }) => {
    const game = new Chess();
    game.loadPgn(data.pgn);
    self.postMessage(chooseMove(game, data.difficulty, data.rules));
  };
}
