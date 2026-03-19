import { useState, useRef, useEffect } from 'react';
import { useApp } from '../core/AppContext';
import './CodeEditor.css';

const KEYWORDS = ['const','let','var','function','return','if','else','for','while','import','export','from','class','new','this','true','false','null','undefined','async','await','try','catch'];

function CodeEditor() {
  const { files, addFile, updateFile, setActiveApp } = useApp();
  const [openFiles, setOpenFiles] = useState([]);
  const [activeFileId, setActiveFileId] = useState(null);
  const [content, setContent] = useState('');
  const textareaRef = useRef(null);

  useEffect(() => {
    const codeFiles = files.filter(f => f.name.endsWith('.js') || f.name.endsWith('.py') || f.name.endsWith('.html') || f.name.endsWith('.css'));
    if (codeFiles.length > 0 && openFiles.length === 0) {
      setOpenFiles([codeFiles[0]]);
      setActiveFileId(codeFiles[0].id);
      setContent(codeFiles[0].content);
    }
  }, []);

  const handleFileSelect = (file) => {
    if (!openFiles.find(f => f.id === file.id)) {
      setOpenFiles(prev => [...prev, file]);
    }
    setActiveFileId(file.id);
    setContent(file.content);
  };

  const handleSave = () => {
    if (activeFileId) updateFile(activeFileId, content);
  };

  const handleNew = () => {
    const name = `script_${Date.now()}.js`;
    const newFile = { name, type: 'code', content: '// New file\n' };
    addFile(newFile);
  };

  const handleCloseTab = (id) => {
    setOpenFiles(prev => prev.filter(f => f.id !== id));
    if (activeFileId === id) {
      const remaining = openFiles.filter(f => f.id !== id);
      if (remaining.length > 0) {
        setActiveFileId(remaining[0].id);
        setContent(remaining[0].content);
      } else {
        setActiveFileId(null);
        setContent('');
      }
    }
  };

  const lines = content.split('\n');

  const highlightLine = (line) => {
    let result = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    // strings
    result = result.replace(/(["'`])(?:(?!\1).)*\1/g, '<span class="ce-string">$&</span>');
    // comments
    result = result.replace(/(\/\/.*)$/g, '<span class="ce-comment">$1</span>');
    // keywords
    KEYWORDS.forEach(kw => {
      const re = new RegExp(`\\b(${kw})\\b`, 'g');
      result = result.replace(re, '<span class="ce-keyword">$1</span>');
    });
    // numbers
    result = result.replace(/\b(\d+)\b/g, '<span class="ce-number">$1</span>');
    return result;
  };

  return (
    <div className="app-screen code-editor-app">
      <header className="app-header">
        <button className="back-btn" onClick={() => setActiveApp(null)}>←</button>
        <span>⌨️ CODE</span>
        <div style={{marginLeft:'auto',display:'flex',gap:'6px'}}>
          <button className="ce-action" onClick={handleNew}>+</button>
          <button className="ce-action" onClick={handleSave}>💾</button>
        </div>
      </header>

      <div className="ce-tabs">
        {openFiles.map(f => (
          <div key={f.id} className={`ce-tab ${activeFileId === f.id ? 'active' : ''}`} onClick={() => handleFileSelect(f)}>
            <span>{f.name}</span>
            <span className="ce-tab-close" onClick={(e) => { e.stopPropagation(); handleCloseTab(f.id); }}>×</span>
          </div>
        ))}
      </div>

      <div className="ce-sidebar-editor">
        <div className="ce-file-list">
          {files.filter(f => f.name.match(/\.(js|py|html|css|txt)$/)).map(f => (
            <div key={f.id} className={`ce-file-item ${activeFileId === f.id ? 'active' : ''}`} onClick={() => handleFileSelect(f)}>
              📄 {f.name}
            </div>
          ))}
        </div>

        <div className="ce-editor-area">
          <div className="ce-line-numbers">
            {lines.map((_, i) => <div key={i} className="ce-ln">{i + 1}</div>)}
          </div>
          <textarea
            ref={textareaRef}
            className="ce-textarea"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            spellCheck={false}
          />
        </div>
      </div>
    </div>
  );
}

export default CodeEditor;
