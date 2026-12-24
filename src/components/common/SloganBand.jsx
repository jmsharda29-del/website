import { ShieldCheck, Star, BarChart3, Trophy, Sparkles } from 'lucide-react';
import { useLang } from '../../lib/i18n';

const ICONS = [ShieldCheck, Star, BarChart3, Trophy, Sparkles];

const heading = { en: 'Your Savings, Your Dreams!', mr: 'तुमची बचत, तुमची स्वप्ने!' };
const sub = {
  en: 'Small savings today can create a brighter and more secure tomorrow.',
  mr: 'आजची छोटी बचत उद्याचे उज्ज्वल आणि सुरक्षित भविष्य घडवते.',
};

// Coins and a growing plant, drawn in SVG (no image file needed)
function GrowthArt() {
  const stack = (x, n) => Array.from({ length: n }, (_, i) => (
    <g key={i}>
      <ellipse cx={x} cy={200 - i * 9} rx="26" ry="7" fill="#B8892A" />
      <ellipse cx={x} cy={196 - i * 9} rx="26" ry="7" fill="#E2B94F" />
    </g>
  ));
  return (
    <svg className="slogan-art" viewBox="0 0 300 220" aria-hidden="true">
      <path d="M20 200 C120 190 200 120 270 30" stroke="#8DB4E8" strokeWidth="14" fill="none" strokeLinecap="round" opacity=".55" />
      <path d="M252 26 L282 18 L276 50 Z" fill="#8DB4E8" opacity=".8" />
      {stack(60, 3)}{stack(120, 6)}{stack(180, 9)}{stack(240, 13)}
      <path d="M240 90 C240 70 240 60 242 40" stroke="#3E8E3A" strokeWidth="4" fill="none" />
      <path d="M242 56 C220 40 200 46 196 58 C214 66 232 64 242 56 Z" fill="#5DB14E" />
      <path d="M242 44 C256 24 278 20 286 28 C276 44 258 50 242 44 Z" fill="#6CC25A" />
    </svg>
  );
}

// Separate band below Key Benefits that shows a scheme's slogans
export default function SloganBand({ slogans }) {
  const { tx } = useLang();
  const list = tx(slogans);
  if (!list?.length) return null;
  return (
    <section className="slogan-band">
      <div className="slogan-text">
        <span className="slogan-bar" aria-hidden="true" />
        <h2>{tx(heading)}</h2>
        <p>{tx(sub)}</p>
        <ul>
          {list.map((s, i) => {
            const I = ICONS[i % ICONS.length];
            return <li key={s}><I size={20} aria-hidden="true" /><span>{s}</span></li>;
          })}
        </ul>
      </div>
      <GrowthArt />
    </section>
  );
}
