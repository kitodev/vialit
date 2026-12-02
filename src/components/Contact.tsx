import { useState, type FormEvent } from 'react';
import type { Strings } from '../i18n';
import { site } from '../content/site';

export function Contact({ t }: { t: Strings }) {
  const [sent, setSent] = useState(false);
  const f = t.contact.form;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);

    if (site.formEndpoint) {
      const res = await fetch(site.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) setSent(true);
      return;
    }

    // No form backend configured: open the visitor's e-mail client instead.
    const subject = encodeURIComponent(`${site.brandName} - ${data.get('name') ?? ''}`);
    const body = encodeURIComponent(`${data.get('message') ?? ''}\n\n${data.get('name') ?? ''}\n${data.get('email') ?? ''}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section id="kapcsolat" className="section contact" aria-labelledby="contact-title">
      <div className="container contact__grid">
        <div>
          <h2 id="contact-title" className="section__title">
            {t.contact.heading}
          </h2>
          <p>{t.contact.intro}</p>

          <address className="contact__details">
            <dl>
              <div>
                <dt>{t.contact.phone}</dt>
                <dd>
                  <a href={`tel:${site.phone.replace(/\s/g, '')}`}>{site.phone}</a>
                </dd>
              </div>
              <div>
                <dt>{t.contact.email}</dt>
                <dd>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </dd>
              </div>
              <div>
                <dt>{t.contact.address}</dt>
                <dd>
                  {site.address.postalCode} {site.address.city}, {site.address.street}
                </dd>
              </div>
            </dl>
          </address>

          {site.mapEmbedUrl && (
            <iframe
              className="contact__map"
              title={f.mapTitle}
              src={site.mapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          )}
        </div>

        {sent ? (
          <p className="contact__sent" role="status">
            {f.sent}
          </p>
        ) : (
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="cf-name">{f.name}</label>
              <input id="cf-name" name="name" type="text" autoComplete="name" required />
            </div>
            <div className="field">
              <label htmlFor="cf-email">{f.email}</label>
              <input id="cf-email" name="email" type="email" autoComplete="email" required />
            </div>
            <div className="field">
              <label htmlFor="cf-message">{f.message}</label>
              <textarea id="cf-message" name="message" rows={6} required />
            </div>
            <div className="field field--check">
              <input id="cf-consent" name="consent" type="checkbox" required />
              <label htmlFor="cf-consent">{f.consent}</label>
            </div>
            <button className="btn btn--primary" type="submit">
              {f.submit}
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
