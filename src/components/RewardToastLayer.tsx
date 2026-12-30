import {useEffect} from 'react';
import {
  Award,
  CheckCircle2,
  Flame,
  Lightbulb,
  Shield,
  Sparkles,
  Target,
  X,
  Zap,
} from 'lucide-react';
import {RewardToast, RewardToastKind} from '../types';

interface RewardToastLayerProps {
  toasts: RewardToast[];
  onDismiss: (id: string) => void;
}

function getToastStyles(kind: RewardToastKind): {
  shell: string;
  iconWrap: string;
  xpText: string;
  celebratory: boolean;
} {
  switch (kind) {
    case 'badge':
      return {
        shell: 'border-gold bg-surface text-navy shadow-lg',
        iconWrap: 'bg-gold-soft text-gold-text',
        xpText: 'text-gold-text',
        celebratory: true,
      };
    case 'daily-goal':
      return {
        shell: 'border-pass-line bg-surface text-navy shadow-lg',
        iconWrap: 'bg-pass-soft text-pass',
        xpText: 'text-pass',
        celebratory: true,
      };
    case 'topic-mastered':
      return {
        shell: 'border-pass-line bg-surface text-navy shadow-lg',
        iconWrap: 'bg-pass-soft text-pass',
        xpText: 'text-pass',
        celebratory: true,
      };
    case 'mistake-cleared':
      return {
        shell: 'border-pass-line bg-surface text-navy shadow-md',
        iconWrap: 'bg-pass-soft text-pass',
        xpText: 'text-pass',
        celebratory: false,
      };
    case 'combo':
      return {
        shell: 'border-warn-line bg-surface text-navy shadow-md',
        iconWrap: 'bg-warn-soft text-warn',
        xpText: 'text-warn',
        celebratory: false,
      };
    case 'shield':
      return {
        shell: 'border-line-strong bg-surface text-navy shadow-md',
        iconWrap: 'bg-navy-soft text-navy',
        xpText: 'text-navy',
        celebratory: false,
      };
    case 'tip-unlocked':
      return {
        shell: 'border-gold bg-surface text-navy shadow-lg',
        iconWrap: 'bg-gold-soft text-gold-text',
        xpText: 'text-gold-text',
        celebratory: true,
      };
    default:
      return {
        shell: 'border-line bg-surface text-navy shadow-md',
        iconWrap: 'bg-gold-soft text-gold-text',
        xpText: 'text-gold-text',
        celebratory: false,
      };
  }
}

function ToastIcon({kind}: {kind: RewardToastKind}) {
  const cls = 'h-4 w-4';
  switch (kind) {
    case 'badge':
      return <Award className={cls} aria-hidden="true" />;
    case 'daily-goal':
      return <Target className={cls} aria-hidden="true" />;
    case 'topic-mastered':
      return <CheckCircle2 className={cls} aria-hidden="true" />;
    case 'mistake-cleared':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'combo':
      return <Flame className={cls} aria-hidden="true" />;
    case 'shield':
      return <Shield className={cls} aria-hidden="true" />;
    case 'tip-unlocked':
      return <Lightbulb className={cls} aria-hidden="true" />;
    default:
      return <Zap className={cls} aria-hidden="true" />;
  }
}

function SparkBurstAccent() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 64 64"
      className="pointer-events-none absolute -top-3 -left-3 h-14 w-14 animate-spark-burst text-gold"
      fill="none"
    >
      <path d="M32 4V14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M12 12L19 19" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M4 32H14" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M52 12L45 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="M12 52L19 45" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="22" cy="8" r="2" fill="currentColor" />
      <circle cx="8" cy="22" r="2" fill="currentColor" />
    </svg>
  );
}

function ToastItem({toast, onDismiss}: {toast: RewardToast; onDismiss: (id: string) => void}) {
  const styles = getToastStyles(toast.kind);

  useEffect(() => {
    const duration = styles.celebratory ? 4400 : 3400;
    const id = window.setTimeout(() => onDismiss(toast.id), duration);
    return () => window.clearTimeout(id);
  }, [onDismiss, styles.celebratory, toast.id]);

  return (
    <div
      role="status"
      className={`animate-toast-in pointer-events-auto relative flex items-start gap-3 rounded-lg border px-4 py-3 ${styles.shell}`}
    >
      {styles.celebratory && <SparkBurstAccent />}

      <div
        className={`relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md ${styles.iconWrap} ${
          styles.celebratory ? 'animate-badge-pop' : ''
        }`}
      >
        <ToastIcon kind={toast.kind} />
      </div>

      <div className="min-w-0 flex-1 pr-1">
        <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <p className="text-sm font-semibold leading-tight text-navy">{toast.title}</p>
          {typeof toast.xpAmount === 'number' && toast.xpAmount > 0 && (
            <span className={`font-mono text-xs font-bold tabular-nums ${styles.xpText}`}>
              +{toast.xpAmount} XP
            </span>
          )}
        </div>
        {toast.detail && (
          <p className="mt-0.5 text-xs leading-snug text-ink-muted">{toast.detail}</p>
        )}
      </div>

      <button
        type="button"
        onClick={() => onDismiss(toast.id)}
        aria-label="Dismiss notification"
        className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}

export function RewardToastLayer({toasts, onDismiss}: RewardToastLayerProps) {
  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 bottom-4 z-40 flex w-[calc(100vw-2rem)] max-w-sm flex-col gap-2.5 sm:right-6 sm:bottom-6"
    >
      {toasts.slice(-4).map((toast) => (
        <ToastItem key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
}
