import {FormEvent, useState} from 'react';
import {AlertCircle, ArrowLeft, Clock, Play} from 'lucide-react';
import {
  getSubjectsForLevel,
  LEVEL_LABELS,
} from '../data/questions';
import {ExamLevel} from '../types';
import {
  getBlueprintPassingItems,
  getBlueprintSummaryText,
  getBlueprintTotal,
} from '../utils/blueprint';

interface MockSetupViewProps {
  level: ExamLevel;
  defaultDurationMinutes: number;
  onLevelChange: (level: ExamLevel) => void;
  onStartMock: (durationMinutes: number) => void;
  onCancel: () => void;
}

const DURATION_PRESETS = [3, 5, 10, 15];

export function MockSetupView({
  level,
  defaultDurationMinutes,
  onLevelChange,
  onStartMock,
  onCancel,
}: MockSetupViewProps) {
  const [selectedMinutes, setSelectedMinutes] = useState<number>(defaultDurationMinutes);
  const [customInput, setCustomInput] = useState<string>(String(defaultDurationMinutes));
  const [error, setError] = useState<string | null>(null);

  const totalItems = getBlueprintTotal(level);
  const passingItems = getBlueprintPassingItems(level);
  const subjects = getSubjectsForLevel(level);

  const handlePresetClick = (minutes: number) => {
    setSelectedMinutes(minutes);
    setCustomInput(String(minutes));
    setError(null);
  };

  const handleCustomChange = (value: string) => {
    setCustomInput(value);
    const trimmed = value.trim();
    if (!trimmed) {
      setError('Enter a duration between 1 and 180 minutes.');
      return;
    }
    const parsed = Number(trimmed);
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 180) {
      setError('Please enter a whole number from 1 to 180 minutes.');
      return;
    }
    setSelectedMinutes(parsed);
    setError(null);
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const parsed = Number(customInput.trim());
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 180) {
      setError('Please enter a whole number from 1 to 180 minutes.');
      return;
    }
    onStartMock(parsed);
  };

  const secondsPerItem = Math.round((selectedMinutes * 60) / Math.max(1, totalItems));
  const paceLabel =
    secondsPerItem >= 60
      ? `${(secondsPerItem / 60).toFixed(1).replace(/\.0$/, '')} min / item`
      : `${secondsPerItem} sec / item`;

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <button
        type="button"
        onClick={onCancel}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted transition-colors hover:text-navy"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        Back to overview
      </button>

      <div className="mt-6">
        <div className="flex items-center gap-2.5">
          <span className="h-0.5 w-6 rounded-full bg-gold" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
            Timed Mock Examination
          </p>
        </div>
        <h1 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-navy sm:text-4xl">
          Configure your exam session
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted">
          Choose your exam level and countdown duration. Once started, answers are withheld from
          grading until submission or timer expiration.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="mt-8 rounded-xl border border-line bg-surface p-6 shadow-[0_1px_2px_rgba(20,42,67,0.03)] sm:p-8"
      >
        {/* Level */}
        <div>
          <label className="block text-sm font-semibold text-navy">Exam Level</label>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {(['pro', 'subpro'] as ExamLevel[]).map((item) => {
              const active = level === item;
              const count = getBlueprintTotal(item);
              const subjectNames = getBlueprintSummaryText(item);

              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => onLevelChange(item)}
                  aria-pressed={active}
                  className={`flex flex-col items-start rounded-md border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    active
                      ? 'border-navy bg-navy-soft/70'
                      : 'border-line bg-surface hover:border-line-strong'
                  }`}
                >
                  <div className="flex w-full items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-navy">{LEVEL_LABELS[item]}</span>
                    <span className="font-mono text-xs tabular-nums text-ink-muted">
                      {count} items
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">{subjectNames}</p>
                </button>
              );
            })}
          </div>
        </div>

        <hr className="my-7 border-line" />

        {/* Duration Picker */}
        <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <label htmlFor="mock-duration-input" className="text-sm font-semibold text-navy">
              Timer Duration
            </label>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-ink-muted">
              <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              Pace: {paceLabel}
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
            {DURATION_PRESETS.map((minutes) => {
              const active = Number(customInput) === minutes && !error;
              return (
                <button
                  key={minutes}
                  type="button"
                  onClick={() => handlePresetClick(minutes)}
                  className={`min-h-[42px] rounded-md border px-3 py-2 font-mono text-sm font-medium tabular-nums transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy ${
                    active
                      ? 'border-action bg-action text-action-fg'
                      : 'border-line bg-surface text-navy hover:border-line-strong hover:bg-canvas'
                  }`}
                >
                  {minutes} min
                  {minutes === 5 && (
                    <span
                      className={`ml-1.5 font-sans text-[11px] font-normal ${
                        active ? 'text-action-fg/80' : 'text-ink-muted'
                      }`}
                    >
                      (std)
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="mock-duration-input" className="text-sm font-semibold text-navy">
                Custom Duration (minutes)
              </label>
            </div>
            <div className="flex items-center gap-2">
              <input
                id="mock-duration-input"
                type="number"
                inputMode="numeric"
                min={1}
                max={180}
                step={1}
                value={customInput}
                onChange={(e) => handleCustomChange(e.target.value)}
                aria-invalid={error !== null}
                className="w-24 rounded-md border border-line-strong bg-surface px-3 py-2 font-mono text-sm tabular-nums text-navy focus:border-navy focus:outline-2 focus:outline-offset-0 focus:outline-navy/20"
              />
            </div>
          </div>

          {error && (
            <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-fail" role="alert">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              {error}
            </p>
          )}
        </div>

        <hr className="my-7 border-line" />

        {/* Summary Notes */}
        <div className="grid grid-cols-1 gap-4 text-xs leading-relaxed text-ink-muted sm:grid-cols-3">
          <div>
            <p className="font-semibold text-navy">Exam Length</p>
            <p className="mt-1 font-mono tabular-nums text-ink">
              {totalItems} items · {subjects.length} subjects
            </p>
          </div>
          <div>
            <p className="font-semibold text-navy">Passing Mark</p>
            <p className="mt-1 font-mono tabular-nums text-ink">
              80.00% ({passingItems}/{totalItems} correct)
            </p>
          </div>
          <div>
            <p className="font-semibold text-navy">When Time Expires</p>
            <p className="mt-1 text-ink">Exam auto-submits and saves locally</p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-line pt-6">
          <button
            type="button"
            onClick={onCancel}
            className="min-h-[44px] rounded-md border border-line px-4 py-2 text-sm font-medium text-ink-muted transition-colors hover:border-line-strong hover:text-navy"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={error !== null}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-action px-6 py-2.5 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Begin Timed Exam
          </button>
        </div>
      </form>
    </div>
  );
}
