import { useApp, themes, palettes, soundThemes, wallpapers } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Settings.css';

function Settings() {
  const { 
    currentTheme, setCurrentTheme,
    currentPalette, setCurrentPalette,
    soundEnabled, setSoundEnabled,
    soundTheme, setSoundTheme,
    scanlinesEnabled, setScanlinesEnabled,
    startupName, setStartupName,
    wallpaper, setWallpaper,
    setActiveApp, addNotification
  } = useApp();

  const handleBack = () => setActiveApp(null);

  const handleThemeChange = (key) => {
    const theme = themes[key];
    if (theme.type === 'achievement') {
      addNotification('🔒 Unlock in Theme Store');
      return;
    }
    setCurrentTheme(key);
    soundEngine.playConfirm();
    addNotification(`Theme: ${theme.name}`);
  };

  const handleSoundTheme = (key) => {
    setSoundTheme(key);
    soundEngine.setTheme(key);
    soundEngine.playConfirm();
    addNotification(`Sound: ${soundThemes[key].name}`);
  };

  const openThemeStore = () => {
    soundEngine.playConfirm();
    setActiveApp({ type: 'themeStore' });
  };

  return (
    <div className="app-screen">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>⚙️ SET</span>
      </header>
      
      <div className="settings-content">
        <section className="setting-group">
          <h3>Startup Name</h3>
          <input
            className="startup-name-input"
            value={startupName}
            onChange={(e) => setStartupName(e.target.value)}
            maxLength={12}
            placeholder="GameBoy"
          />
        </section>

        <section className="setting-group">
          <div className="setting-header">
            <h3>Shell Theme</h3>
            <button className="store-link" onClick={openThemeStore}>🛍️ Store</button>
          </div>
          <div className="theme-grid">
            {Object.entries(themes).map(([key, theme]) => (
              <button
                key={key}
                className={`theme-btn ${currentTheme === key ? 'active' : ''} ${theme.type === 'achievement' ? 'locked' : ''}`}
                style={{ backgroundColor: theme.shell }}
                onClick={() => handleThemeChange(key)}
              >
                {theme.name}
                {theme.type === 'achievement' && <span className="lock-icon">🔒</span>}
              </button>
            ))}
          </div>
        </section>

        <section className="setting-group">
          <h3>Screen Palette</h3>
          <div className="palette-grid">
            {Object.entries(palettes).map(([key, palette]) => (
              <button
                key={key}
                className={`palette-btn ${currentPalette === key ? 'active' : ''}`}
                onClick={() => { setCurrentPalette(key); soundEngine.playConfirm(); }}
              >
                <div className="palette-preview">
                  <div className="swatch" style={{ backgroundColor: palette.dark }}></div>
                  <div className="swatch" style={{ backgroundColor: palette.mid }}></div>
                  <div className="swatch" style={{ backgroundColor: palette.light }}></div>
                  <div className="swatch" style={{ backgroundColor: palette.off }}></div>
                  <div className="swatch" style={{ backgroundColor: palette.bg }}></div>
                </div>
                <span className="palette-name">{palette.name}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="setting-group">
          <h3>Sound Theme</h3>
          <div className="theme-grid">
            {Object.entries(soundThemes).map(([key, st]) => (
              <button
                key={key}
                className={`theme-btn ${soundTheme === key ? 'active' : ''}`}
                style={{ backgroundColor: soundTheme === key ? 'var(--gb-dark)' : 'var(--gb-off)', color: soundTheme === key ? 'var(--gb-bg)' : 'var(--gb-dark)' }}
                onClick={() => handleSoundTheme(key)}
              >
                {st.name}
              </button>
            ))}
          </div>
        </section>

        <section className="setting-group">
          <h3>Display</h3>
          <label className="toggle-row">
            <span>🔊 Sound</span>
            <input type="checkbox" checked={soundEnabled} onChange={(e) => { setSoundEnabled(e.target.checked); soundEngine.setEnabled(e.target.checked); }} />
          </label>
          <label className="toggle-row">
            <span>📺 Scanlines</span>
            <input type="checkbox" checked={scanlinesEnabled} onChange={(e) => setScanlinesEnabled(e.target.checked)} />
          </label>
        </section>

        <section className="setting-group">
          <h3>Wallpaper</h3>
          <div className="wallpaper-grid">
            {Object.entries(wallpapers).map(([key, wp]) => (
              <button
                key={key}
                className={`wallpaper-btn ${wallpaper === key ? 'active' : ''}`}
                style={{ background: key === 'none' ? 'var(--gb-bg)' : `${wp.pattern}, var(--gb-bg)`, backgroundSize: '12px 12px' }}
                onClick={() => { setWallpaper(key); soundEngine.playConfirm(); addNotification(`Wallpaper: ${wp.name}`); }}
              >
                {wp.name}
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

export default Settings;
