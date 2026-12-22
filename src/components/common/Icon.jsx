import {
  Wallet, Store, CalendarDays, Repeat, Landmark, HandCoins, TrendingUp, Banknote, Baby, User, Gem, Car, Building2, House, Lock, Briefcase, Tractor, PiggyBank, Coins, GraduationCap, HeartHandshake, Stethoscope, Plane, Sparkles, Bike, Bus, Truck, Zap, Percent, ShieldCheck, FileCheck, CalendarClock, Smile, Users, Gift, Target, ClipboardCheck, Receipt, BookOpen, Clock, Info,
} from 'lucide-react';

// Icons that data files can refer to by name. Add more from lucide-react here.
const map = {
  Wallet, Store, CalendarDays, Repeat, Landmark, HandCoins, TrendingUp, Banknote, Baby, User, Gem, Car, Building2, House, Lock, Briefcase, Tractor, PiggyBank, Coins, GraduationCap, HeartHandshake, Stethoscope, Plane, Sparkles, Bike, Bus, Truck, Zap, Percent, ShieldCheck, FileCheck, CalendarClock, Smile, Users, Gift, Target, ClipboardCheck, Receipt, BookOpen, Clock, Info,
};

export default function Icon({ name, size = 24, ...rest }) {
  const C = map[name] || PiggyBank;
  return <C size={size} aria-hidden="true" {...rest} />;
}

// Brand icons (not in lucide)
export const Facebook = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M14 8h3V4h-3c-2.8 0-5 2.2-5 5v2H7v4h2v9h4v-9h3l1-4h-4V9c0-.6.4-1 1-1z" />
  </svg>
);
export const Instagram = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
  </svg>
);
export const Youtube = (p) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-4.5 31 31 0 0 0-.4-4.5zM9.7 15.1V8.9l5.8 3.1-5.8 3.1z" />
  </svg>
);
export const WhatsApp = (p) => (
  <svg viewBox="0 0 24 24" width="26" height="26" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.3c0-.1-.2-.2-.5-.3z" />
  </svg>
);
