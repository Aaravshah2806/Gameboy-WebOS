import { useState, useEffect } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './TextEditor.css';

function TextEditor({ file: initialFile, isNew }) {
  const { addFile, updateFile, setActiveApp } = useApp();
  const [content, setContent] = useState(initialFile?.content || '');
  const [fileName, setFileName] = useState(initialFile?.name || 'Untitled.txt');
  const [isDirty, setIsDirty] = useState(false);

  useEffect(() => {
    soundEngine.playType();
  }, []);

  const handleSave = () => {
    soundEngine.playConfirm();
    if (isNew) {
      addFile({ name: fileName, type: 'text', content });
    } else {
      updateFile(initialFile.id, content);
    }
    setIsDirty(false);
    setActiveApp(null);
  };

  const handleBack = () => {
    if (isDirty) {
      if (confirm('Discard changes?')) {
        setActiveApp(null);
      }
    } else {
      setActiveApp(null);
    }
  };

  const handleChange = (e) => {
    setContent(e.target.value);
    setIsDirty(true);
    soundEngine.playType();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      soundEngine.playType();
    }
  };

  return (
    <div className="app-screen">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <input 
          className="filename-input"
          value={fileName}
          onChange={(e) => { setFileName(e.target.value); setIsDirty(true); }}
        />
        <button className="save-btn" onClick={handleSave}>💾</button>
      </header>
      
      <textarea
        className="text-editor"
        value={content}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="Start typing..."
        autoFocus
      />
      
      <div className="editor-footer">
        <span>{content.length} chars</span>
        {isDirty && <span className="dirty-indicator">*</span>}
      </div>
    </div>
  );
}

export default TextEditor;
