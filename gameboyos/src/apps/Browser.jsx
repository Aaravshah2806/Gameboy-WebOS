import { useState } from 'react';
import { useApp } from '../core/AppContext';
import './Browser.css';

function Browser() {
  const { setActiveApp } = useApp();
  const [url, setUrl] = useState('https://www.google.com/webhp?igu=1');
  const [inputUrl, setInputUrl] = useState('https://www.google.com');
  const [history, setHistory] = useState(['https://www.google.com/webhp?igu=1']);
  const [historyIdx, setHistoryIdx] = useState(0);
  const [loading, setLoading] = useState(false);

  const navigate = (newUrl) => {
    let finalUrl = newUrl;
    if (!finalUrl.startsWith('http')) finalUrl = 'https://' + finalUrl;
    setLoading(true);
    setUrl(finalUrl);
    setHistory(prev => [...prev.slice(0, historyIdx + 1), finalUrl]);
    setHistoryIdx(prev => prev + 1);
    setTimeout(() => setLoading(false), 800);
  };

  const goBack = () => {
    if (historyIdx > 0) {
      setHistoryIdx(prev => prev - 1);
      setUrl(history[historyIdx - 1]);
    }
  };

  const goForward = () => {
    if (historyIdx < history.length - 1) {
      setHistoryIdx(prev => prev + 1);
      setUrl(history[historyIdx + 1]);
    }
  };

  return (
    <div className="app-screen browser-app">
      <header className="app-header">
        <button className="back-btn" onClick={() => setActiveApp(null)}>←</button>
        <span>BROWSER</span>
      </header>
      <div className="browser-toolbar">
        <button className="browser-nav-btn" onClick={goBack}>◀</button>
        <button className="browser-nav-btn" onClick={goForward}>▶</button>
        <button className="browser-nav-btn" onClick={() => navigate(inputUrl)}>↻</button>
        <form className="browser-url-form" onSubmit={(e) => { e.preventDefault(); navigate(inputUrl); }}>
          <input className="browser-url" value={inputUrl} onChange={(e) => setInputUrl(e.target.value)} />
        </form>
      </div>
      <div className="browser-viewport">
        {loading && (
          <div className="browser-loading">
            <span>Loading</span>
            <span className="loading-dot">.</span>
            <span className="loading-dot">.</span>
            <span className="loading-dot">.</span>
          </div>
        )}
        <iframe src={url} title="Browser" className="browser-iframe" sandbox="allow-scripts allow-same-origin allow-forms allow-popups" />
      </div>
    </div>
  );
}

export default Browser;
