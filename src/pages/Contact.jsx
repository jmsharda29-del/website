import { useState } from 'react';
import EmailLink from '../components/common/EmailLink';
import { Phone, Mail, Clock, MapPin, CheckCircle2 } from 'lucide-react';
import PageBanner from '../components/common/PageBanner';
import Tbc from '../components/common/Tbc';
import { WhatsApp } from '../components/common/Icon';
import { siteConfig } from '../data/siteConfig';
import { branches } from '../data/branches';
import { usePersist } from '../lib/persist';
import { useLang } from '../lib/i18n';

const empty = { name: '', phone: '', email: '', type: 'enquiry', branch: branches[0]?.id || '', message: '' };

export default function Contact() {
  const { t, tx } = useLang();
  const [form, setForm] = usePersist('contact.form', empty);
  const [status, setStatus] = useState(null); // null | name of sender
  const [errors, setErrors] = useState({});

  const set = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: null }); };

  // 10-digit Indian mobile; accepts spaces, dashes and a +91 / 91 prefix
  const cleanMobile = (v) => { let d = v.replace(/\D/g, ''); if (d.length === 12 && d.startsWith('91')) d = d.slice(2); return d; };

  const submit = (e) => {
    e.preventDefault();
    const mobile = cleanMobile(form.phone);
    const err = {};
    if (!form.name.trim()) err.name = t('contact.errName');
    if (!/^[6-9]\d{9}$/.test(mobile)) err.phone = t('contact.errPhone');
    if (!form.message.trim()) err.message = t('contact.errMessage');
    setErrors(err);
    const first = ['name', 'phone', 'message'].find((k) => err[k]);
    if (first) { setStatus(null); document.getElementById('c-' + first)?.focus(); return; }
    // Opens WhatsApp with the message ready to send to the office
    const branch = branches.find((b) => b.id === form.branch);
    const text = t('wa.contact', {
      n: form.name.trim(), p: mobile, ty: t('contact.' + form.type), b: branch ? tx(branch.name) : '', m: form.message.trim(),
    });
    window.open(`https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
    setStatus(form.name.trim());
    setForm(empty);
  };

  const err = (k) => errors[k] ? { 'aria-invalid': true, 'aria-describedby': `c-${k}-err` } : {};
  const msg = (k) => errors[k] && <span className="field-err" id={`c-${k}-err`} role="alert">{errors[k]}</span>;

  return (
    <>
      <PageBanner title={t('nav.contactFull')} intro={t('contact.sub')} />
      <section className="section">
        <div className="wrap contact-page">
          <form className="form" onSubmit={submit} noValidate>
            <h2 className="h-sm">{t('contact.title')}</h2>
            <div className="form-row">
              <label>{t('contact.name')}<input id="c-name" value={form.name} onChange={set('name')} autoComplete="name" required {...err('name')} />{msg('name')}</label>
              <label>{t('contact.phone')}<input id="c-phone" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" inputMode="tel" required {...err('phone')} />{msg('phone')}</label>
            </div>
            <div className="form-row">
              <label>{t('contact.email')}<input id="c-email" type="email" value={form.email} onChange={set('email')} autoComplete="email" /></label>
              <label>{t('contact.type')}
                <select id="c-type" value={form.type} onChange={set('type')}>
                  <option value="enquiry">{t('contact.enquiry')}</option>
                  <option value="feedback">{t('contact.feedback')}</option>
                  <option value="grievance">{t('contact.grievance')}</option>
                </select>
              </label>
            </div>
            <label>{t('contact.branch')}
              <select id="c-branch" value={form.branch} onChange={set('branch')}>
                {branches.map((b) => <option key={b.id} value={b.id}>{tx(b.name)}</option>)}
              </select>
            </label>
            <label>{t('contact.message')}<textarea id="c-message" rows={5} value={form.message} onChange={set('message')} required {...err('message')} />{msg('message')}</label>
            {form.type === 'grievance' && <p className="fine">{t('contact.grievanceNote')}</p>}
            {status && (
              <p className="form-msg ok" role="status"><CheckCircle2 size={18} aria-hidden="true" /> {t('contact.sentWa', { n: status })}</p>
            )}
            <p className="fine">{t('contact.waNote')}</p>
            <button className="btn btn-primary" type="submit"><WhatsApp /> {t('contact.submitWa')}</button>
          </form>

          <aside className="contact-card light">
            <h2 className="h-xs">{t('common.headOffice')}</h2>
            <p><MapPin size={18} aria-hidden="true" /> {siteConfig.address ? tx(siteConfig.address) : <Tbc />}</p>
            {siteConfig.phones.map((p) => (
              <p key={p.href}><Phone size={18} aria-hidden="true" /> <span><a href={`tel:${p.href}`}>{p.number}</a> <small className="ph-label">{tx(p.label)}</small></span></p>
            ))}
            <p><Mail size={18} aria-hidden="true" /> {siteConfig.email ? <EmailLink /> : <Tbc />}</p>
            <p className="hours"><Clock size={18} aria-hidden="true" /> {siteConfig.hours ? tx(siteConfig.hours) : <Tbc />}</p>
          </aside>
        </div>
      </section>
    </>
  );
}
