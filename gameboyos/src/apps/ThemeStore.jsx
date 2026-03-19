import { useState } from 'react';
import { useApp, themes } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './ThemeStore.css';

const STORE_THEMES = {
  free: Object.entries(themes).filter(([, t]) => t.type === 'free'),
  achievement: Object.entries(themes).filter(([, t]) => t.type === 'achievement'),
};

const ACHIEVEMENTS = {
  snake: { name: 'Snake Master', desc: 'Play Snake 5 times', target: 5, key: 'snakeGames' },
  calculator: { name: 'Math Whiz', desc: 'Use Calculator 10 times', target: 10, key: 'calculatorUses' },
  apps: { name: 'Explorer', desc: 'Open all apps', target: 1, key: 'allAppsOpened' },
  screenshot: { name: 'Photographer', desc: 'Take 3 screenshots', target: 3, key: 'screenshots' },
};

function ThemeStore() {
  const { setActiveApp, currentTheme, setCurrentTheme, addNotification } = useApp();
  const [category, setCategory] = useState('free');

  const handleBack = () => setActiveApp(null);

  const handleApply = (key) => {
    const theme = themes[key];
    if (theme.type === 'free') {
      setCurrentTheme(key);
      soundEngine.playConfirm();
      addNotification(`Applied: ${theme.name}`);
    } else {
      addNotification('🔒 Complete achievements to unlock');
    }
  };

  const handlePreview = (key) => {
    soundEngine.playSelect();
    addNotification(`Preview: ${themes[key].name}`);
  };

  const getUnlockProgress = (unlockKey) => {
    const achievement = ACHIEVEMENTS[unlockKey];
    if (!achievement) return { current: 0, target: 1, percent: 0 };
    const saved = JSON.parse(localStorage.getItem('gb_achievements') || '{}');
    const current = saved[achievement.key] || 0;
    return { current, target: achievement.target, percent: Math.min(100, (current / achievement.target) * 100) };
  };

  return (
    <div className="app-screen theme-store">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>🛍️ STORE</span>
      </header>

      <div className="store-tabs">
        <button 
          className={`store-tab ${category === 'free' ? 'active' : ''}`}
          onClick={() => { setCategory('free'); soundEngine.playMove(); }}
        >
          FREE
        </button>
        <button 
          className={`store-tab ${category === 'achievement' ? 'active' : ''}`}
          onClick={() => { setCategory('achievement'); soundEngine.playMove(); }}
        >
          🔒 UNLOCK
        </button>
      </div>

      <div className="store-content">
        {category === 'free' && (
          <div className="theme-section">
            <div className="section-title">Free Themes</div>
            <div className="theme-grid">
              {STORE_THEMES.free.map(([key, theme]) => (
                <div 
                  key={key}
                  className={`theme-card ${currentTheme === key ? 'active' : ''}`}
                  onClick={() => handleApply(key)}
                >
                  <div className="theme-preview" style={{ backgroundColor: theme.shell }}>
                    <div className="theme-buttons" style={{ backgroundColor: theme.buttons }}></div>
                  </div>
                  <div className="theme-info">
                    <div className="theme-name">{theme.name}</div>
                    <div className="theme-badge free">FREE</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {category === 'achievement' && (
          <div className="theme-section">
            <div className="section-title">Unlock with Achievements</div>
            
            {STORE_THEMES.achievement.map(([key, theme]) => {
              const progress = getUnlockProgress(theme.unlock);
              const isUnlocked = progress.percent >= 100;
              
              return (
                <div 
                  key={key}
                  className={`theme-card locked ${isUnlocked ? 'unlocked' : ''}`}
                  onClick={() => isUnlocked ? handleApply(key) : handlePreview(key)}
                >
                  <div className="theme-preview" style={{ backgroundColor: theme.shell }}>
                    <div className="theme-buttons" style={{ backgroundColor: theme.buttons }}></div>
                    {!isUnlocked && <div className="lock-overlay">🔒</div>}
                  </div>
                  <div className="theme-info">
                    <div className="theme-name">{theme.name}</div>
                    {!isUnlocked ? (
                      <>
                        <div className="achievement-req">
                          {ACHIEVEMENTS[theme.unlock]?.name || 'Unknown'}
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${progress.percent}%` }}></div>
                        </div>
                        <div className="progress-text">
                          {progress.current}/{progress.target}
                        </div>
                      </>
                    ) : (
                      <div className="theme-badge unlocked">UNLOCKED ✓</div>
                    )}
                  </div>
                </div>
              );
            })}

            <div className="achievements-section">
              <div className="section-title">Your Achievements</div>
              {Object.entries(ACHIEVEMENTS).map(([key, achievement]) => {
                const saved = JSON.parse(localStorage.getItem('gb_achievements') || '{}');
                const current = saved[achievement.key] || 0;
                const isComplete = current >= achievement.target;
                
                return (
                  <div key={key} className={`achievement-card ${isComplete ? 'complete' : ''}`}>
                    <div className="achievement-icon">{isComplete ? '🏆' : '🎯'}</div>
                    <div className="achievement-info">
                      <div className="achievement-name">{achievement.name}</div>
                      <div className="achievement-desc">{achievement.desc}</div>
                      <div className="achievement-progress">
                        <div className="mini-progress">
                          <div className="mini-fill" style={{ width: `${Math.min(100, (current / achievement.target) * 100)}%` }}></div>
                        </div>
                        <span>{current}/{achievement.target}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ThemeStore;
