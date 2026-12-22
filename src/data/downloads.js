// Downloadable PDFs. file: path in /public/downloads/, e.g. '/downloads/membership-form.pdf'.
// While file is null, the row shows "Coming soon".

export const downloads = [
  {
    group: { en: 'Account opening', mr: 'खाते उघडणे' },
    items: [
      { title: 'Membership application form', file: null },
      { title: 'Saving / current account opening form', file: null },
      { title: 'KYC documents checklist', file: null },
      { title: 'Nomination form', file: null },
    ],
  },
  {
    group: { en: 'Loans', mr: 'कर्ज' },
    items: [
      { title: 'Loan application form', file: null },
      { title: 'Guarantor form', file: null },
      { title: 'Gold loan form', file: null },
    ],
  },
  {
    group: { en: 'Reports', mr: 'अहवाल' },
    items: [
      { title: 'Annual report 2025–26', file: null },
      { title: 'Annual report 2024–25', file: null },
    ],
  },
];
