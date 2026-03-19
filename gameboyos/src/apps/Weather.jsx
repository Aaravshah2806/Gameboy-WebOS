import { useState } from 'react';
import { useApp } from '../core/AppContext';
import './Weather.css';

const WEATHER_ICONS = {
  0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️',
  45: '🌫️', 48: '🌫️',
  51: '🌧️', 53: '🌧️', 55: '🌧️',
  61: '🌧️', 63: '🌧️', 65: '🌧️',
  71: '🌨️', 73: '🌨️', 75: '🌨️',
  80: '🌦️', 81: '🌦️', 82: '🌦️',
  95: '⛈️', 96: '⛈️', 99: '⛈️'
};

const getWeatherIcon = (code) => WEATHER_ICONS[code] || '🌡️';

const getWeatherDesc = (code) => {
  const descriptions = {
    0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
    45: 'Foggy', 48: 'Depositing rime fog',
    51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
    61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
    71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
    80: 'Slight showers', 81: 'Moderate showers', 82: 'Violent showers',
    95: 'Thunderstorm', 96: 'Thunderstorm with hail', 99: 'Severe thunderstorm'
  };
  return descriptions[code] || 'Unknown';
};

function Weather() {
  const { setActiveApp } = useApp();
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBack = () => setActiveApp(null);

  const fetchWeather = async (lat, lon, cityName) => {
    setLoading(true);
    setError('');
    try {
      const [currentRes, dailyRes] = await Promise.all([
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=auto`),
        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=5`)
      ]);
      
      const current = await currentRes.json();
      const daily = await dailyRes.json();
      
      setWeather({
        temp: Math.round(current.current.temperature_2m),
        feels: Math.round(current.current.apparent_temperature),
        humidity: current.current.relative_humidity_2m,
        wind: Math.round(current.current.wind_speed_10m),
        code: current.current.weather_code,
        name: cityName || `${lat.toFixed(2)}°, ${lon.toFixed(2)}°`
      });
      
      setForecast(daily.daily.time.map((date, i) => ({
        date: new Date(date).toLocaleDateString('en-US', { weekday: 'short' }),
        code: daily.daily.weather_code[i],
        max: Math.round(daily.daily.temperature_2m_max[i]),
        min: Math.round(daily.daily.temperature_2m_min[i])
      })));
    } catch (err) {
      setError('Failed to fetch weather');
    }
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`)
      .then(res => res.json())
      .then(data => {
        if (data.results && data.results.length > 0) {
          const { latitude, longitude, name } = data.results[0];
          fetchWeather(latitude, longitude, name);
        } else {
          setError('City not found');
          setLoading(false);
        }
      })
      .catch(() => {
        setError('Search failed');
        setLoading(false);
      });
  };

  const handleGeolocate = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude, 'Your Location'),
      () => {
        setError('Location denied');
        setLoading(false);
      }
    );
  };

  return (
    <div className="app-screen weather-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>🌤️ WEATHER</span>
        <button className="geo-btn" onClick={handleGeolocate}>📍</button>
      </header>
      
      <div className="weather-search">
        <form onSubmit={handleSearch}>
          <input
            className="weather-input"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="Search city..."
          />
          <button type="submit" className="weather-go">GO</button>
        </form>
      </div>
      
      <div className="weather-body">
        {loading && (
          <div className="weather-loading">
            Loading<span>.</span><span>.</span><span>.</span>
          </div>
        )}
        
        {error && !loading && (
          <div className="weather-error">{error}</div>
        )}
        
        {weather && !loading && (
          <div className="weather-card">
            <div className="weather-main">
              <div className="weather-icon-lg">{getWeatherIcon(weather.code)}</div>
              <div className="weather-temp-lg">{weather.temp}°C</div>
              <div className="weather-desc-lg">{getWeatherDesc(weather.code)}</div>
              <div className="weather-city-lg">{weather.name}</div>
            </div>
            
            <div className="weather-details-grid">
              <div className="detail-item">
                <span className="detail-icon">💧</span>
                <span className="detail-label">Humidity</span>
                <span className="detail-value">{weather.humidity}%</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">🌡️</span>
                <span className="detail-label">Feels Like</span>
                <span className="detail-value">{weather.feels}°</span>
              </div>
              <div className="detail-item">
                <span className="detail-icon">💨</span>
                <span className="detail-label">Wind</span>
                <span className="detail-value">{weather.wind} km/h</span>
              </div>
            </div>
          </div>
        )}
        
        {!weather && !loading && !error && (
          <div className="weather-hint">
            Search for a city or tap 📍 for your location
          </div>
        )}
      </div>
      
      {forecast.length > 0 && (
        <div className="weather-forecast">
          <div className="forecast-title">5-DAY FORECAST</div>
          <div className="forecast-row">
            {forecast.map((day, i) => (
              <div key={i} className="forecast-day">
                <span className="forecast-date">{day.date}</span>
                <span className="forecast-icon">{getWeatherIcon(day.code)}</span>
                <span className="forecast-temps">
                  <span className="temp-max">{day.max}°</span>
                  <span className="temp-min">{day.min}°</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default Weather;
