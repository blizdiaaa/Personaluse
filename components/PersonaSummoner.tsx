
import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { X, Camera, PenTool, Check } from 'lucide-react';
import { PersonaType, PERSONA_TYPES } from '../types';

interface PersonaSummonerProps {
  onClose: () => void;
  onSubmit: (data: { name: string; avatar: string; type: PersonaType; description: string }) => void;
}

const PersonaSummoner: React.FC<PersonaSummonerProps> = ({ onClose, onSubmit }) => {
  const [name, setName] = useState('');
  const [type, setType] = useState<PersonaType>('Human');
  const [avatar, setAvatar] = useState('');
  const [description, setDescription] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !description || !avatar) return;
    onSubmit({ name, type, avatar, description });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setAvatar(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 md:p-12"
    >
      <div className="absolute inset-0 bg-black/20 backdrop-blur-[40px]" onClick={onClose} />
      
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative w-full max-w-4xl glass-sheet rounded-[50px] overflow-hidden flex flex-col md:flex-row shadow-[0_60px_120px_rgba(0,0,0,0.2)]"
      >
        {/* Left: Visual Inscription */}
        <div className="relative w-full md:w-2/5 p-12 bg-white/[0.03] border-r border-white/5 flex flex-col items-center justify-center gap-10">
           <div className="text-center space-y-3">
              <h2 className="text-3xl font-serif italic">New Identity</h2>
              <p className="text-[8px] tracking-[0.4em] uppercase opacity-30">Archive Protocol 110</p>
           </div>

           <div 
             onClick={() => fileInputRef.current?.click()}
             className="relative w-60 h-60 blob-mask border border-white/10 hover:border-white/40 transition-all cursor-pointer overflow-hidden flex items-center justify-center group bg-white/5"
           >
              {avatar ? (
                <img src={avatar} className="w-full h-full object-cover" />
              ) : (
                <div className="text-center space-y-2 opacity-30 group-hover:opacity-100 transition-opacity">
                    <Camera size={24} className="mx-auto" strokeWidth={1} />
                    <span className="text-[8px] tracking-widest uppercase font-medium">Capture Likeness</span>
                </div>
              )}
              <input ref={fileInputRef} type="file" className="hidden" onChange={handleImageUpload} />
           </div>
        </div>

        {/* Right: Detailed Fields */}
        <form onSubmit={handleSubmit} className="flex-grow p-12 md:p-16 space-y-12">
           <div className="space-y-10">
              <div className="space-y-4">
                 <label className="text-[8px] tracking-[0.5em] uppercase font-bold opacity-30">Designation</label>
                 <input 
                    required
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="Enter Name"
                    className="w-full bg-transparent border-b border-white/10 py-3 text-4xl font-serif italic outline-none focus:border-white/40 transition-all placeholder:opacity-10"
                 />
              </div>

              <div className="space-y-4">
                <label className="text-[8px] tracking-[0.5em] uppercase font-bold opacity-30">Classification</label>
                <div className="flex flex-wrap gap-2">
                  {PERSONA_TYPES.map(t => (
                    <button
                      key={t}
                      type="button"
                      onClick={() => setType(t)}
                      className={`px-5 py-2 rounded-full text-[9px] font-medium tracking-widest uppercase transition-all ${
                        type === t ? 'bg-white text-black' : 'bg-white/5 text-white/40 hover:bg-white/10'
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <PenTool size={12} className="opacity-30" />
                    <label className="text-[8px] tracking-[0.5em] uppercase font-bold opacity-30">Neural Log</label>
                </div>
                <textarea 
                  required
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  placeholder="Describe the essence..."
                  className="w-full h-28 bg-white/5 p-6 rounded-3xl outline-none focus:bg-white/[0.08] transition-all resize-none font-serif text-lg leading-relaxed placeholder:opacity-10"
                />
              </div>
           </div>

           <div className="flex items-center gap-6">
              <button 
                type="submit"
                className="flex-grow bg-white text-black py-5 rounded-full text-[9px] tracking-[0.4em] uppercase font-bold hover:scale-[1.02] active:scale-95 transition-all shadow-xl flex items-center justify-center gap-3"
              >
                <Check size={14} /> Inscribe Identity
              </button>
              <button 
                type="button"
                onClick={onClose}
                className="p-5 border border-white/10 rounded-full hover:bg-white hover:text-black transition-all"
              >
                <X size={18} strokeWidth={1} />
              </button>
           </div>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default PersonaSummoner;
