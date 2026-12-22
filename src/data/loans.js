// ─────────────────────────────────────────────────────────────
//  LOAN SCHEMES — every loan card, menu, detail page, rate table and the
//  EMI calculator read from this file.
//
//  Fields
//    slug        URL name → page #loan-<slug>
//    category    one of loanCategories[].id
//    icon        lucide-react icon name (see components/common/Icon.jsx)
//    name        { en, mr }
//    tagline     { en, mr } or null      tagline2: optional second line
//    summary     { en, mr } short line for cards when there is no tagline
//    rateMin / rateMax   % per annum (null = not yet known)
//    rateType    'pa' (default) | 'aboveFd' (rate is a margin above the FD rate)
//    periodMin / periodMax / periodUnit ('year' | 'month' | 'day')
//    periodText  { en, mr } instead of min/max (e.g. "FD tenure")
//    purposes    [{ icon, en, mr }]  shown as chips
//    purposesTitle  { en, mr } heading for the chips
//    features    [{ icon, en, mr }]
//    status      'confirmed' | 'tbc'   ('tbc' shows "Details coming soon")
// ─────────────────────────────────────────────────────────────

export const loanCategories = [
  { id: 'personal', icon: 'User', name: { en: 'Personal & Salary', mr: 'वैयक्तिक व पगारदार' } },
  { id: 'property', icon: 'House', name: { en: 'Property', mr: 'घर व मालमत्ता' } },
  { id: 'vehicle', icon: 'Car', name: { en: 'Vehicle', mr: 'वाहन' } },
  { id: 'gold', icon: 'Gem', name: { en: 'Gold', mr: 'सोने तारण' } },
  { id: 'deposit', icon: 'Lock', name: { en: 'Against Deposits', mr: 'ठेव तारण' } },
];

