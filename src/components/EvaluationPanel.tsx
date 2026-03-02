import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ClipboardCheck, CheckCircle2 } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

interface EvaluationPanelProps {
  projectId: string;
}

export default function EvaluationPanel({ projectId }: EvaluationPanelProps) {
  const theme = useTheme();
  const isYoung = theme === 'theme-young';
  const storageKey = `evaluation_${projectId}`;
  
  const [scores, setScores] = useState({
    innovation: 0,
    feasibility: 0,
    impact: 0,
    presentation: 0
  });
  const [comments, setComments] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem(storageKey);
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setScores(parsed.scores || { innovation: 0, feasibility: 0, impact: 0, presentation: 0 });
      setComments(parsed.comments || '');
    }
  }, [projectId, storageKey]);

  const totalScore = scores.innovation + scores.feasibility + scores.impact + scores.presentation;

  const handleScoreChange = (category: keyof typeof scores, value: number) => {
    setScores(prev => ({ ...prev, [category]: value }));
    setSaved(false);
  };

  const handleSubmit = () => {
    localStorage.setItem(storageKey, JSON.stringify({ scores, comments, totalScore }));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const categories = [
    { key: 'innovation', label: 'Innovation & Originality' },
    { key: 'feasibility', label: 'Technical Feasibility' },
    { key: 'impact', label: 'Social/Business Impact' },
    { key: 'presentation', label: 'Presentation & UX' }
  ] as const;

  return (
    <div className={`p-6 ${isYoung ? 'bg-white/20 border border-white/30 rounded-2xl shadow-lg' : 'bg-white text-gray-800 rounded-2xl shadow-lg border border-slate-200'}`}>
      <div className={`flex items-center gap-3 mb-8 border-b pb-4 ${isYoung ? 'border-white/20' : 'border-slate-100'}`}>
        <div className={`p-2 rounded-lg shadow-md ${isYoung ? 'bg-white/20 text-white' : 'bg-[#0f172a] text-white'}`}>
          <ClipboardCheck className="w-6 h-6" />
        </div>
        <h3 className="text-2xl font-bold section-heading">Official Evaluation</h3>
      </div>

      <div className="space-y-8 mb-10">
        {categories.map(({ key, label }) => (
          <div key={key} className="group">
            <div className="flex justify-between mb-3">
              <label className={`text-sm font-bold uppercase tracking-wide ${isYoung ? 'text-white/90' : 'text-slate-700'}`}>{label}</label>
              <span className={`text-lg font-black px-3 py-0.5 rounded-md border ${isYoung ? 'bg-white/20 text-white border-white/30' : 'bg-slate-100 text-[#0f172a] border-slate-200'}`}>
                {scores[key]}<span className={`text-sm font-medium ${isYoung ? 'text-white/60' : 'text-slate-400'}`}>/10</span>
              </span>
            </div>
            <div className="relative">
              <input 
                type="range" 
                min="0" 
                max="10" 
                value={scores[key]} 
                onChange={(e) => handleScoreChange(key, parseInt(e.target.value))}
                className="w-full h-2 rounded-lg appearance-none cursor-pointer relative z-10"
                style={{
                  background: `linear-gradient(to right, ${scores[key] >= 8 ? '#10b981' : scores[key] >= 5 ? '#eab308' : '#ef4444'} ${scores[key] * 10}%, ${isYoung ? 'rgba(255,255,255,0.2)' : '#e2e8f0'} ${scores[key] * 10}%)`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className={`mb-8 p-6 rounded-2xl border flex justify-between items-center shadow-inner ${isYoung ? 'bg-white/10 border-white/20' : 'bg-gradient-to-br from-slate-50 to-slate-100 border-slate-200'}`}>
        <span className={`font-bold uppercase tracking-wider text-sm ${isYoung ? 'text-white/90' : 'text-slate-700'}`}>Total Score</span>
        <div className="flex items-baseline gap-1">
          <motion.span 
            key={totalScore}
            initial={{ scale: 1.2, color: isYoung ? '#60a5fa' : '#2563eb' }}
            animate={{ scale: 1, color: isYoung ? '#ffffff' : '#0f172a' }}
            className="text-5xl font-black"
          >
            {totalScore}
          </motion.span>
          <span className={`text-xl font-bold ${isYoung ? 'text-white/60' : 'text-slate-400'}`}>/40</span>
        </div>
      </div>

      <div className="mb-8">
        <label className={`block text-sm font-bold mb-3 uppercase tracking-wide ${isYoung ? 'text-white/90' : 'text-slate-700'}`}>Judge Comments (Optional)</label>
        <textarea 
          rows={4}
          value={comments}
          onChange={(e) => { setComments(e.target.value); setSaved(false); }}
          className={`w-full p-4 rounded-xl outline-none transition-all resize-none font-medium ${isYoung ? 'bg-white/10 border border-white/20 text-white placeholder-white/50 focus:ring-2 focus:ring-white/50' : 'bg-slate-50 border border-slate-200 text-slate-700 focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb]'}`}
          placeholder="Enter your official feedback and remarks here..."
        />
      </div>

      <button 
        onClick={handleSubmit} 
        className={`w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2 ${isYoung ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white hover:scale-105 transition duration-300 shadow-lg' : 'bg-[#2563eb] text-white hover:bg-blue-700 transition-colors'}`}
      >
        Submit Final Evaluation
      </button>

      <AnimatePresence>
        {saved && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            className={`mt-6 p-4 text-sm font-bold rounded-xl border flex items-center gap-3 justify-center shadow-sm ${isYoung ? 'bg-emerald-500/20 text-emerald-100 border-emerald-500/30' : 'bg-emerald-50 text-emerald-800 border-emerald-200'}`}
          >
            <CheckCircle2 className={`w-5 h-5 ${isYoung ? 'text-emerald-400' : 'text-emerald-600'}`} />
            Evaluation securely saved.
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
