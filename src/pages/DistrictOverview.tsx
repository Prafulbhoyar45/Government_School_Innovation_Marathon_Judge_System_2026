import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Building2, Users, Lightbulb, Trophy, BarChart3, Medal, CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';
import Navbar from '../components/Navbar';
import { districtStats, schoolPerformances, topProjects, scoreDistributions } from '../data/districtData';
import { useTheme } from '../hooks/useTheme';

const AnimatedNumber = ({ value, isDecimal = false }: { value: number | string, isDecimal?: boolean }) => {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (typeof value === 'string') return;
    
    let start = 0;
    const end = value;
    const duration = 1500;
    const increment = end / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setDisplayValue(end);
        clearInterval(timer);
      } else {
        setDisplayValue(start);
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [value]);

  if (typeof value === 'string') return <span>{value}</span>;

  return <span>{isDecimal ? displayValue.toFixed(1) : Math.floor(displayValue)}</span>;
};

export default function DistrictOverview() {
  const theme = useTheme();
  const isYoung = theme === 'theme-young';
  const navigate = useNavigate();

  useEffect(() => {
    const age = Number(localStorage.getItem("judgeAge"));
    if (age && age < 30) {
      document.body.className = "theme-young";
    } else {
      document.body.className = "theme-executive";
    }
    return () => {
      document.body.className = "";
    };
  }, []);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-7xl mx-auto px-6 pt-24 pb-12 min-h-screen">
        <div className="mb-6">
          <button
            onClick={() => navigate('/dashboard')}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition"
          >
            ← Back to Dashboard
          </button>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`mb-12 border-b pb-6 ${isYoung ? 'border-white/20' : 'border-slate-700'}`}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${isYoung ? 'bg-white/20 text-white' : 'bg-slate-800 text-blue-400'}`}>
              <BarChart3 className="w-6 h-6" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black page-heading">District Innovation Analytics Dashboard</h1>
          </div>
          <p className="text-lg font-medium ml-11 section-subtext">Government School Innovation Monitoring System</p>
        </motion.div>

        {/* Section 1: Top Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className={`p-6 rounded-2xl shadow-lg border flex flex-col ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg ${isYoung ? 'bg-blue-500/20 text-blue-200' : 'bg-slate-700 text-blue-400'}`}>
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isYoung ? 'text-white/70' : 'text-slate-400'}`}>Total Schools</h3>
            </div>
            <div className="text-4xl font-black text-white">
              <AnimatedNumber value={districtStats.totalSchools} />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className={`p-6 rounded-2xl shadow-lg border flex flex-col ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg ${isYoung ? 'bg-emerald-500/20 text-emerald-200' : 'bg-slate-700 text-emerald-400'}`}>
                <Users className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isYoung ? 'text-white/70' : 'text-slate-400'}`}>Total Teams</h3>
            </div>
            <div className="text-4xl font-black text-white">
              <AnimatedNumber value={districtStats.totalTeams} />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className={`p-6 rounded-2xl shadow-lg border flex flex-col ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg ${isYoung ? 'bg-purple-500/20 text-purple-200' : 'bg-slate-700 text-purple-400'}`}>
                <Lightbulb className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isYoung ? 'text-white/70' : 'text-slate-400'}`}>Avg Innovation Score</h3>
            </div>
            <div className="text-4xl font-black text-white">
              <AnimatedNumber value={districtStats.averageInnovationScore} isDecimal={true} /><span className={`text-xl font-bold ${isYoung ? 'text-white/50' : 'text-slate-500'}`}>/10</span>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className={`p-6 rounded-2xl shadow-lg border flex flex-col ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className={`p-2 rounded-lg ${isYoung ? 'bg-yellow-500/20 text-yellow-200' : 'bg-slate-700 text-yellow-400'}`}>
                <Trophy className="w-5 h-5" />
              </div>
              <h3 className={`text-sm font-bold uppercase tracking-wider ${isYoung ? 'text-white/70' : 'text-slate-400'}`}>Top Performing School</h3>
            </div>
            <div className="text-lg font-bold text-white leading-tight mt-auto">
              {districtStats.topPerformingSchool}
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Section 2: School Performance Table */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className={`lg:col-span-2 rounded-3xl shadow-lg border overflow-hidden ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
          >
            <div className={`p-6 border-b flex items-center justify-between ${isYoung ? 'border-white/20 bg-white/5' : 'border-slate-700 bg-slate-800/50'}`}>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Building2 className={`w-5 h-5 ${isYoung ? 'text-white' : 'text-blue-400'}`} />
                School Performance Overview
              </h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className={`text-sm uppercase tracking-wider border-b ${isYoung ? 'bg-white/5 text-white/70 border-white/20' : 'bg-slate-800/50 text-slate-400 border-slate-700'}`}>
                    <th className="p-4 font-bold">School Name</th>
                    <th className="p-4 font-bold text-center">Total Teams</th>
                    <th className="p-4 font-bold text-center">Avg Score</th>
                    <th className="p-4 font-bold text-center">Highest Score</th>
                    <th className="p-4 font-bold text-center">Status</th>
                  </tr>
                </thead>
                <tbody className={`divide-y ${isYoung ? 'divide-white/10' : 'divide-slate-700'}`}>
                  {schoolPerformances.map((school) => (
                    <tr key={school.id} className={`transition-colors ${isYoung ? 'hover:bg-white/5' : 'hover:bg-slate-700/50'}`}>
                      <td className="p-4 font-semibold text-white">{school.name}</td>
                      <td className={`p-4 text-center font-medium ${isYoung ? 'text-white/90' : 'text-slate-300'}`}>{school.totalTeams}</td>
                      <td className={`p-4 text-center font-medium ${isYoung ? 'text-white/90' : 'text-slate-300'}`}>{school.averageScore.toFixed(1)}</td>
                      <td className={`p-4 text-center font-medium ${isYoung ? 'text-white/90' : 'text-slate-300'}`}>{school.highestScore}</td>
                      <td className="p-4 text-center">
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                          school.status === 'Excellent' ? (isYoung ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/30' : 'bg-emerald-900/50 text-emerald-400 border-emerald-800') :
                          school.status === 'Good' ? (isYoung ? 'bg-blue-500/20 text-blue-200 border-blue-500/30' : 'bg-blue-900/50 text-blue-400 border-blue-800') :
                          (isYoung ? 'bg-yellow-500/20 text-yellow-200 border-yellow-500/30' : 'bg-yellow-900/50 text-yellow-400 border-yellow-800')
                        }`}>
                          {school.status === 'Excellent' && <CheckCircle2 className="w-3.5 h-3.5" />}
                          {school.status === 'Good' && <TrendingUp className="w-3.5 h-3.5" />}
                          {school.status === 'Developing' && <AlertCircle className="w-3.5 h-3.5" />}
                          {school.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Section 4: Visual Score Distribution */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className={`rounded-3xl shadow-lg border overflow-hidden flex flex-col ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
          >
            <div className={`p-6 border-b flex items-center justify-between ${isYoung ? 'border-white/20 bg-white/5' : 'border-slate-700 bg-slate-800/50'}`}>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <BarChart3 className={`w-5 h-5 ${isYoung ? 'text-white' : 'text-blue-400'}`} />
                Score Distribution
              </h2>
            </div>
            <div className="p-6 flex-grow flex flex-col justify-center space-y-6">
              {scoreDistributions.map((dist, index) => (
                <div key={index}>
                  <div className="flex justify-between mb-2">
                    <span className={`text-sm font-bold ${isYoung ? 'text-white/90' : 'text-slate-300'}`}>{dist.category}</span>
                    <span className="text-sm font-black text-white">{dist.averageScore}/10</span>
                  </div>
                  <div className={`w-full rounded-full h-2.5 overflow-hidden ${isYoung ? 'bg-white/10' : 'bg-slate-700'}`}>
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${dist.averageScore * 10}%` }}
                      transition={{ duration: 1, delay: 0.8 + (index * 0.1) }}
                      className={`h-2.5 rounded-full ${isYoung ? 'bg-gradient-to-r from-blue-400 to-purple-400' : 'bg-gradient-to-r from-blue-500 to-blue-400'}`}
                    ></motion.div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Section 3: Top 5 Projects */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.7 }}
          className={`rounded-3xl shadow-lg border overflow-hidden ${isYoung ? 'bg-white/10 backdrop-blur-md border-white/20' : 'bg-slate-800 border-slate-700 text-white'}`}
        >
          <div className={`p-6 border-b flex items-center justify-between ${isYoung ? 'border-white/20 bg-white/5' : 'border-slate-700 bg-slate-800/50'}`}>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Medal className={`w-5 h-5 ${isYoung ? 'text-white' : 'text-blue-400'}`} />
              Top 5 District Projects
            </h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {topProjects.map((project) => (
              <div key={project.id} className={`rounded-2xl p-5 border relative flex flex-col hover:shadow-md transition-shadow ${isYoung ? 'bg-white/10 border-white/20' : 'bg-slate-700 border-slate-600'}`}>
                <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-white font-black flex items-center justify-center shadow-lg border-2 border-white/20 z-10">
                  #{project.rank}
                </div>
                <h3 className="font-bold text-white mb-2 mt-2 line-clamp-2">{project.title}</h3>
                <p className={`text-xs font-medium mb-4 flex-grow ${isYoung ? 'text-white/70' : 'text-slate-400'}`}>{project.schoolName}</p>
                <div className={`mt-auto pt-4 border-t flex justify-between items-center ${isYoung ? 'border-white/20' : 'border-slate-600'}`}>
                  <span className={`text-xs font-bold uppercase ${isYoung ? 'text-white/60' : 'text-slate-400'}`}>Score</span>
                  <span className={`text-lg font-black ${isYoung ? 'text-blue-300' : 'text-blue-400'}`}>{project.score}<span className={`text-xs ${isYoung ? 'text-white/60' : 'text-slate-400'}`}>/40</span></span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

      </main>
    </div>
  );
}
