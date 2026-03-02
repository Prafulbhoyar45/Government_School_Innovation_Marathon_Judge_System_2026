import { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import QRSection from '../components/QRSection';

export default function Register() {
  const [fullName, setFullName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName || !age) return;

    localStorage.setItem('judgeName', fullName);
    localStorage.setItem('judgeAge', age);
    localStorage.setItem('judgeGender', gender);
    sessionStorage.setItem("voicePlayed", "false");
    
    navigate('/dashboard');
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white flex flex-col relative">
      <div className="relative z-10 flex-grow flex flex-col items-center justify-center p-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="w-full max-w-5xl grid lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Side - Info & QR */}
          <div className="space-y-8 lg:pr-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-bold rounded-full mb-6 uppercase tracking-widest backdrop-blur-sm bg-blue-500/20 border border-blue-400/30 text-blue-100">
                <ShieldCheck className="w-4 h-4" />
                Official Portal
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 leading-tight text-white">
                Government School <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-blue-200">
                  Innovation Marathon 2026
                </span>
              </h1>
              <p className="text-xl font-medium max-w-lg leading-relaxed text-slate-300">
                Secure Digital Judging Platform for evaluating student innovations at the state level.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="hidden lg:block pt-8"
            >
              <div className="inline-block">
                <QRSection />
              </div>
            </motion.div>
          </div>

          {/* Right Side - Form */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="p-8 md:p-10 bg-white rounded-xl shadow-lg border border-gray-200"
          >
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2 text-[#0f172a]">Judge Authentication</h2>
              <p className="font-medium text-slate-500">Please enter your credentials to proceed.</p>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-bold mb-2 uppercase tracking-wide text-slate-700">Full Name *</label>
                <input 
                  type="text" 
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full p-4 rounded-xl outline-none transition-all font-medium bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb]"
                  placeholder="e.g. Dr. Jane Doe"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wide text-slate-700">Age *</label>
                  <input 
                    type="number" 
                    required
                    min="18"
                    max="100"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    className="w-full p-4 rounded-xl outline-none transition-all font-medium bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb]"
                    placeholder="35"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-bold mb-2 uppercase tracking-wide text-slate-700">Gender</label>
                  <select 
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full p-4 rounded-xl outline-none transition-all font-medium appearance-none bg-slate-50 border border-slate-200 text-slate-900 focus:ring-2 focus:ring-[#2563eb] focus:border-[#2563eb]"
                  >
                    <option value="" className="text-slate-900">Select...</option>
                    <option value="male" className="text-slate-900">Male</option>
                    <option value="female" className="text-slate-900">Female</option>
                    <option value="other" className="text-slate-900">Other</option>
                  </select>
                </div>
              </div>

              <button 
                type="submit"
                className="group w-full py-4 mt-6 rounded-xl font-bold text-lg flex items-center justify-center gap-2 bg-[#2563eb] text-white hover:bg-blue-700 transition-colors"
              >
                Access Dashboard
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
            
            <div className="lg:hidden mt-10 pt-8 border-t flex justify-center border-slate-200">
              <QRSection />
            </div>
          </motion.div>

        </motion.div>
      </div>
    </div>
  );
}
