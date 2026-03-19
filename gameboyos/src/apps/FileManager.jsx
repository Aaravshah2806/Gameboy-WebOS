import { useState } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './FileManager.css';

function FileManager() {
  const { files, deleteFile, setActiveApp, updateFile } = useApp();
  const [selectedFile, setSelectedFile] = useState(null);

  const handleSelect = (file) => {
    soundEngine.playSelect();
    setSelectedFile(file);
  };

  const handleDelete = () => {
    if (selectedFile) {
      soundEngine.playDelete();
      deleteFile(selectedFile.id);
      setSelectedFile(null);
    }
  };

  const handleOpen = () => {
    if (selectedFile) {
      soundEngine.playConfirm();
      if (selectedFile.name.endsWith('.txt')) {
        setActiveApp({ type: 'textEditor', file: selectedFile });
      } else {
        setActiveApp({ type: 'notes', file: selectedFile });
      }
    }
  };

  const handleBack = () => setActiveApp(null);

  const handleNew = () => {
    soundEngine.playConfirm();
    const newFile = {
      id: Date.now(),
      name: `NewFile${files.length + 1}.txt`,
      type: 'text',
      content: ''
    };
    setActiveApp({ type: 'textEditor', file: newFile, isNew: true });
  };

  return (
    <div className="app-screen">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>FILES</span>
        <button className="action-btn-small" onClick={handleNew}>+</button>
      </header>
      
      <div className="file-list">
        {files.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📁</div>
            <div className="empty-title">No files</div>
            <div className="empty-text">Create your first file</div>
            <button className="empty-btn" onClick={handleNew}>+ CREATE FILE</button>
          </div>
        ) : (
          files.map(file => (
            <div 
              key={file.id}
              className={`file-item ${selectedFile?.id === file.id ? 'selected' : ''}`}
              onClick={() => handleSelect(file)}
            >
              <span className="file-icon">{file.name.endsWith('.txt') ? '📄' : '📁'}</span>
              <span className="file-name">{file.name}</span>
            </div>
          ))
        )}
      </div>

      <div className="file-actions">
        <button 
          className="file-action-btn" 
          onClick={handleOpen}
          disabled={!selectedFile}
        >
          OPEN
        </button>
        <button 
          className="file-action-btn delete" 
          onClick={handleDelete}
          disabled={!selectedFile}
        >
          DEL
        </button>
      </div>
    </div>
  );
}

export default FileManager;
