import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const navigate = useNavigate();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || loading) return;

    const userMsg = { type: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setLoading(true);
    setInput('');

    try {
      const res = await api.post('/chatbot/', { message: userMsg.text });
      const botMsg = { 
        type: 'bot', 
        text: res.data.reply,
        jobs: res.data.jobs || null 
      };
      setMessages(prev => [...prev, botMsg]);
    } catch (error) {
      const errorMsg = { type: 'bot', text: 'Sorry, something went wrong. Try again!' };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  const closeChat = () => setIsOpen(false);
  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <>
      <button
        onClick={toggleChat}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white shadow-2xl hover:shadow-violet-500/25 transition-all duration-300 flex items-center justify-center text-xl hover:scale-110"
        aria-label="Chatbot"
      >
        {isOpen ? '✕' : '💬'}
      </button>

      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-80 max-h-96 border border-white/10 bg-white/5 backdrop-blur-xl rounded-3xl shadow-2xl flex flex-col">
          <div className="p-4 border-b border-white/10 flex items-center justify-between">
            <h3 className="font-semibold text-lg">Job Portal Assistant</h3>
            <button onClick={closeChat} className="text-xl hover:text-violet-400">×</button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-white/5">
            {messages.length === 0 && (
              <div className="text-center text-gray-400 py-8 text-sm">
                Ask about jobs, applying, or keywords like "python developer"!
              </div>
            )}
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl ${msg.type === 'user' 
                  ? 'bg-violet-500 text-white' 
                  : 'bg-white/10 border border-white/20 text-white'
                }`}>
                  <p>{msg.text}</p>
                  {msg.jobs && msg.jobs.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/20 space-y-2">
                      <p className="text-xs opacity-75">Matching jobs:</p>
                      {msg.jobs.slice(0, 3).map((job) => (
                        <div 
                          key={job.id}
                          onClick={() => { navigate(`/jobs/${job.id}`); setIsOpen(false); }}
                          className="p-2 bg-white/10 rounded-xl cursor-pointer hover:bg-white/20 transition-all text-sm"
                        >
                          <div className="font-medium">{job.title}</div>
                          <div className="text-xs opacity-75">{job.company} - {job.location}</div>
                        </div>
                      ))}
                      {msg.jobs.length > 3 && (
                        <div className="text-xs text-center opacity-75 pt-1">+{msg.jobs.length - 3} more</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white/10 border border-white/20 p-3 rounded-2xl">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce [animation-delay:0s]"></div>
                    <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce [animation-delay:0.1s]"></div>
                    <div className="w-2 h-2 bg-white/50 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessage} className="p-4 border-t border-white/10 bg-white/5">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-400 transition-colors"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                className="px-4 py-2 bg-violet-500 hover:bg-violet-600 disabled:opacity-50 text-white font-medium rounded-xl transition-colors whitespace-nowrap"
              >
                Send
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}

