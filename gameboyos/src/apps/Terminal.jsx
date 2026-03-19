import { useState, useEffect, useRef } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Terminal.css';

const COMMANDS = {
  help: 'Available commands: help, ls, clear, whoami, os-info, exit',
  ls: 'AppList: Settings, FileManager, TextEditor, Notes, Calculator, Calendar, MusicPlayer, SystemStats, Terminal',
  'os-info': 'GameBoy WebOS v1.0.0 (TM) 2026. Nintendo-ish systems.',
  whoami: 'User: Player1',
};

function Terminal() {
  const { setActiveApp } = useApp();
  const [history, setHistory] = useState(['GameBoy WebOS [Version 1.0.0]', 'Type "help" for a list of commands.', '']);
  const [input, setInput] = useState('');
  const terminalEndRef = useRef(null);

  const scrollToBottom = () => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleCommand = (cmd) => {
    const trimmed = cmd.trim().toLowerCase();
    let response = '';

    if (trimmed === 'clear') {
      setHistory(['']);
      return;
    }

    if (trimmed === 'exit') {
      setActiveApp(null);
      return;
    }

    if (COMMANDS[trimmed]) {
      response = COMMANDS[trimmed];
    } else if (trimmed !== '') {
      response = `Command not found: ${trimmed}. Type "help" for a list of commands.`;
    }

    setHistory(prev => [...prev, `> ${cmd}`, response, '']);
    soundEngine.playType();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    handleCommand(input);
    setInput('');
  };

  const handleBack = () => setActiveApp(null);

  return (
    <div className="app-screen terminal-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>💻 TERM</span>
      </header>
      
      <div className="terminal-body" onClick={() => document.getElementById('term-input').focus()}>
        {history.map((line, i) => (
          <div key={i} className="terminal-line">{line}</div>
        ))}
        <form onSubmit={handleSubmit} className="terminal-input-form">
          <span className="prompt">&gt;</span>
          <input
            id="term-input"
            className="terminal-input"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            autoFocus
            autoComplete="off"
          />
          <div ref={terminalEndRef} />
        </form>
      </div>
    </div>
  );
}

export default Terminal;
