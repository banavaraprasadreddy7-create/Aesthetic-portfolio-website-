import { ArrowRight } from 'lucide-react';
import { useState, type FormEvent } from 'react';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [notice, setNotice] = useState('');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === 'sending') return;
    const form = event.currentTarget;
    setState('sending');
    setNotice('Sending…');
    try {
      const response = await fetch(import.meta.env.VITE_CONTACT_API || '/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(18_000),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || result?.success !== true) {
        throw new Error(typeof result?.message === 'string' ? result.message : 'The message could not be sent. Please try again or use the email link.');
      }
      form.reset();
      setNotice('Your message was sent.');
      setState('sent');
    } catch (error) {
      setNotice(error instanceof Error && error.name === 'Error'
        ? error.message
        : 'The message could not be sent. Please try again or use the email link.');
      setState('error');
    }
  }

  return (
    <form className="contact-form" onSubmit={submit} aria-label="Send a message" aria-busy={state === 'sending'}>
      <div className="form-row">
        <label>Name<input name="name" autoComplete="name" required maxLength={90} /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} /></label>
      </div>
      <label>Subject<input name="subject" maxLength={140} /></label>
      <label>Message<textarea name="message" required minLength={10} maxLength={5000} rows={4} /></label>
      <div className="form-trap" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <button className="button button-primary" type="submit" disabled={state === 'sending'}>
        Send message <ArrowRight size={17} aria-hidden="true" />
      </button>
      <p className={`form-notice ${state}`} role="status">{notice}</p>
    </form>
  );
}
