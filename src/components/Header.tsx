import {useState} from 'react';
import {Menu, X} from 'lucide-react';
import {AppTheme, AppView} from '../types';
import {ThemeSwitcher} from './ThemeSwitcher';

type HeaderNavTarget = 'overview' | 'practice' | 'mock-setup' | 'progress' | 'history';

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

  const isNavActive = (id: HeaderNavTarget) => {
    if (id === 'overview') return activeView === 'overview';
    if (id === 'practice') return activeView === 'session' && sessionMode === 'practice';
    if (id === 'mock-setup') {
      return activeView === 'mock-setup' || (activeView === 'session' && sessionMode === 'mock');
    }
    if (id === 'progress') return activeView === 'progress';
    return activeView === 'history' || activeView === 'results';
  };

  const handleSelect = (id: HeaderNavTarget) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleSelect('overview')}
          className="font-display text-xl font-semibold tracking-tight text-navy transition-opacity hover:opacity-80 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-navy"
        >
          Lingkod Reviewer
        </button>

        <nav aria-label="Primary" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item.id)}
                className={`relative flex h-16 items-center text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-navy ${
                  active ? 'text-navy' : 'text-ink-muted hover:text-navy'
                }`}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-0.5 bg-gold"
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
            className="hidden sm:inline-flex items-center justify-center rounded-md bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Start Exam
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-line text-navy transition-colors hover:bg-surface-muted md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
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
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-line/70 py-2 text-left text-sm font-medium last:border-b-0 ${
                    active ? 'text-navy' : 'text-ink-muted'
                  }`}
                >
                  <span>{item.label}</span>
                  {active && <span className="text-xs font-medium text-gold">Active</span>}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('mock-setup')}
              className="mt-3 inline-flex min-h-[44px] w-full items-center justify-center rounded-md bg-action px-4 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover"
            >
              Start Exam
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
