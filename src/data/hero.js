// Home page hero slides. art: one of 'savings' | 'gold' | 'home' | 'farm' | 'trust' | 'vehicle'
// (drawn illustrations in components/home/HeroArt.jsx). To use a photo instead, set image: '/images/banners/x.jpg'.
// Titles use the society's own taglines (siteConfig.taglines) and scheme taglines.

export const heroSlides = [
  {
    art: 'trust',
    title: { en: 'Trust · Cooperation · Prosperity', mr: 'विश्वास · सहकार्य · समृद्धी' },
    text: {
      en: 'Jai Maa Sharda Co-op. Credit Society, serving members since 1987–88.',
      mr: 'जय माँ शारदा को-ऑप. क्रेडिट सोसायटी, 1987–88 पासून सभासदांच्या सेवेत.',
    },
    cta: { label: { en: 'Loan schemes', mr: 'कर्ज योजना' }, href: '#loans' },
    cta2: { label: { en: 'Deposit schemes', mr: 'ठेव योजना' }, href: '#deposits' },
  },
  {
    art: 'savings',
    title: { en: "Today's small savings, tomorrow's big wealth!", mr: 'आजची छोटी बचत, उद्याची मोठी संपत्ती!' },
    text: {
      en: 'Daily Collection Scheme: save a fixed amount every day and earn 5% p.a. interest.',
      mr: 'दैनिक ठेव संकलन योजना: दररोज ठराविक बचत करा आणि वार्षिक 5% व्याज मिळवा.',
    },
    cta: { label: { en: 'Daily Collection Scheme', mr: 'दैनिक ठेव संकलन योजना' }, href: '#deposit-daily-collection' },
    cta2: { label: { en: 'Calculate your savings', mr: 'आपली बचत मोजा' }, href: '#calc-daily' },
  },
  {
    art: 'home',
    title: { en: 'Make the home of your dreams a reality!', mr: 'आपल्या स्वप्नातील घर आता साकार करा!' },
    text: {
      en: 'Housing loan at 10% – 13% p.a., repayable over 1 – 5 years.',
      mr: 'वार्षिक 10% – 13% व्याजदराने गृह कर्ज, 1 – 5 वर्षांत परतफेड.',
    },
    cta: { label: { en: 'Housing loan details', mr: 'गृह कर्जाची माहिती' }, href: '#loan-housing' },
    cta2: { label: { en: 'EMI calculator', mr: 'ईएमआय कॅल्क्युलेटर' }, href: '#emi-housing' },
  },
  {
    art: 'gold',
    title: { en: 'Instant loan · against your gold!', mr: 'आपल्या सोन्यावर · त्वरित कर्ज!' },
    text: {
      en: 'Gold loan at 10% – 13% p.a. with minimal documents and instant approval.',
      mr: 'वार्षिक 10% – 13% व्याजदराने सोने तारण कर्ज, कमी कागदपत्रे आणि त्वरित मंजुरी.',
    },
    cta: { label: { en: 'Gold loan details', mr: 'सोने तारण कर्जाची माहिती' }, href: '#loan-gold' },
  },
  {
    art: 'vehicle',
    title: { en: 'Your Dreams · Our Support!', mr: 'स्वप्न तुमचे · साथ आमची!' },
    text: {
      en: 'Personal, vehicle and property loans with quick approval and flexible instalments.',
      mr: 'वैयक्तिक, वाहन आणि मालमत्ता कर्ज, त्वरित मंजुरी आणि लवचिक हप्त्यांसह.',
    },
    cta: { label: { en: 'View all loans', mr: 'सर्व कर्ज योजना' }, href: '#loans' },
  },
];
