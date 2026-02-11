export type Character = {
  id: string;
  name: string;
  description: string;
};

export type GameTheme = {
  id: string;
  name: string;
  description: string;
};

export const CHARACTERS: Character[] = [
  {
    id: "knight",
    name: "Knight",
    description: "A valiant knight sworn to protect the realm.",
  },
  {
    id: "mage",
    name: "Mage",
    description: "A wise sorcerer with knowledge of ancient magic.",
  },
  {
    id: "rogue",
    name: "Rogue",
    description: "A cunning thief who thrives in the shadows.",
  },
  {
    id: "ranger",
    name: "Ranger",
    description: "A skilled tracker and survivor of the wilds.",
  },
  {
    id: "healer",
    name: "Healer",
    description: "A devoted cleric who mends wounds and spirits.",
  },
  {
    id: "warrior",
    name: "Warrior",
    description: "A fierce fighter with unmatched strength.",
  },
];

export const GAME_THEMES: GameTheme[] = [
  { id: "forest", name: "Forest", description: "Mystical woods full of secrets." },
  { id: "space", name: "Space", description: "Cosmic adventure among the stars." },
  { id: "underground", name: "Underground Army", description: "Tunnels and military intrigue." },
  { id: "lab", name: "Lab", description: "A mysterious laboratory with experiments." },
  { id: "castle", name: "Castle", description: "Medieval castle with dungeons and courts." },
  { id: "ocean", name: "Ocean Depths", description: "Underwater exploration and danger." },
];
