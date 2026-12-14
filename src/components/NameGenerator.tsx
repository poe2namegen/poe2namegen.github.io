import { useCallback, useEffect, useMemo, useState } from 'preact/hooks';
import {
  CULTURES,
  LEAGUE_PREFIXES,
  POE2_CLASSES,
  getClassById,
  type CultureId,
  type GeneratorMode,
  type NameFormat,
  type NameGender,
  type NameStyle,
} from '../data/poe2';
import {
  generateBatch,
  generateOne,
  type GeneratedEntry,
  type LockedParts,
  type NameParts,
} from '../lib/generator';

export interface NameGeneratorProps {
  initialMode?: GeneratorMode;
  initialClassId?: string;
  initialStyle?: NameStyle;
  compactModeTabs?: boolean;
}

const FAVORITES_KEY = 'poe2namegen_favorites_v1';

interface SavedFavorite {
  name: string;
  mode: GeneratorMode;
  subtitle?: string;
  savedAt: number;
}

const MODE_OPTIONS: { id: GeneratorMode; label: string; desc: string }[] = [
  { id: 'character', label: 'Character', desc: 'PoE 2 compliant Exile IDs' },
  { id: 'guild', label: 'Guild', desc: 'Guild names & [TAG]s' },
  { id: 'item', label: 'Rare / Unique', desc: 'PoE-style item names' },
  { id: 'build', label: 'Build', desc: 'League-starter build titles' },
];

const STYLE_OPTIONS: { id: NameStyle; label: string }[] = [
  { id: 'lore', label: 'Lore-Friendly' },
  { id: 'edgy', label: 'Dark & Grim' },
  { id: 'league', label: 'League-Starter' },
  { id: 'meme', label: 'Meme & Pun' },
];

const FORMAT_OPTIONS: { id: NameFormat; label: string; example: string }[] = [
  { id: 'camel', label: 'CamelCase', example: 'TempestBell' },
  { id: 'underscore', label: 'Under_Score', example: 'Tempest_Bell' },
  { id: 'single', label: 'SingleWord', example: 'Zahirbell' },
];

const GENDER_OPTIONS: { id: NameGender; label: string }[] = [
  { id: 'any', label: 'Any' },
  { id: 'female', label: 'Female' },
  { id: 'male', label: 'Male' },
];

