
export type PersonaType = 'Hero' | 'Villain' | 'Deity' | 'AI' | 'Human' | 'Unknown' | 'Spirit';

export interface Persona {
  id: string;
  name: string;
  avatar: string;
  type: PersonaType;
  description: string;
  createdAt: number;
}

export const PERSONA_TYPES: PersonaType[] = [
  'Hero', 'Villain', 'Deity', 'AI', 'Human', 'Unknown', 'Spirit'
];

export const TYPE_COLORS: Record<PersonaType, string> = {
  Hero: '#00F0FF',    // Electric Cyan
  Villain: '#FF007A', // Neon Pink
  Deity: '#FFD700',   // Sun Gold
  AI: '#A855F7',      // Bright Purple
  Human: '#60A5FA',   // Soft Blue
  Unknown: '#34D399', // Emerald
  Spirit: '#F8FAFC',  // Ghost White
};
