// Rule-based help chat. No AI, no server, nothing stored or sent anywhere.
// Every answer is built from the same data files as the website, so rates and
// scheme details in the chat always match the pages.
//
// reply(input, lang) → { text: [lines], options: [{ label, q }], links: [{ label, href, kind }] }
//   input: a typed message, or an internal question id from a button (e.g. 'loan:gold').

import { loans, loanCategories } from '../data/loans';
import { deposits, dailyScheme } from '../data/deposits';
import { branches } from '../data/branches';
import { siteConfig, mainPhone } from '../data/siteConfig';
import { rateRange, periodRange, dailyCollection } from './scheme';
import { about } from '../data/about';
import { inr } from './format';

const L = (lang, en, mr) => (lang === 'mr' ? mr : en);
const tx = (lang, o) => (o ? o[lang] ?? o.en : '');

// ── Words people may type (English, Marathi, Marathi in English letters) ──
const words = {
  greet: ['hi', 'hello', 'hey', 'namaskar', 'namaste', 'नमस्कार', 'नमस्ते', 'हाय', 'हॅलो'],
  thanks: ['thank', 'thanks', 'dhanyavad', 'dhanyawad', 'धन्यवाद', 'आभार'],
  menu: ['menu', 'start', 'help', 'madat', 'मदत', 'मेनू', 'सुरुवात'],
  loan: ['loan', 'karj', 'karja', 'कर्ज', 'लोन'],
  deposit: ['deposit', 'thev', 'ठेव', 'bachat', 'बचत', 'saving', 'invest', 'गुंतवणूक'],
  rate: ['rate', 'interest', 'vyaj', 'vyajdar', 'dar', 'व्याज', 'दर', 'टक्के', '%'],
  daily: ['daily', 'dainik', 'pigmy', 'pigmi', 'roj', 'दैनिक', 'रोज', 'दररोज', 'पिग्मी'],
  emi: ['emi', 'installment', 'instalment', 'hapta', 'हप्ता', 'ईएमआय'],
  docs: ['document', 'documents', 'kyc', 'kagad', 'kagadpatra', 'papers', 'कागद', 'कागदपत्र', 'केवायसी', 'form', 'फॉर्म'],
  branch: ['branch', 'address', 'office', 'timing', 'time', 'hours', 'open', 'shakha', 'patta', 'vel', 'शाखा', 'पत्ता', 'कार्यालय', 'वेळ'],
  contact: ['contact', 'call', 'phone', 'mobile', 'number', 'whatsapp', 'email', 'sampark', 'संपर्क', 'फोन', 'कॉल', 'व्हॉट्सॲप', 'ईमेल'],
  human: ['person', 'staff', 'manager', 'agent', 'human', 'talk', 'complaint', 'grievance', 'takrar', 'तक्रार', 'कर्मचारी', 'व्यवस्थापक'],
  member: ['member', 'membership', 'sabhasad', 'सभासद', 'join', 'account', 'khate', 'खाते', 'open account'],
  apply: ['apply', 'arj', 'अर्ज', 'how to get', 'kasa', 'कसे', 'कसा'],
  about: ['about', 'society', 'sanstha', 'संस्था', 'since', 'established', 'स्थापना', 'mission', 'vision', 'values', 'ध्येय', 'स्वप्न', 'मूल्ये', 'आमच्याविषयी'],
};

