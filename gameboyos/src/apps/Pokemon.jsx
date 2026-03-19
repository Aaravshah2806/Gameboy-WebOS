import { useState, useCallback } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Pokemon.css';

const POKEMON = [
  { name: 'Charmander', type: 'fire', hp: 39, maxHp: 39, sprite: '🔥', moves: [
    { name: 'Ember', power: 20, type: 'fire' }, { name: 'Scratch', power: 15, type: 'normal' },
    { name: 'Flamethrower', power: 35, type: 'fire' }, { name: 'Smokescreen', power: 0, type: 'normal' }
  ]},
  { name: 'Squirtle', type: 'water', hp: 44, maxHp: 44, sprite: '💧', moves: [
    { name: 'Water Gun', power: 20, type: 'water' }, { name: 'Tackle', power: 15, type: 'normal' },
    { name: 'Hydro Pump', power: 35, type: 'water' }, { name: 'Withdraw', power: 0, type: 'normal' }
  ]},
  { name: 'Bulbasaur', type: 'grass', hp: 45, maxHp: 45, sprite: '🌿', moves: [
    { name: 'Vine Whip', power: 20, type: 'grass' }, { name: 'Tackle', power: 15, type: 'normal' },
    { name: 'Solar Beam', power: 35, type: 'grass' }, { name: 'Growth', power: 0, type: 'normal' }
  ]}
];

const WILD = [
  { name: 'Pidgey', type: 'normal', hp: 30, maxHp: 30, sprite: '🐦', moves: [{ name: 'Gust', power: 18, type: 'normal' }, { name: 'Peck', power: 12, type: 'normal' }] },
  { name: 'Rattata', type: 'normal', hp: 25, maxHp: 25, sprite: '🐭', moves: [{ name: 'Bite', power: 20, type: 'normal' }, { name: 'Tackle', power: 12, type: 'normal' }] },
  { name: 'Geodude', type: 'rock', hp: 40, maxHp: 40, sprite: '🪨', moves: [{ name: 'Rock Throw', power: 22, type: 'rock' }, { name: 'Tackle', power: 15, type: 'normal' }] },
  { name: 'Zubat', type: 'poison', hp: 28, maxHp: 28, sprite: '🦇', moves: [{ name: 'Bite', power: 18, type: 'normal' }, { name: 'Leech Life', power: 15, type: 'poison' }] },
];

const effectiveness = (atk, def) => {
  const chart = { fire: { grass: 2, water: 0.5 }, water: { fire: 2, grass: 0.5 }, grass: { water: 2, fire: 0.5 }, rock: { fire: 2 } };
  return chart[atk]?.[def] || 1;
};

