import {
  BUILD_TEMPLATES,
  CULTURES,
  EDGY_PREFIXES,
  EDGY_SUFFIXES,
  GENDERED_GIVEN_NAMES,
  GLOBAL_MEME_TEMPLATES,
  GUILD_TEMPLATES,
  ITEM_TEMPLATES,
  POE2_CLASSES,
  getClassById,
  type CultureId,
  type GeneratorMode,
  type NameFormat,
  type NameGender,
  type NameStyle,
  type Poe2Class,
} from '../data/poe2';
import { generateLoreWord } from './markov';

export interface NameParts {
  prefix: string;
  root: string;
  suffix: string;
}

export interface LockedParts {
  prefix: boolean;
  root: boolean;
  suffix: boolean;
}

export interface GeneratedEntry {
  id: string;
  name: string;
  mode: GeneratorMode;
  parts: NameParts;
  subtitle?: string;
  tag?: string;
  valid: boolean;
  length: number;
  validationMessage?: string;
}

export interface GeneratorOptions {
  mode: GeneratorMode;
  classId: string; // 'any' or Poe2Class['id']
  ascendancyId: string; // 'any' or AscendancyInfo['id']
  culture: CultureId;
  style: NameStyle;
  format: NameFormat;
  gender?: NameGender;
  leaguePrefix: string;
  customSeed?: string;
  locked?: LockedParts;
  currentParts?: NameParts;
}

const ALL_CULTURES = Object.keys(CULTURES) as Exclude<CultureId, 'any'>[];

function pick<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function sanitizePoeToken(raw: string): string {
  return raw.replace(/[^A-Za-z]/g, '');
}

function capitalize(str: string): string {
  const clean = sanitizePoeToken(str);
  if (!clean) return '';
  return clean[0].toUpperCase() + clean.slice(1);
}

function resolveClass(classId: string): Poe2Class {
  if (classId !== 'any') {
    const found = getClassById(classId);
    if (found) return found;
  }
  return pick(POE2_CLASSES);
}

function resolveCulture(culture: CultureId, cls: Poe2Class): Exclude<CultureId, 'any'> {
  if (culture !== 'any') return culture;
  return Math.random() < 0.72 ? cls.defaultCulture : pick(ALL_CULTURES);
}

export function validatePoe2CharacterName(name: string): {
  valid: boolean;
  length: number;
  message?: string;
} {
  const length = name.length;
  if (length < 3) {
    return { valid: false, length, message: 'Too short (min 3 characters)' };
  }
  if (length > 24) {
    return { valid: false, length, message: 'Too long (max 24 characters)' };
  }
  if (!/^[A-Za-z_]+$/.test(name)) {
    return { valid: false, length, message: 'Only A-Z letters and underscores allowed' };
  }
  if (/^_|_$/.test(name) || /__/.test(name)) {
    return { valid: false, length, message: 'Avoid leading, trailing, or double underscores' };
  }
  return { valid: true, length };
}

function assembleCharacterName(
  parts: NameParts,
  format: NameFormat,
  leaguePrefix: string
): string {
  const cleanPrefix = sanitizePoeToken(parts.prefix);
  const cleanRoot = sanitizePoeToken(parts.root);
  const cleanSuffix = sanitizePoeToken(parts.suffix);

  const tokens = [cleanPrefix, cleanRoot, cleanSuffix].filter(Boolean);
  let core = '';

  if (format === 'single') {
    if (tokens.length === 1) {
      core = capitalize(tokens[0]);
    } else {
      core = capitalize(tokens[0]) + tokens.slice(1).map((t) => t.toLowerCase()).join('');
    }
  } else if (format === 'underscore') {
    core = tokens.map(capitalize).join('_');
  } else {
    // camel / PascalCase (PoE standard)
    core = tokens.map(capitalize).join('');
  }

  let full = `${leaguePrefix}${core}`;

  // Trim gracefully if exceeding PoE 2's 24-character limit
  if (full.length > 24) {
    if (tokens.length >= 3) {
      const twoTokens = [tokens[0], tokens[1]];
      const shorter =
        format === 'underscore'
          ? twoTokens.map(capitalize).join('_')
          : format === 'single'
            ? capitalize(twoTokens[0]) + twoTokens[1].toLowerCase()
            : twoTokens.map(capitalize).join('');
      full = `${leaguePrefix}${shorter}`;
    }
    if (full.length > 24) {
      full = full.slice(0, 24).replace(/_+$/, '');
    }
  }

  return full;
}

