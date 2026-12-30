import {useState} from 'react';
import {ArrowRight, BookOpen, Lock, Menu, X} from 'lucide-react';
import {AppTheme, AppView} from '../types';
import {ThemeSwitcher} from './ThemeSwitcher';

type HeaderNavTarget = 'overview' | 'practice' | 'mock-setup' | 'tips' | 'progress' | 'history';

interface HeaderProps {
  activeView: AppView;
  sessionMode: 'practice' | 'mock' | null;
  theme: AppTheme;
  onThemeChange: (theme: AppTheme) => void;
  onNavigate: (target: HeaderNavTarget) => void;
}

const NAV_ITEMS: {id: HeaderNavTarget; label: string}[] = [
  {id: 'overview', label: 'Overview'},
  {id: 'practice', label: 'Practice'},
  {id: 'mock-setup', label: 'Mock Exam'},
  {id: 'tips', label: 'Tips'},
  {id: 'progress', label: 'Progress'},
  {id: 'history', label: 'History'},
];

export function Header({
  activeView,
  sessionMode,
  theme,
  onThemeChange,
  onNavigate,
}: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const isMockExamActive = activeView === 'session' && sessionMode === 'mock';

  const isNavActive = (id: HeaderNavTarget) => {
    if (id === 'overview') return activeView === 'overview';
    if (id === 'practice') return activeView === 'session' && sessionMode === 'practice';
    if (id === 'mock-setup') {
      return activeView === 'mock-setup' || (activeView === 'session' && sessionMode === 'mock');
    }
    if (id === 'tips') return activeView === 'tips';
    if (id === 'progress') return activeView === 'progress';
    return activeView === 'history' || activeView === 'results';
  };

  const handleSelect = (id: HeaderNavTarget) => {
    if (id === 'tips' && isMockExamActive) return;
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:gap-8 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="group inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-md bg-gold-soft text-gold-text ring-1 ring-gold/30 transition-colors group-hover:bg-gold/15"
          >
            <BookOpen className="h-4 w-4" strokeWidth={2.2} />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-navy transition-opacity group-hover:opacity-85 sm:text-xl">
            Lingkod Reviewer
          </span>
        </button>

        <nav aria-label="Primary" className="hidden items-center gap-5 md:flex lg:gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            const locked = item.id === 'tips' && isMockExamActive;
            return (
              <button
                key={item.id}
                type="button"
                disabled={locked}
                aria-disabled={locked || undefined}
                title={locked ? 'Unavailable during a Timed Mock Exam' : undefined}
                onClick={() => handleSelect(item.id)}
                className={`relative flex h-16 items-center gap-1.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-navy ${
                  locked
                    ? 'cursor-not-allowed text-ink-muted/50'
                    : active
                      ? 'font-semibold text-navy'
                      : 'text-ink-muted hover:text-navy'
                }`}
              >
                {item.label}
                {locked && <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                {active && !locked && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 rounded-t-full bg-gold"
                  />
                )}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <ThemeSwitcher theme={theme} onChange={onThemeChange} variant="menu" />

          <button
            type="button"
            onClick={() => handleSelect('mock-setup')}
            className="hidden sm:inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-action px-4 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <span>Start Exam</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-surface text-navy transition-colors hover:bg-surface-muted md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-line bg-surface md:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-6xl flex-col px-4 py-3 sm:px-6">
            {NAV_ITEMS.map((item) => {
              const active = isNavActive(item.id);
              const locked = item.id === 'tips' && isMockExamActive;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={locked}
                  aria-disabled={locked || undefined}
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-line/70 py-2 text-left text-sm font-medium last:border-b-0 ${
                    locked
                      ? 'cursor-not-allowed text-ink-muted/50'
                      : active
                        ? 'font-semibold text-navy'
                        : 'text-ink-muted'
                  }`}
                >
                  <span className="inline-flex items-center gap-1.5">
                    {item.label}
                    {locked && <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                  </span>
                  {locked ? (
                    <span className="text-xs font-medium text-ink-muted/70">Locked in exam</span>
                  ) : (
                    active && <span className="text-xs font-semibold text-gold-text">Active</span>
                  )}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('mock-setup')}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-lg bg-action px-4 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover"
            >
              <span>Start Exam</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
