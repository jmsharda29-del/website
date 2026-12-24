// ─────────────────────────────────────────────────────────────
//  SOCIETY DETAILS — name, contact, taglines, registration.
//  Text fields can be a plain string or { en: '...', mr: '...' }.
//  A value of null means "not known yet": the site shows "Details coming soon".
//  Theme colours are in src/styles/index.css (:root variables).
// ─────────────────────────────────────────────────────────────

export const siteConfig = {
  name: {
    en: 'Jai Maa Sharda Co-op. Credit Society Ltd.',
    mr: 'जय माँ शारदा को-ऑप. क्रेडिट सोसायटी लि.',
  },
  shortName: { en: 'Jai Maa Sharda Credit Society', mr: 'जय माँ शारदा क्रेडिट सोसायटी' },

  // Main tagline (under the logo, page title)
  tagline: { en: 'Trust · Cooperation · Prosperity', mr: 'विश्वास · सहकार्य · समृद्धी' },
  // Other taglines (hero, banners, footer)
  taglines: {
    savings: { en: 'Your savings, your progress', mr: 'आपली बचत, आपली प्रगती' },
    dreams: { en: 'Your dreams, our support', mr: 'स्वप्न तुमचे, साथ आमची' },
    trust: { en: 'With the support of your trust', mr: 'आपल्या विश्वासाची साथ' },
    drops: { en: 'Drop by drop, savings grow into wealth', mr: 'थेंब थेंब साचते, बचतीतून संपत्ती वाढते' },
  },

  // Logo image in /public/images (relative path, so it works from any folder). null = drawn emblem.
  logo: 'images/logo.png',
  established: { en: '1987–88', mr: '1987–88' },
  registrationNo: 'बीओएम/डब्लूपी/आरएसआर/सी/आर/११०८/सन ८७-८८',

  // Phones: first one is the main number (top bar, call button)
  phones: [
    { number: '+91 84339 63171', href: '+918433963171', label: { en: 'Main', mr: 'मुख्य' }, status: 'tbc' },
  ],
  whatsapp: '918433963171', // country code + number, no "+" or spaces — TBC: confirm this number uses WhatsApp

  // Not known yet → shown as "Details coming soon"
  email: 'jmsharda29@gmail.com',
  hours: {
    en: 'Mon to Fri 10am-4pm\nClosed on 2nd and 4th Saturday',
    mr: 'सोम ते शुक्र सकाळी 10 ते दुपारी 4\nदुसरा व चौथा शनिवार बंद',
  },
  address: {
    en: 'Omkar Galaxy, Shop No. 6, Galli No. 2, Near Ground, Kasheli Toll Naka, Kasheli – 421302',
    mr: 'ओंकार गॅलेक्सी, शॉप नं. 6, गल्ली नं. 2, ग्राउंडजवळ, काशेळी टोल नाका, काशेळी – 421302',
  },

  social: {
    facebook: null,
    instagram: null,
    youtube: null,
  },

  // Shown once in the footer while parts of the site are placeholders. Set to null when complete.
  demoNote: {
    en: 'Some details (board members, deposit rates) are still being added.',
    mr: 'काही माहिती (संचालक मंडळ, ठेवींचे व्याजदर) लवकरच उपलब्ध होईल.',
  },
};

export const mainPhone = siteConfig.phones[0];

// Email link: phones open their mail app (mailto); computers often have no mail app set up,
// so there the link opens a new Gmail message in the browser instead.
export function emailLink(email = siteConfig.email) {
  const phone = typeof navigator !== 'undefined' && /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  return phone
    ? { href: `mailto:${email}` }
    : { href: `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`, target: '_blank', rel: 'noopener' };
}
