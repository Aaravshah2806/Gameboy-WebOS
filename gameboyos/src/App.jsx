import { useState, useEffect } from 'react';
import { AppProvider, useApp, themes, palettes, wallpapers } from './core/AppContext';
import { soundEngine } from './sound/SoundEngine';
import BootScreen from './boot/BootScreen';
import OSShell from './shell/OSShell';
import FileManager from './apps/FileManager';
import Notes from './apps/Notes';
import TextEditor from './apps/TextEditor';
import Calculator from './apps/Calculator';
import Calendar from './apps/Calendar';
import MusicPlayer from './apps/MusicPlayer';
import SystemStats from './apps/SystemStats';
import Terminal from './apps/Terminal';
import Settings from './apps/Settings';
import CodeEditor from './apps/CodeEditor';
import Browser from './apps/Browser';
import Chess from './apps/Chess';
import Racing from './apps/Racing';
import Pokemon from './apps/Pokemon';
import Weather from './apps/Weather';
import Alarm from './apps/Alarm';
import ChatBot from './apps/ChatBot';
import Snake from './apps/Snake';
import Tetris from './apps/Tetris';
import QuickSettings from './apps/QuickSettings';
import Screenshot from './apps/Screenshot';
import ThemeStore from './apps/ThemeStore';
import Folder from './apps/Folder';
import KeyboardHelp from './components/KeyboardHelp';
import './App.css';

function ThemeWrapper({ children }) {
  const { currentTheme, currentPalette, soundEnabled, soundTheme, wallpaper } = useApp();
  const theme = themes[currentTheme];
  const palette = palettes[currentPalette];
  const wallpaperStyle = wallpapers[wallpaper] || wallpapers.none;

  useEffect(() => {
    document.documentElement.style.setProperty('--gb-shell', theme.shell);
    document.documentElement.style.setProperty('--gb-btn', theme.buttons);
    document.documentElement.style.setProperty('--gb-bg', palette.bg);
    document.documentElement.style.setProperty('--gb-dark', palette.dark);
    document.documentElement.style.setProperty('--gb-mid', palette.mid);
    document.documentElement.style.setProperty('--gb-light', palette.light);
    document.documentElement.style.setProperty('--gb-off', palette.off);
    soundEngine.setEnabled(soundEnabled);
    soundEngine.setTheme(soundTheme);
  }, [theme, palette, soundEnabled, soundTheme]);

  return children;
}

function AppContent() {
  const [booted, setBooted] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const { activeApp, setActiveApp, isFullscreen, setIsFullscreen } = useApp();

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === '?' || e.key === 'h' || e.key === 'H') {
        setShowHelp(prev => !prev);
      } else if (e.key === 'Escape') {
        if (showHelp) {
          setShowHelp(false);
        } else if (isFullscreen) {
          setIsFullscreen(false);
        } else if (activeApp) {
          setActiveApp(null);
        }
      } else if (e.key === 'f' || e.key === 'F') {
        setIsFullscreen(prev => !prev);
      }
    };
    const handleToggleHelp = () => setShowHelp(prev => !prev);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('gb:toggle-help', handleToggleHelp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('gb:toggle-help', handleToggleHelp);
    };
  }, [activeApp, showHelp, setActiveApp, isFullscreen, setIsFullscreen]);

  const dispatchKey = (key) => {
    soundEngine.playMove();
    window.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  };

  const handleBButton = () => {
    soundEngine.playSelect();
    if (activeApp) setActiveApp(null); // B = go back to home
  };

  const handleAButton = () => {
    soundEngine.playConfirm();
    window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  };

  const renderApp = () => {
    if (!activeApp) return <OSShell />;
    switch (activeApp.type) {
      case 'fileManager': return <FileManager />;
      case 'notes': return <Notes />;
      case 'textEditor': return <TextEditor />;
      case 'calculator': return <Calculator />;
      case 'calendar': return <Calendar />;
      case 'musicPlayer': return <MusicPlayer />;
      case 'systemStats': return <SystemStats />;
      case 'terminal': return <Terminal />;
      case 'weather': return <Weather />;
      case 'alarm': return <Alarm />;
      case 'chatbot': return <ChatBot />;
      case 'snake': return <Snake />;
      case 'tetris': return <Tetris />;
      case 'quickSettings': return <QuickSettings />;
      case 'screenshot': return <Screenshot />;
      case 'themeStore': return <ThemeStore />;
      case 'settings': return <Settings />;
      case 'codeEditor': return <CodeEditor />;
      case 'browser': return <Browser />;
      case 'chess': return <Chess />;
      case 'racing': return <Racing />;
      case 'pokemon': return <Pokemon />;
      case 'folder': return <Folder />;
      default: return <OSShell />;
    }
  };

  return (
    <ThemeWrapper>
      {showHelp && <KeyboardHelp onClose={() => setShowHelp(false)} />}
      <div className="gb-shell" style={{ backgroundColor: 'var(--gb-shell)' }}>
        {!booted ? (
          <>
            <div className="screen-header">
              <span className="header-line"></span>
              <span className="header-text">DOT MATRIX WITH STEREO SOUND</span>
              <span className="header-line"></span>
            </div>
            <BootScreen onComplete={() => setBooted(true)} />
          </>
        ) : (
          <>
            <div className="screen-header">
              <span className="header-line"></span>
              <span className="header-text">DOT MATRIX WITH STEREO SOUND</span>
              <span className="header-line"></span>
            </div>
            <div className="screen-container">
              <div className="scanlines"></div>
              {renderApp()}
            </div>
          </>
        )}

        <div className="controls-area">
          <div className="dpad">
            <div className="dpad-horizontal"></div>
            <div className="dpad-vertical"></div>
            <div className="dpad-center"></div>
            <div className="dpad-btn dpad-up" onClick={() => dispatchKey('ArrowUp')}></div>
            <div className="dpad-btn dpad-down" onClick={() => dispatchKey('ArrowDown')}></div>
            <div className="dpad-btn dpad-left" onClick={() => dispatchKey('ArrowLeft')}></div>
            <div className="dpad-btn dpad-right" onClick={() => dispatchKey('ArrowRight')}></div>
          </div>
          <div className="action-buttons">
            <div className="btn-container">
              <button className="action-btn red-btn" onClick={handleBButton}></button>
              <span className="btn-label">B</span>
            </div>
            <div className="btn-container">
              <button className="action-btn red-btn" onClick={handleAButton}></button>
              <span className="btn-label">A</span>
            </div>
          </div>
        </div>

        <div className="start-select-area">
          <SelectButton />
          <div className="small-btn" onClick={() => { if (booted) setBooted(false); }}></div>
        </div>
        <div className="start-select-labels">
          <span className="btn-label">SELECT</span>
          <span className="btn-label">START</span>
        </div>
      </div>
    </ThemeWrapper>
  );
}

function SelectButton() {
  const { showSwitcher, setShowSwitcher } = useApp();
  return <div className="small-btn" onClick={() => setShowSwitcher(!showSwitcher)}></div>;
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
