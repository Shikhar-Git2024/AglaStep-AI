import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Bot, Send, User } from 'lucide-react';
import apiClient from '../../api/client';

export default function InterviewSessionPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: 'interviewer',
      text: 'Hello! I am your AI Technical Interviewer for Amazon SDE-1. Could you briefly introduce a distributed system or project you worked on and explain how you handled database latency under high load?'
    }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userText = input.trim();
    const updatedHistory = [...messages, { role: 'candidate', text: userText }];
    setMessages(updatedHistory);
    setInput('');
    setLoading(true);

    try {
      const res = await apiClient.post('/interviews/message', {
        message: userText,
        history: updatedHistory,
        company: 'Amazon'
      });
      setMessages(prev => [...prev, { role: 'interviewer', text: res.data.reply }]);
    } catch (e) {
      setTimeout(() => {
        setMessages(prev => [
          ...prev,
          {
            role: 'interviewer',
            text: 'Good point. In that architecture, how do you handle cache invalidation and database read replica synchronization under heavy concurrent writes?'
          }
        ]);
      }, 1000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="bg-white border border-navy-800/10 rounded-3xl p-6 shadow-sm flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-teal-light text-teal-brand flex items-center justify-center">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-brand">SCR-IN02 · LIVE MOCK</span>
            <h2 className="text-base font-black text-navy-800">Amazon SDE-1 Technical Round #{id || '891'}</h2>
          </div>
        </div>

        <button
          onClick={() => navigate(`/interview/results/${id || '891'}`)}
          className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white text-xs font-bold rounded-xl shadow-sm transition-all"
        >
          End & View Feedback →
        </button>
      </div>

      {/* Chat Messages */}
      <div className="bg-white border border-navy-800/10 rounded-3xl p-6 h-[460px] overflow-y-auto space-y-4 shadow-sm">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'candidate' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xl p-4 rounded-2xl text-xs leading-relaxed ${
              m.role === 'candidate'
                ? 'bg-teal-brand text-white rounded-br-none shadow-sm'
                : 'bg-ivory-100 border border-navy-800/10 text-navy-800 rounded-bl-none'
            }`}>
              <div className="text-[10px] uppercase font-extrabold mb-1 opacity-70">
                {m.role === 'candidate' ? 'You (Candidate)' : 'AI Interviewer'}
              </div>
              {m.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="text-xs text-navy-800/60 italic">AI Interviewer is analyzing response...</div>
        )}
      </div>

      {/* Input bar */}
      <div className="flex gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Speak or type your architectural reasoning..."
          className="flex-1 px-4 py-3 bg-white border border-navy-800/15 rounded-2xl text-xs text-navy-800 focus:outline-none focus:border-teal-brand shadow-sm"
        />
        <button
          onClick={handleSend}
          disabled={loading}
          className="px-6 py-3 bg-teal-brand hover:bg-teal-hover text-white text-xs font-bold rounded-2xl shadow-sm transition-all flex items-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          <span>Send</span>
        </button>
      </div>
    </div>
  );
}
