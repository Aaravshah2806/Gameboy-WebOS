import { useState, useEffect } from 'react';
import { useApp } from '../core/AppContext';

function Widget({ type }) {
  const { files, batteryLevel } = useApp();
  const [time, setTime] = useState(new Date());
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('gb_weather_cache');
    if (saved) {
      const data = JSON.parse(saved);
      if (Date.now() - data.timestamp < 30 * 60 * 1000) {
        setWeather(data);
      }
    }
  }, []);

  const notes = files.filter(f => !f.name.endsWith('.txt'));

  switch (type) {
    case 'clock':
      return (
        <div className="widget widget-clock">
          <div className="widget-time">
            {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </div>
          <div className="widget-label">CLOCK</div>
        </div>
      );

    case 'date':
      return (
        <div className="widget widget-date">
          <div className="widget-date-text">
            {time.toLocaleDateString([], { weekday: 'short', month: 'short', day: 'numeric' })}
          </div>
          <div className="widget-label">DATE</div>
        </div>
      );

    case 'battery':
      return (
        <div className="widget widget-battery">
          <div className="widget-battery-icon">
            {batteryLevel > 75 ? '🟢' : batteryLevel > 50 ? '🟡' : batteryLevel > 20 ? '🟠' : '🔴'}
          </div>
          <div className="widget-battery-value">{batteryLevel}%</div>
          <div className="widget-label">BATTERY</div>
        </div>
      );

    case 'weather':
      return (
        <div className="widget widget-weather">
          {weather ? (
            <>
              <div className="widget-weather-icon">
                {getWeatherEmoji(weather.code)}
              </div>
              <div className="widget-weather-temp">{weather.temp}°</div>
            </>
          ) : (
            <div className="widget-weather-placeholder">--°</div>
          )}
          <div className="widget-label">WEATHER</div>
        </div>
      );

    case 'notes':
      const latestNote = notes[0];
      return (
        <div className="widget widget-notes">
          <div className="widget-notes-preview">
            {latestNote ? latestNote.content.slice(0, 30) + '...' : 'No notes'}
          </div>
          <div className="widget-label">NOTES</div>
        </div>
      );

    default:
      return null;
  }
}

function getWeatherEmoji(code) {
  if (code === 0) return '☀️';
  if (code <= 3) return '⛅';
  if (code <= 48) return '🌫️';
  if (code <= 65) return '🌧️';
  if (code <= 77) return '🌨️';
  if (code <= 82) return '🌦️';
  return '⛈️';
}

export default Widget;
