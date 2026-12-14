export type GeneratorMode = 'character' | 'guild' | 'item' | 'build';
export type NameStyle = 'lore' | 'edgy' | 'meme' | 'league';
export type NameFormat = 'camel' | 'underscore' | 'single';
export type NameGender = 'any' | 'female' | 'male';
export type CultureId =
  | 'any'
  | 'ezomyte'
  | 'maraketh'
  | 'vaal'
  | 'karui'
  | 'oriathan'
  | 'kalguuran';

export interface AscendancyInfo {
  id: string;
  name: string;
  flavor: string;
  prefixes: string[];
  roots: string[];
  suffixes: string[];
}

export interface Poe2Class {
  id: string;
  name: string;
  slug: string;
  attributes: ('STR' | 'DEX' | 'INT')[];
  status: 'playable' | 'upcoming';
  defaultCulture: Exclude<CultureId, 'any'>;
  tagline: string;
  description: string;
  loreNote: string;
  ascendancies: AscendancyInfo[];
  prefixes: string[];
  roots: string[];
  suffixes: string[];
  memes: string[];
  sampleNames: string[];
}

export interface CultureInfo {
  id: Exclude<CultureId, 'any'>;
  name: string;
  region: string;
  description: string;
  corpus: string[];
  syllableStarts: string[];
  syllableMids: string[];
  syllableEnds: string[];
}

export const LEAGUE_PREFIXES = [
  { id: 'none', label: 'No Prefix', value: '' },
  { id: 'doth', label: 'DotH_ (Dawn of the Hunt)', value: 'DotH_' },
  { id: 'poe2', label: 'PoE2_', value: 'PoE2_' },
  { id: 'ssf', label: 'SSF_', value: 'SSF_' },
  { id: 'hc', label: 'HC_', value: 'HC_' },
  { id: 'hcssf', label: 'HCSSF_', value: 'HCSSF_' },
  { id: 'exile', label: 'Exile_', value: 'Exile_' },
] as const;

export const CULTURES: Record<Exclude<CultureId, 'any'>, CultureInfo> = {
  ezomyte: {
    id: 'ezomyte',
    name: 'Ezomyte',
    region: 'Ogham & The Great Forests',
    description:
      'Harsh, consonant-rich Celtic and Nordic inspired names steeped in wolves, iron, mist, and the First Ones.',
    corpus: [
      'Rigwald', 'Geonor', 'Renly', 'Una', 'Lachlann', 'Finn', 'Bramwell',
      'Torin', 'Caelen', 'Vargen', 'Draven', 'Ogham', 'Fenrir', 'Aldric',
      'Garrick', 'Morwen', 'Kaelith', 'Branwen', 'Soren', 'Ulric', 'Corvus',
      'Maelis', 'Elowen', 'Tormund', 'Ronan', 'Veyra', 'Dorian', 'Wulfgar',
      'Halvar', 'Orlaith', 'Brynjar', 'Ciaran', 'Niamh', 'Kieran', 'Rowan',
      'Gwenyth', 'Alaric', 'Theron', 'Skarvald', 'Baelen', 'Haldor', 'Freydis',
    ],
    syllableStarts: ['Bran', 'Cael', 'Drav', 'Fen', 'Gar', 'Geo', 'Hal', 'Kael', 'Lach', 'Mor', 'Ogh', 'Rig', 'Ron', 'Tor', 'Ulr', 'Var', 'Wulf'],
    syllableMids: ['a', 'e', 'i', 'o', 'al', 'ar', 'en', 'or', 'ul', 'ir', 'yn'],
    syllableEnds: ['wald', 'nor', 'rick', 'wen', 'len', 'gar', 'mir', 'dric', 'var', 'ven', 'ren', 'than', 'dis', 'lach'],
  },
  maraketh: {
    id: 'maraketh',
    name: 'Maraketh',
    region: 'The Vastiri Desert',
    description:
      'Flowing, wind-carved names with sharp sibilants and desert resonance, honoring Sekhemas, djinn, and the caravan.',
    corpus: [
      'Asala', 'Zarka', 'Risu', 'Shambrin', 'Balbala', 'Jamanra', 'Keth',
      'Deshar', 'Kira', 'Safi', 'Zahir', 'Nadia', 'Tariq', 'Farah', 'Malik',
      'Soraya', 'Qasim', 'Layla', 'Rashid', 'Samira', 'Vashir', 'Kalim',
      'Amina', 'Darius', 'Zayna', 'Hakeem', 'Nour', 'Idris', 'Yara', 'Salim',
      'Talia', 'Rami', 'Aziza', 'Kamil', 'Suhail', 'Marwa', 'Faisal', 'Sahra',
      'Jafar', 'Zora', 'Mazin', 'Shira',
    ],
    syllableStarts: ['Asa', 'Bal', 'Desh', 'Far', 'Hak', 'Jam', 'Kal', 'Mar', 'Nad', 'Qas', 'Rash', 'Saf', 'Sham', 'Tar', 'Vash', 'Zah', 'Zar'],
    syllableMids: ['a', 'i', 'u', 'al', 'an', 'ar', 'em', 'ir', 'ra', 'sh', 'za'],
    syllableEnds: ['la', 'ka', 'ra', 'rin', 'mir', 'riq', 'hir', 'na', 'ya', 'lim', 'sha', 'eth', 'id', 'im'],
  },
  vaal: {
    id: 'vaal',
    name: 'Vaal',
    region: 'Utzaal & The Jungle Ruins',
    description:
      'Ancient Mesoamerican-inspired names featuring sharp Tz/Tl/X consonants, evoking blood magic, gold, and Atziri.',
    corpus: [
      'Atziri', 'Doryani', 'Alva', 'Zerphi', 'Xopec', 'Guatelitzi', 'Puhuarte',
      'Matatl', 'Tacati', 'Topotante', 'Cihuati', 'Tzalan', 'Quetzal', 'Ixchel',
      'Vipera', 'Zolin', 'Olmec', 'Tezcat', 'Chaac', 'Kukul', 'Xibalba',
      'Tlaloc', 'Yaxkin', 'Nahuatl', 'Cozum', 'Itzam', 'Mictlan', 'Acatl',
      'Zapotl', 'Xochitl', 'Toci', 'Cipactli', 'Mazatl', 'Ocelotl', 'Coatl',
      'Tepoz', 'Yolotl', 'Chimal', 'Ixtli', 'Metztli',
    ],
    syllableStarts: ['Atz', 'Dor', 'Xop', 'Tzal', 'Mat', 'Tac', 'Quet', 'Ix', 'Zol', 'Tez', 'Tlal', 'Nah', 'Itz', 'Mic', 'Xoch', 'Yol', 'Chim'],
    syllableMids: ['a', 'i', 'o', 'al', 'an', 'at', 'el', 'it', 'oc', 'tz', 'ul'],
    syllableEnds: ['iri', 'ani', 'pec', 'atl', 'ti', 'lan', 'zal', 'chel', 'lin', 'cat', 'loc', 'kin', 'otl', 'tli', 'poz'],
  },
  karui: {
    id: 'karui',
    name: 'Karui',
    region: 'Ngamakanui Archipelago',
    description:
      'Resonant Polynesian and Maori inspired names rooted in ancestors, volcanic fury, and warrior honor.',
    corpus: [
      'Kaom', 'Hinekora', 'Tukohama', 'Ngamahu', 'Tawhoa', 'Valako', 'Ramako',
      'Arohongui', 'Tasalio', 'Lavianga', 'Utula', 'Kahu', 'Tane', 'Rangi',
      'Mako', 'Koa', 'Hemi', 'Aroha', 'Manaia', 'Nikau', 'Wiremu', 'Tama',
      'Kauri', 'Moana', 'RUA', 'Toa', 'Paki', 'Hori', 'Rewi', 'Tipene',
      'Whetu', 'Anaru', 'Kora', 'Tui', 'Marama', 'Rawiri', 'Tevita', 'Kanoa',
      'Ikaika', 'Keoni', 'Malakai', 'Taika',
    ],
    syllableStarts: ['Ka', 'Hi', 'Tu', 'Nga', 'Taw', 'Va', 'Ra', 'Aro', 'Ta', 'La', 'U', 'Ma', 'Ko', 'He', 'Ni', 'Wi', 'Mo'],
    syllableMids: ['a', 'e', 'i', 'o', 'u', 'ko', 'ha', 'ma', 'ra', 'na', 'ta', 'wa', 'ng'],
    syllableEnds: ['om', 'kora', 'hama', 'mahu', 'hoa', 'lako', 'mako', 'ngui', 'lio', 'nga', 'tula', 'hu', 'ne', 'ngi', 'roa', 'toa'],
  },
  oriathan: {
    id: 'oriathan',
    name: 'Oriathan',
    region: 'Oriath & The Eternal Empire',
    description:
      'Regal Latinate and Imperial names suited for Templars, Witchhunters, Gemling nobles, and fallen legionnaires.',
    corpus: [
      'Dominus', 'Malachai', 'Piety', 'Voll', 'Chitus', 'Izaro', 'Victario',
      'Shavronne', 'Maligaro', 'Doedre', 'Gravicius', 'Avarius', 'Innocence',
      'Bannon', 'Lani', 'Kirac', 'Cassia', 'Cadiro', 'Perandus', 'Vagan',
      'Vorici', 'Catarina', 'Valerius', 'Lucius', 'Aurelia', 'Severus',
      'Octavia', 'Cassian', 'Tiberius', 'Livia', 'Maximus', 'Cornelia',
      'Drusus', 'Fabian', 'Sorenus', 'Hadrian', 'Vespera', 'Lucian', 'Caelia',
      'Marcus', 'Sextus', 'Aetius',
    ],
    syllableStarts: ['Dom', 'Mal', 'Chit', 'Iza', 'Vic', 'Shav', 'Grav', 'Ava', 'Cas', 'Cad', 'Per', 'Val', 'Luc', 'Aur', 'Sev', 'Oct', 'Tib'],
    syllableMids: ['a', 'e', 'i', 'o', 'al', 'ar', 'en', 'er', 'ic', 'in', 'or', 'ul'],
    syllableEnds: ['inus', 'achai', 'us', 'aro', 'ario', 'onne', 'icius', 'ius', 'ia', 'iro', 'andus', 'erius', 'ian', 'era', 'imus'],
  },
  kalguuran: {
    id: 'kalguuran',
    name: 'Kalguuran',
    region: 'Kalguur & Kingsmarch',
    description:
      'Stout, runic seafarer names with Old Norse cadence, favored by expeditionists, smiths, and star-navigators.',
    corpus: [
      'Dannig', 'Gwennen', 'Rog', 'Tujen', 'Vorana', 'Olroth', 'Medved',
      'Uhtred', 'Kaelen', 'Sigrid', 'Astrid', 'Bjorn', 'Eirik', 'Freya',
      'Gunnar', 'Hakon', 'Ingrid', 'Jorunn', 'Knut', 'Leif', 'Magnus',
      'Nanna', 'Olav', 'Ragnar', 'Sigrud', 'Torsten', 'Ulf', 'Viggo',
      'Yrsa', 'Skadi', 'Bodil', 'Einar', 'Frode', 'Geir', 'Hilda', 'Ivar',
      'Jarl', 'Kjell', 'Runa', 'Solveig', 'Thora', 'Vidar',
    ],
    syllableStarts: ['Dan', 'Gwen', 'Rog', 'Tuj', 'Vor', 'Ol', 'Med', 'Uht', 'Sig', 'Ast', 'Bj', 'Eir', 'Frey', 'Gun', 'Hak', 'Rag', 'Tor'],
    syllableMids: ['a', 'e', 'i', 'o', 'u', 'al', 'ar', 'en', 'ir', 'or', 'ul'],
    syllableEnds: ['nig', 'nen', 'jen', 'ana', 'roth', 'ved', 'red', 'rid', 'orn', 'rik', 'nar', 'kon', 'nus', 'sten', 'var', 'run'],
  },
};

