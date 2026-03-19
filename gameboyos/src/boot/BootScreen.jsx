import { useEffect, useState } from 'react';
import { useApp } from '../core/AppContext';
import './BootScreen.css';

function BootScreen({ onComplete }) {
  const { startupName } = useApp();
  const [stage, setStage] = useState('idle');

  useEffect(() => {
    const t1 = setTimeout(() => setStage('drop'), 200);
    const t2 = setTimeout(() => playStartupSound(), 1700);
    const t3 = setTimeout(() => {
      setStage('flash');
      setTimeout(() => onComplete(), 300);
    }, 2800);
    return () => { clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); };
  }, [onComplete]);

  const playStartupSound = () => {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    const playNote = (freq, st, dur, type = 'square') => {
      const osc = ctx.createOscillator(); const gain = ctx.createGain();
      osc.type = type; osc.frequency.setValueAtTime(freq, st);
      gain.gain.setValueAtTime(0.1, st); gain.gain.exponentialRampToValueAtTime(0.0001, st + dur);
      osc.connect(gain); gain.connect(ctx.destination); osc.start(st); osc.stop(st + dur);
    };
    playNote(1046.50, ctx.currentTime, 0.1);
    playNote(2093.00, ctx.currentTime + 0.1, 0.4);
  };

  return (
    <div className="screen-container">
      <div className="scanlines"></div>
      <div className={`boot-layer ${stage}`}>
        <div className="logo-container">
          <h1 className="logo-text">{startupName}<br/>WebOS</h1>
          <p className="logo-sub">TM and © 2026<br/>Nintendo-ish</p>
        </div>
      </div>
      <div className="flash-layer"></div>
    </div>
  );
}

export default BootScreen;
