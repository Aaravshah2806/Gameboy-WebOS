import { useState, useRef, useEffect } from 'react';
import { useApp } from '../core/AppContext';
import { soundEngine } from '../sound/SoundEngine';
import './ChatBot.css';

const SYSTEM_PROMPT = `You are GB ASSISTANT, a helpful retro game assistant on GameBoy WebOS. 
Keep responses SHORT (under 50 words), friendly, and in character. 
Use simple language. Be helpful but keep it brief like a classic RPG NPC.
You can help with weather, games, general questions, and OS tips.`;

function ChatBot() {
  const { setActiveApp, geminiApiKey, setGeminiApiKey, addNotification } = useApp();
  const [messages, setMessages] = useState([
    { from: 'bot', text: 'Hello! I\'m GB ASSISTANT! How can I help you today? 🎮' }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState(geminiApiKey);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, typing]);

  const handleBack = () => setActiveApp(null);

  const handleSend = async () => {
    if (!input.trim() || typing) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { from: 'user', text: userMsg }]);
    soundEngine.playConfirm();

    if (!geminiApiKey) {
      setTyping(true);
      await new Promise(r => setTimeout(r, 800));
      setTyping(false);
      setMessages(prev => [...prev, { 
        from: 'bot', 
        text: '⚠️ No API key set! Go to Settings and add your Gemini API key to enable AI chat.' 
      }]);
      return;
    }

    setTyping(true);

    try {
      const conversationHistory = messages.map(m => ({
        role: m.from === 'user' ? 'user' : 'model',
        parts: [{ text: m.from === 'bot' && m.text.startsWith('Hello') ? SYSTEM_PROMPT + '\n\nUser: ' + m.text : (m.from === 'user' ? '' : '\n\nAssistant: ' + m.text) }]
      }));

      const contents = [
        { role: 'user', parts: [{ text: SYSTEM_PROMPT }] },
        ...messages.map(m => ({
          role: m.from === 'user' ? 'user' : 'model',
          parts: [{ text: m.text }]
        })),
        { role: 'user', parts: [{ text: userMsg }] }
      ];

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ contents })
        }
      );

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }

      const botResponse = data.candidates?.[0]?.content?.parts?.[0]?.text || 
        'I\'m having trouble thinking right now. Try again!';

      setMessages(prev => [...prev, { from: 'bot', text: botResponse }]);
    } catch (err) {
      console.error('Gemini error:', err);
      setMessages(prev => [...prev, { 
        from: 'bot', 
        text: 'Oops! Something went wrong. Check your API key or try again later. 😅' 
      }]);
    }

    setTyping(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const clearChat = () => {
    soundEngine.playConfirm();
    setMessages([{ from: 'bot', text: 'Chat cleared! How can I help you? 🎮' }]);
  };

  const saveApiKey = () => {
    setGeminiApiKey(apiKeyInput.trim());
    addNotification('API key saved!');
    setShowSettings(false);
  };

  return (
    <div className="app-screen chatbot-app">
      <header className="app-header">
        <button className="back-btn" onClick={handleBack}>←</button>
        <span>🤖 GB-AI</span>
        <div className="header-actions">
          <button className="header-btn" onClick={clearChat}>🗑️</button>
          <button className="header-btn" onClick={() => setShowSettings(!showSettings)}>⚙️</button>
        </div>
      </header>

      {showSettings ? (
        <div className="chatbot-settings">
          <h3>🔑 Gemini API Key</h3>
          <p className="settings-hint">Get your free API key at makersuite.google.com</p>
          <input
            type="password"
            className="api-key-input"
            value={apiKeyInput}
            onChange={(e) => setApiKeyInput(e.target.value)}
            placeholder="Enter API key..."
          />
          <button className="save-key-btn" onClick={saveApiKey}>SAVE KEY</button>
          {geminiApiKey && <p className="key-status">✓ API key is set</p>}
        </div>
      ) : (
        <>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`chat-bubble ${msg.from}`}>
                {msg.text}
              </div>
            ))}
            {typing && (
              <div className="chat-bubble bot typing">
                <span className="typing-dot">.</span>
                <span className="typing-dot">.</span>
                <span className="typing-dot">.</span>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="chat-input-area">
            <input
              className="chat-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask GB Assistant..."
              disabled={typing}
            />
            <button className="chat-send" onClick={handleSend} disabled={typing || !input.trim()}>
              ➤
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default ChatBot;
