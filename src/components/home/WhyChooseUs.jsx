import SectionTitle from '../common/SectionTitle';
import Icon from '../common/Icon';
import { benefits } from '../../data/benefits';
import { siteConfig } from '../../data/siteConfig';
import { useLang } from '../../lib/i18n';

// Member benefits (data/benefits.js)
export default function WhyChooseUs() {
  const { t, tx } = useLang();
  return (
    <section className="section tint">
      <div className="wrap">
        <SectionTitle title={t('home.whyTitle')} sub={tx(siteConfig.taglines.trust)} />
        <ul className="benefits">
          {benefits.map((b) => (
            <li key={b.en}>
              <span className="benefit-icon"><Icon name={b.icon} size={26} /></span>
              {tx(b)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
