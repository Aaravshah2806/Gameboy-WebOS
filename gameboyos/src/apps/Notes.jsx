import { useState } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './Notes.css';

function Notes() {
  const { files, addFile, setActiveApp } = useApp();
  const notes = files.filter(f => !f.name.endsWith('.txt'));

  const handleOpen = (file) => {
    soundEngine.playConfirm();
    setActiveApp({ type: 'textEditor', file });
  };

  const handleCreate = () => {
    soundEngine.playConfirm();
    const newNote = {
      id: Date.now(),
      name: `Note_${Date.now()}.txt`,
      type: 'text',
      content: ''
    };
    addFile(newNote);
    setActiveApp({ type: 'textEditor', file: newNote, isNew: true });
  };

  const handleBack = () => setActiveApp(null);

  return (
    <div className="app-screen">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>NOTES</span>
        <button className="action-btn-small" onClick={handleCreate}>+</button>
      </header>
      
      <div className="notes-list">
        {notes.length === 0 ? (
          <div className="empty-state">
            <div className="empty-icon">📝</div>
            <div className="empty-title">No notes yet</div>
            <div className="empty-text">Create your first note</div>
            <button className="empty-btn" onClick={handleCreate}>+ CREATE NOTE</button>
          </div>
        ) : (
          notes.map(note => (
            <div 
              key={note.id}
              className="note-item"
              onClick={() => handleOpen(note)}
            >
              <div className="note-title">{note.name}</div>
              <div className="note-preview">
                {note.content.slice(0, 50)}...
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Notes;
