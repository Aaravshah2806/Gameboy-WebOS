import { useState, useEffect } from 'react';
import { useApp } from '../core/AppContext';
import './SystemStats.css';

function SystemStats() {
  const { setActiveApp, themes, currentTheme, palettes, currentPalette } = useApp();
  const [stats, setStats] = useState({
    uptime: 0,
    memory: 0,
    apps: 0
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setStats({
        uptime: stats.uptime + 1,
        memory: Math.floor(Math.random() * 20 + 30),
        apps: 8
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatUptime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleBack = () => setActiveApp(null);

  return (
    <div className="app-screen stats-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>📊 STATS</span>
      </header>
      
      <div className="stats-grid">
        <div className="stat-box">
          <div className="stat-label">UPTIME</div>
          <div className="stat-value">{formatUptime(stats.uptime)}</div>
        </div>
        
        <div className="stat-box">
          <div className="stat-label">MEMORY</div>
          <div className="stat-value">{stats.memory} MB</div>
        </div>
        
        <div className="stat-box">
          <div className="stat-label">APPS</div>
          <div className="stat-value">{stats.apps}</div>
        </div>
        
        <div className="stat-box">
          <div className="stat-label">THEME</div>
          <div className="stat-value">{themes[currentTheme].name}</div>
        </div>
        
        <div className="stat-box">
          <div className="stat-label">PALETTE</div>
          <div className="stat-value">{palettes[currentPalette].name}</div>
        </div>
        
        <div className="stat-box">
          <div className="stat-label">VERSION</div>
          <div className="stat-value">1.0.0</div>
        </div>
      </div>
      
      <div className="system-info">
        <div className="info-title">GAME BOY WEBOS</div>
        <div className="info-text">Built with React + Vite</div>
        <div className="info-text">2026 Nintendo-ish</div>
      </div>
    </div>
  );
}

export default SystemStats;
