import { useState, useEffect, useRef } from 'react';
import { useApp, wallpapers } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './OSShell.css';

function OSShell() {
  const { 
    setActiveApp, notifications, appStack, showSwitcher, setShowSwitcher, 
    switchToApp, closeAppFromSwitcher, addNotification, wallpaper, 
    customWallpaper, isFullscreen, setIsFullscreen,
    widgets, folders
  } = useApp();
  const [batteryLevel, setBatteryLevel] = useState(100);
  const [batteryCharging, setBatteryCharging] = useState(false);
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  const wallpaperStyle = wallpapers[wallpaper] || wallpapers.none;
  const wallpaperBg = wallpaper === 'custom' && customWallpaper
    ? `url(${customWallpaper})`
    : wallpaperStyle.pattern === 'none' 
      ? 'var(--gb-bg)' 
      : `${wallpaperStyle.pattern}, var(--gb-bg)`;

  useEffect(() => {
    const getBattery = async () => {
      if ('getBattery' in navigator) {
        try {
          const battery = await navigator.getBattery();
          setBatteryLevel(Math.round(battery.level * 100));
          setBatteryCharging(battery.charging);
          
          battery.addEventListener('levelchange', () => {
            setBatteryLevel(Math.round(battery.level * 100));
          });
          battery.addEventListener('chargingchange', () => {
            setBatteryCharging(battery.charging);
          });
        } catch (e) {
          console.warn('Battery API not available');
        }
      }
    };
    getBattery();
  }, []);

  useEffect(() => {
    if (isFullscreen) {
      document.body.classList.add('fullscreen-mode');
    } else {
      document.body.classList.remove('fullscreen-mode');
    }
  }, [isFullscreen]);

  const toggleFullscreen = () => {
    soundEngine.playSelect();
    setIsFullscreen(!isFullscreen);
    if (!isFullscreen) {
      addNotification('Fullscreen ON - Press F or Esc to exit');
    } else {
      addNotification('Fullscreen OFF');
    }
  };

  const handleAppClick = (type) => {
    soundEngine.playSelect();
    setActiveApp({ type });
  };

  const handleFolderClick = (folder) => {
    soundEngine.playSelect();
    setActiveApp({ type: 'folder', folder });
  };

  const openHelp = () => {
    soundEngine.playSelect();
    window.dispatchEvent(new CustomEvent('gb:toggle-help'));
  };

  const openQuickSettings = () => {
    soundEngine.playSelect();
    setActiveApp({ type: 'quickSettings' });
  };

  const now = new Date();
  const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const getBatteryIcon = () => {
    if (batteryCharging) return '🔌';
    if (batteryLevel > 75) return '🟢';
    if (batteryLevel > 50) return '🟡';
    if (batteryLevel > 20) return '🟠';
    return '🔴';
  };

  const allApps = [
    { type: 'fileManager', icon: '📁', label: 'FILES' },
    { type: 'notes', icon: '📝', label: 'NOTES' },
    { type: 'calculator', icon: '🔢', label: 'CALC' },
    { type: 'calendar', icon: '📅', label: 'DATE' },
    { type: 'musicPlayer', icon: '🎵', label: 'MUSIC' },
    { type: 'systemStats', icon: '📊', label: 'STATS' },
    { type: 'terminal', icon: '💻', label: 'TERM' },
    { type: 'codeEditor', icon: '⌨️', label: 'CODE' },
    { type: 'browser', icon: '🌐', label: 'WEB' },
    { type: 'chess', icon: '♟️', label: 'CHESS' },
    { type: 'racing', icon: '🏎️', label: 'RACE' },
    { type: 'pokemon', icon: '⚡', label: 'PKMN' },
    { type: 'tetris', icon: '🧱', label: 'TETRIS' },
    { type: 'snake', icon: '🐍', label: 'SNAKE' },
    { type: 'weather', icon: '🌤', label: 'WEATHER' },
    { type: 'alarm', icon: '⏰', label: 'CLOCK' },
    { type: 'chatbot', icon: '🤖', label: 'GB-AI' },
    { type: 'screenshot', icon: '📸', label: 'PHOTO' },
    { type: 'themeStore', icon: '🛍️', label: 'STORE' },
    { type: 'settings', icon: '⚙️', label: 'SET' },
  ];

  const folderAppIds = folders.flatMap(f => f.apps);
  const unfiledApps = allApps.filter(app => !folderAppIds.includes(app.type));

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e) => {
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchStartX.current - touchEndX;
    const diffY = touchStartY.current - touchEndY;
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      soundEngine.playMove();
    }
  };

  return (
    <div className="os-shell">
      {notifications.length > 0 && (
        <div className="notification-tray">
          {notifications.map(n => (
            <div key={n.id} className="notification-toast">{n.msg}</div>
          ))}
        </div>
      )}

      {showSwitcher && appStack.length > 0 && (
        <div className="app-switcher-overlay">
          <div className="app-switcher-title">Running Apps</div>
          {appStack.map(app => (
            <div key={app.type} className="switcher-item">
              <span className="switcher-name" onClick={() => switchToApp(app)}>{app.type}</span>
              <span className="switcher-close" onClick={() => closeAppFromSwitcher(app.type)}>×</span>
            </div>
          ))}
          <button className="switcher-dismiss" onClick={() => setShowSwitcher(false)}>Close</button>
        </div>
      )}

      <div className="status-bar">
        <span>{getBatteryIcon()}{batteryLevel}%</span>
        <div className="status-icons">
          <button className="status-help" onClick={openHelp}>?</button>
          <span>📶</span>
          <span>•••</span>
          <button className="status-qs" onClick={openQuickSettings}>⚡</button>
          <button className={`status-fullscreen ${isFullscreen ? 'active' : ''}`} onClick={toggleFullscreen}>⛶</button>
          <span>{time}</span>
        </div>
      </div>

      {isFullscreen && (
        <button className="fullscreen-exit" onClick={toggleFullscreen}>⛶ EXIT</button>
      )}

      <div 
        className="desktop-grid" 
        style={{ 
          background: wallpaperBg,
          backgroundSize: wallpaper === 'custom' ? 'cover' : (wallpaperStyle.pattern === 'none' ? 'auto' : '20px 20px'),
          backgroundPosition: wallpaper === 'custom' ? 'center' : 'initial'
        }}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {folders.map(folder => (
          <div key={folder.id} className="app-icon folder-icon" onClick={() => handleFolderClick(folder)}>
            <div className="app-box folder-box" style={{ backgroundColor: folder.color }}>
              <span className="folder-icon-inner">📁</span>
            </div>
            <span className="app-label">{folder.name.toUpperCase()}</span>
          </div>
        ))}

        {unfiledApps.map(app => (
          <div key={app.type} className="app-icon" onClick={() => handleAppClick(app.type)}>
            <div className="app-box">{app.icon}</div>
            <span className="app-label">{app.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OSShell;
