import { useState } from 'react'
import './App.css'

const tech = [
  ['React', '⚛', 'cyan'], ['Python', '⌁', 'blue'], ['FastAPI', '⚡', 'green'],
  ['JavaScript', 'JS', 'yellow'], ['CSS', '#', 'purple'], ['Docker', '◇', 'sky'],
]

const Icon = ({ name, size = 18 }) => {
  const paths = {
    github: <><path d="M9 19c-4.5 1.5-4.5-2.5-6-3m12 6v-3.9c0-1 .1-1.4-.5-2.1 3.3-.4 6.8-1.6 6.8-7.1 0-1.4-.5-2.5-1.3-3.4.1-.3.6-1.7-.1-3.4 0 0-1.1-.4-3.5 1.3a12 12 0 0 0-6.4 0C7.6 2.8 6.5 3.2 6.5 3.2c-.7 1.7-.2 3.1-.1 3.4A5 5 0 0 0 5.1 10c0 5.5 3.5 6.7 6.8 7.1-.6.5-.6 1.1-.6 2.1V22"/></>,
    spark: <><path d="m12 3-1.3 5.7L5 10l5.7 1.3L12 17l1.3-5.7L19 10l-5.7-1.3L12 3Z"/><path d="m19 16-.6 2.4L16 19l2.4.6L19 22l.6-2.4L22 19l-2.4-.6L19 16Z"/></>,
    check: <path d="m5 12 4 4L19 6"/>,
    chevron: <path d="m6 9 6 6 6-6"/>,
    copy: <><rect x="8" y="8" width="11" height="11" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></>,
    download: <><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 21h14"/></>,
    external: <><path d="M14 4h6v6M20 4l-9 9"/><path d="M18 13v5a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5"/></>,
    edit: <><path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z"/><path d="m14.5 7.5 3 3"/></>,
    clock: <><circle cx="12" cy="12" r="8"/><path d="M12 8v4l2.5 1.5"/></>,
    sliders: <><path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="16" cy="12" r="2"/><circle cx="10" cy="18" r="2"/></>,
    arrow: <><path d="M5 12h14m-6-6 6 6-6 6"/></>,
  }
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}

