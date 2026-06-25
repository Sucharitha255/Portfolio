import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Binary, ShieldAlert } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  'SYSTEM INITIATION STARTED...',
  'RESOLVING SUCHARITHA_DATTHI_PORTFOLIO...',
  'ESTABLISHING NEURAL PATHWAYS...',
  'CONNECTING MATTER.JS PHYSICS GRAPHICS...',
  'UPLOADING ARTIFICIAL INTELLIGENCE MODELS...',
  'CALIBRATING REACT CORE DOM ENGINE...',
  'SYSTEM ONLINE. PREPARING PORTFOLIO ACCESS...'
];

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [logIndex, setLogIndex] = useState(0);
  const [logs, setLogs] = useState<string[]>([]);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Progress interval
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Random step increment
        const step = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + step, 100);
      });
    }, 150);

    return () => clearInterval(interval);
  }, []);

  // Update terminal logs based on progress
  useEffect(() => {
    const logStep = 100 / BOOT_LOGS.length;
    const targetIndex = Math.min(
      Math.floor(progress / logStep),
      BOOT_LOGS.length - 1
    );

    if (targetIndex >= logIndex) {
      setLogIndex(targetIndex);
      setLogs((prev) => [...prev, BOOT_LOGS[targetIndex]]);
    }
  }, [progress, logIndex]);

  // Handle completion delay
  useEffect(() => {
    if (progress === 100) {
      const delay = setTimeout(() => {
        setIsDone(true);
        const exitDelay = setTimeout(onComplete, 800);
        return () => clearTimeout(exitDelay);
      }, 500);
      return () => clearTimeout(delay);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: 'easeInOut' }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-zinc-950 p-6 font-mono select-none"
        >
          <div className="w-full max-w-lg p-6 rounded-lg border border-zinc-800 bg-zinc-900/50 backdrop-blur-xl relative overflow-hidden">
            {/* Background scanner lines */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[size:100%_4px,3px_100%] pointer-events-none opacity-40" />

            {/* Glowing top line */}
            <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500" />

            {/* Header info */}
            <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4 text-xs text-zinc-500">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-cyan-400 animate-pulse" />
                <span>COGNITIVE BOOT SECTOR: 0x8F5076</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span className="text-cyan-400">ACTIVE_PROCESS</span>
              </div>
            </div>

            {/* AI Animation Logo */}
            <div className="flex justify-center my-6">
              <motion.div
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.05, 1],
                }}
                transition={{
                  rotate: { duration: 10, repeat: Infinity, ease: 'linear' },
                  scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' }
                }}
                className="w-16 h-16 rounded-full border-2 border-dashed border-cyan-500/60 flex items-center justify-center relative"
              >
                <div className="w-12 h-12 rounded-full border border-purple-500/40 flex items-center justify-center">
                  <Binary className="w-6 h-6 text-purple-400" />
                </div>
                <div className="absolute -inset-1 rounded-full border border-pink-500/10 blur-[1px]" />
              </motion.div>
            </div>

            {/* Terminal boot logs */}
            <div className="h-44 overflow-y-auto mb-6 text-left text-xs bg-black/60 p-4 rounded border border-zinc-850 space-y-1.5 scrollbar-thin">
              {logs.map((log, index) => (
                <div key={index} className="flex gap-2">
                  <span className="text-zinc-600">[{index * 12}]</span>
                  <span className={index === logs.length - 1 ? 'text-cyan-300' : 'text-zinc-400'}>
                    {log}
                  </span>
                </div>
              ))}
              {progress < 100 && (
                <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-1" />
              )}
            </div>

            {/* Progress Bar Container */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-purple-400">INDEX SYSTEM BOOTSTRAP</span>
                <span className="text-cyan-400">{progress}%</span>
              </div>
              <div className="h-2 w-full bg-zinc-850 rounded-full overflow-hidden p-[1px] border border-zinc-800">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progress}%` }}
                  transition={{ duration: 0.1 }}
                  className="h-full rounded-full bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                />
              </div>
            </div>

            {/* Status alerts */}
            <div className="mt-4 pt-3 border-t border-zinc-850 flex items-center justify-between text-[10px] text-zinc-500">
              <span className="flex items-center gap-1">
                <ShieldAlert className="w-3.5 h-3.5 text-zinc-600" />
                SECURE SSL VERIFIED
              </span>
              <span>PORT: 8080</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
