// Simple drawn illustrations for hero slides (used until real banner photos are added).
const G = '#C9A227', S = '#F28C28', W = '#FFFFFF', L = '#1E5BAA', D = '#082C5C';

function CoinStack({ x, base, n }) {
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const y = base - i * 14;
        return (
          <g key={i}>
            <rect x={x - 34} y={y - 7} width="68" height="14" fill="#A88518" />
            <ellipse cx={x} cy={y + 7} rx="34" ry="9" fill="#A88518" />
            <ellipse cx={x} cy={y - 7} rx="34" ry="9" fill={G} stroke="#E8C95A" strokeWidth="1.5" />
          </g>
        );
      })}
    </g>
  );
}

const scenes = {
  savings: (
    <>
      <ellipse cx="200" cy="292" rx="180" ry="14" fill={D} />
      <CoinStack x={95} base={278} n={4} />
      <CoinStack x={190} base={278} n={8} />
      <CoinStack x={285} base={278} n={12} />
      <path d="M70 170 L160 120 L220 140 L330 50" fill="none" stroke={S} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M305 46 L336 46 L336 77" fill="none" stroke={S} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="85" cy="70" r="40" fill={G} stroke="#E8C95A" strokeWidth="4" />
      <text x="85" y="86" textAnchor="middle" fontSize="46" fontWeight="700" fill={D} fontFamily="Poppins, sans-serif">₹</text>
    </>
  ),
  gold: (
    <>
      <ellipse cx="200" cy="292" rx="180" ry="14" fill={D} />
      <path d="M90 40 Q200 230 310 40" fill="none" stroke={G} strokeWidth="5" />
      {Array.from({ length: 13 }, (_, i) => {
        const tt = i / 12, x = (1 - tt) ** 2 * 90 + 2 * (1 - tt) * tt * 200 + tt ** 2 * 310;
        const y = (1 - tt) ** 2 * 40 + 2 * (1 - tt) * tt * 230 + tt ** 2 * 40;
        return <circle key={i} cx={x} cy={y} r={i === 6 ? 0 : 8} fill={G} stroke="#E8C95A" strokeWidth="2" />;
      })}
      <path d="M200 132 l22 26 -22 34 -22 -34z" fill={S} stroke={G} strokeWidth="4" />
      {[[120, 278], [200, 278], [280, 278], [160, 246], [240, 246], [200, 214]].map(([x, y], i) => (
        <g key={i}>
          <path d={`M${x - 36} ${y} L${x - 26} ${y - 30} L${x + 26} ${y - 30} L${x + 36} ${y}z`} fill={G} stroke="#E8C95A" strokeWidth="2" />
          <path d={`M${x - 26} ${y - 30} L${x + 26} ${y - 30} L${x + 20} ${y - 24} L${x - 20} ${y - 24}z`} fill="#E8C95A" />
        </g>
      ))}
    </>
  ),
  home: (
    <>
      <circle cx="320" cy="70" r="34" fill={S} />
      <ellipse cx="200" cy="292" rx="190" ry="16" fill={D} />
      <rect x="95" y="150" width="170" height="135" fill={W} />
      <path d="M75 158 L180 72 L285 158z" fill={S} />
      <rect x="160" y="210" width="42" height="75" fill={L} />
      <circle cx="195" cy="250" r="3" fill={G} />
      <rect x="112" y="180" width="34" height="34" fill={L} stroke={G} strokeWidth="3" />
      <rect x="218" y="180" width="34" height="34" fill={L} stroke={G} strokeWidth="3" />
      <rect x="236" y="88" width="20" height="44" fill={W} />
      <rect x="300" y="215" width="12" height="70" fill="#8B5A2B" />
      <circle cx="306" cy="195" r="36" fill="#2E8B57" />
      <circle cx="290" cy="215" r="22" fill="#2E8B57" />
      <path d="M40 285 L40 250 M30 285 L30 262 M50 285 L50 262" stroke="#2E8B57" strokeWidth="5" strokeLinecap="round" />
    </>
  ),
  farm: (
    <>
      <circle cx="300" cy="80" r="40" fill={S} />
      <path d="M0 200 Q100 150 200 190 T400 175 L400 320 L0 320z" fill="#2E8B57" />
      <path d="M0 230 Q120 200 220 230 T400 220 L400 320 L0 320z" fill="#3FA56A" />
      {[250, 270, 290, 310].map((y, i) => (
        <path key={i} d={`M-10 ${y} Q200 ${y - 30 + i * 6} 410 ${y - 8}`} fill="none" stroke="#2E8B57" strokeWidth="4" />
      ))}
      <g transform="translate(70 180)">
        <rect x="0" y="20" width="90" height="38" rx="4" fill={S} />
        <rect x="50" y="-8" width="38" height="32" fill={S} stroke={W} strokeWidth="3" />
        <rect x="56" y="-2" width="26" height="20" fill={L} />
        <rect x="14" y="0" width="7" height="22" fill={D} />
        <circle cx="70" cy="62" r="24" fill={D} stroke={G} strokeWidth="5" />
        <circle cx="16" cy="66" r="15" fill={D} stroke={G} strokeWidth="4" />
      </g>
      <g transform="translate(300 230)" stroke="#E8F5E9" strokeWidth="4" fill="#E8F5E9">
        <path d="M0 40 V0" fill="none" />
        <path d="M0 14 C-22 10 -26 -6 -26 -10 C-8 -10 0 0 0 14z" />
        <path d="M0 6 C20 2 26 -14 26 -20 C8 -20 0 -8 0 6z" />
      </g>
    </>
  ),
  vehicle: (
    <>
      <ellipse cx="200" cy="292" rx="185" ry="14" fill={D} />
      <path d="M20 282 H380" stroke="#ffffff55" strokeWidth="4" strokeDasharray="22 16" />
      <g transform="translate(60 150)">
        <path d="M10 90 L30 40 Q38 22 60 22 H170 Q192 22 204 40 L228 72 Q262 76 270 96 L272 112 H0 Z" fill={S} />
        <path d="M58 38 H118 V72 H40 Z" fill={L} stroke={W} strokeWidth="3" />
        <path d="M130 38 H178 L200 72 H130 Z" fill={L} stroke={W} strokeWidth="3" />
        <rect x="244" y="88" width="22" height="10" rx="3" fill={G} />
        <circle cx="66" cy="114" r="26" fill={D} stroke={G} strokeWidth="6" />
        <circle cx="210" cy="114" r="26" fill={D} stroke={G} strokeWidth="6" />
        <circle cx="66" cy="114" r="8" fill={W} />
        <circle cx="210" cy="114" r="8" fill={W} />
      </g>
      <circle cx="320" cy="70" r="30" fill={G} stroke="#E8C95A" strokeWidth="4" />
      <text x="320" y="83" textAnchor="middle" fontSize="36" fontWeight="700" fill={D} fontFamily="Poppins, sans-serif">₹</text>
    </>
  ),
  trust: (
    <>
      <ellipse cx="200" cy="296" rx="190" ry="14" fill={D} />
      <path d="M200 40 L345 110 L55 110z" fill={S} />
      <circle cx="200" cy="85" r="15" fill={G} />
      <text x="200" y="92" textAnchor="middle" fontSize="20" fontWeight="700" fill={D} fontFamily="Poppins, sans-serif">₹</text>
      <rect x="65" y="110" width="270" height="18" fill={W} />
      {[90, 145, 200, 255, 310].map((x) => (
        <rect key={x} x={x - 12} y="132" width="24" height="118" fill={W} />
      ))}
      <rect x="60" y="250" width="280" height="14" fill={G} />
      <rect x="45" y="266" width="310" height="12" fill={W} />
      <rect x="30" y="280" width="340" height="10" fill={G} />
    </>
  ),
};

export default function HeroArt({ art }) {
  return (
    <svg viewBox="0 0 400 320" className="hero-art" role="img" aria-hidden="true">
      {scenes[art] || scenes.trust}
    </svg>
  );
}
