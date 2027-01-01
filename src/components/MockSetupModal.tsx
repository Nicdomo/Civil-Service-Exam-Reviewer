import {useEffect, useState} from 'react';
import {Clock, Play, X} from 'lucide-react';
import {LEVEL_LABELS} from '../data/questions';
import {ExamLevel} from '../types';
import {EXAM_BLUEPRINTS} from '../utils/blueprint';

export const OFFICIAL_MOCK_DURATION_MINUTES = 180;

interface MockSetupModalProps {
  initialLevel: ExamLevel;
  onClose: () => void;
  onStart: (level: ExamLevel, durationMinutes: number) => void;
}

export function MockSetupModal({
  initialLevel,
  onClose,
  onStart,
}: MockSetupModalProps) {
  const [selectedLevel, setSelectedLevel] = useState<ExamLevel>(initialLevel);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const blueprint = EXAM_BLUEPRINTS[selectedLevel];
  const subjectEntries = Object.entries(blueprint.subjectQuotas);

  const handleStart = () => {
    onStart(selectedLevel, OFFICIAL_MOCK_DURATION_MINUTES);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mock-setup-title"
      onClick={onClose}
    >
      <div
        className="flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Pinned Header */}
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-line px-5 py-4 sm:px-6 sm:py-5">
          <div>
            <h2
              id="mock-setup-title"
              className="font-display text-2xl font-semibold leading-tight text-navy"
            >
              Mock Exam Setup
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
              Choose your exam level to begin a full-length timed simulation.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close mock exam setup"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
          {/* Exam Level Toggle */}
          <div>
            <p className="text-xs font-semibold text-navy">Exam Level</p>
            <div
              role="radiogroup"
              aria-label="Mock exam level"
              className="mt-2.5 grid grid-cols-2 gap-1 rounded-lg border border-line bg-surface-muted p-1"
            >
              {(['pro', 'subpro'] as ExamLevel[]).map((item) => {
                const active = selectedLevel === item;
                return (
                  <button
                    key={item}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setSelectedLevel(item)}
                    className={`min-h-[40px] rounded-md px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:text-sm ${
                      active
                        ? 'bg-action text-action-fg shadow-xs'
                        : 'text-ink-muted hover:text-navy'
                    }`}
                  >
                    {LEVEL_LABELS[item]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Exam Subjects & Item Distribution */}
          <div>
            <p className="text-xs font-semibold text-navy">Subjects &amp; Items</p>
            <div className="mt-2.5 overflow-hidden rounded-lg border border-line bg-canvas/45">
              <ul className="divide-y divide-line/70">
                {subjectEntries.map(([subject, quota]) => (
                  <li
                    key={`${selectedLevel}-${subject}`}
                    className="flex items-center justify-between gap-4 px-4 py-3"
                  >
                    <span className="text-sm font-medium text-navy">{subject}</span>
                    <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-ink-muted sm:text-sm">
                      {quota} items
                    </span>
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between gap-4 border-t border-line bg-surface-muted/60 px-4 py-3">
                <span className="text-sm font-semibold text-navy">Total</span>
                <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-navy sm:text-sm">
                  {blueprint.totalItems} items
                </span>
              </div>
            </div>
          </div>

          {/* Official Timer Duration */}
          <div>
            <p className="text-xs font-semibold text-navy">Timer Duration</p>
            <div className="mt-2.5 flex items-center justify-between gap-4 rounded-lg border border-line bg-canvas/45 px-4 py-3.5">
              <div className="flex items-center gap-2.5">
                <Clock className="h-4 w-4 shrink-0 text-gold-text" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-navy">3 hours</p>
                  <p className="text-xs text-ink-muted">Official Civil Service Exam duration</p>
                </div>
              </div>
              <span className="shrink-0 font-mono text-xs font-semibold tabular-nums text-ink-muted sm:text-sm">
                180 min
              </span>
            </div>
          </div>
        </div>

        {/* Pinned Footer */}
        <div className="flex shrink-0 items-center justify-end gap-2.5 border-t border-line bg-canvas/50 px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-line-strong bg-surface px-4 py-2 text-xs font-semibold text-navy transition-colors hover:bg-surface-muted whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleStart}
            className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-action px-5 py-2 text-xs font-semibold text-action-fg transition-colors hover:bg-action-hover whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Begin Mock Exam</span>
          </button>
        </div>
      </div>
    </div>
  );
}