function generateCharacterEntry(opts: GeneratorOptions): GeneratedEntry {
  const cls = resolveClass(opts.classId);
  const asc =
    opts.ascendancyId !== 'any'
      ? cls.ascendancies.find((a) => a.id === opts.ascendancyId)
      : Math.random() < 0.5
        ? pick(cls.ascendancies)
        : undefined;
  const culture = resolveCulture(opts.culture, cls);

  const prefixPool = [
    ...(asc ? asc.prefixes : []),
    ...cls.prefixes,
    ...(opts.style === 'edgy' ? EDGY_PREFIXES : []),
  ];
  const rootPool = [...(asc ? asc.roots : []), ...cls.roots];
  const suffixPool = [
    ...(asc ? asc.suffixes : []),
    ...cls.suffixes,
    ...(opts.style === 'edgy' ? EDGY_SUFFIXES : []),
  ];

  const locked = opts.locked ?? { prefix: false, root: false, suffix: false };
  const prev = opts.currentParts ?? { prefix: '', root: '', suffix: '' };

  let prefix = '';
  let root = '';
  let suffix = '';

  const seedClean = opts.customSeed ? capitalize(opts.customSeed).slice(0, 10) : '';
  const gender = opts.gender ?? 'any';
  const genderedPool =
    gender !== 'any' ? GENDERED_GIVEN_NAMES[gender][culture] : null;
  const pickGivenName = () =>
    genderedPool ? pick(genderedPool) : generateLoreWord(culture, 5, 8);

  if (opts.style === 'meme') {
    const memeSource =
      Math.random() < 0.65 ? pick(cls.memes) : pick(GLOBAL_MEME_TEMPLATES);
    if (seedClean || genderedPool) {
      prefix =
        locked.prefix && prev.prefix
          ? prev.prefix
          : seedClean || pick(genderedPool!);
      root = locked.root && prev.root ? prev.root : pick(rootPool);
      suffix = locked.suffix && prev.suffix ? prev.suffix : '';
    } else {
      // Split PascalCase meme into 2 parts if possible so locking works nicely
      const chunks = memeSource.match(/[A-Z][a-z]*/g) ?? [memeSource];
      const mid = Math.ceil(chunks.length / 2);
      const p1 = chunks.slice(0, mid).join('');
      const p2 = chunks.slice(mid).join('');
      prefix = locked.prefix && prev.prefix ? prev.prefix : p1;
      root = locked.root && prev.root ? prev.root : p2;
      suffix = locked.suffix && prev.suffix ? prev.suffix : '';
    }
  } else if (opts.style === 'lore') {
    // Lore mode: blend Markov Wraeclast original names (or gendered lore names) with culture/class roots
    if (opts.format === 'single') {
      prefix =
        locked.prefix && prev.prefix
          ? prev.prefix
          : seedClean || (genderedPool ? pick(genderedPool) : generateLoreWord(culture, 5, 9));
      root =
        locked.root && prev.root
          ? prev.root
          : Math.random() < 0.45
            ? ''
            : pick(suffixPool);
      suffix = locked.suffix && prev.suffix ? prev.suffix : '';
    } else {
      prefix =
        locked.prefix && prev.prefix
          ? prev.prefix
          : seedClean || pickGivenName();
      root =
        locked.root && prev.root
          ? prev.root
          : Math.random() < 0.55 || genderedPool
            ? pick(rootPool)
            : generateLoreWord(culture, 4, 7);
      suffix =
        locked.suffix && prev.suffix
          ? prev.suffix
          : Math.random() < 0.25
            ? pick(suffixPool)
            : '';
    }
  } else if (opts.style === 'edgy') {
    prefix =
      locked.prefix && prev.prefix
        ? prev.prefix
        : seedClean || (genderedPool ? pick(genderedPool) : pick([...EDGY_PREFIXES, ...prefixPool]));
    root =
      locked.root && prev.root
        ? prev.root
        : genderedPool
          ? pick([...EDGY_SUFFIXES, ...rootPool])
          : Math.random() < 0.35
            ? generateLoreWord(culture, 5, 7)
            : pick(rootPool);
    suffix =
      locked.suffix && prev.suffix
        ? prev.suffix
        : Math.random() < 0.35
          ? pick(EDGY_SUFFIXES)
          : '';
  } else {
    // league-starter: crisp, punchy, memorable 2-part names
    prefix =
      locked.prefix && prev.prefix
        ? prev.prefix
        : seedClean || (genderedPool ? pick(genderedPool) : pick(prefixPool));
    root = locked.root && prev.root ? prev.root : pick(rootPool);
    suffix =
      locked.suffix && prev.suffix
        ? prev.suffix
        : Math.random() < 0.2
          ? pick(suffixPool)
          : '';
  }

  // Prevent accidental duplicate words like StormStorm
  if (prefix && root && prefix.toLowerCase() === root.toLowerCase()) {
    root = pick(rootPool.filter((r) => r.toLowerCase() !== prefix.toLowerCase())) || 'Exile';
  }
  if (suffix && (suffix.toLowerCase() === root.toLowerCase() || suffix.toLowerCase() === prefix.toLowerCase())) {
    suffix = '';
  }

  const parts: NameParts = {
    prefix: capitalize(prefix),
    root: capitalize(root),
    suffix: capitalize(suffix),
  };

  const name = assembleCharacterName(parts, opts.format, opts.leaguePrefix);
  const validation = validatePoe2CharacterName(name);

  return {
    id: `${name}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    mode: 'character',
    parts,
    subtitle: asc ? `${cls.name} · ${asc.name}` : `${cls.name} · ${CULTURES[culture].name}`,
    tag: CULTURES[culture].name,
    valid: validation.valid,
    length: validation.length,
    validationMessage: validation.message,
  };
}

function generateGuildEntry(opts: GeneratorOptions): GeneratedEntry {
  const cls = resolveClass(opts.classId);
  const culture = resolveCulture(opts.culture, cls);
  const locked = opts.locked ?? { prefix: false, root: false, suffix: false };
  const prev = opts.currentParts ?? { prefix: '', root: '', suffix: '' };
  const seed = opts.customSeed ? capitalize(opts.customSeed) : '';

  const adj =
    locked.prefix && prev.prefix
      ? prev.prefix
      : seed || pick(GUILD_TEMPLATES.adjectives);
  const noun =
    locked.root && prev.root ? prev.root : pick(GUILD_TEMPLATES.nouns);
  const place =
    locked.suffix && prev.suffix
      ? prev.suffix
      : Math.random() < 0.55
        ? pick(GUILD_TEMPLATES.places)
        : generateLoreWord(culture, 5, 8);

  const pattern = Math.random();
  let name = '';
  if (pattern < 0.48) {
    name = `${adj} ${noun} of ${place}`;
  } else if (pattern < 0.8) {
    name = `The ${adj} ${noun}`;
  } else {
    name = `${noun} of ${place}`;
  }

  // Generate short 3-4 letter Guild Tag
  const tagSource = `${adj[0] ?? 'P'}${noun[0] ?? 'O'}${place.replace(/^the\s+/i, '').slice(0, 2)}`.toUpperCase();

  return {
    id: `${name}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    mode: 'guild',
    parts: { prefix: adj, root: noun, suffix: place },
    subtitle: `Guild Tag: [${tagSource}]`,
    tag: `[${tagSource}]`,
    valid: true,
    length: name.length,
  };
}

