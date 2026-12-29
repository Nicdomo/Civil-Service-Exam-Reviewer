import {
  Award,
  CheckCircle2,
  Crown,
  Flame,
  Footprints,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Sun,
  Timer,
  Trophy,
  Zap,
} from 'lucide-react';
import {BadgeId} from '../types';

interface BadgeIconProps {
  id: BadgeId;
  className?: string;
}

export function BadgeIcon({id, className = 'h-5 w-5'}: BadgeIconProps) {
  switch (id) {
    case 'first-step':
      return <Footprints className={className} aria-hidden="true" />;
    case 'warming-up':
      return <Sun className={className} aria-hidden="true" />;
    case 'streak-3':
    case 'streak-7':
    case 'streak-14':
      return <Flame className={className} aria-hidden="true" />;
    case 'combo-5':
    case 'combo-10':
      return <Zap className={className} aria-hidden="true" />;
    case 'mistake-sweeper':
      return <Sparkles className={className} aria-hidden="true" />;
    case 'topic-master':
      return <GraduationCap className={className} aria-hidden="true" />;
    case 'halfway-scholar':
      return <Award className={className} aria-hidden="true" />;
    case 'mock-finisher':
      return <Timer className={className} aria-hidden="true" />;
    case 'pass-club':
      return <Crown className={className} aria-hidden="true" />;
    default:
      return <Trophy className={className} aria-hidden="true" />;
  }
}

export {CheckCircle2, ShieldCheck};
