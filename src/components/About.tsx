import { motion } from 'framer-motion';
import { GraduationCap, Award, Calendar, BookOpen } from 'lucide-react';

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  const timelineData = [
    {
      year: '2023 - Present',
      title: 'B.Tech Computer Science Engineering (Specialization: AI & ML)',
      institution: 'Anil Neerukonda Institute of Technology and Sciences (ANITS)',
      stat: 'CGPA: 8.98 / 10',
      description: 'Gaining deep foundations in core Computer Science, Algorithms, Machine Learning, Deep Learning, and Full Stack application engineering.',
      icon: GraduationCap,
      color: 'border-cyan-500/50 shadow-cyan-500/10 text-cyan-400'
    },
    {
      year: '2021 - 2023',
      title: 'Intermediate Education (MPC)',
      institution: 'Narayana Junior College',
      stat: 'CGPA: 9.39 / 10',
      description: 'Strengthened analytical capabilities in Mathematics, Physics, and Chemistry, laying the groundwork for problem-solving in Engineering.',
      icon: BookOpen,
      color: 'border-purple-500/50 shadow-purple-500/10 text-purple-400'
    },
    {
      year: 'Before 2021',
      title: 'Secondary School Certificate (SSC)',
      institution: 'Secondary Schooling',
      stat: 'Percentage: 96.16%',
      description: 'Acquired strong fundamentals across basic sciences and mathematics with exceptional academic standing.',
      icon: Award,
      color: 'border-pink-500/50 shadow-pink-500/10 text-pink-400'
    }
  ];

  return (
    <section id="about" className="py-20 px-6 relative overflow-hidden">
      {/* Background glow effects */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-purple-500/10 blur-[80px] -z-10 pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-[80px] -z-10 pointer-events-none animate-pulse-glow" style={{ animationDelay: '3s' }} />

      <div className="max-w-4xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase">SYSTEM FILE</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            ABOUT & TIMELINE
          </h2>
          <div className="w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 gap-12"
        >
          {/* Professional Summary */}
          <motion.div
            variants={itemVariants}
            className="p-6 md:p-8 rounded-2xl border border-zinc-800 bg-zinc-900/30 backdrop-blur-xl relative overflow-hidden group hover:border-zinc-700 transition-colors"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-cyan-500/5 to-transparent rounded-tr-2xl pointer-events-none" />
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center gap-2 font-display">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              PROFESSIONAL SUMMARY
            </h3>
            <p className="text-zinc-400 text-sm md:text-base leading-relaxed">
              "Passionate about technology, AI, machine learning, and software development. Strong foundation in programming, data analytics, and problem-solving. Interested in building impactful software solutions and exploring emerging technologies."
            </p>
          </motion.div>

          {/* Education Timeline */}
          <motion.div variants={itemVariants} className="relative pl-6 md:pl-10 space-y-12">
            {/* Vertical timeline connector line */}
            <div className="absolute left-[29px] md:left-[45px] top-4 bottom-4 w-[2px] timeline-line rounded-full" />

            {timelineData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  variants={itemVariants}
                  className="relative flex flex-col md:flex-row gap-6 md:gap-10 items-start"
                >
                  {/* Timeline icon node */}
                  <div className={`absolute left-[-18px] md:left-[-3px] p-2 rounded-xl bg-zinc-950 border-2 z-10 flex items-center justify-center transition-all duration-300 group ${item.color}`}>
                    <Icon className="w-5 h-5" />
                  </div>

                  {/* Card Content */}
                  <div className="w-full ml-8 md:ml-12 p-6 rounded-xl border border-zinc-850 bg-zinc-900/20 backdrop-blur-sm hover:border-zinc-700/60 transition-all duration-300 group hover:-translate-y-1 relative">
                    {/* Corner accents */}
                    <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-zinc-800/10 to-transparent rounded-tr-xl pointer-events-none" />
                    
                    {/* Header: Date Badge & Stat */}
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-mono text-zinc-400">
                        <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                        {item.year}
                      </span>
                      <span className="text-xs font-mono font-bold text-cyan-400 bg-cyan-950/30 border border-cyan-800/30 px-2 py-0.5 rounded">
                        {item.stat}
                      </span>
                    </div>

                    <h4 className="text-base md:text-lg font-semibold text-white group-hover:text-cyan-300 transition-colors font-display">
                      {item.title}
                    </h4>
                    <p className="text-xs md:text-sm text-zinc-500 font-medium mb-3 mt-1">
                      {item.institution}
                    </p>
                    <p className="text-xs md:text-sm text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
