import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import { Project } from '../types/Project';
import { useTheme } from '../hooks/useTheme';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const theme = useTheme();
  const isYoung = theme === 'theme-young';

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className={`flex flex-col h-full group transition-all duration-300 ${isYoung ? 'bg-white/20 border border-white/30 rounded-3xl shadow-2xl' : 'bg-white rounded-xl shadow-lg hover:shadow-2xl border border-gray-200'}`}
    >
      <div className="relative h-56 shrink-0 rounded-t-3xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-[#0f172a]/80 to-transparent z-10 opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
        <img 
          src={project.groupImageURL} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4 z-20">
          <span className={`px-3 py-1.5 text-xs font-bold rounded-lg shadow-md border ${isYoung ? 'bg-blue-500 text-white border-blue-400' : 'bg-yellow-500 text-yellow-950 border-yellow-400'}`}>
            {project.teamId}
          </span>
        </div>
        <div className="absolute bottom-4 left-4 right-4 z-20">
          <div className="text-xl font-bold text-white mb-1 line-clamp-1 drop-shadow-md">{project.title}</div>
          <p className="text-sm font-medium text-blue-200 drop-shadow-sm">{project.tagline}</p>
        </div>
      </div>
      <div className={`p-6 flex flex-col flex-grow ${isYoung ? 'bg-transparent' : 'bg-white text-gray-800'}`}>
        <p className={`text-sm mb-6 line-clamp-3 flex-grow leading-relaxed ${isYoung ? 'text-white/80' : 'text-slate-600'}`}>
          {project.shortDescription}
        </p>
        <Link to={`/project/${project.id}`} className="mt-auto block">
          <button className={`w-full py-3 rounded-xl font-bold transition-all duration-300 flex items-center justify-center gap-2 group/btn ${isYoung ? 'bg-gradient-to-r from-blue-400 to-purple-500 text-white hover:scale-105 shadow-lg border-none' : 'bg-slate-50 text-[#0f172a] border border-slate-200 hover:bg-[#2563eb] hover:text-white hover:border-[#2563eb]'}`}>
            Review Project
            <ChevronRight className={`w-4 h-4 ${isYoung ? '' : 'group-hover/btn:translate-x-1 transition-transform'}`} />
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

export default ProjectCard;
