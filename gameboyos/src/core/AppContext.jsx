import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AppContext = createContext();

export const themes = {
  classicGrey: { name: 'Classic Grey', shell: '#A8A8A8', buttons: '#8B1D4F', accent: '#306230', type: 'free' },
  atomicPurple: { name: 'Atomic Purple', shell: '#8B5CF6', buttons: '#8B1D4F', accent: '#6D28D9', type: 'free' },
  pikachuYellow: { name: 'Pikachu Yellow', shell: '#FBBF24', buttons: '#EF4444', accent: '#D97706', type: 'free' },
  midnightBlack: { name: 'Midnight Black', shell: '#1F2937', buttons: '#DC2626', accent: '#111827', type: 'free' },
  roseGold: { name: 'Rose Gold', shell: '#B76E79', buttons: '#D4A574', accent: '#E8C4B8', type: 'achievement', unlock: 'snake' },
  mintFresh: { name: 'Mint Fresh', shell: '#98FF98', buttons: '#50C878', accent: '#7FFFD4', type: 'achievement', unlock: 'calculator' },
  coralReef: { name: 'Coral Reef', shell: '#FF7F50', buttons: '#FF6B6B', accent: '#FFB347', type: 'achievement', unlock: 'apps' },
  slatePro: { name: 'Slate Pro', shell: '#708090', buttons: '#4A5568', accent: '#A0AEC0', type: 'achievement', unlock: 'screenshot' }
};

export const palettes = {
  original: { name: 'Green Mono', bg: '#9BBC0F', dark: '#0F380F', mid: '#306230', light: '#8BAC0F', off: '#C4CFA1' },
  pocket: { name: 'LCD White', bg: '#FFFFFF', dark: '#000000', mid: '#333333', light: '#666666', off: '#CCCCCC' },
  blue: { name: 'Backlit Blue', bg: '#4A90D9', dark: '#1A365D', mid: '#2B6CB0', light: '#63B3ED', off: '#90CDF4' },
  sunset: { name: 'Sunset', bg: '#FFD700', dark: '#4A1C1C', mid: '#8B4513', light: '#D2691E', off: '#FFE4B5' },
  ocean: { name: 'Ocean', bg: '#66CCFF', dark: '#001A33', mid: '#006699', light: '#3399CC', off: '#B3E5FC' },
  matrix: { name: 'Matrix', bg: '#00FF00', dark: '#000000', mid: '#003300', light: '#33FF33', off: '#99FF99' },
  berry: { name: 'Berry', bg: '#DDA0DD', dark: '#2D1B4E', mid: '#7B4FA6', light: '#A855C7', off: '#E6D1E6' },
  mono: { name: 'Mono', bg: '#FFFFFF', dark: '#000000', mid: '#666666', light: '#999999', off: '#DDDDDD' },
  retroOrange: { name: 'Retro Orange', bg: '#FF8C00', dark: '#1A0F00', mid: '#8B4513', light: '#D2691E', off: '#FFDAB9' }
};

export const soundThemes = {
  classic: { name: 'Classic', waveType: 'square', freqMultiplier: 1 },
  digital: { name: 'Digital', waveType: 'sine', freqMultiplier: 1.2 },
  silent: { name: 'Silent', waveType: 'square', freqMultiplier: 0 }
};

export const wallpapers = {
  none: { name: 'None', pattern: 'none' },
  stars: { name: 'Stars', pattern: `
    radial-gradient(circle at 20% 30%, rgba(255,255,255,0.3) 1px, transparent 1px),
    radial-gradient(circle at 60% 70%, rgba(255,255,255,0.2) 1px, transparent 1px),
    radial-gradient(circle at 80% 20%, rgba(255,255,255,0.25) 1px, transparent 1px),
    radial-gradient(circle at 40% 80%, rgba(255,255,255,0.15) 1px, transparent 1px),
    radial-gradient(circle at 10% 60%, rgba(255,255,255,0.2) 1px, transparent 1px)
  ` },
  grid: { name: 'Grid', pattern: `
    linear-gradient(var(--gb-mid) 1px, transparent 1px),
    linear-gradient(90deg, var(--gb-mid) 1px, transparent 1px)
  ` },
  dots: { name: 'Dots', pattern: `
    radial-gradient(circle, var(--gb-mid) 1px, transparent 1px)
  ` }
};