function generateItemEntry(opts: GeneratorOptions): GeneratedEntry {
  const cls = resolveClass(opts.classId);
  const culture = resolveCulture(opts.culture, cls);
  const locked = opts.locked ?? { prefix: false, root: false, suffix: false };
  const prev = opts.currentParts ?? { prefix: '', root: '', suffix: '' };
  const seed = opts.customSeed ? capitalize(opts.customSeed) : '';

  const isUnique = opts.style === 'lore' ? Math.random() < 0.45 : Math.random() < 0.25;

  if (isUnique) {
    const owner =
      locked.prefix && prev.prefix
        ? prev.prefix
        : seed || generateLoreWord(culture, 5, 8);
    const adj =
      locked.root && prev.root
        ? prev.root
        : pick(GUILD_TEMPLATES.adjectives);
    const base =
      locked.suffix && prev.suffix
        ? prev.suffix
        : pick(ITEM_TEMPLATES.uniqueBases);
    const name = `${owner}'s ${adj} ${base}`;
    return {
      id: `${name}-${Math.random().toString(36).slice(2, 7)}`,
      name,
      mode: 'item',
      parts: { prefix: owner, root: adj, suffix: base },
      subtitle: pick(ITEM_TEMPLATES.uniqueFlavor),
      tag: 'Unique',
      valid: true,
      length: name.length,
    };
  }

  const first =
    locked.prefix && prev.prefix
      ? prev.prefix
      : seed || pick(ITEM_TEMPLATES.rareFirst);
  const second =
    locked.root && prev.root
      ? prev.root
      : pick(ITEM_TEMPLATES.rareSecond);
  const base =
    locked.suffix && prev.suffix
      ? prev.suffix
      : pick(ITEM_TEMPLATES.uniqueBases);

  const name = `${first} ${second}`;
  return {
    id: `${name}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    mode: 'item',
    parts: { prefix: first, root: second, suffix: base },
    subtitle: `Rare ${base}`,
    tag: 'Rare',
    valid: true,
    length: name.length,
  };
}

function generateBuildEntry(opts: GeneratorOptions): GeneratedEntry {
  const cls = resolveClass(opts.classId);
  const asc =
    opts.ascendancyId !== 'any'
      ? cls.ascendancies.find((a) => a.id === opts.ascendancyId)
      : pick(cls.ascendancies);
  const locked = opts.locked ?? { prefix: false, root: false, suffix: false };
  const prev = opts.currentParts ?? { prefix: '', root: '', suffix: '' };
  const seed = opts.customSeed ? capitalize(opts.customSeed) : '';

  const mech =
    locked.prefix && prev.prefix
      ? prev.prefix
      : seed || pick(BUILD_TEMPLATES.mechanics);
  const role =
    locked.root && prev.root
      ? prev.root
      : pick(BUILD_TEMPLATES.archetypes);
  const classLabel =
    locked.suffix && prev.suffix
      ? prev.suffix
      : asc
        ? asc.name
        : cls.name;

  const name = `${mech} ${role} ${classLabel}`;
  return {
    id: `${name}-${Math.random().toString(36).slice(2, 7)}`,
    name,
    mode: 'build',
    parts: { prefix: mech, root: role, suffix: classLabel },
    subtitle: `${cls.name} Build Archetype`,
    tag: cls.name,
    valid: true,
    length: name.length,
  };
}

export function generateOne(opts: GeneratorOptions): GeneratedEntry {
  switch (opts.mode) {
    case 'guild':
      return generateGuildEntry(opts);
    case 'item':
      return generateItemEntry(opts);
    case 'build':
      return generateBuildEntry(opts);
    case 'character':
    default:
      return generateCharacterEntry(opts);
  }
}

export function generateBatch(opts: GeneratorOptions, count = 12): GeneratedEntry[] {
  const seen = new Set<string>();
  const results: GeneratedEntry[] = [];
  let guard = 0;

  while (results.length < count && guard < count * 5) {
    guard++;
    const entry = generateOne(opts);
    const key = entry.name.toLowerCase();
    if (!seen.has(key)) {
      seen.add(key);
      results.push(entry);
    }
  }

  return results;
}
