import { useState, useEffect, useRef } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Alarm.css';

function Alarm() {
  const { setActiveApp, addNotification } = useApp();
  const [mode, setMode] = useState('clock'); // clock, timer, alarm
  const [time, setTime] = useState(new Date());
  const [timerSec, setTimerSec] = useState(60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [timerLeft, setTimerLeft] = useState(60);
  const [alarmTime, setAlarmTime] = useState('07:00');
  const [alarmSet, setAlarmSet] = useState(false);
  const timerRef = useRef(null);

  // Live clock
  useEffect(() => {
    const i = setInterval(() => {
      setTime(new Date());
      // Check alarm
      if (alarmSet) {
        const now = new Date();
        const t = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
        if (t === alarmTime && now.getSeconds() === 0) {
          soundEngine.playBootSound();
          addNotification(`⏰ ALARM! ${alarmTime}`);
          setAlarmSet(false);
        }
      }
    }, 1000);
    return () => clearInterval(i);
  }, [alarmSet, alarmTime, addNotification]);

  // Timer
  useEffect(() => {
    if (timerRunning && timerLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimerLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setTimerRunning(false);
            soundEngine.playBootSound();
            addNotification('⏱️ Timer finished!');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerRef.current);
  }, [timerRunning, addNotification]);

  const formatTime = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

  return (
    <div className="app-screen alarm-app">
      <header className="app-header">
        <button className="back-btn" onClick={() => setActiveApp(null)}>←</button>
        <span>CLOCK</span>
      </header>

      <div className="alarm-tabs">
        <button className={mode === 'clock' ? 'active' : ''} onClick={() => setMode('clock')}>Clock</button>
        <button className={mode === 'timer' ? 'active' : ''} onClick={() => setMode('timer')}>Timer</button>
        <button className={mode === 'alarm' ? 'active' : ''} onClick={() => setMode('alarm')}>Alarm</button>
      </div>

      <div className="alarm-content">
        {mode === 'clock' && (
          <div className="clock-display">
            <div className="clock-time">{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</div>
            <div className="clock-date">{time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}</div>
          </div>
        )}

        {mode === 'timer' && (
          <div className="timer-section">
            <div className="timer-display">{formatTime(timerLeft)}</div>
            {!timerRunning ? (
              <>
                <div className="timer-set">
                  <button onClick={() => { setTimerSec(s => Math.max(10, s - 10)); setTimerLeft(Math.max(10, timerSec - 10)); }}>-10s</button>
                  <span>{formatTime(timerSec)}</span>
                  <button onClick={() => { setTimerSec(s => s + 10); setTimerLeft(timerSec + 10); }}>+10s</button>
                </div>
                <button className="timer-go" onClick={() => { setTimerLeft(timerSec); setTimerRunning(true); }}>START</button>
              </>
            ) : (
              <button className="timer-go stop" onClick={() => { setTimerRunning(false); clearInterval(timerRef.current); }}>STOP</button>
            )}
          </div>
        )}

        {mode === 'alarm' && (
          <div className="alarm-section">
            <input type="time" value={alarmTime} onChange={(e) => setAlarmTime(e.target.value)} className="alarm-input" />
            <button className={`timer-go ${alarmSet ? 'stop' : ''}`} onClick={() => { setAlarmSet(!alarmSet); if (!alarmSet) addNotification(`Alarm set: ${alarmTime}`); }}>
              {alarmSet ? 'CANCEL' : 'SET ALARM'}
            </button>
            {alarmSet && <div className="alarm-status">⏰ Alarm set for {alarmTime}</div>}
          </div>
        )}
      </div>
    </div>
  );
}

export default Alarm;
