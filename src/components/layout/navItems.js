import { deposits } from '../../data/deposits';
import { loansByCategory } from '../../data/loans';

// The main menu. type 'mega' = big panel, 'drop' = small list.
// Loans are grouped by category; deposits list the featured scheme first.
// Used by Header, MegaMenu, MobileMenu and the Sitemap page.
export const navItems = [
  { key: 'nav.home', href: '#home' },
  { key: 'nav.about', href: '#about' }, // sub-pages hidden until board / chairman details exist
  { key: 'nav.deposits', href: '#deposits', type: 'mega', kind: 'deposit', schemes: deposits, allKey: 'nav.allDeposits' },
  { key: 'nav.loans', href: '#loans', type: 'mega', kind: 'loan', groups: loansByCategory, allKey: 'nav.allLoans' },
  { key: 'nav.rates', href: '#rates' },
  {
    key: 'nav.calculators', href: '#calculators', type: 'drop',
    children: [
      { key: 'nav.emi', href: '#calc-emi' },
      { key: 'nav.daily', href: '#calc-daily' },
    ],
  },
  { key: 'nav.branches', href: '#branches' },
];

// Flat list of { label, href, featured, group } for a mega item (mobile menu, sitemap)
export function megaLinks(item, t, tx) {
  if (item.groups)
    return item.groups.flatMap((g) =>
      g.loans.map((s, i) => ({ label: tx(s.name), href: `#${item.kind}-${s.slug}`, group: i === 0 ? tx(g.name) : null })));
  return item.schemes.map((s) => ({ label: tx(s.name), href: `#${item.kind}-${s.slug}`, featured: s.featured }));
}
