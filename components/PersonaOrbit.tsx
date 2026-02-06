
import React, { useMemo, useRef, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Persona, TYPE_COLORS } from '../types';

interface PersonaOrbitProps {
  personas: Persona[];
  onSelect: (persona: Persona) => void;
}

const ORBIT_RADII = [180, 280, 380, 480];

const PersonaOrbit: React.FC<PersonaOrbitProps> = ({ personas, onSelect }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const personasWithInitialStates = useMemo(() => {
    return personas.map((p, i) => ({
      persona: p,
      radius: ORBIT_RADII[i % ORBIT_RADII.length],
      angle: (i * (360 / (personas.length || 1))) * (Math.PI / 180),
    }));
  }, [personas]);

  return (
    <div ref={containerRef} className="relative w-full h-full flex items-center justify-center overflow-visible select-none">
      {/* Background Matrix HUD */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(6,182,212,0.05)_0%,transparent_70%)]" />
        {ORBIT_RADII.map((r, i) => (
          <OrbitLine key={`orbit-path-${i}`} radius={r} delay={i * 0.1} />
        ))}
        {/* Core Pulsating Nucleus */}
        <div className="w-24 h-24 rounded-full glass border border-cyan-500/20 flex items-center justify-center overflow-hidden">
            <motion.div 
              animate={{ 
                scale: [1, 1.4, 0.9, 1.3, 1],
                opacity: [0.3, 0.8, 0.4, 1, 0.3],
                boxShadow: [
                    '0 0 20px rgba(6,182,212,0.2)',
                    '0 0 50px rgba(6,182,212,0.6)',
                    '0 0 20px rgba(6,182,212,0.2)'
                ]
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="w-10 h-10 bg-cyan-400 rounded-full blur-[4px]" 
            />
        </div>
      </div>

      {/* Persona Fragments */}
      <AnimatePresence mode="popLayout">
        {personasWithInitialStates.map((item) => (
          <PersonaOrb 
            key={item.persona.id} 
            persona={item.persona} 
            initialRadius={item.radius}
            initialAngle={item.angle}
            onSelect={() => onSelect(item.persona)}
            containerRef={containerRef}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

const OrbitLine = ({ radius, delay }: { radius: number, delay: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay, duration: 1.5, ease: "circOut" }}
            style={{ width: radius * 2, height: radius * 2 }}
            className="absolute rounded-full border border-white/[0.08] flex items-center justify-center"
        >
            <div className="absolute inset-0 rounded-full border-t border-cyan-500/20 animate-[spin_20s_linear_infinite]" />
        </motion.div>
    );
};

interface OrbProps {
  persona: Persona;
  initialRadius: number;
  initialAngle: number;
  onSelect: () => void;
  containerRef: React.RefObject<HTMLDivElement>;
}

const PersonaOrb: React.FC<OrbProps> = ({ persona, initialRadius, initialAngle, onSelect, containerRef }) => {
  const [isHovered, setIsHovered] = useState(false);
  const dragStartPos = useRef({ x: 0, y: 0 });
  const isDraggingRef = useRef(false);

  const radius = useMotionValue(initialRadius);
  const angle = useMotionValue(initialAngle);
  
  const springRadius = useSpring(radius, { stiffness: 180, damping: 25 });
  const springAngle = useSpring(angle, { stiffness: 100, damping: 20 });

  const x = useTransform([springRadius, springAngle], ([r, a]) => (r as number) * Math.cos(a as number));
  const y = useTransform([springRadius, springAngle], ([r, a]) => (r as number) * Math.sin(a as number));

  const updatePolarFromPoint = (point: { x: number, y: number }) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const dx = point.x - centerX;
    const dy = point.y - centerY;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const newAngle = Math.atan2(dy, dx);
    
    radius.set(dist);
    angle.set(newAngle);
  };

  const handlePanStart = (_: any, info: any) => {
    dragStartPos.current = info.point;
    isDraggingRef.current = false;
  };

  const handlePan = (_: any, info: any) => {
    const threshold = 10;
    const delta = Math.sqrt(
      Math.pow(info.point.x - dragStartPos.current.x, 2) + 
      Math.pow(info.point.y - dragStartPos.current.y, 2)
    );
    if (delta > threshold) isDraggingRef.current = true;
    updatePolarFromPoint(info.point);
  };

  const handlePanEnd = () => {
    const currentR = radius.get();
    const closest = ORBIT_RADII.reduce((prev, curr) => 
      Math.abs(curr - currentR) < Math.abs(prev - currentR) ? curr : prev
    );
    radius.set(closest);
  };

  const handleTap = () => {
    if (!isDraggingRef.current) {
      onSelect();
    }
  };

  const accentColor = TYPE_COLORS[persona.type];

  return (
    <motion.div
      onPanStart={handlePanStart}
      onPan={handlePan}
      onPanEnd={handlePanEnd}
      onTap={handleTap}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0, rotateZ: 45 }}
      animate={{ opacity: 1, scale: 1, rotateZ: 0 }}
      exit={{ opacity: 0, scale: 0, rotateZ: -45, filter: 'blur(10px)' }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="absolute cursor-pointer active:cursor-grabbing group z-10"
    >
      <div className="relative w-20 h-20 md:w-28 md:h-28 flex items-center justify-center">
        {/* Fragment Aura - Always Visible for better color */}
        <motion.div 
          animate={{
            opacity: isHovered ? [0.4, 0.7, 0.4] : [0.15, 0.25, 0.15],
            scale: isHovered ? [1, 1.2, 1] : 1,
            boxShadow: [`0 0 20px ${accentColor}44`, `0 0 40px ${accentColor}88`, `0 0 20px ${accentColor}44`]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute inset-2 rounded-2xl blur-[20px] pointer-events-none"
          style={{ backgroundColor: accentColor }}
        />

        {/* The Fragment Square */}
        <div className="relative w-full h-full glass border border-white/20 rounded-2xl overflow-hidden shadow-2xl flex items-center justify-center p-1 group-hover:border-white transition-all duration-300">
          <img 
            src={persona.avatar} 
            alt={persona.name} 
            className="w-full h-full object-cover transition-all duration-500 pointer-events-none select-none rounded-xl"
            draggable={false}
          />
          
          {/* Luminous Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/10 pointer-events-none" />
          
          {/* Holographic Border */}
          <div 
            className="absolute inset-0 border-2 rounded-2xl opacity-40 group-hover:opacity-100 transition-opacity" 
            style={{ borderColor: accentColor }} 
          />
        </div>

        {/* Dynamic Data Label */}
        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full mt-4 pointer-events-none z-20"
            >
              <div className="glass px-6 py-3 rounded-xl border-t-4 shadow-[0_20px_40px_rgba(0,0,0,0.5)] whitespace-nowrap" style={{ borderTopColor: accentColor }}>
                <p className="font-extrabold text-[12px] text-white tracking-[0.1em] uppercase">{persona.name}</p>
                <div className="h-px w-full bg-white/10 my-1.5" />
                <p className="font-mono text-[9px] uppercase tracking-[0.3em] font-bold" style={{ color: accentColor }}>
                  {persona.type}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default PersonaOrbit;
