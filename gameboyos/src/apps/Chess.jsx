import { useState } from 'react';
import { useApp } from '../core/AppContext';
import './Chess.css';

const INIT_BOARD = [
  ['♜','♞','♝','♛','♚','♝','♞','♜'],
  ['♟','♟','♟','♟','♟','♟','♟','♟'],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  [null,null,null,null,null,null,null,null],
  ['♙','♙','♙','♙','♙','♙','♙','♙'],
  ['♖','♘','♗','♕','♔','♗','♘','♖']
];

const isBlack = (p) => '♜♞♝♛♚♟'.includes(p);
const isWhite = (p) => '♖♘♗♕♔♙'.includes(p);

function Chess() {
  const { setActiveApp } = useApp();
  const [board, setBoard] = useState(INIT_BOARD.map(r => [...r]));
  const [selected, setSelected] = useState(null);
  const [turn, setTurn] = useState('white');
  const [status, setStatus] = useState('White to move');

  const handleClick = (r, c) => {
    const piece = board[r][c];
    if (selected) {
      const [sr, sc] = selected;
      const srcPiece = board[sr][sc];
      const destPiece = board[r][c];
      // Can't capture own
      if (destPiece && ((turn === 'white' && isWhite(destPiece)) || (turn === 'black' && isBlack(destPiece)))) {
        // Select different piece
        if ((turn === 'white' && isWhite(destPiece)) || (turn === 'black' && isBlack(destPiece))) {
          setSelected([r, c]);
          return;
        }
      }
      // Move
      const newBoard = board.map(row => [...row]);
      if (destPiece === '♔' || destPiece === '♚') {
        setStatus(`${turn === 'white' ? 'White' : 'Black'} wins!`);
      }
      newBoard[r][c] = srcPiece;
      newBoard[sr][sc] = null;
      setBoard(newBoard);
      setSelected(null);
      const next = turn === 'white' ? 'black' : 'white';
      setTurn(next);
      if (!status.includes('wins')) setStatus(`${next === 'white' ? 'White' : 'Black'} to move`);
    } else {
      if (piece && ((turn === 'white' && isWhite(piece)) || (turn === 'black' && isBlack(piece)))) {
        setSelected([r, c]);
      }
    }
  };

  const reset = () => {
    setBoard(INIT_BOARD.map(r => [...r]));
    setSelected(null);
    setTurn('white');
    setStatus('White to move');
  };

  return (
    <div className="app-screen chess-app">
      <header className="app-header">
        <button className="back-btn" onClick={() => setActiveApp(null)}>←</button>
        <span>♟️ CHESS</span>
        <button className="ce-action" onClick={reset} style={{marginLeft:'auto'}}>↻</button>
      </header>
      <div className="chess-status">{status}</div>
      <div className="chess-board">
        {board.map((row, r) => row.map((cell, c) => (
          <div
            key={`${r}-${c}`}
            className={`chess-cell ${(r + c) % 2 === 0 ? 'light' : 'dark'} ${selected && selected[0] === r && selected[1] === c ? 'selected' : ''}`}
            onClick={() => handleClick(r, c)}
          >
            {cell && <span className={`chess-piece ${isBlack(cell) ? 'black' : 'white'}`}>{cell}</span>}
          </div>
        )))}
      </div>
    </div>
  );
}

export default Chess;
