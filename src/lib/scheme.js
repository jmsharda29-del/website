// Formatting helpers shared by cards, menus, detail pages, tables and calculators.
// They return null when a value is not known yet, so callers can show <Tbc />.

const units = {
  year: { en: ['year', 'years'], mr: ['वर्ष', 'वर्षे'] },
  month: { en: ['month', 'months'], mr: ['महिना', 'महिने'] },
  day: { en: ['day', 'days'], mr: ['दिवस', 'दिवस'] },
};

const num = (n) => (Number.isInteger(n) ? String(n) : n.toFixed(2).replace(/0$/, ''));

// "16%" | "10% – 13%" | null
export function rateRange(s) {
  if (s.rateMin == null) return null;
  return s.rateMax != null && s.rateMax !== s.rateMin
    ? `${num(s.rateMin)}% – ${num(s.rateMax)}%`
    : `${num(s.rateMin)}%`;
}

// "1 – 3 years" | "1 year" | periodText | null
export function periodRange(s, lang) {
  if (s.periodText) return s.periodText[lang] ?? s.periodText.en;
  if (s.periodMin == null) return null;
  const u = units[s.periodUnit || 'year'][lang] || units[s.periodUnit || 'year'].en;
  const max = s.periodMax ?? s.periodMin;
  return max === s.periodMin
    ? `${s.periodMin} ${s.periodMin === 1 ? u[0] : u[1]}`
    : `${s.periodMin} – ${max} ${u[1]}`;
}

// Longest period in months (for pre-filling the EMI calculator)
export function periodMonths(s) {
  const v = s.periodMax ?? s.periodMin;
  if (v == null) return null;
  return { year: 12, month: 1, day: 1 / 30 }[s.periodUnit || 'year'] * v;
}

// Daily collection: simple interest on the daily balance
//   interest = daily × rate% × n(n+1)/2 / 365
export function dailyCollection(daily, days, rate) {
  const deposited = daily * days;
  const interest = (daily * (rate / 100) * (days * (days + 1)) / 2) / 365;
  return { deposited, interest, maturity: deposited + interest };
}

// EMI for a reducing-balance loan
export function emi(P, annualRate, months) {
  const r = annualRate / 12 / 100;
  if (!P || !months) return 0;
  if (!r) return P / months;
  return (P * r * (1 + r) ** months) / ((1 + r) ** months - 1);
}
