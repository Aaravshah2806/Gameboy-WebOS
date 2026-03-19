import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './QuickSettings.css';

function QuickSettings() {
  const { 
    setActiveApp,
    soundEnabled, setSoundEnabled,
    currentTheme, setCurrentTheme,
    themes,
    addNotification,
    isFullscreen, setIsFullscreen
  } = useApp();

  const handleBack = () => setActiveApp(null);

  const toggleSound = () => {
    const newValue = !soundEnabled;
    setSoundEnabled(newValue);
    soundEngine.setEnabled(newValue);
    addNotification(newValue ? 'Sound ON' : 'Sound OFF');
  };

  const cycleTheme = () => {
    const themeKeys = Object.keys(themes);
    const currentIndex = themeKeys.indexOf(currentTheme);
    const nextIndex = (currentIndex + 1) % themeKeys.length;
    setCurrentTheme(themeKeys[nextIndex]);
    addNotification(`Theme: ${themes[themeKeys[nextIndex]].name}`);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
    addNotification(isFullscreen ? 'Fullscreen OFF' : 'Fullscreen ON - Press F to toggle');
  };

  const quickActions = [
    { icon: soundEnabled ? '🔊' : '🔇', label: soundEnabled ? 'Sound ON' : 'Sound OFF', action: toggleSound },
    { icon: '🎨', label: 'Change Theme', action: cycleTheme },
    { icon: '⛶', label: isFullscreen ? 'Exit Full' : 'Fullscreen', action: toggleFullscreen },
    { icon: '⚙️', label: 'All Settings', action: () => setActiveApp({ type: 'settings' }) },
    { icon: '💾', label: 'About', action: () => addNotification('GameBoy WebOS v1.0') },
  ];

  return (
    <div className="app-screen quick-settings-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>QUICK SETTINGS</span>
      </header>

      <div className="qs-grid">
        {quickActions.map((item, i) => (
          <button key={i} className="qs-btn" onClick={() => { soundEngine.playSelect(); item.action(); }}>
            <span className="qs-icon">{item.icon}</span>
            <span className="qs-label">{item.label}</span>
          </button>
        ))}
      </div>

      <div className="qs-info">
        <div className="qs-info-row">
          <span>Theme:</span>
          <span>{themes[currentTheme]?.name || 'Classic Grey'}</span>
        </div>
        <div className="qs-info-row">
          <span>Sound:</span>
          <span>{soundEnabled ? 'ON' : 'OFF'}</span>
        </div>
      </div>
    </div>
  );
}

export default QuickSettings;
