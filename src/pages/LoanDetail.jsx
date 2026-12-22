import SchemeDetail from '../components/common/SchemeDetail';
import NotFound from './NotFound';
import { loans, loanCategories } from '../data/loans';
import { useLang } from '../lib/i18n';

export default function LoanDetail({ slug }) {
  const { tx } = useLang();
  const scheme = loans.find((l) => l.slug === slug);
  if (!scheme) return <NotFound />;
  const cat = loanCategories.find((c) => c.id === scheme.category);
  return <SchemeDetail scheme={scheme} kind="loan" all={loans} groupName={cat && tx(cat.name)} />;
}
