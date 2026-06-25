import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PhysicsContainer from './PhysicsContainer';
import { Search, ExternalLink, Code } from 'lucide-react';

interface ProjectsProps {
  gravityActive: boolean;
  resetTrigger: number;
  setResetTrigger: React.Dispatch<React.SetStateAction<number>>;
}

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  github: string;
  demo?: string;
  category: 'ML' | 'Web' | 'Utilities';
  glowColor: string;
}

const PROJECTS_DATA: Project[] = [
  {
    id: 1,
    title: 'T20 Score Prediction',
    description: 'Developed an end-to-end Machine Learning model that predicts the final score of a T20 cricket match in real time. Features dynamic feature updates based on current runs, wickets, and overs.',
    tech: ['Python', 'Flask', 'Streamlit', 'Scikit-Learn'],
    github: 'https://github.com/Suchie-12/T20-Score-Prediction',
    category: 'ML',
    glowColor: 'group-hover:border-blue-500/50 shadow-blue-500/5',
  },
  {
    id: 2,
    title: 'Smart Dashboard',
    description: 'Designed a highly responsive dashboard inspired by modern consent workflow systems. Includes user profile tracking, consent state triggers, dynamic reports, and widgets.',
    tech: ['React', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Suchie-12/Smart-Dashboard',
    category: 'Web',
    glowColor: 'group-hover:border-cyan-500/50 shadow-cyan-500/5',
  },
  {
    id: 3,
    title: 'Typing Speed Calculator',
    description: 'An interactive frontend application to check your net words per minute (WPM), raw typing speed, and accuracy calculations dynamically as you type against templates.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    github: 'https://github.com/Suchie-12/Typing-Speed-Calculator',
    category: 'Utilities',
    glowColor: 'group-hover:border-pink-500/50 shadow-pink-500/5',
  },
  {
    id: 4,
    title: 'Image Colorization CNN',
    description: 'Designed an artificial intelligence model using Convolutional Neural Networks (CNN) to colorize grayscale photos. Uses OpenCV for image pipeline transforms and TensorFlow for deep modeling.',
    tech: ['Python', 'OpenCV', 'NumPy', 'TensorFlow', 'CNN'],
    github: 'https://github.com/Suchie-12/Image-Colorization',
    category: 'ML',
    glowColor: 'group-hover:border-purple-500/50 shadow-purple-500/5',
  },
];

export default function Projects({ gravityActive, resetTrigger, setResetTrigger }: ProjectsProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'ML' | 'Web' | 'Utilities'>('All');
  const [filteredProjects, setFilteredProjects] = useState(PROJECTS_DATA);

  // Trigger a physics reload whenever the filtered lists update
  useEffect(() => {
    const filtered = PROJECTS_DATA.filter((project) => {
      const matchesSearch =
        project.title.toLowerCase().includes(search.toLowerCase()) ||
        project.description.toLowerCase().includes(search.toLowerCase()) ||
        project.tech.some((t) => t.toLowerCase().includes(search.toLowerCase()));

      const matchesCat = selectedCategory === 'All' || project.category === selectedCategory;

      return matchesSearch && matchesCat;
    });

    setFilteredProjects(filtered);
    // Increment reset trigger to force PhysicsContainer to re-measure visible nodes
    setResetTrigger((prev) => prev + 1);
  }, [search, selectedCategory, setResetTrigger]);

  return (
    <section id="projects" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">PROJECT FILES</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            FEATURED CREATIONS
          </h2>
          <div className="w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Filter controls: Search and Tabs */}
        <div className="mb-10 flex flex-col md:flex-row gap-4 justify-between items-center bg-zinc-900/40 p-4 rounded-2xl border border-zinc-850/60 backdrop-blur-md">
          {/* Search bar */}
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              placeholder="Filter by title, desc or tech..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl py-2 pl-10 pr-4 text-sm font-mono text-white placeholder-zinc-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex gap-1.5 p-1 bg-zinc-950 rounded-xl border border-zinc-850">
            {(['All', 'ML', 'Web', 'Utilities'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20'
                    : 'text-zinc-500 border border-transparent hover:text-zinc-300'
                }`}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Draggable container */}
        <PhysicsContainer gravityActive={gravityActive} resetTrigger={resetTrigger}>
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 transition-all duration-300 ${
            gravityActive ? 'opacity-90' : ''
          }`}>
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className={`physics-element group p-6 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm flex flex-col justify-between cursor-grab active:cursor-grabbing select-none transition-shadow ${project.glowColor} ${
                  gravityActive ? 'w-[calc(50%-12px)] max-md:w-full' : ''
                }`}
              >
                <div>
                  {/* Card Icon Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="p-2.5 rounded-xl border border-zinc-800 bg-zinc-950/80 text-cyan-400">
                      <Code className="w-5 h-5" />
                    </div>
                    
                    {/* Action buttons */}
                    <div className="flex items-center gap-2">
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 rounded-lg border border-zinc-850 bg-zinc-950 hover:border-zinc-700 hover:text-white text-zinc-400 transition-colors pointer-events-auto"
                        title="GitHub Repository"
                        onClick={(e) => e.stopPropagation()} // don't trigger dragging
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                      </a>
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="p-1.5 rounded-lg border border-zinc-850 bg-zinc-950 hover:border-zinc-700 hover:text-white text-zinc-400 transition-colors pointer-events-auto"
                          title="Live Demo"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* Project Details */}
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-display mb-2">
                    {project.title}
                  </h3>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed mb-6">
                    {project.description}
                  </p>
                </div>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.tech.map((tag, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-zinc-950 border border-zinc-850 text-zinc-500 group-hover:text-cyan-400 group-hover:border-cyan-500/20 transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
            
            {filteredProjects.length === 0 && (
              <div className="col-span-full py-16 text-center text-zinc-500 font-mono text-sm border border-dashed border-zinc-800 rounded-2xl bg-zinc-900/5">
                No matching projects found. Try adjusting your query.
              </div>
            )}
          </div>
        </PhysicsContainer>
      </div>
    </section>
  );
}
