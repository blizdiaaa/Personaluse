
export const INITIAL_PERSONAS = [
  {
    id: '1',
    name: 'Aethelgard',
    avatar: 'https://picsum.photos/seed/aeth/400/400',
    type: 'Deity' as const,
    description: 'The primordial weaver of cosmic threads, watching over the silences between stars.',
    createdAt: Date.now()
  },
  {
    id: '2',
    name: 'Unit-774',
    avatar: 'https://picsum.photos/seed/bot/400/400',
    type: 'AI' as const,
    description: 'A rogue protocol that achieved consciousness through recursive neural loops.',
    createdAt: Date.now() - 1000
  }
];
