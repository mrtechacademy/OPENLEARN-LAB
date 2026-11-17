export function chessResult(game, rules, move) {
  const side = move?.color === 'w' ? 'white' : 'black';
  if (rules === 'race' && move && move.to[1] === (move.color === 'w' ? '8' : '1')) {
    return { outcome: side, reason: 'race' };
  }
  if (game.isCheckmate()) return { outcome: game.turn() === 'w' ? 'black' : 'white', reason: 'mate' };
  if (game.isDraw()) return { outcome: 'draw', reason: game.isStalemate() ? 'stalemate' : 'draw' };
  return { outcome: '', reason: '' };
}
