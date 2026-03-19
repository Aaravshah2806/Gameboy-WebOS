import { useState } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Calendar.css';

function Calendar() {
  const { setActiveApp } = useApp();
  const [currentDate, setCurrentDate] = useState(new Date());

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const monthName = currentDate.toLocaleString('default', { month: 'long' });

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(null);
  }
  for (let i = 1; i <= daysInMonth; i++) {
    days.push(i);
  }

  const today = new Date();
  const isToday = (d) => d === today.getDate() && month === today.getMonth() && year === today.getFullYear();

  const prevMonth = () => {
    soundEngine.playMove();
    setCurrentDate(new Date(year, month - 1, 1));
  };

  const nextMonth = () => {
    soundEngine.playMove();
    setCurrentDate(new Date(year, month + 1, 1));
  };

  const handleBack = () => setActiveApp(null);

  return (
    <div className="app-screen calendar-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>📅 DATE</span>
      </header>
      
      <div className="calendar-header">
        <button onClick={prevMonth}>◀</button>
        <span className="calendar-month">{monthName} {year}</span>
        <button onClick={nextMonth}>▶</button>
      </div>
      
      <div className="calendar-weekdays">
        {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
          <div key={i} className="weekday">{d}</div>
        ))}
      </div>
      
      <div className="calendar-days">
        {days.map((day, i) => (
          <div 
            key={i} 
            className={`calendar-day ${day ? '' : 'empty'} ${day && isToday(day) ? 'today' : ''}`}
          >
            {day}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calendar;