export const POE2_CLASSES: Poe2Class[] = [
  {
    id: 'warrior',
    name: 'Warrior',
    slug: 'warrior',
    attributes: ['STR'],
    status: 'playable',
    defaultCulture: 'ezomyte',
    tagline: 'Earth-shattering slams, heavy armor, and unyielding ancestral might.',
    description:
      'Brutal frontline juggernauts who cleave the ground with maces, shields, and warcries. Warrior names sound heavy, forged in iron and stone.',
    loreNote:
      'Ezomyte and Karui naming traditions fit the Warrior best—short, guttural roots paired with anvil, earth, and iron epithets.',
    ascendancies: [
      {
        id: 'titan',
        name: 'Titan',
        flavor: 'Colossal aftershocks and immovable mountain endurance',
        prefixes: ['Colossus', 'Crag', 'Mountain', 'Seismic', 'Stone', 'Granite', 'Quake', 'Iron'],
        roots: ['Breaker', 'Hulk', 'Crusher', 'Boulder', 'Anvil', 'Monolith', 'Hammer', 'Bastion'],
        suffixes: ['Slam', 'Crag', 'Born', 'Fist', 'Guard', 'Wall', 'Maul', 'Core'],
      },
      {
        id: 'warbringer',
        name: 'Warbringer',
        flavor: 'Ancestral spirits, warcries, and jade-forged totems',
        prefixes: ['Ancestral', 'Jade', 'Warcry', 'Totem', 'Spirit', 'Howling', 'Karui', 'Dread'],
        roots: ['Caller', 'Chieftain', 'Herald', 'Warden', 'Bellow', 'Shatter', 'Totem', 'Roar'],
        suffixes: ['Cry', 'Bringer', 'Caller', 'Spirit', 'Horn', 'Bane', 'Fury', 'Song'],
      },
      {
        id: 'smith-of-kitava',
        name: 'Smith of Kitava',
        flavor: 'Molten steel, tempered arms, and volcanic devotion',
        prefixes: ['Molten', 'Kitava', 'Cinder', 'Forge', 'Slag', 'Smolder', 'Obsidian', 'Ashen'],
        roots: ['Smith', 'Anvil', 'Crucible', 'Bellows', 'Furnace', 'Tongs', 'Ingot', 'Brand'],
        suffixes: ['Forged', 'Tempered', 'Smith', 'Brand', 'Cinder', 'Steel', 'Flame', 'Core'],
      },
    ],
    prefixes: ['Iron', 'Crag', 'Sunder', 'Grim', 'Dread', 'Stone', 'Anvil', 'Earth', 'Obsidian', 'Gorgon', 'Molten', 'Ruin', 'Jagged', 'Heavy'],
    roots: ['Maul', 'Breaker', 'Hammer', 'Shield', 'Fist', 'Wall', 'Slam', 'Quake', 'Vanguard', 'Cleaver', 'Warden', 'Rampart', 'Crusher', 'Bastion'],
    suffixes: ['born', 'crag', 'jaw', 'fist', 'hide', 'hammer', 'guard', 'breaker', 'steel', 'scar', 'fall', 'bane'],
    memes: ['SunderBoi', 'MaceGoBonk', 'ArmorStacker', 'DodgeRollBrick', 'SlowestSlam', 'BonkEnjoyer', 'ZeroDexWarrior', 'WallOfMeat'],
    sampleNames: ['GrimAnvil', 'CragBreaker', 'TorinIronjaw', 'SeismicMaul', 'KitavaForged', 'WarcryBastion'],
  },
  {
    id: 'monk',
    name: 'Monk',
    slug: 'monk',
    attributes: ['DEX', 'INT'],
    status: 'playable',
    defaultCulture: 'maraketh',
    tagline: 'Flowing quarterstaff strikes, elemental storms, and breached darkness.',
    description:
      'Disciplined martial mystics who channel lightning, frost, or the chaotic whispers of Chayula through rapid quarterstaff combos.',
    loreNote:
      'Monk names thrive on contrast: serene Vastiri/Eastern syllables paired with storm, bell, lotus, or purple Breach void imagery.',
    ascendancies: [
      {
        id: 'invoker',
        name: 'Invoker',
        flavor: 'Unbound elemental avatar of frost, lightning, and tempest bells',
        prefixes: ['Tempest', 'Storm', 'Glacial', 'Azure', 'Thunder', 'Astral', 'Bell', 'Zenith'],
        roots: ['Palm', 'Lotus', 'Tempest', 'Gale', 'Chime', 'Mantle', 'Spark', 'Avatar'],
        suffixes: ['Strike', 'Bell', 'Wind', 'Storm', 'Pulse', 'Soul', 'Calm', 'Grace'],
      },
      {
        id: 'acolyte-of-chayula',
        name: 'Acolyte of Chayula',
        flavor: 'Breach darkness, chaos flames, and dream-walking',
        prefixes: ['Chayula', 'Breach', 'Violet', 'Dream', 'Hollow', 'Abyssal', 'Umbral', 'Rift'],
        roots: ['Monk', 'Whisper', 'Shade', 'Mantra', 'Veil', 'Flame', 'Void', 'Acolyte'],
        suffixes: ['Dream', 'Rift', 'Dark', 'Shade', 'Chaos', 'Vow', 'Walker', 'Tear'],
      },
    ],
    prefixes: ['Tempest', 'Silent', 'Lotus', 'Zephyr', 'Hollow', 'Shatter', 'Astral', 'Serene', 'Thunder', 'Frost', 'Breach', 'Mantra', 'Cinder', 'Dawn'],
    roots: ['Palm', 'Staff', 'Bell', 'Gale', 'Drift', 'Echo', 'Vow', 'Stride', 'Soul', 'Chime', 'Pulse', 'Veil', 'Strike', 'Whisper'],
    suffixes: ['wind', 'bell', 'palm', 'step', 'calm', 'void', 'spark', 'zen', 'drift', 'flow', 'echo', 'grace'],
    memes: ['RingTheBell', 'QuarterstaffGoBrrr', 'IceStrikeEnjoyer', 'ChayulaTax', 'BonkBellSpam', 'FlickerMonk', 'ZeroManaMonk', 'TempestFlurry'],
    sampleNames: ['TempestBell', 'SilentLotus', 'ChayulaVeil', 'ShatterPalm', 'ZahirGale', 'HollowMantra'],
  },
  {
    id: 'mercenary',
    name: 'Mercenary',
    slug: 'mercenary',
    attributes: ['STR', 'DEX'],
    status: 'playable',
    defaultCulture: 'oriathan',
    tagline: 'Crossbow ordnance, black-powder grenades, and lethal precision.',
    description:
      'Hardened sellswords armed with modular crossbows, incendiary bolts, and cold pragmatism. Built for gritty gun-and-steel names.',
    loreNote:
      'Oriathan military surnames, bounty-hunter callsigns, and metallic/gunpowder terms fit the Mercenary seamlessly.',
    ascendancies: [
      {
        id: 'witchhunter',
        name: 'Witchhunter',
        flavor: 'Inquisitorial silver bolts, sorcery wards, and ruthless purges',
        prefixes: ['Silver', 'Inquisitor', 'Witch', 'Purge', 'Bounty', 'Zealot', 'Hex', 'Cinder'],
        roots: ['Hunter', 'Bane', 'Trigger', 'Bolt', 'Stalker', 'Warden', 'Cross', 'Quarrel'],
        suffixes: ['Bane', 'Purge', 'Hunt', 'Shot', 'Ward', 'Vow', 'Lock', 'Fang'],
      },
      {
        id: 'gemling-legionnaire',
        name: 'Gemling Legionnaire',
        flavor: 'Virtue-gem augmentation and imperial thaumaturgic supremacy',
        prefixes: ['Gemling', 'Virtue', 'Imperial', 'Thauma', 'Facet', 'Gilded', 'Prism', 'Legion'],
        roots: ['Core', 'Socket', 'Vanguard', 'Vein', 'Shard', 'Soldier', 'Graft', 'Vessel'],
        suffixes: ['Gem', 'Core', 'Born', 'Vein', 'Link', 'Guard', 'Spark', 'Prime'],
      },
      {
        id: 'tactician',
        name: 'Tactician',
        flavor: 'Artillery barrages, pinning fire, and battlefield command',
        prefixes: ['Siege', 'Iron', 'Banner', 'Salvo', 'Mortar', 'Field', 'Bastion', 'Flank'],
        roots: ['Marshal', 'Barrage', 'Captain', 'Command', 'Volley', 'Tactician', 'Line', 'Garrison'],
        suffixes: ['Shot', 'Line', 'Mark', 'Guard', 'Fire', 'Order', 'Watch', 'Pin'],
      },
    ],
    prefixes: ['Grim', 'Iron', 'Silver', 'Powder', 'Sellsword', 'Bounty', 'Volley', 'Cinder', 'Dead', 'Quick', 'Flint', 'Hollow', 'Black', 'Cold'],
    roots: ['Bolt', 'Trigger', 'Quarrel', 'Sights', 'Barrel', 'Shell', 'Shot', 'Hunter', 'Merc', 'Fuse', 'Salvo', 'Viper', 'Steel', 'Cross'],
    suffixes: ['shot', 'bolt', 'lock', 'fuse', 'fang', 'mark', 'eye', 'hand', 'scar', 'bane', 'fire', 'steel'],
    memes: ['ReloadSimulator', 'WASDEnjoyer', 'GrenadeSpam', 'CrossbowGamer', 'OutOfBolts', 'FlashbangMerc', 'GalvanicShards', 'FPSInARPG'],
    sampleNames: ['SilverQuarrel', 'WitchBaneBolt', 'FlintTrigger', 'GemlingCore', 'ValeriusShot', 'PowderSalvo'],
  },
  {
    id: 'witch',
    name: 'Witch',
    slug: 'witch',
    attributes: ['INT'],
    status: 'playable',
    defaultCulture: 'ezomyte',
    tagline: 'Forbidden necromancy, demonic pacts, and crimson blood rites.',
    description:
      'Mistresses of bone, hellfire, and crimson sacrifice. Witch names are gothic, haunting, and unapologetically sinister.',
    loreNote:
      'Draw from dark Ezomyte folklore, Vaal blood terminology, and Latinate occult roots for chilling Witch names.',
    ascendancies: [
      {
        id: 'infernalist',
        name: 'Infernalist',
        flavor: 'Hellhounds, demon form, and pyromantic pacts',
        prefixes: ['Infernal', 'Brimstone', 'Demon', 'Pyre', 'Hell', 'Cinder', 'Ember', 'Scorch'],
        roots: ['Pact', 'Hound', 'Coven', 'Flame', 'Bride', 'Wraith', 'Vessal', 'Sigil'],
        suffixes: ['Fire', 'Pyre', 'Pact', 'Ash', 'Bane', 'Born', 'Flame', 'Hex'],
      },
      {
        id: 'blood-mage',
        name: 'Blood Mage',
        flavor: 'Sanguine vitality, crimson orbs, and lifeblood sorcery',
        prefixes: ['Crimson', 'Sanguine', 'Scarlet', 'Vein', 'Hemo', 'Ruby', 'Bleed', 'Vital'],
        roots: ['Chalice', 'Rite', 'Siphon', 'Pulse', 'Coven', 'Thorn', 'Weaver', 'Tide'],
        suffixes: ['Blood', 'Vein', 'Rite', 'Rose', 'Leech', 'Tide', 'Curse', 'Thorn'],
      },
      {
        id: 'lich',
        name: 'Lich',
        flavor: 'Phylactery undeath, unholy might, and eternal soulless dominion',
        prefixes: ['Undying', 'Pale', 'Grave', 'Soul', 'Necro', 'Blight', 'Dread', 'Marrow'],
        roots: ['Phylactery', 'Lich', 'Crypt', 'Reaper', 'Shroud', 'Ruin', 'Choir', 'Wraith'],
        suffixes: ['Bone', 'Crypt', 'Soul', 'Wraith', 'Shroud', 'Rot', 'Doom', 'Veil'],
      },
    ],
    prefixes: ['Grave', 'Crimson', 'Blight', 'Marrow', 'Ashen', 'Vesper', 'Hollow', 'Hex', 'Cinder', 'Night', 'Obsidian', 'Wither', 'Dread', 'Pale'],
    roots: ['Coven', 'Wraith', 'Bone', 'Hex', 'Chalice', 'Shroud', 'Thorne', 'Rite', 'Weep', 'Siphon', 'Vesper', 'Crow', 'Pyre', 'Curse'],
    suffixes: ['witch', 'bane', 'hex', 'wraith', 'veil', 'rot', 'mourn', 'shade', 'thorn', 'blood', 'ash', 'soul'],
    memes: ['SkellyArmy', 'MinionAIPlz', 'Lagomancer', 'DemonFormZoom', 'BoneZoneWitch', 'BloodTaxPaid', 'AFKMinions', 'RagingSpirits'],
    sampleNames: ['CrimsonChalice', 'MarrowWraith', 'VesperHex', 'AshenCoven', 'MorwenBlight', 'PalePhylactery'],
  },
  {
    id: 'sorceress',
    name: 'Sorceress',
    slug: 'sorceress',
    attributes: ['INT'],
    status: 'playable',
    defaultCulture: 'maraketh',
    tagline: 'Elemental cataclysms, arcane storms, and shattered time.',
    description:
      'Commanders of raw fire, frost, lightning, and temporal magic from the Vastiri sands. Regal, luminous, and arcane.',
    loreNote:
      'Maraketh vowels combined with celestial, tempest, hourglass, and arcane motifs produce unmistakable Sorceress names.',
    ascendancies: [
      {
        id: 'stormweaver',
        name: 'Stormweaver',
        flavor: 'Arcane surges, elemental storms, and double shock',
        prefixes: ['Arcane', 'Tempest', 'Volt', 'Frost', 'Aether', 'Astral', 'Fulmin', 'Gale'],
        roots: ['Weaver', 'Storm', 'Spark', 'Spire', 'Conduit', 'Vortex', 'Nova', 'Cascade'],
        suffixes: ['Storm', 'Spark', 'Weave', 'Surge', 'Arc', 'Frost', 'Bolt', 'Sky'],
      },
      {
        id: 'chronomancer',
        name: 'Chronomancer',
        flavor: 'Time freeze, hourglass resets, and temporal rifts',
        prefixes: ['Chrono', 'Aeon', 'Timeless', 'Hour', 'Sands', 'Epoch', 'Flux', 'Rift'],
        roots: ['Glass', 'Weaver', 'Clock', 'Shift', 'Sands', 'Loop', 'Pulse', 'Oracle'],
        suffixes: ['Time', 'Aeon', 'Flux', 'Glass', 'Rift', 'Echo', 'Shift', 'Sand'],
      },
    ],
    prefixes: ['Aether', 'Astral', 'Solar', 'Chrono', 'Tempest', 'Glacial', 'Cinder', 'Arcane', 'Azure', 'Star', 'Zephyr', 'Prism', 'Sands', 'Nova'],
    roots: ['Weaver', 'Spire', 'Vortex', 'Spark', 'Oracle', 'Cascade', 'Flame', 'Hour', 'Frost', 'Conduit', 'Pulse', 'Mirage', 'Comet', 'Sigil'],
    suffixes: ['weave', 'spark', 'frost', 'flame', 'rift', 'aeon', 'nova', 'surge', 'star', 'veil', 'sky', 'arc'],
    memes: ['SparkArchmage', 'ZeroManaLeft', 'TimeStopCheese', 'CometCastOnFreeze', 'ScreenClutter', 'BlueManaBar', 'GlassCannonSorc', 'FreezeFrame'],
    sampleNames: ['AetherWeaver', 'ChronoMirage', 'TempestSpire', 'AsalaFrost', 'AeonHourglass', 'AzureConduit'],
  },
  {
    id: 'ranger',
    name: 'Ranger',
    slug: 'ranger',
    attributes: ['DEX'],
    status: 'playable',
    defaultCulture: 'ezomyte',
    tagline: 'Agile bowcraft, venomous flasks, and tailwind precision.',
    description:
      'Swift, untamed marksmen of the wilds who rain lightning arrows and toxic clouds without ever breaking stride.',
    loreNote:
      'Nature, wind, thorn, venom, and keen-eyed archery imagery anchor authentic Ranger names.',
    ascendancies: [
      {
        id: 'deadeye',
        name: 'Deadeye',
        flavor: 'Tailwind velocity, far-shot arrows, and piercing marksmanship',
        prefixes: ['Gale', 'Tailwind', 'Keen', 'Hawk', 'Swift', 'Piercing', 'Zephyr', 'Sky'],
        roots: ['Arrow', 'Shot', 'Sight', 'Quiver', 'Fletch', 'Wind', 'Falcon', 'Mark'],
        suffixes: ['Eye', 'Shot', 'Wind', 'Bow', 'Flight', 'Mark', 'Arrow', 'Swift'],
      },
      {
        id: 'pathfinder',
        name: 'Pathfinder',
        flavor: 'Alchemical concoctions, spreading poison, and relentless mobility',
        prefixes: ['Venom', 'Bramble', 'Viper', 'Toxic', 'Wild', 'Moss', 'Plague', 'Flask'],
        roots: ['Brew', 'Thorn', 'Trail', 'Spore', 'Fang', 'Scout', 'Vial', 'Strider'],
        suffixes: ['Bane', 'Venom', 'Thorn', 'Brew', 'Trail', 'Fang', 'Step', 'Mist'],
      },
    ],
    prefixes: ['Wild', 'Swift', 'Thorn', 'Gale', 'Venom', 'Silver', 'Hawk', 'Frost', 'Shadow', 'Briar', 'Wind', 'Keen', 'Viper', 'Moss'],
    roots: ['Bow', 'Arrow', 'Strider', 'Quiver', 'Fletch', 'Fang', 'Trail', 'Bough', 'Sight', 'Falcon', 'Thorn', 'Vial', 'Flight', 'Step'],
    suffixes: ['wind', 'bow', 'shot', 'step', 'thorn', 'eye', 'fang', 'wing', 'trail', 'bloom', 'swift', 'mist'],
    memes: ['LightningArrowBot', 'SixPortalDefense', 'ZoomZoomRanger', 'OneTapDeadeye', 'GasArrowEnjoyer', 'TailwindGoFast', 'EvasionPrayer', 'NoLifeNodes'],
    sampleNames: ['GaleQuiver', 'BriarFletch', 'VenomStrider', 'ElowenSwift', 'TailwindHawk', 'ThornVial'],
  },
  {
    id: 'huntress',
    name: 'Huntress',
    slug: 'huntress',
    attributes: ['DEX'],
    status: 'playable',
    defaultCulture: 'ezomyte',
    tagline: 'Azmeri spear mastery, parrying grace, and primal blood rituals.',
    description:
      'Fierce Azmeri spear-wielders who weave seamlessly between ranged javelin volleys and lethal melee lunges.',
    loreNote:
      'Azmeri and Ezomyte wilderness motifs—spears, stags, wisps, dawn, and blood-rites—give Huntress names fierce elegance.',
    ascendancies: [
      {
        id: 'amazon',
        name: 'Amazon',
        flavor: 'Critical weak-point strikes, elemental infusions, and spear supremacy',
        prefixes: ['Dawn', 'Golden', 'Valkyr', 'Sun', 'Fierce', 'Azmeri', 'Storm', 'Keen'],
        roots: ['Spear', 'Lance', 'Javelin', 'Valkyrie', 'Hunt', 'Edge', 'Blade', 'Talon'],
        suffixes: ['Spear', 'Strike', 'Dawn', 'Lance', 'Fang', 'Fury', 'Grace', 'Edge'],
      },
      {
        id: 'ritualist',
        name: 'Ritualist',
        flavor: 'Forbidden Azmeri sacrifices, cursed rings, and stolen monster power',
        prefixes: ['Blood', 'Wisp', 'Cursed', 'Hollow', 'Pagan', 'Bramble', 'Dusk', 'Rite'],
        roots: ['Altar', 'Charm', 'Totem', 'Vessel', 'Oath', 'Shaman', 'Sigil', 'Tribute'],
        suffixes: ['Rite', 'Wisp', 'Curse', 'Oath', 'Blood', 'Charm', 'Hex', 'Veil'],
      },
    ],
    prefixes: ['Azmeri', 'Dawn', 'Wisp', 'Stag', 'Crimson', 'Swift', 'Thorn', 'Wild', 'Feral', 'Gilded', 'Dusk', 'Storm', 'Moon', 'Iron'],
    roots: ['Spear', 'Javelin', 'Hunt', 'Lance', 'Talon', 'Wisp', 'Rite', 'Stalker', 'Fang', 'Prowl', 'Glaive', 'Oath', 'Bramble', 'Lunge'],
    suffixes: ['spear', 'hunt', 'lance', 'wisp', 'fang', 'rite', 'step', 'dawn', 'claw', 'oath', 'thorn', 'fury'],
    memes: ['ParryThisCasual', 'LightningSpearMeta', 'AzmeriZoom', 'JavelinEnjoyer', 'WhirlingSlash', 'HuntressDiff', 'SpearGoZoom', 'ThreeRingRitual'],
    sampleNames: ['AzmeriSpear', 'DawnJavelin', 'WispRitual', 'OrlaithFang', 'StagTalon', 'DuskGlaive'],
  },
  {
    id: 'druid',
    name: 'Druid',
    slug: 'druid',
    attributes: ['STR', 'INT'],
    status: 'upcoming',
    defaultCulture: 'ezomyte',
    tagline: 'Primal shapeshifting, volcanic fissures, and untamed forest wrath.',
    description:
      'Keepers of the First Ones who shift effortlessly between human spellcasting, raging bear form, and swift wolf form.',
    loreNote:
      'Channel the Ezomyte First Ones: wolves, bears, oak, moss, moon, and earthen storm imagery.',
    ascendancies: [
      {
        id: 'primal-shifter',
        name: 'Primal Shifter',
        flavor: 'Savage bear slams, wolf packs, and beastial fury',
        prefixes: ['Timber', 'Feral', 'Dire', 'Moon', 'Grizzly', 'Primal', 'Howl', 'Wild'],
        roots: ['Claw', 'Fang', 'Pelt', 'Bear', 'Wolf', 'Beast', 'Pack', 'Maul'],
        suffixes: ['Claw', 'Pelt', 'Howl', 'Fang', 'Roar', 'Skin', 'Wild', 'Heart'],
      },
      {
        id: 'forest-oracle',
        name: 'Forest Oracle',
        flavor: 'Volcanic nature storms, entangling roots, and ancient totems',
        prefixes: ['Elder', 'Oaken', 'Moss', 'Storm', 'Thorn', 'Verdant', 'Root', 'Grove'],
        roots: ['Seer', 'Bough', 'Grove', 'Warden', 'Canopy', 'Fissure', 'Sage', 'Bloom'],
        suffixes: ['Root', 'Grove', 'Sage', 'Bough', 'Storm', 'Bloom', 'Oak', 'Song'],
      },
    ],
    prefixes: ['Elder', 'Feral', 'Oaken', 'Timber', 'Moon', 'Verdant', 'Primal', 'Moss', 'Dire', 'Wild', 'Storm', 'Briar', 'Wolf', 'Bear'],
    roots: ['Claw', 'Root', 'Grove', 'Howl', 'Fang', 'Bough', 'Pelt', 'Warden', 'Heart', 'Sage', 'Fissure', 'Thorn', 'Pack', 'Oak'],
    suffixes: ['claw', 'root', 'pelt', 'howl', 'grove', 'fang', 'oak', 'wild', 'bough', 'heart', 'storm', 'mane'],
    memes: ['BearSlamEnjoyer', 'AwooDruid', 'TouchGrassBuild', 'VolcanoBear', 'BarkskinTank', 'WolfPackZoom', 'NatureIsAngry', 'TreeHugger'],
    sampleNames: ['TimberClaw', 'ElderGrove', 'FeralHowl', 'RowanPelt', 'OakenFissure', 'MoonPack'],
  },
  {
    id: 'marauder',
    name: 'Marauder',
    slug: 'marauder',
    attributes: ['STR'],
    status: 'upcoming',
    defaultCulture: 'karui',
    tagline: 'Unbridled Karui rage, ancestral axes, and volcanic blood.',
    description:
      'Pure strength berserkers of the Karui archipelago who trade subtlety for devastating two-handed fury.',
    loreNote:
      'Karui tribal names and volcanic fire/axe roots give Marauders fierce presence.',
    ascendancies: [
      {
        id: 'karui-berserker',
        name: 'Berserker',
        flavor: 'Unchecked rage, crimson warpaint, and relentless cleaves',
        prefixes: ['Blood', 'Savage', 'Raging', 'Volcanic', 'Karui', 'Fury', 'War', 'Wrath'],
        roots: ['Axe', 'Reaver', 'Cleaver', 'Rage', 'Butcher', 'Fury', 'Maul', 'Skull'],
        suffixes: ['Rage', 'Axe', 'Fury', 'Blood', 'Cleave', 'Wrath', 'Roar', 'Scar'],
      },
    ],
    prefixes: ['Karui', 'Volcanic', 'Blood', 'Savage', 'Magma', 'Fury', 'Ancestral', 'Iron', 'Obsidian', 'Raging', 'Tidal', 'Wrath'],
    roots: ['Axe', 'Reaver', 'Cleaver', 'Breaker', 'Fury', 'Tide', 'Flame', 'Skull', 'Chieftain', 'Hammer', 'Roar', 'Bane'],
    suffixes: ['rage', 'axe', 'fury', 'blood', 'flame', 'scar', 'maw', 'cleave', 'tide', 'born'],
    memes: ['SpinToWinKarui', 'RageStacker', 'BonkAndPray', 'NoIntAllowed', 'KaomApproved', 'TwoHandedMeat'],
    sampleNames: ['KaruiReaver', 'VolcanicAxe', 'KaomFury', 'MagmaCleaver', 'TawhoaWrath', 'SavageTide'],
  },
  {
    id: 'shadow',
    name: 'Shadow',
    slug: 'shadow',
    attributes: ['DEX', 'INT'],
    status: 'upcoming',
    defaultCulture: 'oriathan',
    tagline: 'Silent daggers, lethal traps, and razor-sharp cunning.',
    description:
      'Oriathan back-alley assassins and saboteurs who strike from the dark with poisoned steel and volatile traps.',
    loreNote:
      'Crisp, sleek, nocturnal names—blades, silk, smoke, venom, and Oriathan street-rat nicknames.',
    ascendancies: [
      {
        id: 'night-assassin',
        name: 'Assassin',
        flavor: 'Lethal critical strikes, elusive shadows, and silent toxins',
        prefixes: ['Night', 'Silent', 'Velvet', 'Dusk', 'Phantom', 'Shadow', 'Sable', 'Mist'],
        roots: ['Dagger', 'Blade', 'Fang', 'Stalker', 'Veil', 'Whisper', 'Edge', 'Cut'],
        suffixes: ['Shade', 'Blade', 'Fang', 'Mist', 'Veil', 'Step', 'Cut', 'Edge'],
      },
    ],
    prefixes: ['Sable', 'Night', 'Velvet', 'Silent', 'Dusk', 'Phantom', 'Smoke', 'Venom', 'Razor', 'Hollow', 'Shadow', 'Gloom'],
    roots: ['Dagger', 'Blade', 'Whisper', 'Fang', 'Trap', 'Veil', 'Stalker', 'Shiv', 'Cut', 'Edge', 'Cowl', 'Snare'],
    suffixes: ['shade', 'blade', 'fang', 'step', 'veil', 'cut', 'shiv', 'mist', 'edge', 'night'],
    memes: ['TrapSpammer', 'CritCapShadow', 'OneShotOrDie', 'BackstabEnjoyer', 'SmokeMineZoom', 'ZeroArmorGamer'],
    sampleNames: ['SableDagger', 'VelvetShiv', 'DuskWhisper', 'VoriciBlade', 'SilentSnare', 'PhantomEdge'],
  },
  {
    id: 'templar',
    name: 'Templar',
    slug: 'templar',
    attributes: ['STR', 'INT'],
    status: 'upcoming',
    defaultCulture: 'oriathan',
    tagline: 'Righteous judgement, consecrated flails, and divine lightning.',
    description:
      'Exiled zealots of Oriath wielding flails, shields, and radiant conviction against the corruption of Wraeclast.',
    loreNote:
      'Latinate ecclesiastical titles, Solaris/Innocence motifs, and golden/righteous roots define Templar names.',
    ascendancies: [
      {
        id: 'high-inquisitor',
        name: 'Inquisitor',
        flavor: 'Consecrated ground, radiant smites, and fanatical purity',
        prefixes: ['Radiant', 'Sacred', 'Solar', 'Holy', 'Gilded', 'Zealot', 'Sanctum', 'Vigil'],
        roots: ['Flail', 'Judge', 'Templar', 'Beacon', 'Vow', 'Crusader', 'Aegis', 'Pyre'],
        suffixes: ['Light', 'Vow', 'Judge', 'Aegis', 'Smite', 'Grace', 'Ward', 'Sun'],
      },
    ],
    prefixes: ['Solar', 'Sacred', 'Gilded', 'Radiant', 'Vigil', 'Sanctum', 'Righteous', 'Hallowed', 'Dawn', 'Golden', 'Pious', 'Aegis'],
    roots: ['Flail', 'Templar', 'Beacon', 'Vow', 'Judge', 'Aegis', 'Crusader', 'Censer', 'Choir', 'Oath', 'Hammer', 'Bell'],
    suffixes: ['light', 'vow', 'aegis', 'smite', 'sun', 'oath', 'ward', 'grace', 'pyre', 'judge'],
    memes: ['NoPantsTemplar', 'LongNeckEnergy', 'GodsFavoriteNeck', 'FlailEnjoyer', 'HolyBonk', 'PantsAreOptional'],
    sampleNames: ['SolarFlail', 'GildedAegis', 'HallowedVow', 'DominusLight', 'SanctumJudge', 'RadiantCenser'],
  },
  {
    id: 'duelist',
    name: 'Duelist',
    slug: 'duelist',
    attributes: ['STR', 'DEX'],
    status: 'upcoming',
    defaultCulture: 'oriathan',
    tagline: 'Flamboyant swordplay, bleeding blades, and arena glory.',
    description:
      'Aristocratic gladiators and swashbucklers who turn every fight in Wraeclast into a deadly stage.',
    loreNote:
      'Oriathan fencing terms, arena bravado, crimson steel, and gallant surnames make iconic Duelist names.',
    ascendancies: [
      {
        id: 'arena-gladiator',
        name: 'Gladiator',
        flavor: 'Bleed explosions, defiant parries, and crowd-pleasing steel',
        prefixes: ['Crimson', 'Gilded', 'Daring', 'Arena', 'Scarlet', 'Gallant', 'Steel', 'Vain'],
        roots: ['Blade', 'Rapier', 'Fencer', 'Saber', 'Parry', 'Victor', 'Edge', 'Duel'],
        suffixes: ['Blade', 'Edge', 'Steel', 'Rose', 'Pride', 'Cut', 'Guard', 'Glory'],
      },
    ],
    prefixes: ['Scarlet', 'Gilded', 'Gallant', 'Crimson', 'Arena', 'Swift', 'Silver', 'Daring', 'Valiant', 'Steel', 'Noble', 'Keen'],
    roots: ['Rapier', 'Blade', 'Saber', 'Duelist', 'Parry', 'Fencer', 'Victor', 'Edge', 'Gladiator', 'Riposte', 'Thorn', 'Crest'],
    suffixes: ['blade', 'steel', 'edge', 'rose', 'pride', 'guard', 'cut', 'glory', 'crest', 'fang'],
    memes: ['BleedPopEnjoyer', 'BlockCapGamer', 'SpinningDuelist', 'ParryGod', 'ArenaTryhard', 'SteelAndStyle'],
    sampleNames: ['ScarletRapier', 'GildedRiposte', 'ArenaVictor', 'VaganBlade', 'CrimsonParry', 'SilverCrest'],
  },
];

