import { Check, Sparkles } from 'lucide-react';
import { tiers, euro } from '@/lib/data';

export default function Pricing({ onChoose }: { onChoose: (tierId: string) => void }) {
  return (
    <section id="pakketten" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Pakketten & Prijzen</span>
        <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
          Minder zelf doen, meer automatisch
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
          Kies het pakket dat bij je past. Kwaliteit voor veel minder dan wat anderen vragen.
        </p>
      </div>

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {tiers.map((tier) => (
          <div
            key={tier.id}
            className={`relative flex flex-col rounded-2xl border p-6 transition-transform hover:-translate-y-1 ${
              tier.highlight
                ? 'border-brand-500/60 bg-gradient-to-b from-brand-500/10 to-ink-850 shadow-[0_20px_60px_-20px_rgba(31,200,115,0.45)]'
                : 'border-ink-700 bg-ink-850/70'
            }`}
          >
            {tier.badge && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 whitespace-nowrap rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-ink-950">
                <Sparkles className="h-3.5 w-3.5" />
                {tier.badge}
              </span>
            )}
            <h3 className="text-lg font-extrabold text-white">{tier.name}</h3>
            <p className="mt-1 text-sm text-slate-400">{tier.tagline}</p>

            <div className="mt-5 flex items-end gap-1">
              <span className="text-4xl font-extrabold text-white">{euro(tier.price)}</span>
              <span className="pb-1 text-sm text-slate-400">/mnd</span>
            </div>
            <p className="mt-1 text-xs text-slate-500">Per 3 mnd opzegbaar</p>

            <ul className="mt-6 space-y-3">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-300">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-400" />
                  {feature}
                </li>
              ))}
            </ul>

            <button
              onClick={() => onChoose(tier.id)}
              className={`mt-7 w-full ${tier.highlight ? 'btn-primary' : 'btn-ghost'}`}
            >
              Kies {tier.name}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