const APP_TYPES = ['fileManager', 'notes', 'calculator', 'calendar', 'musicPlayer', 'systemStats', 'terminal', 'codeEditor', 'browser', 'chess', 'racing', 'pokemon', 'snake', 'weather', 'alarm', 'chatbot', 'screenshot', 'settings'];

export function AppProvider({ children }) {
  const [currentTheme, setCurrentTheme] = useState('classicGrey');
  const [currentPalette, setCurrentPalette] = useState('original');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [soundTheme, setSoundTheme] = useState('classic');
  const [scanlinesEnabled, setScanlinesEnabled] = useState(true);
  const [activeApp, setActiveApp] = useState(null);
  const [appStack, setAppStack] = useState([]);
  const [showSwitcher, setShowSwitcher] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [startupName, setStartupName] = useState(() => localStorage.getItem('gb_startupName') || 'GameBoy');
  const [wallpaper, setWallpaper] = useState(() => localStorage.getItem('gb_wallpaper') || 'none');
  const [lockPin, setLockPin] = useState(() => localStorage.getItem('gb_lockPin') || '');
  const [isLocked, setIsLocked] = useState(() => !!localStorage.getItem('gb_lockPin'));
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [geminiApiKey, setGeminiApiKey] = useState(() => localStorage.getItem('gb_gemini_key') || '');
  const [customWallpaper, setCustomWallpaper] = useState(() => localStorage.getItem('gb_custom_wallpaper') || '');
  
  const [folders, setFolders] = useState(() => {
    const saved = localStorage.getItem('gb_folders');
    return saved ? JSON.parse(saved) : [
      { id: 'games', name: 'Games', color: '#e74c3c', apps: ['snake', 'tetris', 'chess', 'racing', 'pokemon'] },
      { id: 'tools', name: 'Tools', color: '#3498db', apps: ['calculator', 'terminal', 'codeEditor'] }
    ];
  });

  const [files, setFiles] = useState(() => {
    const saved = localStorage.getItem('gb_files');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'hello.js', type: 'code', content: '// Welcome to GameBoy WebOS\nconsole.log("Hello World!");' },
      { id: 2, name: 'Notes.txt', type: 'text', content: 'Hello World!' },
      { id: 3, name: 'Todo.txt', type: 'text', content: '- Buy groceries\n- Walk dog' }
    ];
  });

  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('gb_achievements');
    return saved ? JSON.parse(saved) : {
      snakeGames: 0,
      calculatorUses: 0,
      screenshots: 0,
      allAppsOpened: 0,
      appsDiscovered: []
    };
  });

  useEffect(() => { localStorage.setItem('gb_achievements', JSON.stringify(achievements)); }, [achievements]);
  useEffect(() => { localStorage.setItem('gb_files', JSON.stringify(files)); }, [files]);
  useEffect(() => { localStorage.setItem('gb_startupName', startupName); }, [startupName]);
  useEffect(() => { localStorage.setItem('gb_wallpaper', wallpaper); }, [wallpaper]);
  useEffect(() => { localStorage.setItem('gb_lockPin', lockPin); }, [lockPin]);
  useEffect(() => { localStorage.setItem('gb_gemini_key', geminiApiKey); }, [geminiApiKey]);
  useEffect(() => { localStorage.setItem('gb_custom_wallpaper', customWallpaper); }, [customWallpaper]);
  useEffect(() => { localStorage.setItem('gb_folders', JSON.stringify(folders)); }, [folders]);

  const checkUnlocks = useCallback(() => {
    let newUnlocks = [];
    
    if (achievements.snakeGames >= 5) newUnlocks.push('roseGold');
    if (achievements.calculatorUses >= 10) newUnlocks.push('mintFresh');
    if (achievements.screenshots >= 3) newUnlocks.push('slatePro');
    if (achievements.appsDiscovered.length >= APP_TYPES.length) {
      setAchievements(prev => ({ ...prev, allAppsOpened: 1 }));
      newUnlocks.push('coralReef');
    }
    
    return newUnlocks;
  }, [achievements]);

  const trackAchievement = useCallback((type) => {
    setAchievements(prev => {
      const updated = { ...prev };
      switch (type) {
        case 'snake':
          updated.snakeGames = (prev.snakeGames || 0) + 1;
          break;
        case 'calculator':
          updated.calculatorUses = (prev.calculatorUses || 0) + 1;
          break;
        case 'screenshot':
          updated.screenshots = (prev.screenshots || 0) + 1;
          break;
        case 'app':
          if (activeApp && !prev.appsDiscovered.includes(activeApp.type)) {
            updated.appsDiscovered = [...prev.appsDiscovered, activeApp.type];
          }
          break;
      }
      return updated;
    });
  }, [activeApp]);

  useEffect(() => {
    localStorage.setItem('gb_theme', currentTheme);
    localStorage.setItem('gb_palette', currentPalette);
    localStorage.setItem('gb_sound', soundEnabled);
    localStorage.setItem('gb_soundTheme', soundTheme);
    localStorage.setItem('gb_scanlines', scanlinesEnabled);
  }, [currentTheme, currentPalette, soundEnabled, soundTheme, scanlinesEnabled]);

  useEffect(() => {
    const t = localStorage.getItem('gb_theme');
    const p = localStorage.getItem('gb_palette');
    const s = localStorage.getItem('gb_sound');
    const st = localStorage.getItem('gb_soundTheme');
    const sc = localStorage.getItem('gb_scanlines');
    if (t) setCurrentTheme(t);
    if (p) setCurrentPalette(p);
    if (s !== null) setSoundEnabled(s === 'true');
    if (st) setSoundTheme(st);
    if (sc !== null) setScanlinesEnabled(sc === 'true');
  }, []);

  // Multitasking
  const switchToApp = useCallback((app) => {
    if (activeApp) {
      setAppStack(prev => [...prev.filter(a => a.type !== app.type), activeApp]);
    }
    setActiveApp(app);
    setShowSwitcher(false);
  }, [activeApp]);

  const closeAppFromSwitcher = useCallback((appType) => {
    setAppStack(prev => prev.filter(a => a.type !== appType));
    if (activeApp?.type === appType) setActiveApp(null);
  }, [activeApp]);

  const setActiveAppWithStack = useCallback((app) => {
    if (app && activeApp && activeApp.type !== app.type) {
      setAppStack(prev => [...prev.filter(a => a.type !== activeApp.type), activeApp]);
    }
    setActiveApp(app);
    if (!app) setAppStack([]);
  }, [activeApp]);

  // Notifications
  const addNotification = useCallback((msg) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, msg }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  }, []);

  const addFile = (file) => setFiles(prev => [...prev, { ...file, id: Date.now() }]);
  const deleteFile = (id) => setFiles(prev => prev.filter(f => f.id !== id));
  const updateFile = (id, content) => setFiles(prev => prev.map(f => f.id === id ? { ...f, content } : f));

  const value = {
    themes, currentTheme, setCurrentTheme,
    palettes, currentPalette, setCurrentPalette,
    soundEnabled, setSoundEnabled,
    soundTheme, setSoundTheme, soundThemes,
    scanlinesEnabled, setScanlinesEnabled,
    activeApp, setActiveApp: setActiveAppWithStack,
    appStack, showSwitcher, setShowSwitcher,
    switchToApp, closeAppFromSwitcher,
    notifications, addNotification,
    startupName, setStartupName,
    wallpaper, setWallpaper,
    customWallpaper, setCustomWallpaper,
    folders, setFolders,
    lockPin, setLockPin, isLocked, setIsLocked,
    files, addFile, deleteFile, updateFile,
    achievements, trackAchievement,
    isFullscreen, setIsFullscreen,
    geminiApiKey, setGeminiApiKey
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
