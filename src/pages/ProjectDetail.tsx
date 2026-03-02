import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'motion/react';
import { ArrowLeft, FileText, PlaySquare, Smartphone } from 'lucide-react';
import Navbar from '../components/Navbar';
import EvaluationPanel from '../components/EvaluationPanel';
import ChatbotSection from '../components/ChatbotSection';
import { projects } from '../data/projects';
import { useTheme } from '../hooks/useTheme';

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const theme = useTheme();
  const isYoung = theme === 'theme-young';

  useEffect(() => {
    const judgeName = localStorage.getItem('judgeName');
    if (!judgeName) {
      navigate('/');
      return;
    }

    const age = Number(localStorage.getItem("judgeAge"));
    if (age && age < 30) {
      document.body.className = "theme-young";
    } else {
      document.body.className = "theme-executive";
    }

    window.scrollTo(0, 0);

    return () => {
      document.body.className = "";
    };
  }, [navigate]);

  const project = projects.find(p => p.id === id);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-grow flex items-center justify-center">
          <div className="text-center p-8 bg-white rounded-2xl shadow-lg">
            <h2 className="text-2xl font-bold text-[#0f172a] mb-4">Project not found</h2>
            <button onClick={() => navigate('/dashboard')} className="px-6 py-2 bg-[#2563eb] text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Return to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      
      <main className="pt-24">
        {/* Hero Section */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="w-full"
        >
          <div className="max-w-7xl mx-auto px-6 pb-12">
            <button 
              onClick={() => navigate('/dashboard')}
              className={`mb-8 flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg transition-all w-fit ${isYoung ? 'text-white/80 hover:text-white bg-white/10 hover:bg-white/20' : 'text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700'}`}
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </button>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <span className={`inline-block px-4 py-1.5 text-sm font-bold rounded-lg mb-4 shadow-lg border ${isYoung ? 'bg-blue-500 text-white border-blue-400' : 'bg-yellow-500 text-yellow-950 border-yellow-400'}`}>
                Team {project.teamId}
              </span>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-3 tracking-tight drop-shadow-lg page-heading">{project.title}</h1>
              <p className="text-xl font-medium max-w-3xl drop-shadow-md section-subtext">{project.tagline}</p>
            </motion.div>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto px-6 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
            
            {/* Left Section - Project Details */}
            <div className="lg:col-span-2 space-y-8">
              
              {/* Overview */}
              <motion.section 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className={`p-8 md:p-10 rounded-3xl shadow-lg border ${isYoung ? 'bg-white/20 border-white/30' : 'bg-white text-gray-800 border-slate-200'}`}
              >
                <div className={`flex items-center gap-3 mb-6 border-b pb-4 ${isYoung ? 'border-white/20' : 'border-slate-100'}`}>
                  <div className={`p-2 rounded-lg ${isYoung ? 'bg-white/20 text-white' : 'bg-blue-50 text-blue-600'}`}>
                    <FileText className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold section-heading">Executive Overview</h2>
                </div>
                <p className={`leading-relaxed text-lg whitespace-pre-line ${isYoung ? 'text-white/90' : 'text-slate-700'}`}>
                  {project.fullDescription}
                </p>
              </motion.section>

              {/* Video & Prototype */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="grid md:grid-cols-2 gap-8"
              >
                <div className={`p-8 rounded-3xl shadow-lg border flex flex-col ${isYoung ? 'bg-white/20 border-white/30' : 'bg-white text-gray-800 border-slate-200'}`}>
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2 rounded-lg ${isYoung ? 'bg-white/20 text-white' : 'bg-red-50 text-red-600'}`}>
                      <PlaySquare className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold section-heading">Demo Video</h3>
                  </div>
                  <div className="aspect-video rounded-2xl bg-slate-900 shadow-inner flex-grow">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={project.videoURL} 
                      title="YouTube video player" 
                      frameBorder="0" 
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                      allowFullScreen
                      className="rounded-2xl"
                    ></iframe>
                  </div>
                </div>

                <div className={`p-8 rounded-3xl shadow-lg border flex flex-col items-center justify-center text-center ${isYoung ? 'bg-white/20 border-white/30' : 'bg-white text-gray-800 border-slate-200'}`}>
                  <div className="flex items-center gap-3 mb-4 w-full justify-center">
                    <div className={`p-2 rounded-lg ${isYoung ? 'bg-white/20 text-white' : 'bg-indigo-50 text-indigo-600'}`}>
                      <Smartphone className="w-5 h-5" />
                    </div>
                    <h3 className="text-xl font-bold section-heading">Live Prototype</h3>
                  </div>
                  <p className={`text-sm mb-8 font-medium ${isYoung ? 'text-white/70' : 'text-slate-500'}`}>Scan to view the working prototype on your mobile device.</p>
                  <div className="p-4 bg-white rounded-2xl shadow-md border border-slate-100 mb-8">
                    <QRCodeSVG value={project.demoLink} size={160} level="H" fgColor="#0f172a" />
                  </div>
                  <a 
                    href={project.demoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className={`px-6 py-3.5 font-bold rounded-xl transition-colors w-full border ${isYoung ? 'bg-white/20 text-white border-white/30 hover:bg-white/30' : 'bg-slate-100 text-[#0f172a] border-slate-200 hover:bg-slate-200'}`}
                  >
                    Open Demo in New Tab
                  </a>
                </div>
              </motion.div>

              {/* Chatbot Section */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <ChatbotSection summary={project.summary} />
              </motion.div>

            </div>

            {/* Right Section - Evaluation */}
            <div className="lg:col-span-1">
              <div className="sticky top-24">
                <EvaluationPanel projectId={project.id} />
              </div>
            </div>

          </div>
        </div>
      </main>
    </div>
  );
}
