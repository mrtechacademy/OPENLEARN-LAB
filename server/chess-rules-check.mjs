// The site server calls this with JSON on stdin. The browser uses the same rules.
import { readFileSync } from 'node:fs';
import { Chess } from '../js/vendor/chess-1.4.0.mjs';
import { chessResult } from '../js/features/games/chess-game-rules.mjs?v=1';

const request = JSON.parse(readFileSync(0, 'utf8'));
const game = new Chess();
for (const move of request.history) game.move(move);

try {
  if (game.isGameOver()) throw new Error('Game ended');
  const move = game.move(request.move);
  process.stdout.write(JSON.stringify({ legal: true, ...chessResult(game, request.rules, move) }));
} catch {
  process.stdout.write(JSON.stringify({ legal: false }));
}
