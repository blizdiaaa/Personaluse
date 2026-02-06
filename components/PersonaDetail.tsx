
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Heart, Sparkles, Fingerprint, Edit3, Save, Copy, Check } from 'lucide-react';
import { Persona, PersonaType, PERSONA_TYPES } from '../types';

interface PersonaDetailProps {
  persona: Persona;
  onClose: () => void;
  onRemove: (id: string) => void;
  onUpdate: (updates: Partial<Persona>) => void;
}

const PersonaDetail: React.FC<PersonaDetailProps> = ({ persona, onClose, onRemove, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(persona.name);
  const [editedDescription, setEditedDescription] = useState(persona.description);
  const [editedType, setEditedType] = useState<PersonaType>(persona.type);
  const [copied, setCopied] = useState(false);

  const handleSave = () => {
    onUpdate({
      name: editedName,
      description: editedDescription,
      type: editedType,
    });
    setIsEditing(false);
  };

  const handleCopyDescription = () => {
    navigator.clipboard.writeText(persona.description).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 md:p-12 lg:p-20"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[40px]" />
      
      <motion.div 
        initial={{ scale: 0.95, y: 20, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        exit={{ scale: 0.95, y: 20, opacity: 0 }}
        className="relative w-full max-w-6xl h-fit max-h-[90vh] glass-sheet rounded-[40px] lg:rounded-[60px] overflow-hidden grid grid-cols-1 lg:grid-cols-2 shadow-[0_50px_120px_rgba(0,0,0,0.5)] border border-white/5"
        onClick={e => e.stopPropagation()}
      >
        <div className="absolute top-6 right-6 md:top-10 md:right-10 flex items-center gap-3 z-50">
          <button 
            onClick={() => isEditing ? handleSave() : setIsEditing(true)}
            className="p-3 md:p-4 rounded-full bg-white/5 hover:bg-white hover:text-black transition-all group border border-white/10"
            title={isEditing ? "Save Identity" : "Edit Identity"}
          >
            {isEditing ? <Save size={18} /> : <Edit3 size={18} />}
          </button>
          <button 
            onClick={onClose}
            className="p-3 md:p-4 rounded-full bg-white/5 hover:bg-white hover:text-black transition-all group border border-white/10"
          >
            <X size={18} />
          </button>
        </div>

        {/* Visual Focus */}
        <div className="relative p-10 lg:p-14 flex items-center justify-center bg-white/[0.02] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/5">
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 blob-mask overflow-hidden shadow-2xl">
                <motion.img 
                  initial={{ scale: 1.2 }}
                  animate={{ scale: 1 }}
                  src={persona.avatar} 
                  className="w-full h-full object-cover brightness-90 transition-all duration-1000"
                />
            </div>
            <div className="absolute top-10 right-10 opacity-5 animate-pulse"><Sparkles size={40} /></div>
            <div className="absolute bottom-10 left-10 opacity-5 animate-pulse delay-1000"><Heart size={30} /></div>
        </div>

        {/* Content Section */}
        <div className="p-8 sm:p-12 md:p-16 flex flex-col justify-center bg-white/[0.01] overflow-y-auto no-scrollbar">
            <div className="space-y-6">
                <div className="flex items-center gap-3 opacity-30">
                  <Fingerprint size={12} />
                  {isEditing ? (
                    <div className="flex flex-wrap gap-1">
                      {PERSONA_TYPES.map(t => (
                        <button 
                          key={t}
                          onClick={() => setEditedType(t)}
                          className={`text-[7px] tracking-widest px-2 py-1 rounded-full border border-white/10 ${editedType === t ? 'bg-white text-black' : 'opacity-50'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <span className="text-[9px] tracking-[0.5em] uppercase font-bold">Class: {persona.type}</span>
                  )}
                </div>

                {isEditing ? (
                  <input 
                    value={editedName}
                    onChange={e => setEditedName(e.target.value)}
                    className="w-full bg-transparent border-b border-white/20 text-4xl sm:text-5xl font-serif italic outline-none focus:border-white/50 py-2"
                  />
                ) : (
                  <h2 className="text-3xl sm:text-5xl lg:text-7xl font-serif italic tracking-tight leading-[1.1] text-white/90 break-words line-clamp-3">
                    {persona.name}
                  </h2>
                )}
            </div>

            <div className="mt-8 lg:mt-12 space-y-6 relative group/desc">
                <div className="flex justify-between items-end">
                    <div className="h-px w-16 bg-white/20" />
                    {!isEditing && (
                        <button 
                            onClick={handleCopyDescription}
                            className={`flex items-center gap-2 text-[8px] tracking-[0.3em] uppercase font-bold transition-all duration-300 ${copied ? 'text-emerald-400' : 'text-white/30 hover:text-white/100'}`}
                        >
                            {copied ? <Check size={10} /> : <Copy size={10} />}
                            {copied ? 'Copied' : 'Copy Log'}
                        </button>
                    )}
                </div>
                
                <div className="max-h-[30vh] overflow-y-auto no-scrollbar">
                  {isEditing ? (
                    <textarea 
                      value={editedDescription}
                      onChange={e => setEditedDescription(e.target.value)}
                      className="w-full bg-white/5 rounded-2xl p-4 text-lg font-serif italic outline-none min-h-[150px] resize-none border border-white/10"
                    />
                  ) : (
                    <p className={`text-lg lg:text-3xl font-light leading-relaxed text-neutral-300 font-serif italic transition-opacity duration-500 ${copied ? 'opacity-100' : 'opacity-80'}`}>
                        "{persona.description}"
                    </p>
                  )}
                </div>
            </div>

            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pt-10 mt-6 border-t border-white/5">
                <button 
                  onClick={() => onRemove(persona.id)}
                  className="flex items-center gap-4 text-rose-300 hover:text-rose-100 transition-colors text-[9px] tracking-[0.4em] uppercase font-bold group"
                >
                  <div className="p-3 border border-rose-300/10 rounded-full group-hover:bg-rose-400 group-hover:text-black transition-all">
                    <Trash2 size={16} />
                  </div>
                  Dissolve Trace
                </button>
                
                <div className="text-[7px] tracking-[0.6em] uppercase font-mono opacity-20 text-right">
                  Node_Ref_{persona.id.toUpperCase()}
                </div>
            </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default PersonaDetail;