export const GENDERED_GIVEN_NAMES: Record<
  Exclude<NameGender, 'any'>,
  Record<Exclude<CultureId, 'any'>, string[]>
> = {
  female: {
    ezomyte: [
      'Una', 'Morwen', 'Branwen', 'Elowen', 'Veyra', 'Orlaith', 'Niamh',
      'Gwenyth', 'Freydis', 'Maelis', 'Kaelith', 'Rowan', 'Aisling', 'Brenna',
      'Sybilla', 'Tamsin', 'Astrid', 'Ylva',
    ],
    maraketh: [
      'Asala', 'Zarka', 'Risu', 'Balbala', 'Kira', 'Safi', 'Nadia', 'Farah',
      'Soraya', 'Layla', 'Samira', 'Amina', 'Zayna', 'Nour', 'Yara', 'Talia',
      'Aziza', 'Sahra', 'Zora', 'Shira',
    ],
    vaal: [
      'Atziri', 'Alva', 'Ixchel', 'Vipera', 'Xochitl', 'Toci', 'Cihuati',
      'Citlali', 'Nayeli', 'Metztli', 'Yaretzi', 'Zeltzin', 'Zyanya', 'Itzel',
      'Quetzali', 'Malinali',
    ],
    karui: [
      'Hinekora', 'Lani', 'Nessa', 'Tasalio', 'Kauri', 'Marama', 'Aroha',
      'Moana', 'Rangi', 'Whetu', 'Hine', 'Pania', 'Tui', 'Maia', 'Kora', 'Rona',
    ],
    oriathan: [
      'Cassia', 'Helena', 'Clarissa', 'Piety', 'Zana', 'Jun', 'Aurelia',
      'Valeria', 'Livia', 'Seraphina', 'Octavia', 'Camilla', 'Vespera', 'Isolde',
      'Lyra', 'Marcella', 'Nyx', 'Evangeline',
    ],
    kalguuran: [
      'Gwennen', 'Freya', 'Sigrid', 'Ingrid', 'Hilda', 'Solvig', 'Thyra',
      'Runa', 'Eira', 'Signe', 'Liv', 'Brynja', 'Kari', 'Valka', 'Sif', 'Ragnhild',
    ],
  },
  male: {
    ezomyte: [
      'Rigwald', 'Geonor', 'Renly', 'Lachlann', 'Finn', 'Bramwell', 'Torin',
      'Caelen', 'Vargen', 'Draven', 'Aldric', 'Garrick', 'Soren', 'Ulric',
      'Corvus', 'Tormund', 'Ronan', 'Wulfgar', 'Halvar', 'Alaric',
    ],
    maraketh: [
      'Jamanra', 'Zahir', 'Tariq', 'Malik', 'Qasim', 'Rashid', 'Vashir',
      'Kalim', 'Darius', 'Hakeem', 'Idris', 'Salim', 'Rami', 'Kamil', 'Suhail',
      'Faisal', 'Jafar', 'Mazin',
    ],
    vaal: [
      'Doryani', 'Zerphi', 'Xopec', 'Matatl', 'Tacati', 'Tzalan', 'Zolin',
      'Tezcat', 'Chaac', 'Kukul', 'Tlaloc', 'Yaxkin', 'Itzam', 'Acatl', 'Ocelotl',
      'Tepoz', 'Chimal',
    ],
    karui: [
      'Kaom', 'Tukohama', 'Ngamahu', 'Hyrri', 'Utula', 'Kiloava', 'Rongokurai',
      'Arohongui', 'Valako', 'Ramako', 'Tawhoa', 'Rakiata', 'Tane', 'Kahu',
      'Mako', 'Rangi', 'Tamati',
    ],
    oriathan: [
      'Dominus', 'Malachai', 'Voll', 'Innocence', 'Sin', 'Bannon', 'Kirac',
      'Venarius', 'Cadiro', 'Victario', 'Marcus', 'Cassius', 'Lucius', 'Tiberius',
      'Valerius', 'Decimus', 'Gaius', 'Sextus',
    ],
    kalguuran: [
      'Dannig', 'Rog', 'Tujen', 'Vorana', 'Medved', 'Olroth', 'Bjorn',
      'Leif', 'Ragnar', 'Eirik', 'Gunnar', 'Ivar', 'Magnus', 'Torvald',
      'Stellan', 'Hakon', 'Viggo', 'Sven',
    ],
  },
};

