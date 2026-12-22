// ─────────────────────────────────────────────────────────────
//  DEPOSIT SCHEMES — cards, menu, detail pages, rate table and the
//  Daily Collection calculator read from this file.
//  Same fields as loans.js (no category). Extra, optional:
//    featured      true = highlighted in the menu and on the home page
//    example       { daily, days } worked example (figures are calculated)
//    collection    { amounts: [...], days: [...] } deposit-only table
//    instructions  [{ icon, en, mr }] "member instructions" list
// ─────────────────────────────────────────────────────────────

export const deposits = [
  {
    slug: 'daily-collection',
    icon: 'PiggyBank',
    featured: true,
    name: { en: 'Daily Collection Scheme', mr: 'दैनिक ठेव संकलन योजना' },
    tagline: { en: "Today's small savings, tomorrow's big wealth", mr: 'आजची छोटी बचत, उद्याची मोठी संपत्ती' },
    tagline2: { en: 'Safe savings, a strong future', mr: 'सुरक्षित बचत, सशक्त भविष्य' },
    rateMin: 5, rateMax: 5, rateType: 'pa', interestType: 'simple',
    periodMin: 1, periodMax: 1, periodUnit: 'year',
    periodNote: { en: '365 days', mr: '365 दिवस' },
    features: [
      { icon: 'CalendarDays', en: 'Fixed daily deposit facility', mr: 'दररोज ठराविक रक्कम जमा करण्याची सुविधा' },
      { icon: 'Clock', en: 'Save at your convenience', mr: 'आपल्या सोयीनुसार बचत' },
      { icon: 'Target', en: 'Builds financial discipline', mr: 'आर्थिक शिस्त लागते' },
      { icon: 'BookOpen', en: 'Every deposit entered in your passbook', mr: 'प्रत्येक जमा रकमेची पासबुकमध्ये नोंद' },
      { icon: 'HandCoins', en: 'Amount returned on maturity with interest as per rules', mr: 'मुदतपूर्तीनंतर नियमानुसार व्याजासह रक्कम परत' },
    ],
    instructions: [
      { icon: 'Clock', en: 'Deposit your amount on time', mr: 'ठरलेली रक्कम वेळेवर जमा करा' },
      { icon: 'Receipt', en: 'Always collect a receipt', mr: 'प्रत्येक वेळी पावती घ्या' },
      { icon: 'BookOpen', en: 'Check the entry in your passbook', mr: 'पासबुकमधील नोंद तपासा' },
      { icon: 'Info', en: "Understand the scheme's terms and conditions", mr: 'योजनेचे नियम व अटी समजून घ्या' },
    ],
    example: { daily: 100, days: 365 },
    collection: { amounts: [50, 100, 200, 500], days: [100, 200, 300] },
    status: 'confirmed',
  },
  {
    slug: 'savings',
    icon: 'Wallet',
    name: { en: 'Savings Account', mr: 'बचत खाते' },
    tagline: null,
    summary: { en: 'A savings account for your everyday needs.', mr: 'दैनंदिन व्यवहारांसाठी बचत खाते.' },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'year',
    features: [],
    status: 'tbc',
  },
  {
    slug: 'fixed',
    icon: 'Landmark',
    name: { en: 'Fixed Deposit', mr: 'मुदत ठेव' },
    tagline: null,
    summary: { en: 'Deposit a lump sum for a fixed period.', mr: 'ठराविक कालावधीसाठी एकरकमी ठेव.' },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'year',
    features: [],
    status: 'tbc',
  },
  {
    slug: 'recurring',
    icon: 'Repeat',
    name: { en: 'Recurring Deposit', mr: 'आवर्ती ठेव' },
    tagline: null,
    summary: { en: 'Save a fixed amount every month.', mr: 'दरमहा ठराविक रकमेची बचत.' },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'month',
    features: [],
    status: 'tbc',
  },
];

export const dailyScheme = deposits.find((d) => d.slug === 'daily-collection');
