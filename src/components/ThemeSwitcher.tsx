import {useEffect, useRef, useState} from 'react';
import {Check, Moon, Palette, ScrollText, Sun} from 'lucide-react';
import {AppTheme} from '../types';

interface ThemeOption {
  id: AppTheme;
  label: string;
  description: string;
  icon: typeof Sun;
  swatches: [string, string, string];
}

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'civic',
    label: 'Editorial Ivory',
    description: 'Warm ivory, deep navy, and gold',
    icon: Sun,
    swatches: ['#F5F4F0', '#142A43', '#B79551'],
  },
  {
    id: 'paper',
    label: 'Warm Paper',
    description: 'Soft linen exam sheet',
    icon: ScrollText,
    swatches: ['#F1ECE1', '#1A2736', '#A6823E'],
  },
  {
    id: 'dark',
    label: 'Dark Study',
    description: 'Low-glare midnight navy',
    icon: Moon,
    swatches: ['#0D1623', '#142133', '#DFB962'],
  },
];

interface ThemeSwitcherProps {
  theme: AppTheme;
  onChange: (theme: AppTheme) => void;
  variant: 'menu' | 'segmented';
}

export function ThemeSwitcher({theme, onChange, variant}: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open || variant !== 'menu') return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('mousedown', handlePointerDown);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('mousedown', handlePointerDown);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, variant]);

  if (variant === 'segmented') {
    return (
      <div
        role="radiogroup"
        aria-label="Theme selection"
        className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-line bg-surface-muted p-1"
      >
        {THEME_OPTIONS.map((opt) => {
          const active = theme === opt.id;
          const Icon = opt.icon;
          return (
            <button
              key={opt.id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.id)}
              className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                active
                  ? 'bg-surface text-navy shadow-xs ring-1 ring-line'
                  : 'text-ink-muted hover:text-navy'
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{opt.label}</span>
            </button>
          );
        })}
      </div>
    );
  }

  const current = THEME_OPTIONS.find((opt) => opt.id === theme) ?? THEME_OPTIONS[0];
  const CurrentIcon = current.icon;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Change theme (current: ${current.label})`}
        title={`Theme: ${current.label}`}
        className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line bg-surface text-navy transition-colors hover:border-line-strong hover:bg-surface-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
      >
        <CurrentIcon className="h-4 w-4" aria-hidden="true" />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Choose theme"
          className="absolute right-0 mt-2 w-60 rounded-lg border border-line bg-surface p-1.5 shadow-lg z-40"
        >
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold text-ink-muted">
            <Palette className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Appearance</span>
          </div>

          <div className="mt-0.5 space-y-0.5">
            {THEME_OPTIONS.map((opt) => {
              const active = theme === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  onClick={() => {
                    onChange(opt.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between gap-3 rounded-md px-2.5 py-2 text-left transition-colors ${
                    active ? 'bg-surface-muted text-navy' : 'text-ink hover:bg-canvas'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span
                      aria-hidden="true"
                      className="flex h-5 w-7 shrink-0 overflow-hidden rounded border border-line-strong"
                    >
                      <span className="h-full w-1/2" style={{backgroundColor: opt.swatches[0]}} />
                      <span className="h-full w-1/4" style={{backgroundColor: opt.swatches[1]}} />
                      <span className="h-full w-1/4" style={{backgroundColor: opt.swatches[2]}} />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-navy truncate">{opt.label}</p>
                      <p className="text-[11px] text-ink-muted truncate">{opt.description}</p>
                    </div>
                  </div>
                  {active && <Check className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
