import SchemeDetail from '../components/common/SchemeDetail';
import NotFound from './NotFound';
import { deposits } from '../data/deposits';

export default function DepositDetail({ slug }) {
  const scheme = deposits.find((d) => d.slug === slug);
  if (!scheme) return <NotFound />;
  return <SchemeDetail scheme={scheme} kind="deposit" all={deposits} />;
}
