
import React, { useState, useMemo, memo } from 'react';
import { motion, AnimatePresence, MotionValue, useTransform } from 'framer-motion';
import { Persona } from '../types.ts';

interface PersonaGalleryProps {
  personas: Persona[];
  onSelect: (p: Persona) => void;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

const PersonaGallery: React.FC<PersonaGalleryProps> = ({ personas, onSelect, mouseX, mouseY }) => {
  return (
    <div className="relative w-full h-[60vh] flex items-center justify-center">
      <AnimatePresence>
        {personas.map((persona, index) => (
          <PersonaBlob 
            key={persona.id} 
            persona={persona} 
            index={index}
            total={personas.length}
            onSelect={() => onSelect(persona)}
            mouseX={mouseX}
            mouseY={mouseY}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface BlobProps {
  persona: Persona;
  index: number;
  total: number;
  onSelect: () => void;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
}

const PersonaBlob = memo(({ persona, index, total, onSelect, mouseX, mouseY }: BlobProps) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const { baseX, baseY } = useMemo(() => {
    const angle = (index / total) * Math.PI * 2;
    const radius = 220 + (index % 2 === 0 ? 60 : 0);
    return {
      baseX: Math.cos(angle) * radius,
      baseY: Math.sin(angle) * radius
    };
  }, [index, total]);

  const driftX = useTransform(mouseX, [-500, 500], [index % 2 === 0 ? 8 : -8, index % 2 === 0 ? -8 : 8]);
  const driftY = useTransform(mouseY, [-500, 500], [index % 2 === 0 ? 8 : -8, index % 2 === 0 ? -8 : 8]);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, x: 0, y: 0 }}
      animate={{ 
        opacity: 1, 
        scale: isHovered ? 1.12 : 1,
        x: baseX, 
        y: baseY,
        transition: { type: 'spring', stiffness: 40, damping: 15, delay: index * 0.05 }
      }}
      style={{ translateX: driftX, translateY: driftY, willChange: 'transform' }}
      whileHover={{ zIndex: 50 }}
      className="absolute cursor-pointer z-20 group"
      onClick={onSelect}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative w-40 h-40 md:w-44 md:h-44 flex items-center justify-center">
        <motion.div 
          animate={{
            borderRadius: [
                "42% 58% 70% 30% / 45% 45% 55% 55%",
                "70% 30% 46% 54% / 30% 29% 71% 70%",
                "42% 58% 70% 30% / 45% 45% 55% 55%"
            ],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-0 bg-white/10 backdrop-blur-2xl border border-white/20 shadow-xl overflow-hidden group-hover:bg-white/15 transition-colors duration-700"
        >
          <motion.img 
            src={persona.avatar} 
            alt={persona.name}
            animate={{ 
              scale: isHovered ? 1.05 : 1.25, 
              filter: isHovered ? 'grayscale(0%)' : 'grayscale(20%) brightness(0.9)' 
            }}
            className="w-full h-full object-cover opacity-70 mix-blend-screen group-hover:opacity-100 transition-all duration-1000"
            loading="lazy"
          />
        </motion.div>

        <AnimatePresence>
          {isHovered && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="absolute top-full mt-6 text-center pointer-events-none w-max"
            >
              <h3 className="text-xl font-serif italic tracking-wide text-white drop-shadow-md">{persona.name}</h3>
              <p className="text-[8px] tracking-[0.5em] uppercase opacity-60 mt-1 font-bold">{persona.type}</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
});

PersonaBlob.displayName = 'PersonaBlob';

export default PersonaGallery;
