import { useState, FormEvent } from 'react';
import { Send, Eye, Loader2, CheckCircle2, AlertTriangle, ArrowUp, X, Mail } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { CONTACT_EMAIL } from '@/lib/data';

export default function ContactForm({ packageSummary }: { packageSummary: string }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [preview, setPreview] = useState(false);

  const composed = `Naam: ${name || '—'}
E-mail: ${email || '—'}
Telefoon: ${phone || '—'}

Wensen of opmerkingen:
${message || '—'}

— Gekozen pakket —
${packageSummary}`;

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const { error } = await supabase.from('contact_requests').insert({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      message: message.trim(),
      package_summary: packageSummary,
    });
    if (error) {
      setStatus('error');
      return;
    }
    setStatus('sent');
    setName('');
    setEmail('');
    setPhone('');
    setMessage('');
  };

  if (status === 'sent') {
    return (
      <section id="contact" className="mx-auto max-w-2xl px-4 py-16">
        <div className="card animate-pop p-10 text-center">
          <CheckCircle2 className="mx-auto h-14 w-14 text-brand-400" />
          <h2 className="mt-5 text-2xl font-extrabold text-white">Aanvraag ontvangen!</h2>
          <p className="mx-auto mt-3 max-w-md text-slate-400">
            Bedankt voor je bericht. We nemen zo snel mogelijk contact met je op — meestal
            binnen één werkdag.
          </p>
          <button onClick={() => setStatus('idle')} className="btn-ghost mt-6">
            Nog een aanvraag versturen
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="mx-auto max-w-2xl px-4 py-16">
      <div className="mb-6 text-center">
        <button
          onClick={() => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' })}
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-brand-300 hover:text-brand-200"
        >
          <ArrowUp className="h-3.5 w-3.5" />
          Naar calculator
        </button>
        <h2 className="mt-4 text-3xl font-extrabold text-white sm:text-4xl">Start Vandaag Nog</h2>
        <p className="mx-auto mt-3 max-w-md text-slate-400">
          Laat je gegevens achter en we nemen zo snel mogelijk contact met je op.
        </p>
      </div>

      <form onSubmit={submit} className="card space-y-4 p-6">
        <Field label="Naam" required>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="field"
            placeholder="Bijv. Jan de Vries"
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="E-mailadres" required>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="field"
              placeholder="jouwnaam@bedrijf.nl"
            />
          </Field>
          <Field label="Telefoonnummer" required>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="field"
              placeholder="06 12345678"
            />
          </Field>
        </div>
        <Field label="Wensen of opmerkingen (optioneel)">
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="field resize-none"
            placeholder="Vertel ons kort wat je zoekt..."
          />
        </Field>

        {status === 'error' && (
          <p className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-3 py-2 text-sm text-red-300">
            <AlertTriangle className="h-4 w-4" />
            Er ging iets mis bij het versturen. Probeer het opnieuw.
          </p>
        )}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => setPreview(true)}
            className="btn-ghost flex-1 border-grape-500/40 text-grape-200 hover:border-grape-500"
          >
            <Eye className="h-4 w-4" />
            E-mail Preview
          </button>
          <button type="submit" disabled={status === 'sending'} className="btn-primary flex-1">
            {status === 'sending' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            Verstuur Aanvraag
          </button>
        </div>

        <p className="text-center text-xs text-slate-500">
          Aanvragen worden veilig opgeslagen en doorgestuurd naar{' '}
          <span className="text-slate-400">{CONTACT_EMAIL}</span>
        </p>
      </form>

      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setPreview(false)}
        >
          <div
            className="w-full max-w-lg animate-pop rounded-2xl border border-ink-700 bg-ink-900"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-ink-800 px-5 py-3">
              <span className="flex items-center gap-2 font-bold text-white">
                <Mail className="h-4 w-4 text-grape-400" />
                E-mail Preview
              </span>
              <button onClick={() => setPreview(false)} className="text-slate-400 hover:text-white">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5">
              <p className="mb-2 text-xs text-slate-500">Aan: {CONTACT_EMAIL}</p>
              <pre className="max-h-[50vh] overflow-auto whitespace-pre-wrap rounded-xl bg-ink-950 p-4 text-sm text-slate-200">
                {composed}
              </pre>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-slate-300">
        {label}
        {required && <span className="text-brand-400"> *</span>}
      </span>
      {children}
    </label>
  );
}
