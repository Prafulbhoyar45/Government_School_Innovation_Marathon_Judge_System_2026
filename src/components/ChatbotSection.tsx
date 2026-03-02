import { useState, useRef, useEffect } from 'react';
import { Bot, Send, User } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface ChatbotSectionProps {
  summary: string;
}

export default function ChatbotSection({ summary }: ChatbotSectionProps) {
  const theme = useTheme();
  const isYoung = theme === 'theme-young';
  const [query, setQuery] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [chat, setChat] = useState<{role: 'user' | 'ai', text: string}[]>([
    { role: 'ai', text: 'Welcome, Judge. I am the AI Assistant for this project. How may I assist you with the evaluation today?' }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat, isTyping]);

  const handleAsk = () => {
    if (!query.trim()) return;
    
    const userMsg = query.trim();
    setChat(prev => [...prev, { role: 'user', text: userMsg }]);
    setQuery('');
    setIsTyping(true);

    // Simulate AI response based on summary
    setTimeout(() => {
      const lowerQuery = userMsg.toLowerCase();
      let response = "I'm not sure about that specific detail, but here is the project summary: " + summary;
      
      if (lowerQuery.includes('what') || lowerQuery.includes('how') || lowerQuery.includes('explain')) {
        response = `Based on the project details: ${summary}`;
      } else if (lowerQuery.includes('cost') || lowerQuery.includes('price')) {
        response = "The project focuses on cost-effectiveness, though exact pricing details are not provided in the summary. " + summary.split('.')[0] + ".";
      } else if (lowerQuery.includes('impact') || lowerQuery.includes('benefit')) {
        response = "The main impact is significant. " + summary.split('.').slice(-2).join('.');
      }

      setChat(prev => [...prev, { role: 'ai', text: response }]);
      setIsTyping(false);
    }, 1200);
  };

  return (
    <div className={`flex flex-col h-[500px] ${isYoung ? 'bg-white/20 border border-white/30 rounded-3xl shadow-2xl' : 'bg-white text-gray-800 rounded-3xl shadow-lg border border-slate-200'}`}>
      <div className={`px-6 py-4 flex items-center gap-3 rounded-t-3xl ${isYoung ? 'bg-white/10 border-b border-white/20' : 'bg-[#0f172a]'}`}>
        <div className={`p-2 rounded-lg ${isYoung ? 'bg-blue-500 text-white shadow-lg' : 'bg-blue-500/20 text-blue-300'}`}>
          <Bot className="w-5 h-5" />
        </div>
        <div>
          <div className="font-bold text-white text-lg">AI Project Assistant</div>
          <p className={`text-xs font-medium ${isYoung ? 'text-white/70' : 'text-blue-200'}`}>Context-aware knowledge base</p>
        </div>
      </div>
      
      <div className={`flex-grow p-6 overflow-y-auto space-y-6 ${isYoung ? 'bg-transparent' : 'bg-slate-50'}`}>
        {chat.map((msg, i) => (
          <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
              <div className="shrink-0 mt-1">
                {msg.role === 'user' ? (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isYoung ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'}`}>
                    <User className="w-4 h-4" />
                  </div>
                ) : (
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md ${isYoung ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white' : 'bg-[#2563eb] text-white'}`}>
                    <Bot className="w-4 h-4" />
                  </div>
                )}
              </div>
              <div className={`p-4 rounded-2xl text-[15px] leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? (isYoung ? 'bg-white/20 text-white rounded-tr-sm border border-white/20' : 'bg-[#0f172a] text-white rounded-tr-sm') 
                  : (isYoung ? 'bg-white/10 text-white border border-white/20 rounded-tl-sm' : 'bg-white text-slate-800 border border-slate-200 rounded-tl-sm')
              }`}>
                {msg.text}
              </div>
            </div>
          </div>
        ))}
        
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex gap-3 max-w-[85%] flex-row">
              <div className="shrink-0 mt-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md ${isYoung ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white' : 'bg-[#2563eb] text-white'}`}>
                  <Bot className="w-4 h-4" />
                </div>
              </div>
              <div className={`p-4 rounded-2xl rounded-tl-sm shadow-sm flex items-center gap-1 ${isYoung ? 'bg-white/10 border border-white/20' : 'bg-white border border-slate-200'}`}>
                <div className={`w-2 h-2 rounded-full animate-bounce ${isYoung ? 'bg-white/60' : 'bg-slate-400'}`} style={{ animationDelay: '0ms' }}></div>
                <div className={`w-2 h-2 rounded-full animate-bounce ${isYoung ? 'bg-white/60' : 'bg-slate-400'}`} style={{ animationDelay: '150ms' }}></div>
                <div className={`w-2 h-2 rounded-full animate-bounce ${isYoung ? 'bg-white/60' : 'bg-slate-400'}`} style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
          </div>
        )}
        <div ref={chatEndRef} />
      </div>
      
      <div className={`p-4 border-t rounded-b-3xl ${isYoung ? 'bg-white/10 border-white/20' : 'bg-white border-slate-200'}`}>
        <div className={`flex gap-3 p-2 rounded-2xl border transition-all ${isYoung ? 'bg-white/10 border-white/30 focus-within:border-white/60 focus-within:ring-1 focus-within:ring-white/60' : 'bg-slate-50 border-slate-200 focus-within:border-[#2563eb] focus-within:ring-1 focus-within:ring-[#2563eb]'}`}>
          <input 
            type="text" 
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAsk()}
            placeholder="Ask a question about the project..."
            className={`flex-grow px-4 py-2 bg-transparent outline-none font-medium ${isYoung ? 'text-white placeholder:text-white/50' : 'text-slate-700 placeholder:text-slate-400'}`}
          />
          <button 
            onClick={handleAsk}
            disabled={!query.trim() || isTyping}
            className={`p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed shadow-md flex items-center justify-center ${isYoung ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white hover:scale-105 transition-transform' : 'bg-[#2563eb] text-white hover:bg-blue-700 transition-colors'}`}
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
