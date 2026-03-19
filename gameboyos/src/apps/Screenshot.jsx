import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Screenshot.css';

function Screenshot() {
  const { setActiveApp, addNotification } = useApp();

  const captureScreen = () => {
    soundEngine.playConfirm();
    
    const screen = document.querySelector('.screen-container');
    if (!screen) {
      addNotification('Screen not found');
      return;
    }

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = 330;
    canvas.height = 296;

    const bgColor = getComputedStyle(document.documentElement).getPropertyValue('--gb-bg').trim() || '#9BBC0F';
    ctx.fillStyle = bgColor;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const info = screen.getBoundingClientRect();
    const scaleX = canvas.width / info.width;
    const scaleY = canvas.height / info.height;

    ctx.drawImage(screen, 0, 0, canvas.width, canvas.height);

    const link = document.createElement('a');
    link.download = `gameboy-os-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    
    addNotification('Screenshot saved!');
  };

  const handleBack = () => setActiveApp(null);

  return (
    <div className="app-screen screenshot-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>📸 PHOTO</span>
      </header>

      <div className="screenshot-content">
        <div className="screenshot-preview">
          <div className="screenshot-icon">📸</div>
          <p className="screenshot-text">Capture your GameBoy OS screen</p>
        </div>

        <button className="screenshot-btn" onClick={captureScreen}>
          📷 CAPTURE NOW
        </button>

        <p className="screenshot-hint">Screenshot will be downloaded as PNG</p>
      </div>
    </div>
  );
}

export default Screenshot;
