import { CULTURES, type CultureId } from '../data/poe2';

type MarkovModel = {
  starts: string[];
  transitions: Map<string, string[]>;
  corpusSet: Set<string>;
};

const modelCache = new Map<string, MarkovModel>();

function pickRandom<T>(arr: readonly T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function buildModel(corpus: string[]): MarkovModel {
  const starts: string[] = [];
  const transitions = new Map<string, string[]>();
  const corpusSet = new Set(corpus.map((w) => w.toLowerCase()));

  for (const raw of corpus) {
    const word = raw.toLowerCase().replace(/[^a-z]/g, '');
    if (word.length < 4) continue;
    const padded = `${word}$`;
    const startKey = padded.slice(0, 2);
    starts.push(startKey);

    for (let i = 0; i < padded.length - 2; i++) {
      const key = padded.slice(i, i + 2);
      const next = padded[i + 2];
      let list = transitions.get(key);
      if (!list) {
        list = [];
        transitions.set(key, list);
      }
      list.push(next);
    }
  }

  return { starts, transitions, corpusSet };
}

function getModel(culture: Exclude<CultureId, 'any'>): MarkovModel {
  let cached = modelCache.get(culture);
  if (!cached) {
    cached = buildModel(CULTURES[culture].corpus);
    modelCache.set(culture, cached);
  }
  return cached;
}

function capitalize(word: string): string {
  if (!word) return '';
  return word[0].toUpperCase() + word.slice(1).toLowerCase();
}

function hasAcceptablePhonetics(word: string): boolean {
  if (!/[aeiouy]/i.test(word)) return false;
  if (/([a-z])\1\1/i.test(word)) return false;
  if (/[^aeiouy]{4}/i.test(word)) return false;
  if (/[aeiouy]{4}/i.test(word)) return false;
  return true;
}

/**
 * Generates an authentic, original Wraeclast-sounding single word
 * using an order-2 Markov chain trained on the selected culture's lore corpus,
 * with a curated syllable-synthesis fallback.
 */
export function generateLoreWord(
  culture: Exclude<CultureId, 'any'>,
  minLen = 5,
  maxLen = 10
): string {
  const model = getModel(culture);

  for (let attempt = 0; attempt < 28; attempt++) {
    if (model.starts.length === 0) break;
    let out = pickRandom(model.starts);

    while (out.length < maxLen + 2) {
      const key = out.slice(-2);
      const nextOptions = model.transitions.get(key);
      if (!nextOptions || nextOptions.length === 0) break;
      const next = pickRandom(nextOptions);
      if (next === '$') break;
      out += next;
    }

    if (
      out.length >= minLen &&
      out.length <= maxLen &&
      !model.corpusSet.has(out) &&
      hasAcceptablePhonetics(out)
    ) {
      return capitalize(out);
    }
  }

  // Fallback: curated syllable synthesis for this culture
  const info = CULTURES[culture];
  const start = pickRandom(info.syllableStarts);
  const useMid = Math.random() < 0.45;
  const mid = useMid ? pickRandom(info.syllableMids) : '';
  const end = pickRandom(info.syllableEnds);
  return capitalize(`${start}${mid}${end}`.slice(0, maxLen));
}
