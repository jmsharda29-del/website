import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { MessageCircle, X, Send, Phone, ArrowRight, RotateCcw } from 'lucide-react';
import { WhatsApp } from './Icon';
import { reply, welcome, mask } from '../../lib/chatbot';
import { useLang } from '../../lib/i18n';
import en from '../../i18n/en.json';
import mr from '../../i18n/mr.json';

const dict = { en, mr };

// Help chat (rule-based). Messages live only in this browser tab: nothing is saved or sent.
// Answers come from lib/chatbot.js, which reads the same data files as the website.

// **bold** and line breaks only — no HTML from the user is ever rendered
function Rich({ text }) {
  return text.split('\n').map((line, i) => (
    <span key={i} className="cb-line">
      {line.split(/(\*\*[^*]+\*\*)/).map((part, j) =>
        part.startsWith('**') ? <b key={j}>{part.slice(2, -2)}</b> : part)}
    </span>
  ));
}

export default function Chatbot() {
  const { lang: siteLang } = useLang();
  // The chat has its own language choice; it starts in the site's language
  const [lang, setLang] = useState(siteLang);
  const t = (k) => dict[lang][k] ?? k;
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([]);
  const [input, setInput] = useState('');
  const list = useRef(null);
  const field = useRef(null);
  const launcher = useRef(null);

  // Start (or restart) the conversation in the current language
  const reset = (l = lang) => setMsgs([{ from: 'bot', ...welcome(l) }]);
  const chooseLang = (l) => { if (l !== lang) { setLang(l); reset(l); } };
  useEffect(() => { if (open && msgs.length === 0) reset(); }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  // Site language switched → follow it
  useEffect(() => { setLang(siteLang); if (msgs.length) reset(siteLang); }, [siteLang]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the newest message in view
  useEffect(() => { list.current?.scrollTo({ top: list.current.scrollHeight, behavior: 'smooth' }); }, [msgs]);

  // Esc closes; focus moves into the chat and back to the button
  useEffect(() => {
    if (!open) return;
    field.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps
  const close = () => { setOpen(false); launcher.current?.focus(); };

  // Typed Marathi gets a Marathi answer, whatever the site language
  const ask = (text, label) => {
    const answerLang = /[\u0900-\u097F]/.test(label || text) ? 'mr' : lang;
    setMsgs((m) => [...m, { from: 'user', text: mask(label || text) }, { from: 'bot', ...reply(text, answerLang) }]);
  };

  const submit = (e) => {
    e.preventDefault();
    const v = input.trim();
    if (!v) return;
    ask(v);
    setInput('');
  };

  const linkIcon = (k) => (k === 'call' ? <Phone size={15} aria-hidden="true" /> : k === 'wa' ? <WhatsApp width={15} height={15} /> : <ArrowRight size={15} aria-hidden="true" />);
  const last = msgs.length - 1;

  return (
    <>
      <button
        ref={launcher}
        className={`fab fab-chat${open ? ' hidden' : ''}`}
        onClick={() => setOpen(true)}
        aria-label={t('chat.open')}
        title={t('chat.open')}
        aria-expanded={open}
        aria-controls="chatbot"
      >
        <MessageCircle size={24} aria-hidden="true" />
      </button>

      {open && createPortal(
        <section id="chatbot" className="chatbot" role="dialog" aria-label={t('chat.title')}>
          <header className="cb-head">
            <span className="cb-avatar"><MessageCircle size={20} aria-hidden="true" /></span>
            <div>
              <strong>{t('chat.title')}</strong>
              <small>{t('chat.sub')}</small>
            </div>
            <button className="cb-icon" onClick={() => reset()} aria-label={t('chat.restart')} title={t('chat.restart')}><RotateCcw size={18} /></button>
            <button className="cb-icon" onClick={close} aria-label={t('chat.close')} title={t('chat.close')}><X size={20} /></button>
          </header>

          <div className="cb-lang" role="group" aria-label="Language / भाषा">
            <button onClick={() => chooseLang('en')} aria-pressed={lang === 'en'} lang="en">English</button>
            <button onClick={() => chooseLang('mr')} aria-pressed={lang === 'mr'} lang="mr">मराठी</button>
          </div>

          <div className="cb-list" ref={list} aria-live="polite">
            {msgs.map((m, i) => (
              <div key={i} className={`cb-msg ${m.from}`}>
                {m.from === 'user' ? <p className="cb-bubble">{m.text}</p> : (
                  <>
                    <div className="cb-bubble">
                      {m.text.map((p, j) => <p key={j}><Rich text={p} /></p>)}
                    </div>
                    {m.links?.length > 0 && (
                      <div className="cb-links">
                        {m.links.map((l) => (
                          <a key={l.href} className={`cb-link ${l.kind}`} href={l.href}
                            {...(l.kind === 'wa' ? { target: '_blank', rel: 'noopener' } : {})}
                            onClick={() => { if (l.kind === 'page' && innerWidth < 680) setOpen(false); }}>
                            {linkIcon(l.kind)} {l.label}
                          </a>
                        ))}
                      </div>
                    )}
                    {i === last && m.options?.length > 0 && (
                      <div className="cb-options">
                        {m.options.map((o) => <button key={o.q} onClick={() => ask(o.q, o.label)}>{o.label}</button>)}
                      </div>
                    )}
                  </>
                )}
              </div>
            ))}
          </div>

          <form className="cb-form" onSubmit={submit}>
            <input
              ref={field}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('chat.placeholder')}
              aria-label={t('chat.placeholder')}
              autoComplete="off"
              maxLength={200}
            />
            <button type="submit" aria-label={t('chat.send')} disabled={!input.trim()}><Send size={18} /></button>
          </form>
          <p className="cb-note">{t('chat.note')}</p>
        </section>,
        document.body,
      )}
    </>
  );
}
