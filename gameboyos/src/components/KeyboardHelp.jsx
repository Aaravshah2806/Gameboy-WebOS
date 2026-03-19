import { useEffect } from 'react';
import { soundEngine } from '../sound/SoundEngine';
import './KeyboardHelp.css';

function KeyboardHelp({ onClose }) {
  useEffect(() => {
    soundEngine.playSelect();
  }, []);

  const shortcuts = [
    { key: '↑ ↓ ← →', action: 'D-Pad Navigation' },
    { key: 'Z / Space', action: 'A Button (Select)' },
    { key: 'X / Backspace', action: 'B Button (Back)' },
    { key: 'Enter', action: 'Start Button' },
    { key: 'Shift', action: 'Select Button' },
    { key: 'Esc', action: 'Close / Back to Home' },
    { key: '?', action: 'Toggle This Help' },
  ];

  return (
    <div className="help-overlay" onClick={onClose}>
      <div className="help-modal" onClick={(e) => e.stopPropagation()}>
        <div className="help-header">
          <span>CONTROLS</span>
          <button className="help-close" onClick={onClose}>×</button>
        </div>
        <div className="help-content">
          {shortcuts.map((item, i) => (
            <div key={i} className="help-row">
              <span className="help-key">{item.key}</span>
              <span className="help-arrow">→</span>
              <span className="help-action">{item.action}</span>
            </div>
          ))}
        </div>
        <div className="help-footer">
          Press ESC or click outside to close
        </div>
      </div>
    </div>
  );
}

export default KeyboardHelp;
