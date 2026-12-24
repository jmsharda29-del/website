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
    name: { en: 'Daily Savings Scheme', mr: 'दैनिक बचत योजना' },
    tagline: { en: 'Save Every Day, Secure Your Future!', mr: 'रोजची बचत, उज्ज्वल भविष्याची सुरुवात!' },
    description: {
      en: [
        'Jai Maa Sharda Credit Society introduces the Daily Savings Scheme to encourage daily savings among business owners, shopkeepers, small traders and individuals.',
        'This scheme allows members to save a small amount every day, helping them develop a regular savings habit and build financial discipline.',
      ],
      mr: [
        'जय माँ शारदा क्रेडिट सोसायटी आपल्या सभासदांसाठी दैनिक बचत योजना उपलब्ध करून देते.',
        'या योजनेअंतर्गत सभासदांना दररोज आपल्या सोयीनुसार ठराविक रक्कम जमा करून नियमित बचतीची सवय लावता येते.',
        'विशेषतः छोटे व्यावसायिक, दुकानदार, व्यापारी आणि रोज उत्पन्न मिळवणाऱ्या व्यक्तींसाठी ही योजना उपयुक्त ठरू शकते.',
      ],
    },
    rateMin: 5, rateMax: 5, rateType: 'pa', interestType: 'simple',
    // No fixed period: members can continue as long as they like
    periodText: { en: 'No fixed limit', mr: 'कालावधीची मर्यादा नाही' },
    featuresTitle: { en: 'Key Benefits', mr: 'योजनेची वैशिष्ट्ये' },
    features: [
      { icon: 'CalendarDays', en: 'Convenient daily savings facility.', mr: 'दररोज बचत करण्याची सोय.' },
      { icon: 'Coins', en: 'Save a small amount every day.', mr: 'कमी रकमेपासून बचतीची सुरुवात.' },
      { icon: 'Target', en: 'Encourages financial discipline.', mr: 'नियमित बचतीची सवय.' },
      { icon: 'Store', en: 'Suitable for shopkeepers, traders and individuals.', mr: 'दुकानदार व व्यावसायिकांसाठी उपयुक्त.' },
      { icon: 'PiggyBank', en: 'Helps build savings for future needs.', mr: 'भविष्यातील आर्थिक गरजांसाठी बचत.' },
      { icon: 'HandCoins', en: 'Collection facility as per society rules.', mr: 'संस्थेच्या नियमानुसार दैनिक वसुली सुविधा.' },
    ],
    slogans: {
      en: ['Daily savings, a new path to financial progress!', 'Save a little every day, fulfil big dreams in the future!', "Today's savings, tomorrow's financial strength!", 'Savings from earnings, prosperity from savings!', 'Start saving today, financial support for tomorrow!'],
      mr: ['रोजची बचत, आर्थिक प्रगतीची नवी वाट!', 'दररोज थोडे जमा करा, भविष्यात मोठे स्वप्न पूर्ण करा!', 'रोजची बचत, उद्याची आर्थिक ताकद!', 'कमाईतून बचत, बचतीतून समृद्धी!', 'आजपासून बचतीची सुरुवात, उद्यासाठी आर्थिक साथ!'],
    },
    closing: { en: 'Every Rupee Counts, Every Day Matters!', mr: 'रोजची थोडी बचत, भविष्यातील मोठी पुंजी!' },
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
    name: { en: 'Savings Account', mr: 'बचत ठेव खाते' },
    tagline: { en: 'Save Today, Secure Your Tomorrow!', mr: 'आजची बचत, उद्याचे सुरक्षित भविष्य!' },
    summary: { en: 'A savings account for your everyday needs.', mr: 'दैनंदिन व्यवहारांसाठी बचत खाते.' },
    // Paragraphs shown at the top of the scheme page
    description: {
      en: [
        'Jai Maa Sharda Credit Society encourages the habit of saving money and building a secure financial future.',
        'Our Savings Account facility is designed to help members save regularly, manage their money and develop financial discipline.',
      ],
      mr: [
        'जय माँ शारदा क्रेडिट सोसायटी आपल्या सभासदांमध्ये नियमित बचतीची सवय निर्माण करण्यासाठी बचत ठेव खाते सुविधा उपलब्ध करून देते.',
        'आपल्या कष्टाच्या पैशांची योग्य बचत करून भविष्यातील आर्थिक गरजा पूर्ण करण्यासाठी बचत खाते हा एक उत्तम पर्याय आहे.',
      ],
    },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'year',
    featuresTitle: { en: 'Key Benefits', mr: 'बचत खाते सुविधेची वैशिष्ट्ये' },
    features: [
      { icon: 'Repeat', en: 'Encourages regular savings habits.', mr: 'नियमित बचतीची सवय लावा.' },
      { icon: 'Smile', en: 'Easy and convenient savings facility.', mr: 'सोपी आणि सुलभ बचत सुविधा.' },
      { icon: 'ShieldCheck', en: 'Safe and systematic money management.', mr: 'पैशांचे योग्य नियोजन.' },
      { icon: 'Users', en: 'Member-friendly services.', mr: 'सभासदांसाठी सोयीस्कर सेवा.' },
      { icon: 'Percent', en: 'Attractive interest benefits as per applicable society rules.', mr: 'संस्थेच्या नियमानुसार आकर्षक व्याजदर.' },
    ],
    // Closing line under the name, at the end of the page
    closing: { en: 'Your Savings, Your Security, Your Future!', mr: 'थोडी थोडी बचत, भविष्यासाठी मोठी संपत्ती!' },
    // Short slogans shown as chips below the benefits
    slogans: {
      en: ['Save today, secure your tomorrow!', 'Every rupee saved is the start of a dream come true!', 'From savings to prosperity!', 'Your savings, your progress!'],
      mr: ['बचत करा आज, सुरक्षित करा उद्याचा काळ!', 'प्रत्येक रुपयाची बचत, स्वप्नपूर्तीची सुरुवात!', 'बचतीतून समृद्धीकडे!', 'तुमची बचत, तुमची प्रगती!'],
    },
    status: 'tbc',
  },
  {
    slug: 'fixed',
    icon: 'Landmark',
    name: { en: 'Fixed Deposit (FD)', mr: 'मुदत ठेव योजना (FD)' },
    tagline: { en: 'Invest Today, Enjoy a Better Tomorrow!', mr: 'आजची गुंतवणूक, उद्याचे सुरक्षित भविष्य!' },
    summary: { en: 'Deposit a lump sum for a fixed period.', mr: 'ठराविक कालावधीसाठी एकरकमी ठेव.' },
    description: {
      en: [
        'Jai Maa Sharda Credit Society offers Fixed Deposit facilities to encourage savings and help members plan their financial future.',
        'A Fixed Deposit is a convenient way to deposit a specific amount for a chosen period and earn interest as per the applicable rates and society rules.',
      ],
      mr: [
        'जय माँ शारदा क्रेडिट सोसायटी आपल्या सभासदांना भविष्यातील आर्थिक नियोजनासाठी मुदत ठेव योजना उपलब्ध करून देते.',
        'मुदत ठेव योजनेमध्ये ठराविक रक्कम निश्चित कालावधीसाठी जमा करून संस्थेच्या नियमानुसार आकर्षक व्याज मिळवता येते.',
      ],
    },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'year',
    featuresTitle: { en: 'Key Benefits', mr: 'मुदत ठेव योजनेची वैशिष्ट्ये' },
    features: [
      { icon: 'Percent', en: 'Attractive interest rates as per society policy.', mr: 'संस्थेच्या नियमानुसार आकर्षक व्याजदर.' },
      { icon: 'CalendarClock', en: 'Flexible deposit tenure as available.', mr: 'उपलब्धतेनुसार विविध मुदतींचे पर्याय.' },
      { icon: 'Target', en: 'Planned savings for future needs.', mr: 'भविष्यासाठी नियोजनबद्ध बचत.' },
      { icon: 'TrendingUp', en: 'Interest benefits as per applicable terms.', mr: 'ठेवीवर नियमानुसार व्याजाचा लाभ.' },
      { icon: 'Repeat', en: 'Helps develop a disciplined savings habit.', mr: 'नियमित बचतीला प्रोत्साहन.' },
    ],
    closing: { en: 'Your Money, Your Trust, Your Future!', mr: 'आजची बचत, उद्याची समृद्धी!' },
    status: 'tbc',
  },
  {
    slug: 'recurring',
    icon: 'Repeat',
    name: { en: 'Recurring Deposit (RD)', mr: 'आवर्ती ठेव योजना (RD)' },
    tagline: { en: 'Save Little Every Month, Build a Better Future!', mr: 'थोडी थोडी बचत, भविष्यासाठी मोठी संपत्ती!' },
    summary: { en: 'Save a fixed amount every month.', mr: 'दरमहा ठराविक रकमेची बचत.' },
    description: {
      en: [
        'Jai Maa Sharda Credit Society offers a Recurring Deposit facility to encourage regular savings and help members achieve their financial goals.',
        'With a Recurring Deposit, members can deposit a fixed amount every month for a selected period and earn interest as per the applicable society rules.',
      ],
      mr: [
        'जय माँ शारदा क्रेडिट सोसायटी आपल्या सभासदांना नियमित बचतीची सवय लावण्यासाठी आवर्ती ठेव योजना उपलब्ध करून देते.',
        'या योजनेमध्ये सभासदांना दर महिन्याला ठराविक रक्कम जमा करून निश्चित कालावधीनंतर व्याजासह एकत्रित रक्कम मिळवण्याची संधी मिळते.',
      ],
    },
    rateMin: null, rateMax: null,
    periodMin: null, periodMax: null, periodUnit: 'month',
    featuresTitle: { en: 'Key Benefits', mr: 'आवर्ती ठेव योजनेची वैशिष्ट्ये' },
    features: [
      { icon: 'Coins', en: 'Small monthly savings.', mr: 'दर महिन्याला थोडी थोडी बचत.' },
      { icon: 'Repeat', en: 'Develops regular saving habits.', mr: 'नियमित बचतीची सवय.' },
      { icon: 'Wallet', en: 'Flexible deposit amounts as per society rules.', mr: 'संस्थेच्या नियमानुसार मासिक ठेव रक्कम.' },
      { icon: 'CalendarClock', en: 'Different deposit periods as available.', mr: 'उपलब्धतेनुसार विविध कालावधींचे पर्याय.' },
      { icon: 'TrendingUp', en: 'Interest benefits as per applicable terms.', mr: 'नियमानुसार व्याजाचा लाभ.' },
      { icon: 'Target', en: 'Helps plan for future financial needs.', mr: 'भविष्यातील आर्थिक गरजांसाठी उत्तम नियोजन.' },
    ],
    slogans: {
      en: ['Monthly savings, great wealth for the future!', 'Save a little at a time, fulfil big dreams!', 'A small start to saving, a new path to a prosperous future!', 'Savings every month, a promise of financial progress!'],
      mr: ['दर महिन्याची बचत, भविष्यातील मोठी संपत्ती!', 'थोडे थोडे जमा करा, मोठे स्वप्न पूर्ण करा!', 'बचतीची छोटी सुरुवात, समृद्ध भविष्याची नवी वाट!', 'प्रत्येक महिन्याची बचत, आर्थिक प्रगतीची हमी!'],
    },
    closing: { en: 'Small Savings Today, Bigger Dreams Tomorrow!', mr: 'आजची छोटी बचत, उद्याची मोठी पुंजी!' },
    status: 'tbc',
  },
];

export const dailyScheme = deposits.find((d) => d.slug === 'daily-collection');