function Pokemon() {
  const { setActiveApp, addNotification } = useApp();
  const [phase, setPhase] = useState('select'); // select, battle, result
  const [player, setPlayer] = useState(null);
  const [enemy, setEnemy] = useState(null);
  const [log, setLog] = useState([]);
  const [wins, setWins] = useState(0);

  const selectPokemon = (p) => {
    const chosen = { ...p, hp: p.maxHp };
    setPlayer(chosen);
    const wild = WILD[Math.floor(Math.random() * WILD.length)];
    setEnemy({ ...wild, hp: wild.maxHp });
    setLog([`A wild ${wild.name} appeared!`]);
    setPhase('battle');
    soundEngine.playConfirm();
  };

  const attack = useCallback((move) => {
    if (!player || !enemy || player.hp <= 0 || enemy.hp <= 0) return;

    // Player attacks
    const eff = effectiveness(move.type, enemy.type);
    const dmg = Math.max(1, Math.floor((move.power || 1) * eff * (0.85 + Math.random() * 0.3)));
    const newEnemyHp = Math.max(0, enemy.hp - dmg);
    const newLog = [`${player.name} used ${move.name}!`];
    if (eff > 1) newLog.push("It's super effective!");
    if (eff < 1) newLog.push("It's not very effective...");
    if (move.power === 0) newLog[0] = `${player.name} used ${move.name}! (Stat change)`;

    soundEngine.playSelect();

    if (newEnemyHp <= 0) {
      setEnemy(prev => ({ ...prev, hp: 0 }));
      newLog.push(`${enemy.name} fainted! You win!`);
      setLog(newLog);
      setWins(w => w + 1);
      addNotification(`🏆 Defeated ${enemy.name}!`);
      setTimeout(() => {
        const wild = WILD[Math.floor(Math.random() * WILD.length)];
        setEnemy({ ...wild, hp: wild.maxHp });
        setLog([`A wild ${wild.name} appeared!`]);
      }, 2000);
      return;
    }

    // Enemy attacks
    const eMoves = enemy.moves;
    const eMove = eMoves[Math.floor(Math.random() * eMoves.length)];
    const eEff = effectiveness(eMove.type, player.type);
    const eDmg = Math.max(1, Math.floor((eMove.power || 1) * eEff * (0.85 + Math.random() * 0.3)));
    const newPlayerHp = Math.max(0, player.hp - eDmg);
    newLog.push(`${enemy.name} used ${eMove.name}!`);

    setEnemy(prev => ({ ...prev, hp: newEnemyHp }));
    setPlayer(prev => ({ ...prev, hp: newPlayerHp }));
    setLog(newLog);

    if (newPlayerHp <= 0) {
      addNotification(`💀 ${player.name} fainted!`);
      setTimeout(() => setPhase('select'), 2000);
    }
  }, [player, enemy, addNotification]);

  if (phase === 'select') {
    return (
      <div className="app-screen pokemon-app">
        <header className="app-header"><button className="back-btn" onClick={() => setActiveApp(null)}>←</button><span>⚡ PKMN</span></header>
        <div className="pk-select">
          <div className="pk-title">Choose your starter!</div>
          <div className="pk-starters">
            {POKEMON.map(p => (
              <div key={p.name} className="pk-starter" onClick={() => selectPokemon(p)}>
                <div className="pk-sprite">{p.sprite}</div>
                <div className="pk-name">{p.name}</div>
                <div className="pk-type">{p.type}</div>
              </div>
            ))}
          </div>
          {wins > 0 && <div className="pk-wins">Wins: {wins}</div>}
        </div>
      </div>
    );
  }

  return (
<div className="app-screen pokemon-app">
      <header className="app-header"><button className="back-btn" onClick={() => setActiveApp(null)}>←</button><span>⚡ PKMN</span><span style={{marginLeft:'auto',fontSize:'6px'}}>Wins: {wins}</span></header>
      
      <div className="pk-battle">
        {/* Enemy */}
        <div className="pk-fighter pk-enemy">
          <div className="pk-info">
            <span className="pk-fname">{enemy?.name}</span>
            <div className="pk-hp-bar"><div className="pk-hp-fill" style={{width:`${(enemy?.hp/enemy?.maxHp)*100}%`}} /></div>
            <span className="pk-hp-text">{enemy?.hp}/{enemy?.maxHp}</span>
          </div>
          <div className="pk-big-sprite">{enemy?.sprite}</div>
        </div>
        {/* Player */}
        <div className="pk-fighter pk-player">
          <div className="pk-big-sprite">{player?.sprite}</div>
          <div className="pk-info">
            <span className="pk-fname">{player?.name}</span>
            <div className="pk-hp-bar"><div className="pk-hp-fill pk-player-hp" style={{width:`${(player?.hp/player?.maxHp)*100}%`}} /></div>
            <span className="pk-hp-text">{player?.hp}/{player?.maxHp}</span>
          </div>
        </div>
      </div>

      <div className="pk-log">
        {log.map((l, i) => <div key={i}>{l}</div>)}
      </div>

      <div className="pk-moves">
        {player?.moves.map((m, i) => (
          <button key={i} className={`pk-move pk-move-${m.type}`} onClick={() => attack(m)} disabled={player?.hp <= 0}>
            {m.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Pokemon;
