import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Hexagon } from 'lucide-react';

export default function App() {
  return (
    <main className="min-h-screen w-full relative overflow-hidden flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-8 bg-[#050505]">
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-neon-pink/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-blue/10 rounded-full blur-[120px]" />
        
        {/* Subtle grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]" 
          style={{ 
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 0)`,
            backgroundSize: `40px 40px`
          }} 
        />
      </div>

      <div className="z-10 flex flex-col gap-6 items-center md:items-start max-w-7xl w-full">
        <header className="flex flex-col gap-2 mb-4">
          <div className="flex items-center gap-3">
             <motion.div 
               animate={{ rotate: 360 }} 
               transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
               className="p-2 rounded-xl bg-neon-blue/20"
             >
               <Hexagon className="w-8 h-8 text-neon-blue" />
             </motion.div>
             <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tighter uppercase">
               Neon<span className="text-neon-pink">Pulse</span>
             </h1>
          </div>
          <p className="text-xs uppercase tracking-[0.4em] font-mono text-white/40 ml-1">
            Hybrid Interactive Workspace // Ver 2.0.4
          </p>
        </header>

        <div className="flex flex-col xl:flex-row gap-8 w-full items-start justify-center">
            {/* Primary content: Snake Game */}
            <motion.section 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="flex-1 w-full max-w-[600px] flex justify-center"
            >
              <SnakeGame />
            </motion.section>

            {/* Secondary content: Music Player */}
            <motion.section 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="flex-shrink-0"
            >
              <MusicPlayer />
            </motion.section>
        </div>

        <footer className="mt-auto pt-8 border-t border-white/5 w-full flex justify-between items-center text-[10px] uppercase tracking-widest text-white/20 font-mono">
            <div>System Ready : Active Node_1</div>
            <div className="flex gap-4">
              <span>Latency: 12ms</span>
              <span>Uptime: 99.9%</span>
            </div>
        </footer>
      </div>
    </main>
  );
}
