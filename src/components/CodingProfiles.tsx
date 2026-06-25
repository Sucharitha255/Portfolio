import { motion } from 'framer-motion';
import { ExternalLink, Terminal, Shield } from 'lucide-react';

export default function CodingProfiles() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' as const },
    },
  };

  // Mock progress statistics for LeetCode
  const leetcodeStats = {
    solved: 520,
    total: 3200,
    easy: 180,
    medium: 270,
    hard: 70,
    rating: 1680,
  };

  // Mock progress statistics for CodeChef
  const codechefStats = {
    rating: 1642,
    stars: '3★',
    globalRank: 14205,
    countryRank: 4210,
    solved: 215,
  };

  // SVG parameters for radial progress
  const radius = 50;
  const circumference = 2 * Math.PI * radius;
  const percentageSolved = (leetcodeStats.solved / 1500) * 100; // scaling to a reasonable milestone target of 1500
  const strokeDashoffset = circumference - (percentageSolved / 100) * circumference;

  // SVG rating history coordinates (Rating over time)
  // X: 0 -> 400, Y: 150 -> 30 (representing 1200 to 1700 rating scale)
  const linePoints = "20,130 80,120 140,105 200,95 260,75 320,60 380,45";

  return (
    <section id="profiles" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs font-semibold tracking-widest text-cyan-400 uppercase font-mono">COMPUTATIONAL PROFILES</span>
          <h2 className="text-3xl md:text-4xl font-display font-bold mt-2 bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent">
            CODING STATS & COMPETITIVE RATING
          </h2>
          <div className="w-12 h-1 bg-cyan-500 mx-auto mt-4 rounded-full" />
        </motion.div>

        {/* Dashboard Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {/* LeetCode Card */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm relative overflow-hidden group hover:border-zinc-800 transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">LeetCode</h3>
                  <span className="text-xs font-mono text-zinc-500">username: Suchie_12</span>
                </div>
                <a
                  href="https://leetcode.com/u/Suchie_12"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-zinc-950/80 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Solved stats with radial meter */}
              <div className="flex items-center gap-6 mb-6">
                <div className="relative w-28 h-28 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    {/* Background circle */}
                    <circle
                      cx="56"
                      cy="56"
                      r={radius}
                      className="stroke-zinc-850 fill-none"
                      strokeWidth="8"
                    />
                    {/* Foreground meter */}
                    <motion.circle
                      cx="56"
                      cy="56"
                      r={radius}
                      className="stroke-cyan-500 fill-none"
                      strokeWidth="8"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.5, ease: 'easeOut' as const }}
                    />
                  </svg>
                  <div className="absolute flex flex-col items-center select-none">
                    <span className="text-xl font-bold text-white font-mono">{leetcodeStats.solved}</span>
                    <span className="text-[10px] text-zinc-500 font-mono">SOLVED</span>
                  </div>
                </div>

                <div className="space-y-2 flex-grow text-xs font-mono">
                  <div className="flex items-center justify-between pb-1 border-b border-zinc-850">
                    <span className="text-emerald-400">Easy</span>
                    <span className="font-bold text-white">{leetcodeStats.easy}</span>
                  </div>
                  <div className="flex items-center justify-between pb-1 border-b border-zinc-850">
                    <span className="text-yellow-400">Medium</span>
                    <span className="font-bold text-white">{leetcodeStats.medium}</span>
                  </div>
                  <div className="flex items-center justify-between pb-1 border-b border-zinc-850">
                    <span className="text-rose-500">Hard</span>
                    <span className="font-bold text-white">{leetcodeStats.hard}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom rating tag */}
            <div className="mt-4 pt-4 border-t border-zinc-850/60 flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-500">CONTEST RATING</span>
              <span className="font-bold text-cyan-400">{leetcodeStats.rating} (Top 12%)</span>
            </div>
          </motion.div>

          {/* CodeChef Card */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm relative overflow-hidden group hover:border-zinc-800 transition-colors flex flex-col justify-between"
          >
            <div>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">CodeChef</h3>
                  <span className="text-xs font-mono text-zinc-500">username: sucharitha_07</span>
                </div>
                <a
                  href="https://www.codechef.com/users/sucharitha_07"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-zinc-950/80 border border-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

              {/* Star rating profile banner */}
              <div className="flex items-center gap-4 mb-6">
                <div className="w-16 h-16 rounded-2xl bg-zinc-950 border border-zinc-850 flex flex-col items-center justify-center select-none">
                  <span className="text-2xl font-bold text-purple-400 font-mono">{codechefStats.stars}</span>
                  <span className="text-[9px] text-zinc-500 font-semibold tracking-wider">CODER</span>
                </div>
                <div className="flex-grow space-y-1">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-500">Contest Rating:</span>
                    <span className="font-bold text-white">{codechefStats.rating}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-500">Global Rank:</span>
                    <span className="font-bold text-white">#{codechefStats.globalRank}</span>
                  </div>
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-zinc-500">Solved Problems:</span>
                    <span className="font-bold text-white">{codechefStats.solved}+</span>
                  </div>
                </div>
              </div>
            </div>

            {/* CodeChef badges */}
            <div className="mt-4 pt-4 border-t border-zinc-850/60 flex items-center gap-2">
              <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded border border-purple-500/25 bg-purple-950/20 text-purple-300">
                <Shield className="w-3 h-3" />
                DIV 2
              </span>
              <span className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded border border-zinc-800 bg-zinc-900 text-zinc-400">
                <Terminal className="w-3 h-3" />
                C++ / Java
              </span>
            </div>
          </motion.div>

          {/* Rating progression chart */}
          <motion.div
            variants={cardVariants}
            className="p-6 rounded-2xl border border-zinc-850 bg-zinc-900/10 backdrop-blur-sm relative overflow-hidden group hover:border-zinc-800 transition-colors flex flex-col justify-between lg:col-span-1"
          >
            <div>
              <h3 className="text-sm font-semibold tracking-wide text-zinc-300 font-display mb-3">
                RATING CLIMB TIMELINE
              </h3>
              <p className="text-xs text-zinc-500 font-mono mb-4">
                Algorithm optimization & solving speed progress.
              </p>

              {/* Animated Line Graph */}
              <div className="w-full h-32 bg-zinc-950 rounded-xl border border-zinc-850/60 p-2 relative">
                <svg className="w-full h-full" viewBox="0 0 400 150">
                  {/* Grid Lines */}
                  <line x1="20" y1="30" x2="380" y2="30" className="stroke-zinc-900" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="20" y1="80" x2="380" y2="80" className="stroke-zinc-900" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1="20" y1="130" x2="380" y2="130" className="stroke-zinc-900" strokeWidth="1" strokeDasharray="4 4" />

                  {/* Gradient Area under line */}
                  <defs>
                    <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#06b6d4" stopOpacity="0.2"/>
                      <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.0"/>
                    </linearGradient>
                  </defs>
                  
                  {/* Progress Line */}
                  <motion.path
                    d={`M ${linePoints}`}
                    className="stroke-cyan-400 fill-none"
                    strokeWidth="3"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: 'easeInOut' as const }}
                  />

                  {/* Shaded area */}
                  <path
                    d={`M 20,150 L ${linePoints} L 380,150 Z`}
                    className="fill-url(#chartGrad) stroke-none"
                  />

                  {/* Node markers */}
                  <circle cx="20" cy="130" r="3" className="fill-cyan-400" />
                  <circle cx="80" cy="120" r="3" className="fill-cyan-400" />
                  <circle cx="140" cy="105" r="3" className="fill-cyan-400" />
                  <circle cx="200" cy="95" r="3" className="fill-cyan-400" />
                  <circle cx="260" cy="75" r="3" className="fill-cyan-400" />
                  <circle cx="320" cy="60" r="3" className="fill-cyan-400" />
                  <circle cx="380" cy="45" r="4" className="fill-cyan-400 stroke-cyan-200 stroke-2 animate-pulse" />
                </svg>

                {/* Rating tags */}
                <div className="absolute top-1 left-3 text-[8px] font-mono text-zinc-600">1650+</div>
                <div className="absolute bottom-1 right-3 text-[8px] font-mono text-cyan-400">Rating Target</div>
              </div>
            </div>

            {/* Stat Summary */}
            <div className="mt-4 pt-4 border-t border-zinc-850/60 flex items-center justify-between text-xs font-mono text-zinc-400 select-none">
              <span>SOLVED TARGETS:</span>
              <span className="font-semibold text-white">730+ Total</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
