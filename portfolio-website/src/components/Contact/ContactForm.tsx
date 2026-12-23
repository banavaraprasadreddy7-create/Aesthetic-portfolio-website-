import { LoaderCircle, Send } from 'lucide-react';
import { useRef, useState, type FormEvent } from 'react';
import { contactPurposes } from '../../data/contact';

const deliveryError = 'The message could not be sent. Please try again or use the email link.';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [notice, setNotice] = useState('');
  const pending = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const fields = new FormData(form);
    pending.current = true;
    setState('sending');
    setNotice('Sending…');
    try {
      const response = await fetch(import.meta.env.VITE_CONTACT_API || '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(fields)),
        signal: AbortSignal.timeout(30_000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(typeof result?.message === 'string' ? result.message : deliveryError);
      }
      form.reset();
      setNotice('Your message was sent.');
      setState('sent');
    } catch (error) {
      setNotice(error instanceof Error && error.name === 'Error'
        ? error.message
        : deliveryError);
      setState('error');
    } finally {
      pending.current = false;
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-label="Send a message">
      <fieldset disabled={state === 'sending'}>
        <legend className="sr-only">Contact details and message</legend>
        <div className="form-row">
          <label>Full Name<input name="name" autoComplete="name" required maxLength={90} /></label>
          <label>Email Address<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
        </div>
        <label>Subject<input name="subject" required maxLength={140} /></label>
        <label>Purpose of Contact
          <select name="purpose" defaultValue="" required>
            <option value="" disabled>Select a purpose</option>
            {contactPurposes.map((purpose) => <option key={purpose}>{purpose}</option>)}
          </select>
        </label>
        <label>Message<textarea name="message" required minLength={10} maxLength={5000} rows={5} /></label>
        <div className="form-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
        <button className="button button-primary" type="submit" aria-busy={state === 'sending'}>
          {state === 'sending' ? <><LoaderCircle className="contact-spinner" size={17} aria-hidden="true" /> Sending…</> : <>Send Message <Send size={17} aria-hidden="true" /></>}
        </button>
      </fieldset>
      <p className={state === 'sending' ? 'sr-only' : `form-notice ${state}`} role="status">{notice}</p>
    </form>
  );
}
