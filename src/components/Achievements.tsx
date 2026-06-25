import { motion } from 'framer-motion';
import { Trophy, Code2, Cpu, Calendar } from 'lucide-react';

interface Achievement {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  icon: React.ElementType;
  glowColor: string;
  iconColor: string;
}

const ACHIEVEMENTS_DATA: Achievement[] = [
  {
    id: 1,
    title: 'ICPC Amritapuri Regionals 2024',
    subtitle: 'Competitive Programming Participant',
    description: 'Qualified and competed in the prestigious Inter-Collegiate Competitive Programming Contest (ICPC) Amritapuri Regional round, showcasing high-level algorithm implementation under timed pressure.',
    icon: Trophy,
    glowColor: 'hover:shadow-[0_0_30px_rgba(234,179,8,0.15)] hover:border-yellow-500/40',
    iconColor: 'text-yellow-400',
  },
  {
    id: 2,
    title: '12-Hour Hackathon (TECHNOVA)',
    subtitle: 'Active Hackathon Participant',
    description: 'Designed and prototyped a collaborative software solution within a 12-hour intensive sprint, refining agile product coordination and rapid application architecture.',
    icon: Code2,
    glowColor: 'hover:shadow-[0_0_30px_rgba(6,182,212,0.15)] hover:border-cyan-500/40',
    iconColor: 'text-cyan-400',
  },
  {
    id: 3,
    title: 'SIH Internal Hackathon',
    subtitle: 'Smart India Hackathon Participant',
    description: 'Competed in the collegiate selection round for Smart India Hackathon, brainstorming and pitching software workflows for national-scale problems.',
    icon: Cpu,
    glowColor: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.15)] hover:border-purple-500/40',
    iconColor: 'text-purple-400',
  },
  {
    id: 4,
    title: '8-Week Machine Learning Internship',
    subtitle: 'Practical Industry Experience',
    description: 'Completed a specialized 8-week corporate/academic internship working with ML models, data cleanup pipelines, statistical validation, and model optimization integrations.',
    icon: Calendar,
    glowColor: 'hover:shadow-[0_0_30px_rgba(236,72,153,0.15)] hover:border-pink-500/40',
    iconColor: 'text-pink-400',
  },
];

export default function Achievements() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' as const },
    },
  };

  return (
    <section id="achievements" className="py-20 px-6 relative overflow-hidden">
      {/* Background grid grid-lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none -z-10" />

      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-pink-400 uppercase">HONOR RECORDS</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            ACHIEVEMENTS & MILESTONES
          </h2>
          <div className="w-12 h-1 bg-pink-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Badges Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {ACHIEVEMENTS_DATA.map((item) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.id}
                variants={cardVariants}
                className={`p-6 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm relative overflow-hidden transition-all duration-300 group flex flex-col sm:flex-row gap-5 ${item.glowColor}`}
              >
                {/* Holographic light reflect overlay */}
                <div className="absolute inset-0 bg-gradient-to-tr from-white/0 via-white/[0.01] to-white/0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Badge Icon circle */}
                <div className="flex-shrink-0 flex items-center justify-center w-14 h-14 rounded-xl border border-zinc-800 bg-zinc-950/80 group-hover:scale-105 transition-transform duration-300 relative shadow-inner">
                  <Icon className={`w-7 h-7 ${item.iconColor}`} />
                  <div className={`absolute -inset-[1px] rounded-xl border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-[1px]`} />
                </div>

                {/* Badge Details */}
                <div className="space-y-2">
                  <div>
                    <h3 className="text-base md:text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-display">
                      {item.title}
                    </h3>
                    <p className="text-xs font-mono font-medium text-zinc-500 mt-0.5">
                      {item.subtitle.toUpperCase()}
                    </p>
                  </div>
                  <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
