import {useEffect} from 'react';
import {X} from 'lucide-react';

export type FooterInfoTopic = 'about' | 'help' | 'privacy' | 'terms';

interface FooterInfoContent {
  kicker: string;
  title: string;
  paragraphs: string[];
}

const INFO_CONTENT: Record<FooterInfoTopic, FooterInfoContent> = {
  about: {
    kicker: 'About Lingkod Reviewer',
    title: 'Focused preparation for Philippine public service eligibility.',
    paragraphs: [
      'Lingkod Reviewer is an independent browser-based reviewer maintained by Nicdomo for candidates preparing for the Philippine Civil Service Examination (CSE-PPT and COMEX) at both the Professional (150 items) and Sub-Professional (145 items) levels.',
      'Timed mock exams use an estimated mock-exam mix (not officially published CSC weights) and are graded against the strict 80.00% passing mark with no rounding (79.99% does not pass). Exam Readiness weights all 4 subjects equally at 25% each.',
    ],
  },
  help: {
    kicker: 'Study Guide & Tips',
    title: 'How to make the most of your review sessions.',
    paragraphs: [
      'Use Practice Mode for untimed drilling with instant explanations and a built-in Scratch Paper canvas for numerical and clerical work. Keyboard shortcuts (A–D to select, F to flag, arrow keys to navigate) help you move quickly when reviewing.',
      'Take Timed Mock Exams to practice pacing under pressure. The Tips page unlocks one strategy flashcard every 100 XP earned and automatically locks while a Timed Mock Exam is active to keep simulations realistic.',
      'To mark a subject ready, reach at least 25 items tried (5 per topic), 80.00%+ recent accuracy, and clear queued mistakes by answering them correctly on a later day. Exam Ready unlocks at 83%+ readiness with all 4 subjects ready and at least 2 of your last 3 full-length timed mocks passed on time.',
    ],
  },
  privacy: {
    kicker: 'Privacy Notice',
    title: 'Your study data stays on this device.',
    paragraphs: [
      'Lingkod Reviewer does not require an account, does not transmit your answers or scores to external servers, and does not use tracking cookies.',
      'Exam history, XP, daily streaks, unlocked tips, target exam dates, and theme preferences are stored exclusively in your browser’s local storage. Clearing browser site data or selecting Reset in Progress removes them permanently.',
    ],
  },
  terms: {
    kicker: 'Terms of Use',
    title: 'Independent educational reviewer.',
    paragraphs: [
      'Lingkod Reviewer is a free self-study tool provided as-is for educational practice. It is not affiliated with, endorsed by, or operated by the Philippine Civil Service Commission (CSC).',
      'Always verify official examination schedules, filing requirements, room assignments, and eligibility guidelines directly through the official CSC website and regional offices.',
    ],
  },
};

interface FooterInfoDialogProps {
  topic: FooterInfoTopic | null;
  onClose: () => void;
}

export function FooterInfoDialog({topic, onClose}: FooterInfoDialogProps) {
  useEffect(() => {
    if (!topic) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [topic, onClose]);

  if (!topic) return null;
  const content = INFO_CONTENT[topic];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="footer-info-dialog-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-xl border border-line bg-surface p-6 shadow-xl sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-text">
              {content.kicker}
            </p>
            <h2
              id="footer-info-dialog-title"
              className="mt-1.5 font-display text-2xl font-semibold leading-snug text-navy"
            >
              {content.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-line text-ink-muted transition-colors hover:bg-surface-muted hover:text-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
          {content.paragraphs.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-6 flex justify-end border-t border-line pt-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[40px] items-center justify-center rounded-lg bg-action px-4 py-2 text-sm font-medium text-action-fg transition-colors hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
