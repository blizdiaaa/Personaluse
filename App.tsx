
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Persona, PersonaType } from './types.ts';
import { INITIAL_PERSONAS } from './constants.ts';
import PersonaGallery from './components/PersonaGallery.tsx';
import PersonaSummoner from './components/PersonaSummoner.tsx';
import PersonaDetail from './components/PersonaDetail.tsx';
import Atmosphere from './components/Atmosphere.tsx';
import { Plus, Wind, Layers, CheckCircle2 } from 'lucide-react';

const App: React.FC = () => {
  const [personas, setPersonas] = useState<Persona[]>(() => {
    const saved = localStorage.getItem('blizdia_personas_v4');
    return saved ? JSON.parse(saved) : INITIAL_PERSONAS;
  });
  
  const [isSummoning, setIsSummoning] = useState(false);
  const [selectedPersona, setSelectedPersona] = useState<Persona | null>(null);
  const [showSyncStatus, setShowSyncStatus] = useState(false);

  // Persistence Hook - Saves every time 'personas' changes
  useEffect(() => {
    localStorage.setItem('blizdia_personas_v4', JSON.stringify(personas));
    setShowSyncStatus(true);
    const timer = setTimeout(() => setShowSyncStatus(false), 2000);
    return () => clearTimeout(timer);
  }, [personas]);

  // Optimized mouse tracking for Parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { damping: 50, stiffness: 200, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  const bgX = useTransform(smoothMouseX, [-500, 500], [-15, 15]);
  const bgY = useTransform(smoothMouseY, [-500, 500], [-15, 15]);
  const hudX = useTransform(smoothMouseX, [-500, 500], [5, -5]);
  const hudY = useTransform(smoothMouseY, [-500, 500], [5, -5]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    mouseX.set(e.clientX - window.innerWidth / 2);
    mouseY.set(e.clientY - window.innerHeight / 2);
  }, [mouseX, mouseY]);

  const addPersona = useCallback((newPersona: Omit<Persona, 'id' | 'createdAt'>) => {
    const persona: Persona = {
      ...newPersona,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: Date.now(),
    };
    setPersonas(prev => [persona, ...prev]);
    setIsSummoning(false);
  }, []);

  const updatePersona = useCallback((id: string, updates: Partial<Persona>) => {
    setPersonas(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  }, []);

  const removePersona = useCallback((id: string) => {
    setPersonas(prev => prev.filter(p => p.id !== id));
    setSelectedPersona(null);
  }, []);

  return (
    <div 
      onMouseMove={handleMouseMove}
      className="relative w-screen h-screen overflow-hidden text-white selection:bg-white/20 bg-[#0c0d0e]"
    >
      <motion.div 
        style={{ x: bgX, y: bgY, scale: 1.1, willChange: 'transform' }}
        className="fixed inset-0 pointer-events-none"
      >
        <div 
          className="absolute inset-0 bg-cover bg-center" 
          style={{ backgroundImage: 'url("https://images7.alphacoders.com/136/thumb-1920-1362861.jpeg")' }}
        />
        <div className="absolute inset-0 bg-black/30 backdrop-brightness-[0.8] backdrop-contrast-[1.1]" />
      </motion.div>

      <Atmosphere />
      
      <motion.nav 
        style={{ x: hudX, y: hudY, willChange: 'transform' }}
        className="fixed top-0 left-0 w-full p-8 md:p-12 z-50 flex justify-between items-start pointer-events-none"
      >
        <div className="pointer-events-auto flex flex-col">
          <h1 className="text-2xl md:text-3xl font-serif tracking-[0.2em] italic">Blizdia</h1>
          <div className="flex items-center gap-2 opacity-40">
            <span className="text-[8px] tracking-[0.6em] uppercase">Archive System</span>
            <AnimatePresence>
              {showSyncStatus && (
                <motion.div 
                  initial={{ opacity: 0, x: -5 }} 
                  animate={{ opacity: 1, x: 0 }} 
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-1 text-emerald-400"
                >
                  <CheckCircle2 size={8} />
                  <span className="text-[7px] tracking-[0.2em]">SYNCED</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex items-center gap-10 md:gap-14 pointer-events-auto">
          <div className="hidden lg:flex items-center gap-10 font-light text-[9px] uppercase tracking-[0.5em] opacity-30">
            <span className="cursor-default">Nodes: {personas.length}</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="w-1.5 h-1.5 bg-emerald-400/60 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            <span className="text-[9px] tracking-[0.4em] font-medium opacity-60 uppercase">Active</span>
          </div>
        </div>
      </motion.nav>

      <main className="relative w-full h-full z-10 flex flex-col items-center justify-center">
        <motion.div 
          style={{ x: hudX, y: hudY, willChange: 'transform' }}
          className="absolute top-[18%] text-center pointer-events-none select-none overflow-hidden"
        >
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: '0.1em' }}
            animate={{ opacity: 0.08, letterSpacing: '0.8em' }}
            transition={{ duration: 4 }}
            className="text-7xl md:text-[10rem] font-serif uppercase whitespace-nowrap"
          >
            Sanctuary
          </motion.h2>
        </motion.div>

        <PersonaGallery 
          personas={personas} 
          onSelect={setSelectedPersona} 
          mouseX={smoothMouseX}
          mouseY={smoothMouseY}
        />
        
        <div className="absolute bottom-12 flex items-center justify-center w-full px-10">
          <div className="flex-1 h-px bg-white/10 hidden md:block" />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsSummoning(true)}
            className="group relative mx-12 px-14 py-4 bg-white text-black rounded-full text-[10px] tracking-[0.4em] uppercase font-bold shadow-2xl transition-all"
          >
            <span className="relative z-10 flex items-center gap-3">
              <Plus size={14} /> Manifest Identity
            </span>
          </motion.button>
          <div className="flex-1 h-px bg-white/10 hidden md:block" />
        </div>
      </main>

      <AnimatePresence>
        {isSummoning && <PersonaSummoner onClose={() => setIsSummoning(false)} onSubmit={addPersona} />}
      </AnimatePresence>

      <AnimatePresence>
        {selectedPersona && (
          <PersonaDetail 
            persona={selectedPersona} 
            onClose={() => setSelectedPersona(null)} 
            onRemove={removePersona}
            onUpdate={(updates) => updatePersona(selectedPersona.id, updates)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default App;
