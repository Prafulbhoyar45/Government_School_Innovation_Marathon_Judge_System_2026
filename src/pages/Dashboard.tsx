import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { LayoutGrid } from 'lucide-react';
import Navbar from '../components/Navbar';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';
import { useTheme } from '../hooks/useTheme';

export default function Dashboard() {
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

    const hasPlayed = sessionStorage.getItem("voicePlayed");
    if (hasPlayed === "true") return;

    const gender = localStorage.getItem("judgeGender");

    const speak = async () => {
      try {
        const text = `Welcome ${judgeName}. You are now registered in the Innovation Marathon judging system. Please select a project to begin your evaluation.`;
        
        const response = await fetch("/api/speak", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ text, gender }),
        });

        const data = await response.json();

        if (!response.ok) {
          if (data.error && data.error.includes("GOOGLE_CLOUD_API_KEY")) {
            console.error("Missing Google Cloud API Key:", data.error);
            // Optionally alert the user, but console error is sufficient for dev
          } else if (data.error && data.error.includes("PERMISSION_DENIED")) {
            console.error("Google Cloud TTS API is not enabled for the provided credentials:", data.error);
          }
          throw new Error(data.error || "Failed to fetch audio");
        }

        if (data.audio) {
          const audioSrc = `data:audio/mp3;base64,${data.audio}`;
          const audio = new Audio(audioSrc);
          audio.play().catch(e => console.error("Audio playback failed:", e));
          sessionStorage.setItem("voicePlayed", "true");
        }
      } catch (error) {
        console.error("Error playing voice:", error);
      }
    };

    speak();

    return () => {
      document.body.className = "";
    };
  }, [navigate]);

  return (
    <div className="min-h-screen">
      <Navbar />
      
      <main className="max-w-[1400px] mx-auto px-6 pt-24 pb-12">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className={`mb-12 border-b pb-6 ${isYoung ? 'border-white/20' : 'border-slate-200/50'}`}
        >
          <div className="flex items-center gap-3 mb-2">
            <div className={`p-2 rounded-lg ${isYoung ? 'bg-white/20 text-white backdrop-blur-sm' : 'bg-blue-100 text-blue-700'}`}>
              <LayoutGrid className="w-6 h-6" />
            </div>
            <h1 className="text-3xl md:text-4xl font-black page-heading">Projects Evaluation</h1>
          </div>
          <p className="text-lg font-medium ml-11 section-subtext">Select a project to review and submit your official evaluation.</p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </motion.div>
      </main>
    </div>
  );
}
