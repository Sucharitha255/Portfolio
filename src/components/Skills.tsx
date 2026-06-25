import { motion } from 'framer-motion';
import PhysicsContainer from './PhysicsContainer';
import { Terminal, Layout, Cpu, Database, Settings, Users } from 'lucide-react';

interface SkillsProps {
  gravityActive: boolean;
  resetTrigger: number;
}

const CATEGORIES = [
  {
    name: 'Programming',
    icon: Terminal,
    color: 'border-blue-500/20 bg-blue-500/5 text-blue-300',
    accentColor: 'text-blue-400',
    dotColor: 'bg-blue-400',
    skills: ['Python', 'Java', 'C++', 'JavaScript'],
  },
  {
    name: 'Frontend',
    icon: Layout,
    color: 'border-cyan-500/20 bg-cyan-500/5 text-cyan-300',
    accentColor: 'text-cyan-400',
    dotColor: 'bg-cyan-400',
    skills: ['React', 'HTML', 'CSS', 'Tailwind CSS', 'Vite'],
  },
  {
    name: 'AI & ML',
    icon: Cpu,
    color: 'border-purple-500/20 bg-purple-500/5 text-purple-300',
    accentColor: 'text-purple-400',
    dotColor: 'bg-purple-400',
    skills: ['Machine Learning', 'Deep Learning', 'TensorFlow', 'OpenCV', 'NumPy'],
  },
  {
    name: 'Databases',
    icon: Database,
    color: 'border-emerald-500/20 bg-emerald-500/5 text-emerald-300',
    accentColor: 'text-emerald-400',
    dotColor: 'bg-emerald-400',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    name: 'Tools',
    icon: Settings,
    color: 'border-orange-500/20 bg-orange-500/5 text-orange-300',
    accentColor: 'text-orange-400',
    dotColor: 'bg-orange-400',
    skills: ['Git', 'GitHub', 'Linux'],
  },
  {
    name: 'Soft Skills',
    icon: Users,
    color: 'border-pink-500/20 bg-pink-500/5 text-pink-300',
    accentColor: 'text-pink-400',
    dotColor: 'bg-pink-400',
    skills: ['Problem Solving', 'Adaptability', 'Presentation', 'Teamwork'],
  },
];

export default function Skills({ gravityActive, resetTrigger }: SkillsProps) {
  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-xs font-semibold tracking-widest text-purple-400 uppercase">ABILITIES DIRECTORY</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            TECHNICAL & SOFT SKILLS
          </h2>
          <div className="w-12 h-1 bg-purple-500 mx-auto mt-4 rounded-full" />
          {gravityActive && (
            <motion.p
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-xs text-emerald-400 mt-3 font-mono"
            >
              * PHYSICS SIMULATION RUNNING. CLICK & DRAG BADGES TO INTERACT *
            </motion.p>
          )}
        </motion.div>

        {/* Physics-based sandbox wrapper */}
        <PhysicsContainer gravityActive={gravityActive} resetTrigger={resetTrigger}>
          <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-300 ${
            gravityActive ? 'opacity-90' : ''
          }`}>
            {CATEGORIES.map((cat, catIdx) => {
              const Icon = cat.icon;
              return (
                <div
                  key={catIdx}
                  className="p-6 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm flex flex-col justify-between hover:border-zinc-800 transition-colors"
                >
                  <div>
                    {/* Category Header */}
                    <div className="flex items-center gap-2.5 mb-5 pb-3 border-b border-zinc-850/50">
                      <div className={`p-1.5 rounded-lg border ${cat.color.split(' ')[0]} ${cat.color.split(' ')[1]}`}>
                        <Icon className={`w-4 h-4 ${cat.accentColor}`} />
                      </div>
                      <h3 className="text-sm font-semibold tracking-wide text-zinc-300 font-display">
                        {cat.name.toUpperCase()}
                      </h3>
                    </div>

                    {/* Skill Badges */}
                    <div className="flex flex-wrap gap-2.5">
                      {cat.skills.map((skill, skillIdx) => (
                        <div
                          key={skillIdx}
                          className={`physics-element px-3 py-1.5 rounded-xl border text-xs font-mono font-medium flex items-center gap-2 cursor-grab active:cursor-grabbing select-none transition-all duration-200 ${
                            gravityActive
                              ? 'bg-zinc-800 border-zinc-700 text-zinc-200 shadow-md'
                              : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:border-zinc-750 hover:text-zinc-200'
                          }`}
                        >
                          <span className={`w-1.5 h-1.5 rounded-full ${cat.dotColor}`} />
                          {skill}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </PhysicsContainer>
      </div>
    </section>
  );
}
