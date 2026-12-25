export interface RollANameGame {
  slug: string;
  name: string;
  shortName: string;
  genre: string;
  tagline: string;
  url: string;
  accent: string;
}

export const ROLLANAME_BASE_URL = 'https://rollaname.org';
export const ROLLANAME_GAMES_URL = 'https://rollaname.org/games/';

export const ROLLANAME_GAMES: RollANameGame[] = [
  {
    slug: 'poe2',
    name: 'Path of Exile 2',
    shortName: 'PoE 2',
    genre: 'ARPG',
    tagline: 'Rule-checked Exile, class, guild, item & build names.',
    url: 'https://rollaname.org/poe2/',
    accent: '#c8a258',
  },
  {
    slug: 'diablo-4',
    name: 'Diablo 4',
    shortName: 'Diablo 4',
    genre: 'ARPG',
    tagline: 'Barbarian, Necromancer, Spiritborn, Sorcerer & clan names.',
    url: 'https://rollaname.org/diablo-4/',
    accent: '#e05341',
  },
  {
    slug: 'bg3',
    name: "Baldur's Gate 3",
    shortName: 'BG3',
    genre: 'CRPG',
    tagline: 'Tiefling, Drow, Elf, Dragonborn, Tav & Dark Urge names.',
    url: 'https://rollaname.org/bg3/',
    accent: '#d49a4a',
  },
  {
    slug: 'wow',
    name: 'World of Warcraft',
    shortName: 'WoW',
    genre: 'MMORPG',
    tagline: 'Night Elf, Blood Elf, Orc, Dracthyr, class & guild names.',
    url: 'https://rollaname.org/wow/',
    accent: '#4ea3f5',
  },
  {
    slug: 'ffxiv',
    name: 'Final Fantasy XIV',
    shortName: 'FFXIV',
    genre: 'MMORPG',
    tagline: "Miqo'te, Au Ra, Viera, Lalafell, FC & Chocobo names.",
    url: 'https://rollaname.org/ffxiv/',
    accent: '#7aa7ff',
  },
  {
    slug: 'elder-scrolls',
    name: 'The Elder Scrolls',
    shortName: 'Elder Scrolls',
    genre: 'RPG',
    tagline: 'Dunmer, Nord, Khajiit, Argonian & Altmer lore names.',
    url: 'https://rollaname.org/elder-scrolls/',
    accent: '#b7c7d9',
  },
  {
    slug: 'warhammer-40k',
    name: 'Warhammer 40K',
    shortName: 'WH40K',
    genre: 'Grimdark',
    tagline: 'Space Marine, Sister of Battle, Inquisitor & Chaos names.',
    url: 'https://rollaname.org/warhammer-40k/',
    accent: '#c96f4a',
  },
  {
    slug: 'dune',
    name: 'Dune: Awakening',
    shortName: 'Dune',
    genre: 'Sci-Fi MMO',
    tagline: 'Fremen, Atreides, Harkonnen, Bene Gesserit & guild names.',
    url: 'https://rollaname.org/dune/',
    accent: '#e0b26c',
  },
  {
    slug: 'stardew-valley',
    name: 'Stardew Valley',
    shortName: 'Stardew Valley',
    genre: 'Cozy Sim',
    tagline: 'Farm, farmer, cat, dog, horse & coop animal names.',
    url: 'https://rollaname.org/stardew-valley/',
    accent: '#77c77a',
  },
  {
    slug: 'pubg',
    name: 'PUBG & Gamer Tags',
    shortName: 'PUBG',
    genre: 'Shooter',
    tagline: 'Stylish PUBG IGNs, gamer tags, clan & squad names.',
    url: 'https://rollaname.org/pubg/',
    accent: '#f0b849',
  },
];
