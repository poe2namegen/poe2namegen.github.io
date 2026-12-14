import { useState } from 'preact/hooks';
import { validatePoe2CharacterName } from '../lib/generator';

interface RuleCheck {
  label: string;
  passed: boolean;
}

function evaluateRules(name: string): RuleCheck[] {
  const trimmed = name;
  return [
    {
      label: 'Length is 3 to 24 characters',
      passed: trimmed.length >= 3 && trimmed.length <= 24,
    },
    {
      label: 'Only ASCII letters (A–Z) and underscores (_)',
      passed: trimmed.length > 0 && /^[A-Za-z_]+$/.test(trimmed),
    },
    {
      label: 'No spaces, numbers, or special symbols',
      passed: trimmed.length > 0 && !/[\s0-9\-!@#$%^&*()+=[\]{};:'",.<>?/\\|`~]/.test(trimmed),
    },
    {
      label: 'No leading, trailing, or double underscores',
      passed: trimmed.length > 0 && !/^_|_$/.test(trimmed) && !/__/.test(trimmed),
    },
  ];
}

function suggestCleanName(raw: string): string {
  const cleaned = raw
    .trim()
    .replace(/\s+/g, '_')
    .replace(/[^A-Za-z_]/g, '')
    .replace(/_+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 24);
  return cleaned;
}

export default function NameChecker() {
  const [input, setInput] = useState('Kaom_Bloodbound');
  const [copied, setCopied] = useState(false);

  const validation = validatePoe2CharacterName(input);
  const rules = evaluateRules(input);
  const suggestion = !validation.valid ? suggestCleanName(input) : '';
  const suggestionValid = suggestion ? validatePoe2CharacterName(suggestion).valid : false;

  const handleCopy = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API may be unavailable in restricted contexts.
    }
  };

  return (
    <section class="poe-panel rounded-2xl p-5 sm:p-6" aria-labelledby="poe2-name-checker-heading">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 id="poe2-name-checker-heading" class="font-display text-xl font-bold text-gold-200 sm:text-2xl">
            PoE 2 Name Checker
          </h2>
          <p class="mt-1 text-xs text-[#a59985] sm:text-sm">
            Test any character name against Path of Exile 2 naming rules before launch.
          </p>
        </div>
        <span
          class={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${
            input.length === 0
              ? 'bg-obsidian-900 text-[#8d816f] ring-1 ring-gold-500/20'
              : validation.valid
                ? 'bg-emerald-950/70 text-emerald-300 ring-1 ring-emerald-500/40'
                : 'bg-red-950/70 text-red-300 ring-1 ring-red-500/40'
          }`}
        >
          {input.length === 0
            ? 'Enter a name'
            : validation.valid
              ? `Valid (${validation.length}/24)`
              : validation.message}
        </span>
      </div>

      <div class="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={input}
          onInput={(e) => setInput((e.target as HTMLInputElement).value)}
          placeholder="Type or paste a PoE 2 character name..."
          aria-label="PoE 2 character name to check"
          class="flex-1 rounded-xl border border-gold-500/30 bg-obsidian-950 px-4 py-3 font-mono text-sm text-gold-100 placeholder-[#6d6253] focus:border-gold-400 focus:outline-none"
        />
        {input.length > 0 && validation.valid && (
          <button
            type="button"
            onClick={() => handleCopy(input)}
            class="rounded-xl border border-gold-400/50 bg-gold-500/15 px-4 py-2.5 text-xs font-semibold tracking-wider text-gold-200 uppercase transition hover:bg-gold-500/25"
          >
            {copied ? 'Copied!' : 'Copy Name'}
          </button>
        )}
      </div>

      <ul class="mt-4 grid gap-2 sm:grid-cols-2">
        {rules.map((rule) => (
          <li
            key={rule.label}
            class={`flex items-center gap-2 rounded-lg border px-3 py-2 text-xs ${
              input.length === 0
                ? 'border-gold-500/15 bg-obsidian-950/60 text-[#8d816f]'
                : rule.passed
                  ? 'border-emerald-500/25 bg-emerald-950/25 text-emerald-200'
                  : 'border-red-500/25 bg-red-950/25 text-red-200'
            }`}
          >
            <span class="font-mono font-bold">
              {input.length === 0 ? '•' : rule.passed ? '✓' : '✕'}
            </span>
            <span>{rule.label}</span>
          </li>
        ))}
      </ul>

      {input.length > 0 && !validation.valid && suggestionValid && (
        <div class="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold-500/25 bg-obsidian-950/90 px-4 py-3">
          <div class="text-xs text-[#c7baa3]">
            <span class="text-[#8d816f]">Rule-compliant suggestion: </span>
            <button
              type="button"
              onClick={() => setInput(suggestion)}
              class="font-mono font-semibold text-gold-300 underline decoration-gold-500/40 underline-offset-2 hover:text-gold-200"
            >
              {suggestion}
            </button>
          </div>
          <button
            type="button"
            onClick={() => setInput(suggestion)}
            class="rounded-lg bg-gold-500/15 px-3 py-1.5 text-xs font-semibold text-gold-200 ring-1 ring-gold-400/35 transition hover:bg-gold-500/25"
          >
            Apply Fix
          </button>
        </div>
      )}
    </section>
  );
}