// Extra words that point to one scheme
const schemeWords = {
  'loan:gold': ['gold', 'sone', 'sona', 'सोने', 'सोन्यावर', 'दागिने', 'jewel'],
  'loan:housing': ['home', 'house', 'housing', 'ghar', 'gruh', 'griha', 'घर', 'गृह'],
  'loan:property-mortgage': ['mortgage', 'property', 'gahan', 'malmatta', 'मालमत्ता', 'गहाण'],
  'loan:vehicle': ['vehicle', 'car', 'bike', 'gadi', 'vahan', 'truck', 'tractor', 'वाहन', 'गाडी', 'दुचाकी'],
  'loan:personal': ['personal', 'vaiyaktik', 'वैयक्तिक', 'पर्सनल', 'marriage', 'medical', 'education'],
  'loan:salary': ['salary', 'pagar', 'पगार', 'पगारातून'],
  'deposit:daily-collection': words.daily,
  'deposit:fixed': ['fd', 'fixed', 'mudat', 'मुदत'],
  'deposit:recurring': ['rd', 'recurring', 'avarti', 'आवर्ती'],
  'deposit:savings': ['savings account', 'bachat khate', 'बचत खाते', 'saving account'],
};

// ── Sensitive data: never ask for it, never keep it ──
const sensitive = [
  /\b\d{4}\s?\d{4}\s?\d{4}\b/, // Aadhaar
  /\b[a-z]{5}\d{4}[a-z]\b/i, // PAN
  /\b\d{13,19}\b/, // card / long account numbers
  /\b(otp|pin|cvv|password|passcode|mpin)\b/i,
  /(ओटीपी|पिन|पासवर्ड)/,
];
export const isSensitive = (s) => sensitive.some((r) => r.test(s));
// What is shown in the chat for the user's own message
export const mask = (s) => (isSensitive(s) ? s.replace(/[A-Za-z0-9]/g, '•') : s);

const has = (s, list) => list.some((w) => {
  if (/^[a-z ]+$/.test(w)) return new RegExp(`\\b${w}`, 'i').test(s);
  return s.includes(w);
});

// ── Building blocks ──
const callLinks = (lang) => [
  { label: L(lang, `Call ${mainPhone.number}`, `कॉल करा ${mainPhone.number}`), href: `tel:${mainPhone.href}`, kind: 'call' },
  { label: L(lang, 'WhatsApp us', 'व्हॉट्सॲपवर संपर्क'), href: `https://wa.me/${siteConfig.whatsapp}`, kind: 'wa' },
];

const menuOptions = (lang) => [
  { label: L(lang, 'Loans', 'कर्ज योजना'), q: 'loans' },
  { label: L(lang, 'Deposits', 'ठेव योजना'), q: 'deposits' },
  { label: L(lang, 'Daily Savings', 'दैनिक बचत'), q: 'deposit:daily-collection' },
  { label: L(lang, 'Interest rates', 'व्याजदर'), q: 'rates' },
  { label: L(lang, 'Documents', 'कागदपत्रे'), q: 'docs' },
  { label: L(lang, 'Office & timings', 'कार्यालय व वेळ'), q: 'branch' },
  { label: L(lang, 'Talk to our staff', 'कर्मचाऱ्यांशी बोला'), q: 'human' },
];
const backToMenu = (lang) => ({ label: L(lang, '← Main menu', '← मुख्य मेनू'), q: 'menu' });

const rateLine = (s, lang) => {
  const r = rateRange(s);
  if (r == null) return L(lang, 'Rate: please call us, details are being added.', 'व्याजदर: कृपया कॉल करा, माहिती लवकरच.');
  if (s.rateType === 'aboveFd') return L(lang, `Rate: ${r} above your FD rate`, `व्याजदर: आपल्या मुदत ठेव दरापेक्षा ${r} जास्त`);
  return L(lang, `Interest: ${r} p.a.`, `व्याजदर: वार्षिक ${r}`);
};

