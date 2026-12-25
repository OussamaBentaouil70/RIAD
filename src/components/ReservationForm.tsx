import { useState, useEffect, type FormEvent } from 'react';
import PhoneInput, { isValidPhoneNumber, type Value as PhoneValue, type Country } from 'react-phone-number-input';
import { waLink } from '../lib/whatsapp';

type ReservationFormProps = {
  prefillMessage?: string;
};

type Status = 'idle' | 'submitting' | 'success' | 'error';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const FALLBACK_COUNTRY: Country = 'MA';

// Cached across all ReservationForm instances on the page (hero + final
// CTA both mount one) so the visitor's IP is only looked up once.
let countryLookup: Promise<Country> | null = null;
function detectVisitorCountry(): Promise<Country> {
  if (!countryLookup) {
    countryLookup = fetch('https://get.geojs.io/v1/ip/country.json', { signal: AbortSignal.timeout(4000) })
      .then((res) => res.json())
      .then((data) => {
        const code = typeof data?.country === 'string' ? data.country.toUpperCase() : '';
        return /^[A-Z]{2}$/.test(code) ? (code as Country) : FALLBACK_COUNTRY;
      })
      .catch(() => FALLBACK_COUNTRY);
  }
  return countryLookup;
}

export default function ReservationForm({ prefillMessage }: ReservationFormProps) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState<PhoneValue | undefined>();
  const [message, setMessage] = useState(prefillMessage ?? '');
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<Status>('idle');
  const [errors, setErrors] = useState<{ name?: string; email?: string; phone?: string }>({});
  const [errorMessage, setErrorMessage] = useState('');
  const [defaultCountry, setDefaultCountry] = useState<Country>(FALLBACK_COUNTRY);

  useEffect(() => {
    if (prefillMessage) setMessage(prefillMessage);
  }, [prefillMessage]);

  useEffect(() => {
    let cancelled = false;
    detectVisitorCountry().then((country) => {
      // Don't override a country the visitor may have already picked
      // by starting to type their number while this was in flight.
      if (!cancelled && !phone) setDefaultCountry(country);
    });
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function validate() {
    const next: typeof errors = {};
    if (!name.trim()) next.name = 'Please enter your full name.';
    if (!email.trim()) next.email = 'Please enter your email.';
    else if (!EMAIL_RE.test(email)) next.email = 'Please enter a valid email address.';
    if (!phone || !isValidPhoneNumber(phone)) next.phone = 'Please enter a valid phone number.';
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (website) {
      // Honeypot tripped — silently pretend to succeed, don't hit the network.
      setStatus('success');
      return;
    }

    if (!validate()) return;

    setStatus('submitting');
    setErrorMessage('');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, message, website }),
      });
      const data = await res.json().catch(() => ({ success: false }));
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Something went wrong sending your message. Please try again.');
      }
      window.location.href = '/thankyou';
    } catch (err) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong sending your message. Please try again.');
    }
  }

  const labelCls = 'field-label';
  const inputCls = (hasError: boolean) => `field-input ${hasError ? 'field-error' : ''}`;
  const textareaCls = (hasError: boolean) => `field-textarea ${hasError ? 'field-error' : ''}`;
  const phoneWrapperCls = errors.phone ? 'PhoneInput--error' : '';

  if (status === 'success') {
    return (
      <div role="status" className="px-6 py-8 text-center bg-woollight border border-band/40">
        <p className="display text-[22px] mb-2 text-berry">Thank you!</p>
        <p className="text-[14px] text-muted">Your message is on its way — redirecting you now.</p>
      </div>
    );
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit} noValidate>
      {/* Honeypot — hidden from real visitors. Named/attributed to avoid
          password managers (LastPass, Bitwarden, 1Password, Chrome/Edge)
          autofilling it, which used to falsely trip the bot check for
          real visitors and silently drop their submission. */}
      <input
        type="text"
        name="hp_company_url"
        value={website}
        onChange={(e) => setWebsite(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        data-lpignore="true"
        data-1p-ignore="true"
        data-bwignore="true"
        data-form-type="other"
        className="absolute left-[-9999px] top-auto w-px h-px overflow-hidden"
        aria-hidden="true"
      />

      <div>
        <label className={labelCls} htmlFor="rf_name">Full Name</label>
        <input
          id="rf_name"
          className={inputCls(!!errors.name)}
          placeholder="Your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {errors.name && <p className="field-error-text">{errors.name}</p>}
      </div>

      <div>
        <label className={labelCls} htmlFor="rf_email">Email</label>
        <input
          id="rf_email"
          type="email"
          className={inputCls(!!errors.email)}
          placeholder="name@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        {errors.email && <p className="field-error-text">{errors.email}</p>}
      </div>

      <div>
        <label className={labelCls} htmlFor="rf_phone">Phone</label>
        <PhoneInput
          id="rf_phone"
          className={phoneWrapperCls}
          international
          defaultCountry={defaultCountry}
          placeholder="Your phone number"
          value={phone}
          onChange={setPhone}
        />
        {errors.phone && <p className="field-error-text">{errors.phone}</p>}
      </div>

      <div>
        <label className={labelCls} htmlFor="rf_message">Message</label>
        <textarea
          id="rf_message"
          className={textareaCls(false)}
          placeholder="Tell us about the moment you're dreaming of…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>

      <button type="submit" disabled={status === 'submitting'} className="btn-primary w-full justify-center disabled:opacity-60 disabled:cursor-not-allowed">
        {status === 'submitting' ? 'Sending…' : 'Send Reservation Request'}
      </button>

      {status === 'error' && (
        <div role="alert" className="text-[14px] px-4 py-3 bg-woollight text-berry border border-band/40">
          <p>{errorMessage}</p>
          <a href={waLink("Hi Erica! I tried to send a reservation request from your site but it didn't go through.")} target="_blank" rel="noopener" className="link-thread inline-block mt-2">
            Message us on WhatsApp instead
          </a>
        </div>
      )}
    </form>
  );
}