export default function NameGenerator({
  initialMode = 'character',
  initialClassId = 'any',
  initialStyle = 'lore',
}: NameGeneratorProps) {
  const [mode, setMode] = useState<GeneratorMode>(initialMode);
  const [classId, setClassId] = useState<string>(initialClassId);
  const [ascendancyId, setAscendancyId] = useState<string>('any');
  const [culture, setCulture] = useState<CultureId>('any');
  const [style, setStyle] = useState<NameStyle>(initialStyle);
  const [format, setFormat] = useState<NameFormat>('camel');
  const [gender, setGender] = useState<NameGender>('any');
  const [leaguePrefix, setLeaguePrefix] = useState<string>('');
  const [customSeed, setCustomSeed] = useState<string>('');

  const [locked, setLocked] = useState<LockedParts>({
    prefix: false,
    root: false,
    suffix: false,
  });

  const [spotlight, setSpotlight] = useState<GeneratedEntry | null>(null);
  const [candidates, setCandidates] = useState<GeneratedEntry[]>([]);
  const [history, setHistory] = useState<GeneratedEntry[]>([]);
  const [favorites, setFavorites] = useState<SavedFavorite[]>([]);
  const [activeDrawer, setActiveDrawer] = useState<'none' | 'favorites' | 'history'>('none');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const selectedClass = useMemo(
    () => (classId !== 'any' ? getClassById(classId) : undefined),
    [classId]
  );

  // Load favorites from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(FAVORITES_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setFavorites(parsed);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistFavorites = useCallback((next: SavedFavorite[]) => {
    setFavorites(next);
    try {
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 1800);
  }, []);

  const rollAll = useCallback(
    (overrides?: {
      nextMode?: GeneratorMode;
      nextClassId?: string;
      nextAscId?: string;
      nextCulture?: CultureId;
      nextStyle?: NameStyle;
      nextFormat?: NameFormat;
      nextGender?: NameGender;
      nextLeaguePrefix?: string;
      nextSeed?: string;
      nextLocked?: LockedParts;
      keepParts?: NameParts;
    }) => {
      const opts = {
        mode: overrides?.nextMode ?? mode,
        classId: overrides?.nextClassId ?? classId,
        ascendancyId: overrides?.nextAscId ?? ascendancyId,
        culture: overrides?.nextCulture ?? culture,
        style: overrides?.nextStyle ?? style,
        format: overrides?.nextFormat ?? format,
        gender: overrides?.nextGender ?? gender,
        leaguePrefix: overrides?.nextLeaguePrefix ?? leaguePrefix,
        customSeed: overrides?.nextSeed ?? customSeed,
        locked: overrides?.nextLocked ?? locked,
        currentParts: overrides?.keepParts ?? spotlight?.parts,
      };

      const hero = generateOne(opts);
      const batch = generateBatch(opts, 12);

      setSpotlight(hero);
      setCandidates(batch);
      setHistory((prev) => {
        const deduped = prev.filter((item) => item.name !== hero.name);
        return [hero, ...deduped].slice(0, 36);
      });
    },
    [
      mode,
      classId,
      ascendancyId,
      culture,
      style,
      format,
      gender,
      leaguePrefix,
      customSeed,
      locked,
      spotlight?.parts,
    ]
  );

  // Initial generation on mount
  useEffect(() => {
    rollAll({
      nextLocked: { prefix: false, root: false, suffix: false },
      keepParts: { prefix: '', root: '', suffix: '' },
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Spacebar quick-roll shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') {
        return;
      }
      e.preventDefault();
      rollAll();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [rollAll]);

  const copyText = useCallback(
    async (text: string, id?: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopiedId(id ?? text);
        showToast(`Copied "${text}"`);
        window.setTimeout(() => {
          setCopiedId((prev) => (prev === (id ?? text) ? null : prev));
        }, 1400);
      } catch {
        showToast('Copy failed — select and copy manually');
      }
    },
    [showToast]
  );

  const isFavorited = useCallback(
    (name: string) => favorites.some((f) => f.name === name),
    [favorites]
  );

  const toggleFavorite = useCallback(
    (entry: { name: string; mode: GeneratorMode; subtitle?: string }) => {
      const exists = favorites.some((f) => f.name === entry.name);
      if (exists) {
        persistFavorites(favorites.filter((f) => f.name !== entry.name));
        showToast(`Removed "${entry.name}" from Favorites`);
      } else {
        const next: SavedFavorite[] = [
          {
            name: entry.name,
            mode: entry.mode,
            subtitle: entry.subtitle,
            savedAt: Date.now(),
          },
          ...favorites,
        ].slice(0, 100);
        persistFavorites(next);
        showToast(`Saved "${entry.name}" to Favorites`);
      }
    },
    [favorites, persistFavorites, showToast]
  );

  const handleModeChange = (nextMode: GeneratorMode) => {
    const resetLock: LockedParts = { prefix: false, root: false, suffix: false };
    setMode(nextMode);
    setLocked(resetLock);
    rollAll({
      nextMode,
      nextLocked: resetLock,
      keepParts: { prefix: '', root: '', suffix: '' },
    });
  };

  const handleClassChange = (nextClassId: string) => {
    setClassId(nextClassId);
    setAscendancyId('any');
    const resetLock: LockedParts = { prefix: false, root: false, suffix: false };
    setLocked(resetLock);
    rollAll({
      nextClassId,
      nextAscId: 'any',
      nextLocked: resetLock,
      keepParts: { prefix: '', root: '', suffix: '' },
    });
  };

  const handleAscendancyChange = (nextAscId: string) => {
    setAscendancyId(nextAscId);
    rollAll({ nextAscId });
  };

  const handleCultureChange = (nextCulture: CultureId) => {
    setCulture(nextCulture);
    rollAll({ nextCulture });
  };

  const handleStyleChange = (nextStyle: NameStyle) => {
    setStyle(nextStyle);
    rollAll({ nextStyle });
  };

  const handleFormatChange = (nextFormat: NameFormat) => {
    setFormat(nextFormat);
    rollAll({ nextFormat });
  };

  const handleGenderChange = (nextGender: NameGender) => {
    setGender(nextGender);
    rollAll({ nextGender });
  };

  const handleLeaguePrefixChange = (nextLeaguePrefix: string) => {
    setLeaguePrefix(nextLeaguePrefix);
    rollAll({ nextLeaguePrefix });
  };

  const toggleLock = (slot: keyof LockedParts) => {
    setLocked((prev) => ({ ...prev, [slot]: !prev[slot] }));
  };

  const promoteToSpotlight = (entry: GeneratedEntry) => {
    setSpotlight(entry);
    setLocked({ prefix: false, root: false, suffix: false });
    showToast(`Loaded "${entry.name}" into Forge Spotlight`);
  };

  const slotLabels = useMemo(() => {
    if (mode === 'guild') return { prefix: 'Adjective', root: 'Order', suffix: 'Domain' };
    if (mode === 'item') return { prefix: 'First', root: 'Second', suffix: 'Base' };
    if (mode === 'build') return { prefix: 'Mechanic', root: 'Role', suffix: 'Class' };
    return { prefix: 'Prefix', root: 'Root', suffix: 'Suffix' };
  }, [mode]);

  const spotlightColorClass = useMemo(() => {
    if (!spotlight) return 'text-gold-200';
    if (spotlight.mode === 'item') {
      return spotlight.tag === 'Unique' ? 'text-[#e07d34]' : 'text-[#f6e27f]';
    }
    return 'text-gold-200';
  }, [spotlight]);

  return (
    <div class="w-full space-y-6">
      {/* Mode Selector Bar */}
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div
          class="inline-flex flex-wrap gap-1.5 rounded-lg border border-gold-500/25 bg-obsidian-900/90 p-1.5"
          role="tablist"
          aria-label="Generator Mode"
        >
          {MODE_OPTIONS.map((opt) => {
            const active = mode === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleModeChange(opt.id)}
                class={`cursor-pointer rounded-md px-3.5 py-2 text-xs font-semibold tracking-wider uppercase transition sm:text-sm ${
                  active
                    ? 'bg-gold-500/25 text-gold-200 ring-1 ring-gold-400/50'
                    : 'text-[#a59985] hover:bg-obsidian-800 hover:text-gold-200'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {/* Favorites & History Toggles */}
        <div class="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === 'favorites' ? 'none' : 'favorites')
            }
            class={`cursor-pointer inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition ${
              activeDrawer === 'favorites'
                ? 'border-gold-400/60 bg-gold-500/20 text-gold-200'
                : 'border-gold-500/25 bg-obsidian-900 text-[#c2b59f] hover:border-gold-400/45 hover:text-gold-200'
            }`}
          >
            <span>★</span>
            <span>Favorites</span>
            <span class="rounded bg-obsidian-800 px-1.5 py-0.5 font-mono text-[11px] text-gold-300">
              {favorites.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() =>
              setActiveDrawer(activeDrawer === 'history' ? 'none' : 'history')
            }
            class={`cursor-pointer inline-flex items-center gap-1.5 rounded-md border px-3 py-2 text-xs font-medium transition ${
              activeDrawer === 'history'
                ? 'border-gold-400/60 bg-gold-500/20 text-gold-200'
                : 'border-gold-500/25 bg-obsidian-900 text-[#c2b59f] hover:border-gold-400/45 hover:text-gold-200'
            }`}
          >
            <span>↺</span>
            <span>History</span>
            <span class="rounded bg-obsidian-800 px-1.5 py-0.5 font-mono text-[11px] text-[#a59985]">
              {history.length}
            </span>
          </button>
        </div>
      </div>

      {/* Collapsible Favorites / History Drawer */}
      {activeDrawer !== 'none' && (
        <div class="poe-panel rounded-xl p-4 sm:p-5">
          <div class="mb-3 flex items-center justify-between gap-2">
            <h3 class="font-display text-sm font-semibold tracking-wider text-gold-300 uppercase">
              {activeDrawer === 'favorites'
                ? `Saved Favorites (${favorites.length})`
                : `Recent History (${history.length})`}
            </h3>
            <div class="flex items-center gap-2">
              {activeDrawer === 'favorites' && favorites.length > 0 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(
                        favorites.map((f) => f.name).join('\n'),
                        'copy-all-favs'
                      )
                    }
                    class="cursor-pointer rounded border border-gold-500/30 bg-obsidian-800 px-2.5 py-1 text-xs text-gold-200 hover:border-gold-400/60"
                  >
                    Copy All
                  </button>
                  <button
                    type="button"
                    onClick={() => persistFavorites([])}
                    class="cursor-pointer rounded border border-ember-500/40 bg-ember-600/15 px-2.5 py-1 text-xs text-[#e39b92] hover:bg-ember-600/30"
                  >
                    Clear
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={() => setActiveDrawer('none')}
                class="cursor-pointer rounded px-2 py-1 text-xs text-[#a59985] hover:text-gold-200"
              >
                Close ✕
              </button>
            </div>
          </div>

          {activeDrawer === 'favorites' ? (
            favorites.length === 0 ? (
              <p class="py-4 text-center text-sm text-[#8d816f]">
                No saved names yet. Click the ★ star on any name to keep it here across sessions.
              </p>
            ) : (
              <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {favorites.map((fav) => (
                  <div
                    key={fav.name}
                    class="flex items-center justify-between gap-2 rounded-lg border border-gold-500/20 bg-obsidian-950/75 px-3 py-2"
                  >
                    <div class="min-w-0">
                      <div class="truncate font-mono text-sm text-gold-200">
                        {fav.name}
                      </div>
                      {fav.subtitle && (
                        <div class="truncate text-[11px] text-[#8d816f]">
                          {fav.subtitle}
                        </div>
                      )}
                    </div>
                    <div class="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => copyText(fav.name, `fav-${fav.name}`)}
                        class="cursor-pointer rounded bg-obsidian-800 px-2 py-1 text-[11px] text-gold-300 hover:bg-obsidian-700"
                      >
                        {copiedId === `fav-${fav.name}` ? 'Copied' : 'Copy'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          persistFavorites(favorites.filter((f) => f.name !== fav.name))
                        }
                        aria-label={`Remove ${fav.name}`}
                        class="cursor-pointer rounded px-1.5 py-1 text-xs text-[#8d816f] hover:text-[#e39b92]"
                      >
                        ✕
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )
          ) : (
            <div class="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {history.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => copyText(item.name, `hist-${item.id}`)}
                  class="cursor-pointer flex items-center justify-between gap-2 rounded-lg border border-gold-500/15 bg-obsidian-950/70 px-3 py-2 text-left transition hover:border-gold-400/45"
                >
                  <span class="truncate font-mono text-sm text-[#dfd5c3]">
                    {item.name}
                  </span>
                  <span class="shrink-0 text-[11px] text-gold-400">
                    {copiedId === `hist-${item.id}` ? 'Copied!' : 'Copy'}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Hero Spotlight Nameplate */}
      <section class="poe-panel-ornate rounded-xl px-5 py-7 sm:px-8 sm:py-9">
        {/* Corner Accent Marks */}
        <div class="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t border-l border-gold-400/60" />
        <div class="pointer-events-none absolute top-2 right-2 h-3 w-3 border-t border-r border-gold-400/60" />
        <div class="pointer-events-none absolute bottom-2 left-2 h-3 w-3 border-b border-l border-gold-400/60" />
        <div class="pointer-events-none absolute right-2 bottom-2 h-3 w-3 border-r border-b border-gold-400/60" />

        <div class="flex flex-col items-center text-center">
          <div class="mb-2 flex flex-wrap items-center justify-center gap-2 text-xs tracking-widest text-gold-400/90 uppercase">
            <span>{spotlight?.subtitle ?? 'Path of Exile 2 Forge'}</span>
            {spotlight?.mode === 'character' && (
              <>
                <span class="text-gold-600">•</span>
                <span
                  class={`rounded-full px-2 py-0.5 font-mono text-[11px] tracking-normal normal-case ${
                    spotlight.valid
                      ? 'bg-emerald-950/80 text-emerald-300 ring-1 ring-emerald-500/30'
                      : 'bg-red-950/80 text-red-300 ring-1 ring-red-500/30'
                  }`}
                >
                  {spotlight.length}/24 chars ·{' '}
                  {spotlight.valid ? 'PoE 2 Valid' : spotlight.validationMessage}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={() => spotlight && copyText(spotlight.name, 'hero')}
            title="Click to copy"
            class={`cursor-pointer my-2 max-w-full break-all font-display text-3xl font-bold tracking-wide transition hover:brightness-115 sm:text-5xl ${spotlightColorClass}`}
          >
            {spotlight?.name ?? 'Forging...'}
          </button>

          {/* Lockable Parts Row */}
          {spotlight && (
            <div class="mt-4 flex flex-wrap items-center justify-center gap-2">
              {(['prefix', 'root', 'suffix'] as const).map((slot) => {
                const value = spotlight.parts[slot];
                if (!value && !locked[slot]) return null;
                const isLocked = locked[slot];
                return (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => toggleLock(slot)}
                    class={`cursor-pointer inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs transition ${
                      isLocked
                        ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                        : 'border-gold-500/20 bg-obsidian-900/90 text-[#b7aa94] hover:border-gold-400/45 hover:text-gold-200'
                    }`}
                    title={
                      isLocked
                        ? `Unlock ${slotLabels[slot]}`
                        : `Lock "${value}" while re-rolling other parts`
                    }
                  >
                    <span class="text-[10px] tracking-wider text-gold-400/80 uppercase">
                      {slotLabels[slot]}:
                    </span>
                    <span class="font-mono font-medium">{value || '—'}</span>
                    <span aria-hidden="true">{isLocked ? '🔒' : '🔓'}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Primary Actions */}
          <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => rollAll()}
              class="poe-btn-gold cursor-pointer inline-flex items-center gap-2 rounded-lg px-6 py-2.5 font-display text-sm font-bold tracking-wider uppercase sm:text-base"
            >
              <span>Forge Names</span>
              <kbd class="hidden rounded bg-black/25 px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-normal text-[#1d150a] sm:inline-block">
                Space
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => spotlight && copyText(spotlight.name, 'hero')}
              class="cursor-pointer inline-flex items-center gap-1.5 rounded-lg border border-gold-400/40 bg-obsidian-850 px-4 py-2.5 text-sm font-medium text-gold-200 transition hover:border-gold-300/70 hover:bg-obsidian-800"
            >
              <span>{copiedId === 'hero' ? '✓ Copied' : 'Copy Name'}</span>
            </button>

            {spotlight && (
              <button
                type="button"
                onClick={() => toggleFavorite(spotlight)}
                class={`cursor-pointer inline-flex items-center gap-1.5 rounded-lg border px-4 py-2.5 text-sm font-medium transition ${
                  isFavorited(spotlight.name)
                    ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                    : 'border-gold-500/25 bg-obsidian-900 text-[#c7baa3] hover:border-gold-400/50 hover:text-gold-200'
                }`}
              >
                <span>{isFavorited(spotlight.name) ? '★ Saved' : '☆ Favorite'}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filters & Customization Controls */}
      <section class="poe-panel rounded-xl p-4 sm:p-6">
        <div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {/* Class Selector */}
          <label class="flex flex-col gap-1.5">
            <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
              PoE 2 Class
            </span>
            <select
              value={classId}
              onChange={(e) => handleClassChange((e.target as HTMLSelectElement).value)}
              class="rounded-lg border border-gold-500/25 bg-obsidian-950 px-3 py-2 text-sm text-[#ebe3d4] focus:border-gold-400 focus:outline-none"
            >
              <option value="any">All Classes (Random)</option>
              <optgroup label="Playable Now">
                {POE2_CLASSES.filter((c) => c.status === 'playable').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.attributes.join('/')})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Upcoming Classes">
                {POE2_CLASSES.filter((c) => c.status === 'upcoming').map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name} ({c.attributes.join('/')})
                  </option>
                ))}
              </optgroup>
            </select>
          </label>

          {/* Ascendancy Selector */}
          <label class="flex flex-col gap-1.5">
            <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
              Ascendancy
            </span>
            <select
              value={ascendancyId}
              disabled={!selectedClass}
              onChange={(e) =>
                handleAscendancyChange((e.target as HTMLSelectElement).value)
              }
              class="rounded-lg border border-gold-500/25 bg-obsidian-950 px-3 py-2 text-sm text-[#ebe3d4] focus:border-gold-400 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
            >
              <option value="any">
                {selectedClass
                  ? `Any ${selectedClass.name} Ascendancy`
                  : 'Select a Class First'}
              </option>
              {selectedClass?.ascendancies.map((asc) => (
                <option key={asc.id} value={asc.id}>
                  {asc.name}
                </option>
              ))}
            </select>
          </label>

          {/* Culture / Faction Selector */}
          <label class="flex flex-col gap-1.5">
            <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
              Wraeclast Culture
            </span>
            <select
              value={culture}
              onChange={(e) =>
                handleCultureChange((e.target as HTMLSelectElement).value as CultureId)
              }
              class="rounded-lg border border-gold-500/25 bg-obsidian-950 px-3 py-2 text-sm text-[#ebe3d4] focus:border-gold-400 focus:outline-none"
            >
              <option value="any">Any Culture (Class Lore)</option>
              {Object.values(CULTURES).map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} — {c.region.split('&')[0].trim()}
                </option>
              ))}
            </select>
          </label>

          {/* Style Selector */}
          <label class="flex flex-col gap-1.5">
            <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
              Naming Style
            </span>
            <select
              value={style}
              onChange={(e) =>
                handleStyleChange((e.target as HTMLSelectElement).value as NameStyle)
              }
              class="rounded-lg border border-gold-500/25 bg-obsidian-950 px-3 py-2 text-sm text-[#ebe3d4] focus:border-gold-400 focus:outline-none"
            >
              {STYLE_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Second Row: Format, Gender, League Prefix, Custom Seed */}
        <div
          class={`mt-4 grid gap-4 border-t border-gold-500/15 pt-4 ${
            mode === 'character' ? 'sm:grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-3'
          }`}
        >
          {mode === 'character' && (
            <>
              <div class="flex flex-col gap-1.5">
                <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
                  Name Format
                </span>
                <div class="grid grid-cols-3 gap-1.5">
                  {FORMAT_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleFormatChange(opt.id)}
                      class={`cursor-pointer rounded-md border px-2 py-1.5 text-xs font-medium transition ${
                        format === opt.id
                          ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                          : 'border-gold-500/20 bg-obsidian-950 text-[#a59985] hover:border-gold-400/40 hover:text-gold-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div class="flex flex-col gap-1.5">
                <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
                  Gender Style
                </span>
                <div class="grid grid-cols-3 gap-1.5">
                  {GENDER_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleGenderChange(opt.id)}
                      class={`cursor-pointer rounded-md border px-2 py-1.5 text-xs font-medium transition ${
                        gender === opt.id
                          ? 'border-gold-400/70 bg-gold-500/20 text-gold-200'
                          : 'border-gold-500/20 bg-obsidian-950 text-[#a59985] hover:border-gold-400/40 hover:text-gold-200'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <label class="flex flex-col gap-1.5">
                <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
                  League / Mode Prefix
                </span>
                <select
                  value={leaguePrefix}
                  onChange={(e) =>
                    handleLeaguePrefixChange((e.target as HTMLSelectElement).value)
                  }
                  class="rounded-lg border border-gold-500/25 bg-obsidian-950 px-3 py-1.5 text-sm text-[#ebe3d4] focus:border-gold-400 focus:outline-none"
                >
                  {LEAGUE_PREFIXES.map((p) => (
                    <option key={p.id} value={p.value}>
                      {p.label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}

          <label class={`flex flex-col gap-1.5 ${mode !== 'character' ? 'sm:col-span-3' : ''}`}>
            <span class="text-xs font-semibold tracking-wider text-gold-300/90 uppercase">
              Custom Word / Clan Tag (Optional)
            </span>
            <input
              type="text"
              maxLength={12}
              value={customSeed}
              placeholder="e.g. Frost, Kael, Ash..."
              onInput={(e) => {
                const val = (e.target as HTMLInputElement).value.replace(/[^A-Za-z]/g, '');
                setCustomSeed(val);
              }}
              onKeyDown={(e) => {
                if (e.key === 'Enter') rollAll({ nextSeed: customSeed });
              }}
              class="rounded-lg border border-gold-500/25 bg-obsidian-950 px-3 py-1.5 text-sm text-[#ebe3d4] placeholder-[#6f6454] focus:border-gold-400 focus:outline-none"
            />
          </label>
        </div>
      </section>

      {/* 12-Name Candidate Pool */}
      <section>
        <div class="mb-3 flex items-center justify-between">
          <h2 class="font-display text-base font-semibold tracking-wider text-gold-300 uppercase">
            Candidate Pool — Click Any Name to Copy
          </h2>
          <span class="text-xs text-[#8d816f]">
            Click <strong class="text-gold-300">Refine</strong> to load into Spotlight & lock parts
          </span>
        </div>

        <div class="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {candidates.map((entry) => {
            const copied = copiedId === entry.id;
            const fav = isFavorited(entry.name);
            const nameColor =
              entry.mode === 'item'
                ? entry.tag === 'Unique'
                  ? 'text-[#e07d34]'
                  : 'text-[#f6e27f]'
                : 'text-[#f0e6d2]';

            return (
              <div
                key={entry.id}
                class="group poe-panel flex flex-col justify-between rounded-lg p-3.5 transition hover:border-gold-400/55"
              >
                <button
                  type="button"
                  onClick={() => copyText(entry.name, entry.id)}
                  class="cursor-pointer w-full text-left"
                >
                  <div class="flex items-start justify-between gap-2">
                    <span
                      class={`break-all font-mono text-base font-semibold transition group-hover:text-gold-200 ${nameColor}`}
                    >
                      {entry.name}
                    </span>
                    <span
                      class={`shrink-0 rounded px-1.5 py-0.5 text-[10px] font-semibold uppercase ${
                        copied
                          ? 'bg-emerald-900/70 text-emerald-200'
                          : 'bg-obsidian-800 text-gold-400/90 group-hover:bg-gold-500/20 group-hover:text-gold-200'
                      }`}
                    >
                      {copied ? 'Copied!' : 'Copy'}
                    </span>
                  </div>
                  <div class="mt-1 flex items-center justify-between text-[11px] text-[#8d816f]">
                    <span class="truncate">{entry.subtitle}</span>
                    {entry.mode === 'character' && (
                      <span class="ml-2 shrink-0 font-mono text-[10px] text-[#7c705f]">
                        {entry.length}/24
                      </span>
                    )}
                  </div>
                </button>

                <div class="mt-3 flex items-center justify-end gap-2 border-t border-gold-500/10 pt-2">
                  <button
                    type="button"
                    onClick={() => promoteToSpotlight(entry)}
                    class="cursor-pointer rounded px-2 py-0.5 text-[11px] text-[#a59985] transition hover:bg-obsidian-800 hover:text-gold-200"
                  >
                    Refine
                  </button>
                  <button
                    type="button"
                    onClick={() => toggleFavorite(entry)}
                    class={`cursor-pointer rounded px-2 py-0.5 text-[11px] transition ${
                      fav
                        ? 'bg-gold-500/20 text-gold-200'
                        : 'text-[#a59985] hover:bg-obsidian-800 hover:text-gold-200'
                    }`}
                  >
                    {fav ? '★ Saved' : '☆ Save'}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Subtle Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          class="fixed right-4 bottom-4 z-50 rounded-lg border border-gold-400/60 bg-obsidian-900/95 px-4 py-2.5 text-sm font-medium text-gold-200 shadow-2xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}
