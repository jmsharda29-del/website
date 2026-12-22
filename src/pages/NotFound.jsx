import Button from '../components/common/Button';
import { useLang } from '../lib/i18n';

export default function NotFound() {
  const { t } = useLang();
  return (
    <section className="section notfound">
      <div className="wrap">
        <strong className="nf-code">404</strong>
        <h1>{t('notFound.title')}</h1>
        <p>{t('notFound.text')}</p>
        <Button href="#home">{t('notFound.home')}</Button>
      </div>
    </section>
  );
}
