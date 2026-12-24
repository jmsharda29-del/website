// Branches. address / hours / mapQuery: null = "Details coming soon".
// mapQuery is what Google Maps searches for when "Get directions" is clicked.

export const branches = [
  {
    id: 'head-office',
    name: { en: 'Head Office', mr: 'मुख्य कार्यालय' },
    address: {
      en: 'Omkar Galaxy, Shop No. 6, Galli No. 2, Near Ground, Kasheli Toll Naka, Kasheli – 421302',
      mr: 'ओंकार गॅलेक्सी, शॉप नं. 6, गल्ली नं. 2, ग्राउंडजवळ, काशेळी टोल नाका, काशेळी – 421302',
    },
    phone: '+91 84339 63171',
    hours: {
    en: 'Mon to Fri 10am-4pm\nClosed on 2nd and 4th Saturday',
    mr: 'सोम ते शुक्र सकाळी 10 ते दुपारी 4\nदुसरा व चौथा शनिवार बंद',
  },
    mapQuery: null, // TBC
    isHead: true,
  },
];