export const EDGY_PREFIXES = [
  'Abyssal', 'Ashen', 'Blight', 'Blood', 'Cinder', 'Corrupt', 'Dread', 'Foul',
  'Gloom', 'Grave', 'Grim', 'Hollow', 'Malice', 'Marrow', 'Necro', 'Night',
  'Obsidian', 'Plague', 'Rift', 'Ruin', 'Sable', 'Shadow', 'Sorrow', 'Umbral',
  'Vile', 'Void', 'Wither', 'Wrath',
];

export const EDGY_SUFFIXES = [
  'Bane', 'Blight', 'Blood', 'Crypt', 'Curse', 'Doom', 'Dread', 'Fang',
  'Gloom', 'Grave', 'Hex', 'Maw', 'Mourn', 'Night', 'Reaper', 'Rot',
  'Ruin', 'Scar', 'Shade', 'Shroud', 'Soul', 'Thorn', 'Veil', 'Void', 'Wraith',
];

export const GLOBAL_MEME_TEMPLATES = [
  'StillSaneExile',
  'VaalOrNoBalls',
  'OnePortalGaming',
  'DodgeRollEnjoyer',
  'ZeroChaosRes',
  'MirrorWhenGGG',
  'DivinesPlease',
  'ActThreePrisoner',
  'TrailOfSekhemas',
  'HonourBarGone',
  'CraftedWithRegret',
  'ExaltAndPray',
  'VendorTrashBuild',
  'SixModWaystone',
  'T15Enjoyer',
  'SanctumSurvivor',
  'AlvaDidNothing',
  'DoryaniWasRight',
  'OghamWolfFood',
  'TradeWhisperAFK',
  'PriceCheckPlz',
  'MathilEffect',
  'LeToucanHasArrived',
  'HideoutWarrior',
];

