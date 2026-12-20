import { useState, type FormEvent } from 'react';
import { CONTACT_PHONE_RAW, WHATSAPP_BASE_URL } from '../data/assets';
import type { LocaleBundle } from '../types';

interface ContactSectionProps {
  t: LocaleBundle;
}

export function ContactSection({ t }: ContactSectionProps) {
  const c = t.contact;
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'success'>('idle');
  const [waHref, setWaHref] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedMessage) {
      setStatus('error');
      setWaHref('');
      return;
    }

    const waText = encodeURIComponent(
      `${c.waGreeting} ${trimmedName}.\n${trimmedMessage}`
    );
    setWaHref(`${WHATSAPP_BASE_URL}?text=${waText}`);
    setStatus('success');
  };

  return (
    <div className="split">
      <div>
        <h2>{c.detailsH2}</h2>
        <ul className="contact-list">
          <li>
            <span>&#128205;</span> {c.city}
          </li>
        </ul>
        <p style={{ color: '#625d51' }}>{c.freeNote}</p>
        <p className="actions">
          <a className="btn" href={`tel:${CONTACT_PHONE_RAW}`}>
            {c.callBtn}
          </a>
          <a
            className="btn secondary"
            href="https://api.whatsapp.com/send/?phone=972546569895&text=%D7%94%D7%99%D7%99+%D7%91%D7%A8%2C+%D7%94%D7%92%D7%A2%D7%AA%D7%99+%D7%93%D7%A8%D7%9A+%D7%94%D7%90%D7%AA%D7%A8+%D7%95%D7%90%D7%A9%D7%9E%D7%97+%D7%9C%D7%AA%D7%90%D7%9D+%D7%A9%D7%99%D7%97%D7%AA+%D7%99%D7%99%D7%A2%D7%95%D7%A5.&type=phone_number&app_absent=0"
            rel="noopener noreferrer"
            target="_blank"
          >
            {c.waBtn}
          </a>
        </p>
      </div>

      <div className="contact">
        <form onSubmit={handleSubmit} noValidate>
          <h2>{c.formH2}</h2>
          <label htmlFor="name">{c.nameLabel} *</label>
          <input
            type="text"
            id="name"
            name="name"
            required
            aria-required="true"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
          />

          <label htmlFor="message">{c.msgLabel} *</label>
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder={c.msgPlaceholder}
            required
            aria-required="true"
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
          />

          <div className="actions" style={{ marginBottom: '8px' }}>
            <button type="submit" className="btn">
              {c.submitWaBtn}
            </button>
          </div>

          <p style={{ fontSize: '0.88rem', color: 'var(--muted)', marginBottom: 0 }}>
            {c.privacyNote}
          </p>

          {status === 'error' && (
            <div role="status" className="form-message error">
              {c.errMsg}
            </div>
          )}

          {status === 'success' && (
            <div role="status" className="form-message success">
              <p style={{ marginBottom: waHref ? '8px' : 0 }}>{c.okMsg}</p>
              {waHref && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ fontWeight: 600, color: 'var(--green)', textDecoration: 'underline' }}
                >
                  {c.submitWaBtn} ↗
                </a>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