export const loans = [
  // ── A) Personal & Salary ──────────────────────────────────
  {
    slug: 'personal',
    category: 'personal',
    icon: 'User',
    name: { en: 'Personal Loan', mr: 'वैयक्तिक कर्ज (पर्सनल लोन)' },
    tagline: { en: 'Our trusted support for all your needs', mr: 'आपल्या गरजांसाठी, आमच्या विश्वासाची साथ' },
    tagline2: { en: 'Quick processing at a low interest rate', mr: 'कमी व्याजदरात जलद प्रक्रिया' },
    rateMin: 16, rateMax: 16, rateType: 'pa',
    periodMin: 1, periodMax: 3, periodUnit: 'year',
    purposesTitle: { en: 'Use it for', mr: 'कर्जाचा उपयोग' },
    purposes: [
      { icon: 'House', en: 'Household needs', mr: 'घरगुती गरजांसाठी' },
      { icon: 'GraduationCap', en: 'Education', mr: 'शिक्षणासाठी' },
      { icon: 'HeartHandshake', en: 'Marriage', mr: 'लग्नासाठी' },
      { icon: 'Stethoscope', en: 'Medical treatment', mr: 'वैद्यकीय उपचारासाठी' },
      { icon: 'Plane', en: 'Travel', mr: 'प्रवासासाठी' },
      { icon: 'Sparkles', en: 'Other personal needs', mr: 'इतर वैयक्तिक गरजांसाठी' },
    ],
    features: [
      { icon: 'Zap', en: 'Quick processing', mr: 'जलद प्रक्रिया' },
      { icon: 'Percent', en: 'Low interest rate', mr: 'कमी व्याजदर' },
    ],
    status: 'confirmed',
  },
  {
    slug: 'salary',
    category: 'personal',
    icon: 'Wallet',
    name: { en: 'Salary Deduction Loan', mr: 'पगारातून कपात कर्ज' },
    tagline: null,
    summary: {
      en: 'For salaried members, repaid through deduction from the monthly salary.',
      mr: 'पगारदार सभासदांसाठी, मासिक पगारातून हप्ता कपात होणारे कर्ज.',
    },
    rateMin: 14, rateMax: 14, rateType: 'pa',
    periodMin: 1, periodMax: 1, periodUnit: 'year',
    features: [],
    status: 'confirmed',
  },

  // ── B) Property ───────────────────────────────────────────
  {
    slug: 'housing',
    category: 'property',
    icon: 'House',
    name: { en: 'Housing Loan', mr: 'गृह कर्ज' },
    tagline: { en: 'Make the home of your dreams a reality', mr: 'आपल्या स्वप्नातील घर आता साकार करा' },
    rateMin: 10, rateMax: 13, rateType: 'pa',
    periodMin: 1, periodMax: 5, periodUnit: 'year',
    features: [
      { icon: 'Target', en: 'Fulfil your dream of owning a home', mr: 'स्वतःच्या घराचे स्वप्न पूर्ण करा' },
      { icon: 'Percent', en: 'Loan at a low interest rate', mr: 'कमी व्याजदरात कर्ज' },
      { icon: 'Zap', en: 'Quick processing', mr: 'जलद प्रक्रिया' },
      { icon: 'CalendarClock', en: 'Flexible EMIs', mr: 'लवचिक हप्ते' },
      { icon: 'ClipboardCheck', en: 'Simple process', mr: 'सोपी प्रक्रिया' },
    ],
    status: 'confirmed',
  },
  {
    slug: 'property-mortgage',
    category: 'property',
    icon: 'Building2',
    name: { en: 'Property Mortgage Loan', mr: 'मालमत्ता गहाण कर्ज' },
    tagline: { en: 'Financial support for the home of your dreams', mr: 'आपल्या स्वप्नांच्या घरासाठी आर्थिक आधार' },
    rateMin: 11, rateMax: 13, rateType: 'pa',
    periodMin: 1, periodMax: 3, periodUnit: 'year',
    purposesTitle: { en: 'Use it for', mr: 'कर्जाचा उपयोग' },
    purposes: [
      { icon: 'House', en: 'Your home', mr: 'घरासाठी' },
      { icon: 'Briefcase', en: 'Your business', mr: 'व्यवसायासाठी' },
      { icon: 'Target', en: 'Other goals', mr: 'स्वप्नपूर्तीसाठी' },
    ],
    features: [
      { icon: 'Building2', en: 'Loan against your property', mr: 'आपल्या मालमत्तेवर कर्ज' },
      { icon: 'ClipboardCheck', en: 'Easy process', mr: 'सोपी प्रक्रिया' },
      { icon: 'Percent', en: 'Attractive interest rates', mr: 'आकर्षक व्याजदर' },
      { icon: 'ShieldCheck', en: 'Safe and trustworthy', mr: 'सुरक्षित व विश्वासार्ह' },
      { icon: 'Zap', en: 'Quick processing', mr: 'जलद प्रक्रिया' },
    ],
    status: 'confirmed',
  },

  // ── C) Vehicle ────────────────────────────────────────────
  {
    slug: 'vehicle',
    category: 'vehicle',
    icon: 'Car',
    name: { en: 'Vehicle Loan', mr: 'वाहन कर्ज योजना' },
    tagline: { en: 'For your journey, our support goes with you', mr: 'आपल्या प्रवासासाठी, आमच्या सहकार्याची साथ' },
    rateMin: 18, rateMax: 24, rateType: 'pa',
    periodMin: 1, periodMax: 3, periodUnit: 'year',
    purposesTitle: { en: 'Vehicles covered', mr: 'कोणत्या वाहनांसाठी' },
    purposes: [
      { icon: 'Car', en: 'Cars', mr: 'चारचाकी (कार)' },
      { icon: 'Bike', en: 'Two-wheelers', mr: 'दुचाकी' },
      { icon: 'Bus', en: 'Vans', mr: 'व्हॅन' },
      { icon: 'Truck', en: 'Commercial vehicles', mr: 'व्यावसायिक वाहने' },
    ],
    features: [
      { icon: 'ClipboardCheck', en: 'Easy process', mr: 'सोपी प्रक्रिया' },
      { icon: 'Percent', en: 'Attractive interest rates', mr: 'आकर्षक व्याजदर' },
      { icon: 'Zap', en: 'Quick processing', mr: 'जलद प्रक्रिया' },
      { icon: 'CalendarClock', en: 'Flexible EMIs', mr: 'लवचिक हप्ते' },
      { icon: 'Smile', en: 'Friendly service', mr: 'आपुलकीची सेवा' },
    ],
    status: 'confirmed',
  },

  // ── D) Gold ───────────────────────────────────────────────
  {
    slug: 'gold',
    category: 'gold',
    icon: 'Gem',
    name: { en: 'Gold Loan', mr: 'सोने तारण कर्ज' },
    tagline: { en: 'Instant loan against your gold', mr: 'आपल्या सोन्यावर त्वरित कर्ज' },
    rateMin: 10, rateMax: 13, rateType: 'pa',
    periodMin: 1, periodMax: 2, periodUnit: 'year',
    features: [
      { icon: 'Zap', en: 'Quick processing', mr: 'जलद प्रक्रिया' },
      { icon: 'ShieldCheck', en: 'Safe and trusted', mr: 'सुरक्षित व विश्वासार्ह' },
      { icon: 'FileCheck', en: 'Minimal documents', mr: 'कमी कागदपत्रे' },
      { icon: 'CalendarClock', en: 'Easy instalment plans', mr: 'सोयीस्कर हप्ते योजना' },
    ],
    status: 'confirmed',
  },

  // ── E) Against Deposits ───────────────────────────────────
  {
    slug: 'fd-loan',
    category: 'deposit',
    icon: 'Landmark',
    name: { en: 'Loan against Fixed Deposit', mr: 'ठेवीवर कर्ज (एफ.डी. वर)' },
    tagline: null,
    summary: {
      en: 'Get a loan against your fixed deposit without closing it.',
      mr: 'मुदत ठेव न मोडता त्यावर कर्ज मिळवा.',
    },
    rateMin: 2, rateMax: 2, rateType: 'aboveFd',
    periodText: { en: 'Up to the FD tenure', mr: 'मुदत ठेवीच्या कालावधीपर्यंत' },
    features: [],
    status: 'tbc', // "2% above FD rate" to be confirmed
  },
  {
    slug: 'rd-loan',
    category: 'deposit',
    icon: 'Repeat',
    name: { en: 'Loan against Recurring Deposit', mr: 'आर.डी. वर कर्ज' },
    tagline: null,
    summary: {
      en: 'Get a loan against your recurring deposit.',
      mr: 'आपल्या आवर्ती ठेवीवर कर्ज मिळवा.',
    },
    rateMin: 12, rateMax: 12, rateType: 'pa',
    periodMin: 1, periodMax: 1, periodUnit: 'year',
    features: [],
    status: 'confirmed',
  },
];

export const loansByCategory = loanCategories.map((c) => ({
  ...c,
  loans: loans.filter((l) => l.category === c.id),
}));