export const GUILD_TEMPLATES = {
  nouns: [
    'Exiles', 'Covenant', 'Legion', 'Vanguard', 'Order', 'Brotherhood', 'Syndicate',
    'Cult', 'Cartel', 'Runesmiths', 'Seekers', 'Heralds', 'Wardens', 'Remnant',
    'Caravan', 'Conclave', 'Watch', 'Raiders', 'Reapers', 'Sanctum', 'Pact', 'Circle',
  ],
  adjectives: [
    'Crimson', 'Ashen', 'Obsidian', 'Gilded', 'Hollow', 'Eternal', 'Shattered',
    'Forsaken', 'Astral', 'Iron', 'Sunken', 'Cursed', 'Radiant', 'Wandering',
    'Ancient', 'Blighted', 'Dread', 'Silent', 'Molten', 'Timeless', 'Fallen',
  ],
  places: [
    'Wraeclast', 'Ogham', 'Vastiri', 'Utzaal', 'Oriath', 'Kingsmarch', 'Kalguur',
    'Ngamakanui', 'Keth', 'Deshar', 'the Atlas', 'the Breach', 'the Monolith',
    'the First Ones', 'the Vaal', 'the Sekhema', 'the Blackflame', 'the Dawn',
  ],
};

export const ITEM_TEMPLATES = {
  rareFirst: [
    'Agony', 'Apocalypse', 'Armageddon', 'Bane', 'Behemoth', 'Blight', 'Blood',
    'Bramble', 'Brimstone', 'Brood', 'Carrion', 'Cataclysm', 'Chimeric', 'Corpse',
    'Corruption', 'Damnation', 'Death', 'Demon', 'Dire', 'Doom', 'Dragon', 'Dread',
    'Dusk', 'Eagle', 'Empyrean', 'Fate', 'Foe', 'Gale', 'Ghoul', 'Gloom', 'Glyph',
    'Golem', 'Grim', 'Hate', 'Havoc', 'Honour', 'Horror', 'Hypnotic', 'Kraken',
    'Loath', 'Maelstrom', 'Mind', 'Miracle', 'Morbid', 'Oblivion', 'Onslaught',
    'Pain', 'Pandemonium', 'Phoenix', 'Plague', 'Rage', 'Rapture', 'Rift', 'Rune',
    'Shadow', 'Skull', 'Sol', 'Sorrow', 'Soul', 'Spirit', 'Storm', 'Tempest',
    'Torment', 'Vengeance', 'Viper', 'Vortex', 'Woe', 'Wrath',
  ],
  rareSecond: [
    'Bane', 'Barb', 'Bite', 'Blow', 'Brand', 'Breaker', 'Call', 'Carapace',
    'Chant', 'Claw', 'Coil', 'Crest', 'Crown', 'Cry', 'Edge', 'Eye', 'Fang',
    'Fist', 'Flame', 'Gaze', 'Gnarl', 'Grasp', 'Guard', 'Gyre', 'Halo', 'Heart',
    'Hide', 'Hold', 'Horn', 'Keep', 'Knell', 'Knot', 'Lash', 'Loop', 'Mantle',
    'Mark', 'Maw', 'Nail', 'Needle', 'Noose', 'Pelt', 'Render', 'Roar', 'Salvation',
    'Sanctuary', 'Scar', 'Scourge', 'Scratch', 'Scream', 'Shackle', 'Shell',
    'Shroud', 'Song', 'Spark', 'Spire', 'Spite', 'Star', 'Sting', 'Talisman',
    'Talon', 'Thicket', 'Thirst', 'Thorn', 'Touch', 'Track', 'Turn', 'Twirl',
    'Veil', 'Vise', 'Ward', 'Watch', 'Weaver', 'Whorl', 'Wing', 'Wound',
  ],
  uniqueBases: [
    'Greathelm', 'Quarterstaff', 'Crossbow', 'Tower Shield', 'Regalia', 'Amulet',
    'Signet Ring', 'Sceptre', 'Warhammer', 'Spear', 'Focus', 'Greaves', 'Gauntlets',
    'Longbow', 'Talisman', 'Censer',
  ],
  uniqueFlavor: [
    'Forged in the dying embers of Utzaal.',
    'The First Ones remember every oath broken in Ogham.',
    'Carved from Vastiri sand struck by a nameless storm.',
    'Even Doryani feared what whispered beneath its gilded surface.',
    'A relic salvaged from the sunken vaults of Oriath.',
    'Its weight grows heavier with every exile who claims it.',
  ],
};

export const BUILD_TEMPLATES = {
  mechanics: [
    'Shatter', 'Frostfire', 'Voltaic', 'Archmage', 'Bleedpop', 'Blight', 'Herald',
    'Flicker', 'Slam', 'Totem', 'Minion', 'Gale', 'Tempest', 'Cinder', 'Chrono',
    'Crit', 'Chaos', 'Poison', 'Sunder', 'Grenade', 'Salvo', 'Warcry', 'Nova',
    'Thorns', 'Aegis', 'Ignite', 'Shock', 'Freeze', 'Siphon', 'Breach',
  ],
  archetypes: [
    'Zoomer', 'Juggernaut', 'Shredder', 'Bosskiller', 'Mapper', 'Blaster',
    'Reaper', 'Catalyst', 'Overlord', 'Harbinger', 'Vanguard', 'Engine',
    'Storm', 'Cascade', 'Conduit', 'Bulwark', 'Stalker', 'Lancer',
  ],
};

export function getClassById(id: string): Poe2Class | undefined {
  return POE2_CLASSES.find((c) => c.id === id);
}
