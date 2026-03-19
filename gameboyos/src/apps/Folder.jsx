import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Folder.css';

function Folder() {
  const { activeApp, setActiveApp } = useApp();
  const folder = activeApp?.folder;

  const handleBack = () => {
    soundEngine.playSelect();
    setActiveApp(null);
  };

  const handleAppClick = (type) => {
    soundEngine.playSelect();
    setActiveApp({ type });
  };

  if (!folder) {
    return (
      <div className="app-screen">
        <header className="app-header">
          <button className="back-btn" onClick={handleBack}>←</button>
          <span>📁 FOLDER</span>
        </header>
        <div className="folder-empty">Folder not found</div>
      </div>
    );
  }

  const appIcons = {
    snake: '🐍', chess: '♟️', racing: '🏎️', pokemon: '⚡',
    calculator: '🔢', terminal: '💻', codeEditor: '⌨️'
  };

  const appLabels = {
    snake: 'SNAKE', chess: 'CHESS', racing: 'RACE', pokemon: 'PKMN',
    calculator: 'CALC', terminal: 'TERM', codeEditor: 'CODE'
  };

  return (
    <div className="app-screen">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>📁 {folder.name.toUpperCase()}</span>
      </header>
      
      <div className="folder-content">
        <div className="folder-grid">
          {folder.apps.map(appType => (
            <div 
              key={appType} 
              className="app-icon"
              onClick={() => handleAppClick(appType)}
            >
              <div className="app-box" style={{ backgroundColor: folder.color }}>
                {appIcons[appType] || '📦'}
              </div>
              <span className="app-label">{appLabels[appType] || appType.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Folder;
