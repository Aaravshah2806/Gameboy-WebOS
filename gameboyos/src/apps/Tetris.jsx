import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Tetris.css';

const COLS = 10;
const ROWS = 18;
const CELL = 14;

const SHAPES = [
  { name: 'I', color: '#00FFFF', shape: [[1,1,1,1]] },
  { name: 'O', color: '#FFFF00', shape: [[1,1],[1,1]] },
  { name: 'T', color: '#800080', shape: [[0,1,0],[1,1,1]] },
  { name: 'S', color: '#00FF00', shape: [[0,1,1],[1,1,0]] },
  { name: 'Z', color: '#FF0000', shape: [[1,1,0],[0,1,1]] },
  { name: 'J', color: '#0000FF', shape: [[1,0,0],[1,1,1]] },
  { name: 'L', color: '#FF8000', shape: [[0,0,1],[1,1,1]] },
];

const createBoard = () => Array(ROWS).fill(null).map(() => Array(COLS).fill(0));

const rotate = (shape) => {
  const rows = shape.length;
  const cols = shape[0].length;
  const rotated = [];
  for (let c = 0; c < cols; c++) {
    rotated[c] = [];
    for (let r = rows - 1; r >= 0; r--) {
      rotated[c].push(shape[r][c]);
    }
  }
  return rotated;
};

