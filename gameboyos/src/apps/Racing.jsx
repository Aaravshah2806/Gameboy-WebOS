import { useState, useEffect, useRef, useCallback } from 'react';
import { useApp } from '../core/AppContext';
import './Racing.css';

function Racing() {
  const { setActiveApp, addNotification } = useApp();
  const canvasRef = useRef(null);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [started, setStarted] = useState(false);
  const gameRef = useRef({ carX: 140, obstacles: [], speed: 3, frame: 0, running: false });

  const startGame = () => {
    const g = gameRef.current;
    g.carX = 140; g.obstacles = []; g.speed = 3; g.frame = 0; g.running = true;
    setScore(0); setGameOver(false); setStarted(true);
  };

  const handleKey = useCallback((e) => {
    const g = gameRef.current;
    if (e.key === 'ArrowLeft' && g.carX > 20) g.carX -= 30;
    if (e.key === 'ArrowRight' && g.carX < 260) g.carX += 30;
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

    const loop = () => {
      if (!g.running) return;
      ctx.fillStyle = '#306230';
      ctx.fillRect(0, 0, 300, 260);

      // Road
      ctx.fillStyle = '#555';
      ctx.fillRect(30, 0, 240, 260);
      // Lane markings
      ctx.strokeStyle = '#fff';
      ctx.setLineDash([10, 10]);
      for (let x of [110, 190]) {
        ctx.beginPath();
        ctx.moveTo(x, (g.frame * 4) % 20 - 20);
        for (let y = (g.frame * 4) % 20 - 20; y < 260; y += 20) {
          ctx.moveTo(x, y); ctx.lineTo(x, y + 10);
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Car
      ctx.fillStyle = '#e74c3c';
      ctx.fillRect(g.carX, 200, 20, 36);
      ctx.fillStyle = '#c0392b';
      ctx.fillRect(g.carX + 3, 208, 14, 12);
      // Wheels
      ctx.fillStyle = '#222';
      ctx.fillRect(g.carX - 3, 204, 5, 10);
      ctx.fillRect(g.carX + 18, 204, 5, 10);
      ctx.fillRect(g.carX - 3, 224, 5, 10);
      ctx.fillRect(g.carX + 18, 224, 5, 10);

      // Obstacles
      g.frame++;
      if (g.frame % 30 === 0) {
        const lanes = [50, 110, 170, 230];
        g.obstacles.push({ x: lanes[Math.floor(Math.random() * lanes.length)], y: -40 });
      }

      g.obstacles.forEach(ob => {
        ob.y += g.speed;
        ctx.fillStyle = '#2ecc71';
        ctx.fillRect(ob.x, ob.y, 20, 36);
        ctx.fillStyle = '#27ae60';
        ctx.fillRect(ob.x + 3, ob.y + 8, 14, 12);
        // Collision
        if (ob.y + 36 > 200 && ob.y < 236 && ob.x + 20 > g.carX && ob.x < g.carX + 20) {
          g.running = false;
          setGameOver(true);
          addNotification(`Race Over! Score: ${Math.floor(g.frame / 10)}`);
        }
      });

      g.obstacles = g.obstacles.filter(ob => ob.y < 280);
      if (g.frame % 200 === 0) g.speed += 0.5;
      setScore(Math.floor(g.frame / 10));
      if (g.running) requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    return () => { g.running = false; };
  }, [started, addNotification]);

  return (
    <div className="app-screen racing-app">
      <header className="app-header">
        <button className="back-btn" onClick={() => { gameRef.current.running = false; setActiveApp(null); }}>←</button>
        <span>🏎️ RACE</span>
        <span style={{marginLeft:'auto',fontSize:'7px'}}>Score: {score}</span>
      </header>
      <div className="racing-canvas-wrap">
        <canvas ref={canvasRef} width={300} height={260} className="racing-canvas" />
        {!started && <div className="racing-overlay"><button className="racing-start" onClick={startGame}>START RACE</button></div>}
        {gameOver && <div className="racing-overlay"><div className="racing-go">GAME OVER<br/>Score: {score}</div><button className="racing-start" onClick={startGame}>RETRY</button></div>}
      </div>
      <div className="racing-controls">
        <button onClick={() => { const g = gameRef.current; if (g.carX > 20) g.carX -= 30; }}>◀</button>
        <button onClick={() => { const g = gameRef.current; if (g.carX < 260) g.carX += 30; }}>▶</button>
      </div>
    </div>
  );
}

export default Racing;