function App() {
  const [template, setTemplate] = useState('Professional')
  const [activeTab, setActiveTab] = useState('Preview')
  const [generated, setGenerated] = useState(false)
  const [toast, setToast] = useState('')
  const [copied, setCopied] = useState(false)
  const showToast = (message) => { setToast(message); setTimeout(() => setToast(''), 2800) }
  const generate = () => { setGenerated(true); showToast('README generated successfully') }
  const copy = () => { navigator.clipboard?.writeText('# Gameboy WebOS'); setCopied(true); showToast('Markdown copied to clipboard'); setTimeout(() => setCopied(false), 1800) }
  return <div className="app-shell">
    <div className="ambient ambient-one"/><div className="ambient ambient-two"/>
    <header className="topbar">
      <div className="brand"><span className="brand-mark"><Icon name="spark" size={19}/></span><span>Vibe<span>Docs</span></span><small>BETA</small></div>
      <nav><button className="active">Dashboard</button><button>Repositories</button><button>History</button><button>Settings</button></nav>
      <div className="account"><span className="status-dot"/> <span className="connected-label">GitHub connected</span><div className="avatar">AS</div><Icon name="chevron" size={15}/></div>
    </header>
    <main>
      <section className="page-heading"><div><p className="eyebrow"><span className="pulse-dot"/> DOCUMENTATION WORKSPACE</p><h1>Turn code into <em>clarity.</em></h1><p className="subtitle">Generate documentation that feels as thoughtful as your code.</p></div><div className="heading-meta"><span className="kbd">⌘ K</span><span>Quick actions</span></div></section>
      <div className="workspace">
        <aside className="sidebar">
          <div className="panel repo-panel"><div className="panel-label"><span>01</span> CONNECT REPOSITORY <i>?</i></div><label className="field-label">GitHub repository URL</label><div className="input-wrap"><Icon name="github" size={17}/><input defaultValue="github.com/Aaravshah2806/Gameboy-WebOS"/><Icon name="check" size={16}/></div><div className="repo-card"><div className="repo-icon"><Icon name="github" size={22}/></div><div><strong>Gameboy-WebOS</strong><span>Aaravshah2806 <b>·</b> master</span></div><span className="repo-check"><Icon name="check" size={13}/></span></div><div className="analyzed"><span><Icon name="check" size={14}/> Repository analyzed</span><small>8.4s</small></div></div>
          <div className="panel"><div className="panel-label"><span>02</span> DETECTED STACK <i>?</i></div><div className="tech-grid">{tech.map(([name, mark, color]) => <span className={`tech ${color}`} key={name}><b>{mark}</b>{name}</span>)}</div><div className="scan-line"><span><span className="mini-pulse"/> 6 technologies detected</span><span>View all <Icon name="arrow" size={13}/></span></div></div>
          <div className="panel templates"><div className="panel-label"><span>03</span> CHOOSE A TEMPLATE <i>?</i></div><div className="template-list">{['Minimalist','Professional','Portfolio'].map((item, i) => <button className={`template ${template === item ? 'selected' : ''}`} onClick={() => setTemplate(item)} key={item}><span className={`template-thumb t${i}`}><b>{i === 0 ? 'T' : i === 1 ? '▤' : '✦'}</b><i/><i/><i/></span><span><strong>{item}</strong><small>{i === 0 ? 'Clean & focused' : i === 1 ? 'Complete & structured' : 'Showcase your work'}</small></span>{template === item && <span className="radio"><Icon name="check" size={11}/></span>}</button>)}</div></div>
          <div className="panel customize"><div className="panel-label"><span>04</span> CUSTOMIZE <i>?</i></div><div className="custom-row"><span>Include installation guide</span><span className="switch on"/></div><div className="custom-row"><span>Add tech badges</span><span className="switch on"/></div><div className="custom-row"><span>Use emojis</span><span className="switch"/></div></div>
          <button className="generate" onClick={generate}><Icon name="spark" size={18}/> {generated ? 'Regenerate README' : 'Generate README'} <span>⌘ ↵</span></button>
          <div className="side-history"><div className="history-head"><span>RECENTLY GENERATED</span><button>View history <Icon name="arrow" size={12}/></button></div><div className="history-item"><span className="history-icon"><Icon name="clock" size={15}/></span><span><b>Gameboy-WebOS</b><small>Professional · just now</small></span><span className="history-score">92</span></div><div className="history-item"><span className="history-icon muted"><Icon name="clock" size={15}/></span><span><b>api-starter-kit</b><small>Minimalist · 2h ago</small></span><span className="history-score dim">88</span></div></div>
        </aside>
        <section className="preview-area"><div className="preview-top"><div><div className="preview-title"><span className="file-icon">#</span><strong>README.md</strong><span className="branch"><span/> master <Icon name="chevron" size={12}/></span></div><p>Generated {generated ? 'just now' : '2 minutes ago'} · {template} template</p></div><div className="quality"><div className="score"><strong>92</strong><small>/100</small></div><div><b>Vibe Check</b><span>Excellent quality</span></div><div className="ring"><svg viewBox="0 0 42 42"><circle cx="21" cy="21" r="16"/><circle className="progress" cx="21" cy="21" r="16"/></svg></div></div></div>
          <div className="toolbar"><div className="tabs">{['Preview','Edit','Refine'].map(tab => <button className={activeTab === tab ? 'active' : ''} onClick={() => setActiveTab(tab)} key={tab}>{tab === 'Edit' && <Icon name="edit" size={14}/>} {tab === 'Refine' && <Icon name="spark" size={14}/>} {tab}</button>)}</div><div className="actions"><button onClick={copy}><Icon name="copy" size={15}/> {copied ? 'Copied' : 'Copy'}</button><button onClick={() => showToast('Download prepared')}><Icon name="download" size={15}/> Download</button><button className="commit" onClick={() => showToast('README committed to master')}><Icon name="github" size={15}/> Commit to GitHub <Icon name="arrow" size={13}/></button></div></div>
          <article className={`readme ${activeTab === 'Edit' ? 'edit-mode' : ''}`}><div className="readme-inner"><div className="doc-meta"><span className="generated-tag"><Icon name="spark" size={12}/> AI GENERATED</span><span>v1.0 · Markdown</span></div><h2>Gameboy WebOS <span className="title-badge">⌘</span></h2><p className="lead">A retro-styled, fully interactive Web Operating System inspired by the classic Game Boy handheld console.</p><div className="badges"><span>⚡ JavaScript</span><span>⚛ React</span><span>◈ Vite</span><span>✓ MIT License</span></div><div className="doc-grid"><div><h3>✨ Overview</h3><p>Gameboy WebOS is a browser-based operating system that brings the nostalgia of a classic handheld to the modern web. Every detail is designed for delightful, pixel-perfect interaction.</p><h3>🚀 Features</h3><ul><li>Cartridge-style app launcher with 19+ built-in apps</li><li>Customizable shells, palettes, wallpapers, and sound</li><li>Keyboard and on-screen D-pad navigation</li><li>Save states powered by LocalStorage</li></ul></div><div className="quick-box"><div className="quick-title">AT A GLANCE <span>✦</span></div><div><b>19+</b><span>apps included</span></div><div><b>8</b><span>shell themes</span></div><div><b>100%</b><span>free forever</span></div></div></div><h3>📦 Installation</h3><div className="code-block"><div className="code-head"><span>bash</span><button onClick={copy}><Icon name="copy" size={13}/>{copied ? 'Copied' : 'Copy'}</button></div><pre><span className="pink">$</span> git clone https://github.com/Aaravshah2806/Gameboy-WebOS.git<br/><span className="pink">$</span> <span className="blue">cd</span> Gameboy-WebOS/gameboyos<br/><span className="pink">$</span> npm install && npm run dev</pre></div><h3>🎮 Usage</h3><p>Open <code>http://localhost:5173</code> in your browser and enjoy the retro-future. Use the <kbd>F</kbd> key to toggle fullscreen.</p><div className="doc-footer"><span>Built with <b>♥</b> and nostalgia.</span><span>Updated just now <Icon name="check" size={12}/></span></div></div></article></section>
      </div>
    </main>
    {toast && <div className="toast"><span><Icon name="check" size={15}/></span>{toast}</div>}
  </div>
}

export default App
