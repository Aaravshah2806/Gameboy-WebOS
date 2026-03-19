import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Snake.css';

const SIZE = 15;
const CELL = 17;
const INITIAL_SPEED = 120;
const SPEED_INCREMENT = 5;
const MIN_SPEED = 60;

function Snake() {
  const { setActiveApp, addNotification } = useApp();
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(() => parseInt(localStorage.getItem('snake_highscore') || '0'));
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const gameRef = useRef({
    snake: [{ x: 7, y: 7 }],
    dir: { x: 1, y: 0 },
    food: { x: 10, y: 10 },
    running: false,
    interval: null,
    currentSpeed: INITIAL_SPEED
  });

  const spawnFood = (snake) => {
    let f;
    do { f = { x: Math.floor(Math.random() * SIZE), y: Math.floor(Math.random() * SIZE) }; }
    while (snake.some(s => s.x === f.x && s.y === f.y));
    return f;
  };

  const startGame = () => {
    const g = gameRef.current;
    g.snake = [{ x: 7, y: 7 }];
    g.dir = { x: 1, y: 0 };
    g.food = spawnFood(g.snake);
    g.running = true;
    g.currentSpeed = INITIAL_SPEED;
    setSpeed(INITIAL_SPEED);
    setScore(0);
    setGameOver(false);
    setStarted(true);
  };

  const endGame = useCallback(() => {
    const g = gameRef.current;
    g.running = false;
    setGameOver(true);
    const finalScore = g.snake.length - 1;
    
    if (finalScore > highScore) {
      setHighScore(finalScore);
      localStorage.setItem('snake_highscore', String(finalScore));
      addNotification(`🎉 NEW HIGH SCORE: ${finalScore}!`);
    } else {
      addNotification(`Snake: Score ${finalScore}`);
    }
    
    soundEngine.playError();
    if (g.interval) clearInterval(g.interval);
  }, [highScore, addNotification]);

  const handleKey = useCallback((e) => {
    const g = gameRef.current;
    if (!g.running) return;
    if (e.key === 'ArrowUp' && g.dir.y !== 1) g.dir = { x: 0, y: -1 };
    if (e.key === 'ArrowDown' && g.dir.y !== -1) g.dir = { x: 0, y: 1 };
    if (e.key === 'ArrowLeft' && g.dir.x !== 1) g.dir = { x: -1, y: 0 };
    if (e.key === 'ArrowRight' && g.dir.x !== -1) g.dir = { x: 1, y: 0 };
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [handleKey]);

  useEffect(() => {
    if (!started) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const g = gameRef.current;

    const tick = () => {
      if (!g.running) return;
      const head = { x: g.snake[0].x + g.dir.x, y: g.snake[0].y + g.dir.y };

      if (head.x < 0 || head.x >= SIZE || head.y < 0 || head.y >= SIZE) {
        endGame();
        return;
      }
      if (g.snake.some(s => s.x === head.x && s.y === head.y)) {
        endGame();
        return;
      }

      g.snake.unshift(head);
      if (head.x === g.food.x && head.y === g.food.y) {
        soundEngine.playConfirm();
        g.food = spawnFood(g.snake);
        const newScore = g.snake.length - 1;
        setScore(newScore);
        
        if (newScore % 5 === 0 && g.currentSpeed > MIN_SPEED) {
          g.currentSpeed = Math.max(MIN_SPEED, g.currentSpeed - SPEED_INCREMENT);
          setSpeed(g.currentSpeed);
          clearInterval(g.interval);
          g.interval = setInterval(tick, g.currentSpeed);
        }
      } else {
        g.snake.pop();
      }

      ctx.fillStyle = '#9BBC0F';
      ctx.fillRect(0, 0, SIZE * CELL, SIZE * CELL);

      ctx.strokeStyle = '#8BAC0F';
      ctx.lineWidth = 0.5;
      for (let i = 0; i <= SIZE; i++) {
        ctx.beginPath(); ctx.moveTo(i * CELL, 0); ctx.lineTo(i * CELL, SIZE * CELL); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, i * CELL); ctx.lineTo(SIZE * CELL, i * CELL); ctx.stroke();
      }

      g.snake.forEach((s, i) => {
        ctx.fillStyle = i === 0 ? '#0F380F' : '#306230';
        ctx.fillRect(s.x * CELL + 1, s.y * CELL + 1, CELL - 2, CELL - 2);
        if (i === 0) {
          ctx.fillStyle = '#9BBC0F';
          const eyeOffset = 4;
          if (g.dir.x === 1) {
            ctx.fillRect(s.x * CELL + CELL - eyeOffset, s.y * CELL + 4, 3, 3);
            ctx.fillRect(s.x * CELL + CELL - eyeOffset, s.y * CELL + CELL - 7, 3, 3);
          } else if (g.dir.x === -1) {
            ctx.fillRect(s.x * CELL + 3, s.y * CELL + 4, 3, 3);
            ctx.fillRect(s.x * CELL + 3, s.y * CELL + CELL - 7, 3, 3);
          } else if (g.dir.y === 1) {
            ctx.fillRect(s.x * CELL + 4, s.y * CELL + CELL - eyeOffset, 3, 3);
            ctx.fillRect(s.x * CELL + CELL - 7, s.y * CELL + CELL - eyeOffset, 3, 3);
          } else {
            ctx.fillRect(s.x * CELL + 4, s.y * CELL + 3, 3, 3);
            ctx.fillRect(s.x * CELL + CELL - 7, s.y * CELL + 3, 3, 3);
          }
        }
      });

      ctx.fillStyle = '#E74C3C';
      ctx.beginPath();
      ctx.arc(g.food.x * CELL + CELL / 2, g.food.y * CELL + CELL / 2, CELL / 2 - 2, 0, Math.PI * 2);
      ctx.fill();
    };

    g.interval = setInterval(tick, g.currentSpeed);
    return () => { if (g.interval) clearInterval(g.interval); g.running = false; };
  }, [started, endGame]);

  return (
    <div className="app-screen snake-app">
      <header className="app-header">
        <button className="back-btn" onClick={() => { gameRef.current.running = false; if (gameRef.current.interval) clearInterval(gameRef.current.interval); setActiveApp(null); }}>←</button>
        <span>SNAKE</span>
        <div className="snake-scores">
          <span>Hi:{highScore}</span>
          <span>Sc:{score}</span>
        </div>
      </header>
      <div className="snake-canvas-wrap">
        <canvas ref={canvasRef} width={SIZE * CELL} height={SIZE * CELL} className="snake-canvas" />
        {!started && <div className="snake-overlay"><p className="snake-hi">High Score: {highScore}</p><button className="snake-start" onClick={startGame}>START</button></div>}
        {gameOver && <div className="snake-overlay"><div className="snake-go">GAME OVER<br />Score: {score}</div><p className="snake-hi">{score >= highScore ? 'NEW RECORD!' : `Best: ${highScore}`}</p><button className="snake-start" onClick={startGame}>RETRY</button></div>}
      </div>
    </div>
  );
}

export default Snake;