function loanReply(s, lang) {
  const text = [`**${tx(lang, s.name)}**`];
  if (s.tagline || s.summary) text.push(tx(lang, s.tagline || s.summary));
  text.push(rateLine(s, lang));
  const p = periodRange(s, lang);
  if (p) text.push(L(lang, `Repayment period: ${p}`, `परतफेड कालावधी: ${p}`));
  if (s.purposes?.length) text.push(`${s.purposesTitle ? tx(lang, s.purposesTitle) : L(lang, 'Use it for', 'कर्जाचा उपयोग')}: ` + s.purposes.map((x) => tx(lang, x)).join(', '));
  if (s.features?.length) text.push('• ' + s.features.map((f) => tx(lang, f)).join('\n• '));
  const links = [{ label: L(lang, 'Full details', 'संपूर्ण माहिती'), href: `#loan-${s.slug}`, kind: 'page' }];
  if (s.rateType === 'pa' && s.rateMin != null) links.push({ label: L(lang, 'Calculate EMI', 'ईएमआय मोजा'), href: `#emi-${s.slug}`, kind: 'page' });
  return {
    text,
    links: [...links, ...callLinks(lang)],
    options: [{ label: L(lang, 'Other loans', 'इतर कर्ज योजना'), q: 'loans' }, { label: L(lang, 'Documents', 'कागदपत्रे'), q: 'docs' }, backToMenu(lang)],
  };
}

function depositReply(s, lang) {
  const text = [`**${tx(lang, s.name)}**`];
  if (s.tagline || s.summary) text.push(tx(lang, s.tagline || s.summary));
  if (s.description) text.push(tx(lang, s.description).at(-1));
  text.push(rateLine(s, lang));
  const p = periodRange(s, lang);
  if (p) text.push(L(lang, `Period: ${p}`, `कालावधी: ${p}`));
  if (s.features?.length) text.push(`${s.featuresTitle ? tx(lang, s.featuresTitle) : L(lang, 'Key benefits', 'वैशिष्ट्ये')}:\n• ` + s.features.map((f) => tx(lang, f)).join('\n• '));
  if (s.closing) text.push(`✨ ${tx(lang, s.closing)}`);
  const links = [{ label: L(lang, 'Full details', 'संपूर्ण माहिती'), href: `#deposit-${s.slug}`, kind: 'page' }];
  const options = [{ label: L(lang, 'Other deposits', 'इतर ठेव योजना'), q: 'deposits' }, backToMenu(lang)];
  if (s.slug === dailyScheme.slug) {
    const ex = dailyScheme.example;
    const r = dailyCollection(ex.daily, ex.days, dailyScheme.rateMin);
    text.push(L(lang,
      `Example: ${inr(ex.daily)} a day for ${ex.days} days → you deposit ${inr(r.deposited)}, approx. interest ${inr(r.interest)}, approx. maturity ${inr(r.maturity)}.`,
      `उदाहरण: दररोज ${inr(ex.daily)}, ${ex.days} दिवस → जमा ${inr(r.deposited)}, अंदाजे व्याज ${inr(r.interest)}, अंदाजे मुदतपूर्ती रक्कम ${inr(r.maturity)}.`));
    text.push(L(lang, 'Type an amount, e.g. "200 daily", and I will calculate it.', 'रक्कम लिहा, उदा. "दररोज 200", मी हिशोब करून सांगतो.'));
    links.push({ label: L(lang, 'Daily calculator', 'दैनिक बचत कॅल्क्युलेटर'), href: '#calc-daily', kind: 'page' });
  }
  return { text, links: [...links, ...callLinks(lang)], options };
}

const disclaimer = (lang) => L(lang,
  'Figures are approximate. Final amounts are as per the society’s rules.',
  'आकडे अंदाजे आहेत. अंतिम रक्कम संस्थेच्या नियमांनुसार.');

