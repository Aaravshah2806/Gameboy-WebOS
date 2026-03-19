import { useState } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Calculator.css';

function Calculator() {
  const { setActiveApp, addNotification } = useApp();
  const [display, setDisplay] = useState('0');
  const [prev, setPrev] = useState(null);
  const [op, setOp] = useState(null);
  const [waiting, setWaiting] = useState(false);
  const [history, setHistory] = useState([]);
  const [sciMode, setSciMode] = useState(false);

  const handleNumber = (num) => {
    soundEngine.playType();
    if (waiting) {
      setDisplay(num);
      setWaiting(false);
    } else {
      setDisplay(display === '0' ? num : display + num);
    }
  };

  const handleSci = (func) => {
    soundEngine.playSelect();
    const val = parseFloat(display);
    let result;
    switch (func) {
      case 'sin': result = Math.sin(val * Math.PI / 180); break;
      case 'cos': result = Math.cos(val * Math.PI / 180); break;
      case 'tan': result = Math.tan(val * Math.PI / 180); break;
      case 'sqrt': result = Math.sqrt(val); break;
      case 'sq': result = val * val; break;
      case 'log': result = Math.log10(val); break;
      case 'ln': result = Math.log(val); break;
      case 'pi': result = Math.PI; break;
      default: result = val;
    }
    setHistory(h => [...h, `${func.toUpperCase()}(${val}) = ${result.toFixed(6)}`]);
    setDisplay(String(result));
  };

  const handleOp = (operator) => {
    soundEngine.playSelect();
    if (prev !== null && !waiting) {
      const result = eval(`${prev} ${op} ${display}`);
      setHistory(h => [...h, `${prev} ${op} ${display} = ${result}`]);
      setDisplay(String(result));
      setPrev(result);
    } else {
      setPrev(display);
    }
    setOp(operator);
    setWaiting(true);
  };

  const handleEquals = () => {
    soundEngine.playConfirm();
    if (prev !== null && op) {
      const result = eval(`${prev} ${op} ${display}`);
      setHistory(h => [...h, `${prev} ${op} ${display} = ${result}`]);
      setDisplay(String(result));
      setPrev(null);
      setOp(null);
    }
  };

  const handleClear = () => {
    soundEngine.playError();
    setDisplay('0');
    setPrev(null);
    setOp(null);
    setHistory([]);
  };

  const handleBack = () => setActiveApp(null);
  const toggleSciMode = () => {
    soundEngine.playMove();
    setSciMode(!sciMode);
  };

  const buttons = [
    ['C', 'DEL', '√', '/'],
    ['7', '8', '9', '*'],
    ['4', '5', '6', '-'],
    ['1', '2', '3', '+'],
    ['0', '.', '±', '=']
  ];

  const sciButtons = ['sin', 'cos', 'tan', '√', 'x²', 'log', 'ln', 'π'];

  return (
    <div className="app-screen calculator-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>🧮 CALC</span>
        <button className={`calc-sci-toggle ${sciMode ? 'active' : ''}`} onClick={toggleSciMode}>SCI</button>
      </header>
      
      {history.length > 0 && (
        <div className="calc-history">
          {history.slice(-3).map((h, i) => (
            <div key={i} className="calc-history-item">{h}</div>
          ))}
        </div>
      )}
      
      <div className="calc-display">{display}</div>
      
      {sciMode && (
        <div className="calc-sci-row">
          {sciButtons.map(btn => (
            <button key={btn} className="calc-btn calc-sci-btn" onClick={() => handleSci(btn === '√' ? 'sqrt' : btn === 'x²' ? 'sq' : btn)}>
              {btn === 'x²' ? 'x²' : btn.toUpperCase()}
            </button>
          ))}
        </div>
      )}
      
      <div className="calc-buttons">
        {buttons.map((row, i) => (
          <div key={i} className="calc-row">
            {row.map(btn => (
              <button
                key={btn}
                className={`calc-btn ${['C', 'DEL'].includes(btn) ? 'func' : ['/', '*', '-', '+', '='].includes(btn) ? 'operator' : ''}`}
                onClick={() => {
                  if (btn === 'C') handleClear();
                  else if (btn === 'DEL') setDisplay(d => d.length > 1 ? d.slice(0, -1) : '0');
                  else if (btn === '√') handleSci('sqrt');
                  else if (btn === '±') setDisplay(d => d.startsWith('-') ? d.slice(1) : '-' + d);
                  else if (['/', '*', '-', '+', '='].includes(btn)) {
                    if (btn === '=') handleEquals();
                    else handleOp(btn);
                  }
                  else handleNumber(btn);
                }}
              >
                {btn}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Calculator;