function Tetris() {
  const { setActiveApp, addNotification } = useApp();
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('tetris_highscore') || '0'));
  const [level, setLevel] = useState(1);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);
  const [paused, setPaused] = useState(false);
  
  const gameRef = useRef({
    board: createBoard(),
    current: null,
    next: null,
    x: 0,
    y: 0,
    running: false,
    interval: null,
  });

  const getSpeed = (lvl) => Math.max(100, 500 - (lvl - 1) * 50);

  const spawnPiece = useCallback(() => {
    const pieces = SHAPES;
    const piece = gameRef.current.next || pieces[Math.floor(Math.random() * pieces.length)];
    const next = pieces[Math.floor(Math.random() * pieces.length)];
    gameRef.current.current = { ...piece, shape: piece.shape.map(row => [...row]) };
    gameRef.current.next = next;
    gameRef.current.x = Math.floor((COLS - piece.shape[0].length) / 2);
    gameRef.current.y = 0;
    return checkCollision(gameRef.current.board, gameRef.current.current.shape, gameRef.current.x, gameRef.current.y);
  }, []);

  const checkCollision = (board, shape, x, y) => {
    for (let r = 0; r < shape.length; r++) {
      for (let c = 0; c < shape[r].length; c++) {
        if (shape[r][c]) {
          const newX = x + c;
          const newY = y + r;
          if (newX < 0 || newX >= COLS || newY >= ROWS) return true;
          if (newY >= 0 && board[newY][newX]) return true;
        }
      }
    }
    return false;
  };

  const mergePiece = () => {
    const { board, current, x, y } = gameRef.current;
    const newBoard = board.map(row => [...row]);
    for (let r = 0; r < current.shape.length; r++) {
      for (let c = 0; c < current.shape[r].length; c++) {
        if (current.shape[r][c]) {
          const row = y + r;
          const col = x + c;
          if (row >= 0) newBoard[row][col] = current.color;
        }
      }
    }
    return newBoard;
  };

  const clearLines = (board) => {
    const newBoard = board.filter(row => row.some(cell => !cell));
    const cleared = ROWS - newBoard.length;
    for (let i = 0; i < cleared; i++) {
      newBoard.unshift(Array(COLS).fill(0));
    }
    return { board: newBoard, lines: cleared };
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw board
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        if (gameRef.current.board[r][c]) {
          ctx.fillStyle = gameRef.current.board[r][c];
          ctx.fillRect(c * CELL + 1, r * CELL + 1, CELL - 2, CELL - 2);
        }
        ctx.strokeStyle = '#333';
        ctx.strokeRect(c * CELL, r * CELL, CELL, CELL);
      }
    }

    // Draw current piece
    const { current, x, y } = gameRef.current;
    if (current) {
      ctx.fillStyle = current.color;
      for (let r = 0; r < current.shape.length; r++) {
        for (let c = 0; c < current.shape[r].length; c++) {
          if (current.shape[r][c]) {
            const row = y + r;
            const col = x + c;
            if (row >= 0) {
              ctx.fillRect(col * CELL + 1, row * CELL + 1, CELL - 2, CELL - 2);
            }
          }
        }
      }
    }
  }, []);

  const tick = useCallback(() => {
    if (!gameRef.current.running || paused) return;
    
    const { current, x, y } = gameRef.current;
    if (!current) {
      const gameOver = spawnPiece();
      if (gameOver) {
        endGame();
        return;
      }
      draw();
      return;
    }

    if (checkCollision(gameRef.current.board, current.shape, x, y + 1)) {
      gameRef.current.board = mergePiece();
      const { board, lines: cleared } = clearLines(gameRef.current.board);
      gameRef.current.board = board;
      
      if (cleared > 0) {
        setLines(prev => {
          const newLines = prev + cleared;
          setLevel(Math.floor(newLines / 10) + 1);
          return newLines;
        });
        setScore(prev => {
          const points = [0, 100, 300, 500, 800][cleared] * level;
          const newScore = prev + points;
          if (newScore > highScore) {
            setHighScore(newScore);
            localStorage.setItem('tetris_highscore', newScore.toString());
          }
          return newScore;
        });
        soundEngine.playMove();
        
        // Restart interval with new speed
        clearInterval(gameRef.current.interval);
        gameRef.current.interval = setInterval(tick, getSpeed(level + 1));
      }
      
      gameRef.current.current = null;
      const over = spawnPiece();
      if (over) {
        endGame();
        return;
      }
    } else {
      gameRef.current.y++;
    }
    
    draw();
  }, [paused, level, highScore, spawnPiece, draw]);

  const moveLeft = () => {
    if (!gameRef.current.running || paused) return;
    const { current, x, y } = gameRef.current;
    if (!checkCollision(gameRef.current.board, current.shape, x - 1, y)) {
      gameRef.current.x--;
      draw();
    }
  };

  const moveRight = () => {
    if (!gameRef.current.running || paused) return;
    const { current, x, y } = gameRef.current;
    if (!checkCollision(gameRef.current.board, current.shape, x + 1, y)) {
      gameRef.current.x++;
      draw();
    }
  };

  const moveDown = () => {
    if (!gameRef.current.running || paused) return;
    tick();
  };

  const rotatePiece = () => {
    if (!gameRef.current.running || paused) return;
    const { current, x, y } = gameRef.current;
    const rotated = rotate(current.shape);
    if (!checkCollision(gameRef.current.board, rotated, x, y)) {
      gameRef.current.current.shape = rotated;
      draw();
    } else if (!checkCollision(gameRef.current.board, rotated, x - 1, y)) {
      gameRef.current.x--;
      gameRef.current.current.shape = rotated;
      draw();
    } else if (!checkCollision(gameRef.current.board, rotated, x + 1, y)) {
      gameRef.current.x++;
      gameRef.current.current.shape = rotated;
      draw();
    }
  };

  const hardDrop = () => {
    if (!gameRef.current.running || paused) return;
    const { current, x } = gameRef.current;
    let y = gameRef.current.y;
    while (!checkCollision(gameRef.current.board, current.shape, x, y + 1)) {
      y++;
    }
    gameRef.current.y = y;
    soundEngine.playMove();
    tick();
  };

  const endGame = () => {
    gameRef.current.running = false;
    clearInterval(gameRef.current.interval);
    setGameOver(true);
    soundEngine.playError();
    addNotification('Game Over! Score: ' + score);
  };

  const startGame = () => {
    gameRef.current.board = createBoard();
    gameRef.current.running = true;
    gameRef.current.current = null;
    gameRef.current.next = SHAPES[Math.floor(Math.random() * SHAPES.length)];
    setScore(0);
    setLines(0);
    setLevel(1);
    setGameOver(false);
    setStarted(true);
    setPaused(false);
    spawnPiece();
    gameRef.current.interval = setInterval(tick, getSpeed(1));
    draw();
  };

  const togglePause = () => {
    setPaused(p => !p);
  };

  useEffect(() => {
    const handleKey = (e) => {
      if (!started) return;
      switch (e.key) {
        case 'ArrowLeft': moveLeft(); break;
        case 'ArrowRight': moveRight(); break;
        case 'ArrowDown': moveDown(); break;
        case 'ArrowUp': rotatePiece(); break;
        case ' ': hardDrop(); break;
        case 'p': case 'P': togglePause(); break;
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [started]);

  useEffect(() => {
    return () => {
      if (gameRef.current.interval) clearInterval(gameRef.current.interval);
    };
  }, []);

  const handleBack = () => setActiveApp(null);

  return (
    <div className="app-screen tetris-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>🧱 TETRIS</span>
      </header>

      <div className="tetris-content">
        <div className="tetris-sidebar">
          <div className="tetris-stat">
            <span className="stat-label">SCORE</span>
            <span className="stat-value">{score}</span>
          </div>
          <div className="tetris-stat">
            <span className="stat-label">HIGH</span>
            <span className="stat-value">{highScore}</span>
          </div>
          <div className="tetris-stat">
            <span className="stat-label">LEVEL</span>
            <span className="stat-value">{level}</span>
          </div>
          <div className="tetris-stat">
            <span className="stat-label">LINES</span>
            <span className="stat-value">{lines}</span>
          </div>
        </div>

        <div className="tetris-board">
          <canvas ref={canvasRef} width={COLS * CELL} height={ROWS * CELL} />
        </div>
      </div>

      {!started && (
        <div className="tetris-overlay">
          <div className="tetris-menu">
            <h2>TETRIS</h2>
            <p>↑ Rotate | ←→ Move</p>
            <p>↓ Soft Drop | Space: Drop</p>
            <button className="start-btn" onClick={startGame}>START</button>
          </div>
        </div>
      )}

      {gameOver && started && (
        <div className="tetris-overlay">
          <div className="tetris-menu">
            <h2>GAME OVER</h2>
            <p>Score: {score}</p>
            <p>Lines: {lines}</p>
            <button className="start-btn" onClick={startGame}>RETRY</button>
          </div>
        </div>
      )}

      {paused && started && !gameOver && (
        <div className="tetris-overlay">
          <div className="tetris-menu">
            <h2>PAUSED</h2>
            <p>Press P to resume</p>
            <button className="start-btn" onClick={togglePause}>RESUME</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Tetris;