// ── Main ──
export function reply(raw, lang) {
  const input = String(raw || '').trim();
  const s = input.toLowerCase();

  // Button ids
  if (s === 'menu' || s === 'start') return {
    text: [L(lang, 'How can I help you? Choose a topic or type your question.', 'मी आपली कशी मदत करू? विषय निवडा किंवा प्रश्न लिहा.')],
    options: menuOptions(lang),
  };
  if (s.startsWith('loan:')) { const x = loans.find((l) => l.slug === s.slice(5)); if (x) return loanReply(x, lang); }
  if (s.startsWith('deposit:')) { const x = deposits.find((d) => d.slug === s.slice(8)); if (x) return depositReply(x, lang); }
  if (s.startsWith('cat:')) {
    const c = loanCategories.find((x) => x.id === s.slice(4));
    const list = loans.filter((l) => l.category === c?.id);
    if (list.length === 1) return loanReply(list[0], lang);
    if (c) return {
      text: [`**${tx(lang, c.name)}**`, L(lang, 'Choose a loan:', 'कर्ज योजना निवडा:')],
      options: [...list.map((l) => ({ label: `${tx(lang, l.name)} · ${rateRange(l) ?? '—'}`, q: `loan:${l.slug}` })), backToMenu(lang)],
    };
  }

  // Safety first: personal / secret details
  if (isSensitive(input)) return {
    text: [
      L(lang, '⚠️ Please do not share your OTP, PIN, password, Aadhaar, PAN, card or account number here.', '⚠️ कृपया येथे आपला ओटीपी, पिन, पासवर्ड, आधार, पॅन, कार्ड किंवा खाते क्रमांक लिहू नका.'),
      L(lang, 'Our society will never ask for your OTP or PIN. Nothing you type here is saved or sent.', 'आमची संस्था कधीही आपला ओटीपी किंवा पिन विचारत नाही. येथे लिहिलेले काहीही जतन किंवा पाठवले जात नाही.'),
      L(lang, 'For your own account, please call or visit the office.', 'आपल्या खात्याबद्दल माहितीसाठी कृपया कॉल करा किंवा कार्यालयात भेट द्या.'),
    ],
    links: callLinks(lang),
    options: [backToMenu(lang)],
  };

  // Account-specific questions → staff
  if (/\b(balance|my account|my loan|status|statement|passbook entry|shillak)\b/i.test(s) || /(शिल्लक|माझे खाते|माझे कर्ज)/.test(s)) return {
    text: [L(lang,
      'I can only answer general questions. For your balance, loan status or account details, please call or visit the office.',
      'मी फक्त सर्वसाधारण माहिती देऊ शकतो. शिल्लक, कर्जाची स्थिती किंवा खात्याच्या माहितीसाठी कृपया कॉल करा किंवा कार्यालयात भेट द्या.')],
    links: callLinks(lang),
    options: [backToMenu(lang)],
  };

  // Daily Savings calculation: "200 daily", "दररोज 150", "100 for 200 days"
  const nums = (input.match(/\d[\d,]*/g) || []).map((n) => Number(n.replace(/,/g, '')));
  if (nums.length && (has(s, words.daily) || /day|दिवस/.test(s))) {
    const daily = nums[0];
    const days = Math.min(Math.max(nums[1] || dailyScheme.example.days, 1), 3650);
    if (daily > 0 && daily <= 100000) {
      const r = dailyCollection(daily, days, dailyScheme.rateMin);
      return {
        text: [
          L(lang, `**${inr(daily)} a day for ${days} days** at ${dailyScheme.rateMin}% p.a.:`, `**दररोज ${inr(daily)}, ${days} दिवस** (वार्षिक ${dailyScheme.rateMin}%):`),
          L(lang, `You deposit: ${inr(r.deposited)}`, `एकूण जमा: ${inr(r.deposited)}`),
          L(lang, `Approx. interest: ${inr(r.interest)}`, `अंदाजे व्याज: ${inr(r.interest)}`),
          L(lang, `Approx. maturity: ${inr(r.maturity)}`, `अंदाजे मुदतपूर्ती रक्कम: ${inr(r.maturity)}`),
          disclaimer(lang),
        ],
        links: [{ label: L(lang, 'Open calculator', 'कॅल्क्युलेटर उघडा'), href: '#calc-daily', kind: 'page' }, ...callLinks(lang)],
        options: [{ label: L(lang, 'About the scheme', 'योजनेची माहिती'), q: 'deposit:daily-collection' }, backToMenu(lang)],
      };
    }
  }

  // A named scheme (most specific first)
  for (const [q, list] of Object.entries(schemeWords)) {
    if (!has(s, list)) continue;
    if (q.startsWith('deposit:') && has(s, words.loan)) {
      // "FD loan", "loan against RD" → the loan, not the deposit
      const against = { 'deposit:fixed': 'loan:fd-loan', 'deposit:recurring': 'loan:rd-loan' }[q];
      if (against) return reply(against, lang);
      continue;
    }
    return reply(q, lang);
  }

  if (has(s, words.human)) return {
    text: [L(lang,
      'Our staff will be happy to help. Please call or message us on WhatsApp. For a complaint, you can also use the Contact page.',
      'आमचे कर्मचारी आपली मदत करतील. कृपया कॉल करा किंवा व्हॉट्सॲपवर संदेश पाठवा. तक्रारीसाठी संपर्क पृष्ठही वापरू शकता.')],
    links: [...callLinks(lang), { label: L(lang, 'Contact page', 'संपर्क पृष्ठ'), href: '#contact', kind: 'page' }],
    options: [backToMenu(lang)],
  };

  if (s === 'docs' || has(s, words.docs) || has(s, words.apply) || has(s, words.member)) return {
    text: [L(lang,
      'Forms and the list of documents are available at our office. Call us and we will tell you what to bring.',
      'फॉर्म व कागदपत्रांची यादी आमच्या कार्यालयात उपलब्ध आहे. कॉल करा, काय आणायचे ते आम्ही सांगू.')],
    links: callLinks(lang),
    options: [backToMenu(lang)],
  };

  if (has(s, words.emi)) return {
    text: [L(lang, 'Use our EMI calculator to see the monthly instalment for any loan.', 'कोणत्याही कर्जाचा मासिक हप्ता पाहण्यासाठी आमचा ईएमआय कॅल्क्युलेटर वापरा.'), disclaimer(lang)],
    links: [{ label: L(lang, 'EMI calculator', 'ईएमआय कॅल्क्युलेटर'), href: '#calc-emi', kind: 'page' }],
    options: [{ label: L(lang, 'Loans', 'कर्ज योजना'), q: 'loans' }, backToMenu(lang)],
  };

  if (s === 'rates' || has(s, words.rate)) {
    const line = (x) => `• ${tx(lang, x.name)}: ${rateRange(x) ? (x.rateType === 'aboveFd' ? L(lang, `${rateRange(x)} above FD rate`, `मुदत ठेव दरापेक्षा ${rateRange(x)} जास्त`) : `${rateRange(x)}`) : L(lang, 'please call', 'कृपया कॉल करा')}`;
    return {
      text: [
        L(lang, '**Loan rates** (per year)', '**कर्जाचे व्याजदर** (वार्षिक)'), loans.map(line).join('\n'),
        L(lang, '**Deposit rates** (per year)', '**ठेवींचे व्याजदर** (वार्षिक)'), deposits.map(line).join('\n'),
      ],
      links: [{ label: L(lang, 'Interest rates page', 'व्याजदर पृष्ठ'), href: '#rates', kind: 'page' }, ...callLinks(lang)],
      options: [backToMenu(lang)],
    };
  }

  if (s === 'loans' || has(s, words.loan)) return {
    text: [L(lang, 'We offer these loans. Choose a type:', 'आमच्या कर्ज योजना. प्रकार निवडा:')],
    options: [...loanCategories.map((c) => ({ label: tx(lang, c.name), q: `cat:${c.id}` })), { label: L(lang, 'EMI calculator', 'ईएमआय कॅल्क्युलेटर'), q: 'emi' }, backToMenu(lang)],
  };

  if (s === 'deposits' || has(s, words.deposit)) return {
    text: [L(lang, 'Our deposit schemes:', 'आमच्या ठेव योजना:')],
    options: [...deposits.map((d) => ({ label: `${tx(lang, d.name)}${rateRange(d) ? ' · ' + rateRange(d) : ''}`, q: `deposit:${d.slug}` })), backToMenu(lang)],
  };

  if (s === 'branch' || has(s, words.branch)) {
    const b = branches[0];
    return {
      text: [
        `**${tx(lang, b.name)}**`,
        L(lang, 'Address: ', 'पत्ता: ') + (b.address ? tx(lang, b.address) : L(lang, 'details coming soon', 'माहिती लवकरच')),
        L(lang, 'Timings: ', 'वेळ: ') + (b.hours || siteConfig.hours ? tx(lang, b.hours || siteConfig.hours) : L(lang, 'details coming soon, please call before visiting', 'माहिती लवकरच, भेटीपूर्वी कृपया कॉल करा')),
        L(lang, 'Phone: ', 'फोन: ') + siteConfig.phones.map((p) => `${p.number} (${tx(lang, p.label)})`).join(', '),
      ],
      links: [{ label: L(lang, 'Branches page', 'शाखा पृष्ठ'), href: '#branches', kind: 'page' }, ...callLinks(lang)],
      options: [backToMenu(lang)],
    };
  }

  if (has(s, words.contact)) return {
    text: [
      L(lang, 'You can reach us here:', 'आमच्याशी संपर्क:'),
      siteConfig.phones.map((p) => `📞 ${p.number} (${tx(lang, p.label)})`).join('\n') + (siteConfig.email ? `\n✉️ ${siteConfig.email}` : ''),
    ],
    links: callLinks(lang),
    options: [backToMenu(lang)],
  };

  if (has(s, words.about)) return {
    text: [
      `**${tx(lang, siteConfig.name)}**`,
      tx(lang, about.intro)[0],
      `**${tx(lang, about.mission.title)}:** ${tx(lang, about.mission.text)}`,
      `**${tx(lang, about.vision.title)}:** ${tx(lang, about.vision.text)}`,
      `**${tx(lang, about.values.title)}:**\n• ` + tx(lang, about.values.list).join('\n• '),
      L(lang, `Serving members since ${tx(lang, siteConfig.established)}.`, `${tx(lang, siteConfig.established)} पासून सभासदांच्या सेवेत.`),
      `✨ ${tx(lang, about.closing)}`,
    ],
    links: [{ label: L(lang, 'About us', 'आमच्याविषयी'), href: '#about', kind: 'page' }],
    options: [backToMenu(lang)],
  };

  if (has(s, words.thanks)) return {
    text: [L(lang, 'You are welcome. Anything else?', 'आपले स्वागत आहे. आणखी काही मदत हवी आहे का?')],
    options: menuOptions(lang),
  };

  if (has(s, words.greet) || has(s, words.menu)) return reply('menu', lang);

  // Not understood
  return {
    text: [L(lang,
      'Sorry, I did not understand that. Please choose a topic below, or call us and our staff will help.',
      'माफ करा, मला समजले नाही. कृपया खालील विषय निवडा किंवा कॉल करा, आमचे कर्मचारी मदत करतील.')],
    links: callLinks(lang),
    options: menuOptions(lang),
  };
}

// First message when the chat opens
export function welcome(lang) {
  return {
    text: [
      L(lang, `Namaskar! I am the help assistant of ${tx(lang, siteConfig.shortName)}.`, `नमस्कार! मी ${tx(lang, siteConfig.shortName)}चा मदत सहाय्यक आहे.`),
      L(lang, 'I answer general questions about our loans, deposits and rates. I cannot see your account.', 'मी आमच्या कर्ज, ठेव योजना व व्याजदरांबद्दल सर्वसाधारण माहिती देतो. मला आपले खाते दिसत नाही.'),
      L(lang, '🔒 We will never ask for your OTP, PIN or password.', '🔒 आम्ही कधीही आपला ओटीपी, पिन किंवा पासवर्ड विचारत नाही.'),
    ],
    options: menuOptions(lang),
  };
}
