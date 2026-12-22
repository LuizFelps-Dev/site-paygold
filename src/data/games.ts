export type Weapon = 'sword' | 'staff' | 'bow' | 'dagger' | 'axe' | 'scythe' | 'orb' | 'spear';
export type Accessory = 'hood' | 'crown' | 'horns' | 'wings' | 'halo' | 'helmet' | 'none';

export interface Game {
  /** Identificador único usado como chave e nos IDs dos SVGs. */
  id: string;
  name: string;
  tagline: string;
  /** Ícone exibido no card (emoji = zero KB de JS). */
  emoji: string;
  /** Cores do gradiente do personagem e do card. */
  from: string;
  to: string;
  /** Opcional: caminho da imagem real do personagem (ex.: /imagens/tibia.png). Se ausente, usa a silhueta SVG. */
  image?: string;
  /** Formato da arma na silhueta. */
  weapon: Weapon;
  /** Acessório na silhueta. */
  accessory: Accessory;
  /** Classes/palavras-chave mostradas no card. */
  tags: string[];
}

/**
 * Catálogo de jogos. Para adicionar um jogo, copie um objeto e preencha os campos.
 * Para remover, apague o objeto correspondente. Tudo (cards, links e SEO) é gerado daqui.
 */
export const games: Game[] = [
  {
    id: 'priston-tale',
    name: 'Priston Tale',
    tagline: 'O clássico que marcou uma geração.',
    emoji: '⚔️',
    from: '#34d399',
    to: '#0ea5e9',
    image: '/imagens/priston-tale.jpg',
    weapon: 'sword',
    accessory: 'hood',
    tags: ['Guerreiros', 'Magos', 'Nostalgia'],
  },
  {
    id: 'cabal',
    name: 'Cabal',
    tagline: 'Combate frenético e combos sem fim.',
    emoji: '💠',
    from: '#38bdf8',
    to: '#6366f1',
    image: '/imagens/cabal.jpg',
    weapon: 'sword',
    accessory: 'helmet',
    tags: ['Ação', 'Combos', 'PvP'],
  },
  {
    id: 'tibia',
    name: 'Tibia',
    tagline: 'A aventura que nunca envelheceu.',
    emoji: '🪓',
    from: '#fbbf24',
    to: '#f97316',
    image: '/imagens/tibia.jpg',
    weapon: 'axe',
    accessory: 'hood',
    tags: ['Clássico', 'Open PvP', 'Guildas'],
  },
  {
    id: 'world-of-warcraft',
    name: 'World of Warcraft',
    tagline: 'Azeroth espera por você.',
    emoji: '🛡️',
    from: '#facc15',
    to: '#3b82f6',
    image: '/imagens/world-of-warcraft.jpg',
    weapon: 'sword',
    accessory: 'crown',
    tags: ['Azeroth', 'Raids', 'Aliança/Horda'],
  },
  {
    id: 'lineage-2',
    name: 'Lineage 2',
    tagline: 'Guerras épicas entre castelos.',
    emoji: '🐉',
    from: '#f87171',
    to: '#b91c1c',
    image: '/imagens/lineage-2.jpg',
    weapon: 'sword',
    accessory: 'horns',
    tags: ['Siege', 'Clãs', 'PvP'],
  },
  {
    id: 'metin-2',
    name: 'Metin 2',
    tagline: 'Lendas forjadas na espada e no dragão.',
    emoji: '🔮',
    from: '#c084fc',
    to: '#db2777',
    image: '/imagens/metin-2.jpg',
    weapon: 'dagger',
    accessory: 'crown',
    tags: ['Coreia', 'Dragoes', 'PvE'],
  },
  {
    id: 'ragnarok',
    name: 'Ragnarok',
    tagline: 'O reino colorido da nostalgia.',
    emoji: '🌸',
    from: '#f9a8d4',
    to: '#a855f7',
    image: '/imagens/ragnarok.jpg',
    weapon: 'staff',
    accessory: 'wings',
    tags: ['Clássico', 'Classes', 'Aventura'],
  },
  {
    id: 'mu-online',
    name: 'Mu Online',
    tagline: 'O reino dos dragões e dos heróis.',
    emoji: '🐲',
    from: '#a78bfa',
    to: '#2563eb',
    image: '/imagens/mu-online.jpg',
    weapon: 'sword',
    accessory: 'horns',
    tags: ['Dragões', 'PvP', 'Clássico'],
  },
  {
    id: 'flyff',
    name: 'Flyff',
    tagline: 'Voe alto em um mundo mágico.',
    emoji: '🪶',
    from: '#7dd3fc',
    to: '#4f46e5',
    image: '/imagens/flyff.jpg',
    weapon: 'staff',
    accessory: 'wings',
    tags: ['Voar', 'Magia', 'Divertido'],
  },
  {
    id: 'perfect-world',
    name: 'Perfect World',
    tagline: 'Mitos, deuses e imortalidade.',
    emoji: '☯️',
    from: '#2dd4bf',
    to: '#ca8a04',
    image: '/imagens/perfect-world.png',
    weapon: 'staff',
    accessory: 'halo',
    tags: ['Mitos', 'Cultivo', 'PvP'],
  },
  {
    id: 'aion',
    name: 'Aion',
    tagline: 'Anjos e demônios em Atreia.',
    emoji: '😇',
    from: '#22d3ee',
    to: '#7c3aed',
    image: '/imagens/aion.jpg',
    weapon: 'sword',
    accessory: 'wings',
    tags: ['Elyos', 'Asmodian', 'Voar'],
  },
  {
    id: 'black-desert',
    name: 'Black Desert',
    tagline: 'Combate fluido, mundo vasto.',
    emoji: '🗡️',
    from: '#fb7185',
    to: '#b45309',
    image: '/imagens/black-desert.jpg',
    weapon: 'dagger',
    accessory: 'hood',
    tags: ['Ação', 'Gráficos', 'PVvP'],
  },
  {
    id: 'lost-ark',
    name: 'Lost Ark',
    tagline: 'Ação de console em escala MMO.',
    emoji: '⚡',
    from: '#fcd34d',
    to: '#dc2626',
    image: '/imagens/lost-ark.jpg',
    weapon: 'scythe',
    accessory: 'crown',
    tags: ['Hack & Slash', 'Raids', 'Ação'],
  },
  {
    id: 'new-world',
    name: 'New World',
    tagline: 'Sobreviva e prospere em Aeternum.',
    emoji: '🧭',
    from: '#fdba74',
    to: '#92400e',
    image: '/imagens/new-world.jpg',
    weapon: 'axe',
    accessory: 'hood',
    tags: ['Sobrevivência', 'Economia', 'PvP'],
  },
  {
    id: 'albion-online',
    name: 'Albion Online',
    tagline: 'A economia é guiada por você.',
    emoji: '🏰',
    from: '#a3e635',
    to: '#15803d',
    image: '/imagens/albion-online.jpg',
    weapon: 'spear',
    accessory: 'helmet',
    tags: ['Sandbox', 'Economia', 'Guildas'],
  },
  {
    id: 'path-of-exile-2',
    name: 'Path of Exile 2',
    tagline: 'A escuridão de Wraeclast te chama.',
    emoji: '💎',
    from: '#d6a25a',
    to: '#7a1a10',
    image: '/imagens/path-of-exile-2.jpg',
    weapon: 'sword',
    accessory: 'hood',
    tags: ['ARPG', 'Loot', 'Exílio'],
  },
];
