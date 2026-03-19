import { useState, useEffect, useRef } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import { useWakeLock } from '../hooks/useWakeLock';
import './MusicPlayer.css';

const mockTracks = [
  { id: 1, title: 'Chiptune 1', artist: 'Retro', duration: 30 },
  { id: 2, title: 'Game Boy Beat', artist: '8-bit', duration: 45 },
  { id: 3, title: 'Pixel Dreams', artist: 'nostalgic', duration: 60 },
];

function MusicPlayer() {
  const { setActiveApp } = useApp();
  const [currentTrack, setCurrentTrack] = useState(mockTracks[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [volume, setVolume] = useState(80);
  const [shuffle, setShuffle] = useState(false);
  const [repeat, setRepeat] = useState('none');
  const progressRef = useRef(null);
  const { request: requestWakeLock, release: releaseWakeLock, isActive: wakeLockActive } = useWakeLock();

  useEffect(() => {
    if (isPlaying && !wakeLockActive) {
      requestWakeLock();
    } else if (!isPlaying && wakeLockActive) {
      releaseWakeLock();
    }
  }, [isPlaying, wakeLockActive, requestWakeLock, releaseWakeLock]);

  useEffect(() => {
    let interval;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 100) {
            handleNextAuto();
            return 0;
          }
          return prev + (100 / (currentTrack.duration * 10));
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTrack]);

  const handleNextAuto = () => {
    if (repeat === 'one') {
      setProgress(0);
    } else {
      nextTrack();
    }
  };

  const handleBack = () => {
    releaseWakeLock();
    setIsPlaying(false);
    setActiveApp(null);
  };

  const togglePlay = () => {
    soundEngine.playSelect();
    setIsPlaying(!isPlaying);
  };

  const nextTrack = () => {
    setLoading(true);
    soundEngine.playMove();
    setTimeout(() => {
      let idx = mockTracks.findIndex(t => t.id === currentTrack.id);
      if (shuffle) {
        idx = Math.floor(Math.random() * mockTracks.length);
      } else {
        idx = (idx + 1) % mockTracks.length;
      }
      setCurrentTrack(mockTracks[idx]);
      setProgress(0);
      setLoading(false);
    }, 300);
  };

  const prevTrack = () => {
    setLoading(true);
    soundEngine.playMove();
    setTimeout(() => {
      let idx = mockTracks.findIndex(t => t.id === currentTrack.id);
      idx = (idx - 1 + mockTracks.length) % mockTracks.length;
      setCurrentTrack(mockTracks[idx]);
      setProgress(0);
      setLoading(false);
    }, 300);
  };

  const toggleShuffle = () => {
    soundEngine.playMove();
    setShuffle(!shuffle);
  };

  const toggleRepeat = () => {
    soundEngine.playMove();
    setRepeat(prev => prev === 'none' ? 'all' : prev === 'all' ? 'one' : 'none');
  };

  const formatTime = (seconds) => {
    const s = Math.floor(seconds);
    return `${Math.floor(s / 60)}:${(s % 60).toString().padStart(2, '0')}`;
  };

  const elapsed = Math.floor((progress / 100) * currentTrack.duration);

  return (
    <div className="app-screen music-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>🎵 MUSIC</span>
      </header>
      
      <div className="player-screen">
        {loading ? (
          <div className="player-loading">
            <span>Loading</span>
            <span className="loading-dot">.</span>
            <span className="loading-dot">.</span>
            <span className="loading-dot">.</span>
          </div>
        ) : (
          <>
            <div className="vinyl-animation">
              <div className={`vinyl ${isPlaying ? 'spinning' : ''}`}>
                <div className="vinyl-center"></div>
              </div>
            </div>
            
            <div className="track-info">
              <div className="track-title">{currentTrack.title}</div>
              <div className="track-artist">{currentTrack.artist}</div>
            </div>
          </>
        )}
        
        <div className="progress-container">
          <span className="time-label">{formatTime(elapsed)}</span>
          <div className="progress-bar">
            <div className="progress-fill" style={{ width: `${progress}%` }}></div>
          </div>
          <span className="time-label">{formatTime(currentTrack.duration)}</span>
        </div>

        <div className="player-secondary-controls">
          <button className={`secondary-btn ${shuffle ? 'active' : ''}`} onClick={toggleShuffle}>🔀</button>
          <button className={`secondary-btn ${repeat !== 'none' ? 'active' : ''}`} onClick={toggleRepeat}>
            {repeat === 'one' ? '🔂' : '🔁'}
          </button>
        </div>
        
        <div className="player-controls">
          <button onClick={prevTrack} disabled={loading}>⏮</button>
          <button className="play-btn" onClick={togglePlay}>
            {isPlaying ? '⏸' : '▶'}
          </button>
          <button onClick={nextTrack} disabled={loading}>⏭</button>
        </div>

        <div className="volume-control">
          <span>🔈</span>
          <input 
            type="range" 
            min="0" 
            max="100" 
            value={volume}
            onChange={(e) => setVolume(parseInt(e.target.value))}
            className="volume-slider"
          />
          <span>🔊</span>
        </div>
      </div>
      
      <div className="playlist">
        {mockTracks.map(track => (
          <div 
            key={track.id}
            className={`playlist-item ${currentTrack.id === track.id ? 'active' : ''}`}
            onClick={() => { setCurrentTrack(track); if (!isPlaying) setIsPlaying(true); }}
          >
            <span>{track.title}</span>
            <span>{formatTime(track.duration)}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default MusicPlayer;
