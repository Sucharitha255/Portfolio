import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, MessageSquare, Sparkles, RefreshCw, Cpu, Layers, ArrowUp } from 'lucide-react';

// Components
import LoadingScreen from './components/LoadingScreen';
import NeuralBackground from './components/NeuralBackground';
import Navbar from './components/Navbar';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [gravityActive, setGravityActive] = useState(false);
  const [resetTrigger, setResetTrigger] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Synchronize system themes
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.backgroundColor = '#09090b';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#f4f4f5';
    }
  }, [theme]);

  // Scroll to top button visibility
  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', checkScroll);
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const triggerReset = () => {
    setResetTrigger((prev) => prev + 1);
  };

  const handleResumeDownload = () => {
    // Generate an automatic dummy resume download with Sucharitha's credentials
    const textContent = `
SUCHARITHA DATTHI
Computer Science Engineer (AI & ML)
Email: sucharithad768@gmail.com | Phone: +91 9133322258
GitHub: https://github.com/Suchie-12 | LinkedIn: https://www.linkedin.com/in/sucharitha-datthi

SUMMARY
Passionate technology, AI, machine learning, and software developer. Strong foundation in programming, data analytics, and problem-solving. Interested in building impactful software solutions and exploring emerging technologies.

EDUCATION
- B.Tech in Computer Science Engineering (AI & ML)
  Anil Neerukonda Institute of Technology and Sciences | 2023 - Present
  CGPA: 8.98
- Intermediate (MPC)
  Narayana Junior College | 2021 - 2023
  CGPA: 9.39
- SSC | 96.16%

TECHNICAL SKILLS
- Programming: Python, Java, C++, JavaScript
- Frontend: React, HTML, CSS, Tailwind CSS, Vite
- AI & ML: Machine Learning, Deep Learning, TensorFlow, OpenCV, NumPy
- Databases: MongoDB, MySQL
- Tools: Git, GitHub, Linux

PROJECTS
- T20 Score Prediction (Python, Flask, Streamlit, Scikit-Learn)
- Smart Dashboard (React, Tailwind CSS, JavaScript, HTML, CSS)
- Typing Speed Calculator (JavaScript, HTML, CSS)
- Image Colorization CNN (Python, OpenCV, NumPy, TensorFlow, CNN)

ACHIEVEMENTS
- ICPC Amritapuri Regionals 2024 Participant
- 12-Hour Hackathon (TECHNOVA) Participant
- SIH Internal Hackathon Participant
- Completed 8-Week Machine Learning Internship
    `;
    const blob = new Blob([textContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sucharitha_Datthi_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Loading Bootloader Sequence */}
      <LoadingScreen onComplete={() => setIsLoading(false)} />

      {!isLoading && (
        <div className={`min-h-screen font-sans transition-colors duration-500 overflow-hidden relative ${
          theme === 'dark' ? 'bg-zinc-950 text-zinc-100' : 'bg-zinc-50 text-zinc-800'
        }`}>
          {/* Interactive Particle Backdrop */}
          <NeuralBackground theme={theme} />

          {/* Glowing Ambient Background Orbs */}
          <div className="absolute top-[10%] left-[-10%] w-[35vw] h-[35vw] rounded-full bg-cyan-500/10 blur-[120px] pointer-events-none -z-10 animate-pulse-glow" />
          <div className="absolute top-[40%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-purple-500/10 blur-[130px] pointer-events-none -z-10 animate-pulse-glow" style={{ animationDelay: '2.5s' }} />

          {/* Sticky Glassmorphic Navbar */}
          <Navbar
            theme={theme}
            setTheme={setTheme}
            gravityActive={gravityActive}
            setGravityActive={setGravityActive}
            triggerReset={triggerReset}
          />

          {/* Hero Section */}
          <section id="hero" className="min-h-screen flex items-center justify-center pt-24 pb-16 px-6 relative">
            <div className="max-w-4xl w-full text-center space-y-8 z-10">
              {/* Status HUD tag */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-zinc-800 bg-zinc-900/40 backdrop-blur-md text-xs font-mono text-zinc-400 select-none shadow-sm shadow-black/35"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-ping" />
                <span>ONLINE PORTFOLIO CORE ENGINE</span>
              </motion.div>

              {/* Glitch styled title name */}
              <div className="space-y-3">
                <motion.h1
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, type: 'spring', stiffness: 80 }}
                  className="text-5xl md:text-7xl font-display font-extrabold tracking-tight bg-gradient-to-r from-white via-zinc-200 to-zinc-500 bg-clip-text text-transparent drop-shadow-sm select-none"
                >
                  Sucharitha Datthi
                </motion.h1>

                {/* Subheadings carousel-type staggered fades */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="flex flex-wrap justify-center gap-2 text-xs md:text-sm font-mono text-zinc-400 max-w-2xl mx-auto"
                >
                  <span className="px-3 py-1 rounded bg-zinc-900/60 border border-zinc-850 hover:text-cyan-400 transition-colors">Computer Science Engineer</span>
                  <span className="px-3 py-1 rounded bg-zinc-900/60 border border-zinc-850 hover:text-purple-400 transition-colors">AI & ML Enthusiast</span>
                  <span className="px-3 py-1 rounded bg-zinc-900/60 border border-zinc-850 hover:text-pink-400 transition-colors">Frontend Developer</span>
                  <span className="px-3 py-1 rounded bg-zinc-900/60 border border-zinc-850 hover:text-emerald-400 transition-colors">Competitive Programmer</span>
                </motion.div>
              </div>

              {/* Dynamic Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-lg md:text-xl font-display font-light text-cyan-400/90 max-w-lg mx-auto"
              >
                "Transforming Ideas into Intelligent Solutions"
              </motion.p>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="flex flex-wrap justify-center gap-4 pt-4 text-xs font-semibold"
              >
                {/* Resume Download */}
                <button
                  onClick={handleResumeDownload}
                  className="flex items-center gap-2 py-3 px-6 rounded-xl bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 text-white shadow-lg hover:shadow-cyan-500/20 transition-all hover:scale-103 cursor-pointer btn-cyber"
                >
                  <FileText className="w-4 h-4" />
                  <span>DOWNLOAD RESUME</span>
                </button>

                {/* Contact Shortcut */}
                <a
                  href="#contact"
                  className="flex items-center gap-2 py-3 px-6 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-300 hover:text-white transition-all hover:scale-103 backdrop-blur-md cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4 text-zinc-500" />
                  <span>CONTACT ME</span>
                </a>

                {/* Social: Github */}
                <a
                  href="https://github.com/Suchie-12"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all hover:scale-103 backdrop-blur-md cursor-pointer"
                  title="GitHub Profile"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>

                {/* Social: LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/sucharitha-datthi"
                  target="_blank"
                  rel="noreferrer"
                  className="p-3 rounded-xl border border-zinc-800 bg-zinc-900/40 hover:bg-zinc-850 hover:border-zinc-700 text-zinc-400 hover:text-white transition-all hover:scale-103 backdrop-blur-md cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect x="2" y="9" width="4" height="12" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </motion.div>

              {/* Gravity experiment alert tip */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="pt-10 flex flex-col items-center gap-2 text-zinc-500 font-mono text-[10px]"
              >
                <span className="flex items-center gap-1.5 select-none">
                  <Sparkles className="w-3.5 h-3.5 text-zinc-600" />
                  PRO-TIP: TOGGLE GRAVITY MODE ON IN NAVBAR TO INTERACT WITH CARDS
                </span>
                {gravityActive && (
                  <button
                    onClick={triggerReset}
                    className="flex items-center gap-1 text-cyan-400 hover:text-cyan-300 underline transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3 h-3 animate-reverse-spin" />
                    Reset floating cards layout
                  </button>
                )}
              </motion.div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[10px] font-mono text-zinc-600 select-none">
              <span>SCROLL DOWN</span>
              <div className="w-5 h-8 rounded-full border-2 border-zinc-800 flex justify-center p-1">
                <motion.div
                  animate={{ y: [0, 8, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                  className="w-1 h-2 rounded-full bg-cyan-400"
                />
              </div>
            </div>
          </section>

          {/* Sections Layout */}
          <main className="max-w-6xl mx-auto divide-y divide-zinc-900/40 relative">
            <About />
            <Skills gravityActive={gravityActive} resetTrigger={resetTrigger} />
            <Projects
              gravityActive={gravityActive}
              resetTrigger={resetTrigger}
              setResetTrigger={setResetTrigger}
            />
            <Achievements />
            <CodingProfiles />
            <Contact />
          </main>

          {/* Footer */}
          <footer className="py-12 border-t border-zinc-900/40 bg-black/30 backdrop-blur-xl relative">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6 text-zinc-500 font-mono text-xs">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded bg-zinc-900 border border-zinc-800 flex items-center justify-center font-bold text-white text-[10px]">
                  S
                </div>
                <span>Sucharitha Datthi &copy; 2026. All rights reserved.</span>
              </div>
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                  Matter.js Physics
                </span>
                <span className="flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5 text-purple-400" />
                  Framer Motion
                </span>
              </div>
            </div>
          </footer>

          {/* Scroll to Top floating arrow */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.a
                href="#hero"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="fixed bottom-6 right-6 p-3 rounded-xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-md text-cyan-400 hover:text-white hover:border-zinc-700 transition-all z-40 cursor-pointer shadow-lg shadow-black/25"
                title="Scroll back to top"
              >
                <ArrowUp className="w-4 h-4" />
              </motion.a>
            )}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
