import { RotateCcw, Check, Info, ArrowRight, Gift } from 'lucide-react';
import {
  basePackages,
  modules,
  extras,
  euro,
  computeQuote,
  PRICE_CAP,
  ModuleItem,
  ExtraItem,
} from '@/lib/data';

interface Props {
  baseId: string;
  selectedModules: string[];
  selectedExtras: string[];
  onSetBase: (id: string) => void;
  onToggleModule: (id: string) => void;
  onToggleExtra: (id: string) => void;
  onReset: () => void;
}

export default function Calculator({
  baseId,
  selectedModules,
  selectedExtras,
  onSetBase,
  onToggleModule,
  onToggleExtra,
  onReset,
}: Props) {
  const quote = computeQuote(baseId, selectedModules, selectedExtras);

  const moduleLabel = (m: ModuleItem, selected: boolean) => {
    if (m.price === 0) return 'Gratis';
    if (selected && quote.waivedModuleIds.has(m.id)) return 'Gratis (incl.)';
    return `+${euro(m.price)}/mnd`;
  };

  return (
    <section id="calculator" className="mx-auto max-w-6xl px-4 py-16">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow">Pakket Calculator</span>
        <h2 className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
          Bereken jouw maatwerk combinatie
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-400">
          Stel zelf je pakket & modules samen. De maximale prijs is altijd{' '}
          <span className="font-semibold text-brand-400">{euro(PRICE_CAP)}/mnd</span>! (Per
          kwartaal opzegbaar)
        </p>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="space-y-10">
          {/* Step 1 */}
          <div>
            <StepHeader step={1} title="Kies een fundering (basis pakket)" />
            <div className="mt-4 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {basePackages.map((base) => {
                const active = base.id === baseId;
                return (
                  <button
                    key={base.id}
                    onClick={() => onSetBase(base.id)}
                    className={`rounded-xl border p-4 text-left transition-all ${
                      active
                        ? 'border-brand-500 bg-brand-500/10 ring-1 ring-brand-500/40'
                        : 'border-ink-700 bg-ink-850 hover:border-ink-600'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">{base.name}</span>
                      {active && <Check className="h-4 w-4 text-brand-400" />}
                    </div>
                    <p className="mt-1 text-xs text-slate-400">{base.note}</p>
                    <p className="mt-2 text-sm font-semibold text-brand-300">
                      {base.price === 0 ? '€0' : `${euro(base.price)}/mnd`}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2 */}
          <div>
            <StepHeader
              step={2}
              title="Kies jouw gewenste modules"
              badge={`${selectedModules.length} gekozen`}
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {modules.map((m) => {
                const selected = selectedModules.includes(m.id);
                return (
                  <SelectableCard
                    key={m.id}
                    item={m}
                    selected={selected}
                    label={moduleLabel(m, selected)}
                    onToggle={() => onToggleModule(m.id)}
                  />
                );
              })}
            </div>
          </div>

          {/* Step 3 */}
          <div>
            <StepHeader
              step={3}
              title="Speciale extra's (losse modules buiten pakket-limiet)"
              badge={`${selectedExtras.length} gekozen`}
              note="Vrijblijvend"
            />
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {extras.map((e) => (
                <SelectableCard
                  key={e.id}
                  item={e}
                  selected={selectedExtras.includes(e.id)}
                  label={`+${euro(e.price)}/mnd`}
                  accent="grape"
                  onToggle={() => onToggleExtra(e.id)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-24 lg:h-fit">
          <div className="rounded-2xl border border-brand-500/30 bg-gradient-to-b from-ink-800 to-ink-900 p-6 shadow-[0_20px_60px_-24px_rgba(31,200,115,0.5)]">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400">
                Jouw prijs
              </h3>
              <button
                onClick={onReset}
                className="inline-flex items-center gap-1 text-xs font-semibold text-slate-400 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
            </div>

            <div className="mt-3 flex items-end gap-1">
              <span className="text-4xl font-extrabold text-white">{euro(quote.total)}</span>
              <span className="pb-1 text-sm text-slate-400">/mnd</span>
            </div>

            <dl className="mt-5 space-y-2 text-sm">
              <Row label="Basispakket" value={quote.basePrice === 0 ? '€0' : euro(quote.basePrice)} />
              <Row
                label="Modules"
                value={
                  quote.cappedPackage - quote.basePrice <= 0
                    ? '€0'
                    : euro(quote.cappedPackage - quote.basePrice)
                }
              />
              <Row label="Extra's" value={quote.extrasTotal === 0 ? '€0' : euro(quote.extrasTotal)} />
            </dl>

            {quote.capApplied && (
              <p className="mt-4 flex items-start gap-2 rounded-lg bg-brand-500/10 p-3 text-xs text-brand-200">
                <Gift className="mt-0.5 h-4 w-4 shrink-0" />
                Je pakket is afgetopt op {euro(PRICE_CAP)}/mnd — alle extra modules binnen het
                pakket krijg je er gratis bij!
              </p>
            )}

            <p className="mt-4 flex items-start gap-2 text-xs text-slate-500">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
              De duurste modules binnen je basispakket zijn automatisch gratis.
            </p>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary mt-5 w-full"
            >
              <span className="text-center">
                Vraag dit
                <br />
                pakket aan
              </span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function StepHeader({
  step,
  title,
  badge,
  note,
}: {
  step: number;
  title: string;
  badge?: string;
  note?: string;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-brand-500 text-sm font-bold text-ink-950">
        {step}
      </span>
      <h3 className="text-base font-bold uppercase tracking-wide text-white">{title}</h3>
      {note && (
        <span className="rounded-full border border-grape-500/40 bg-grape-500/10 px-2.5 py-0.5 text-xs font-semibold text-grape-300">
          {note}
        </span>
      )}
      {badge && (
        <span className="ml-auto rounded-full bg-ink-700 px-2.5 py-0.5 text-xs font-semibold text-slate-300">
          {badge}
        </span>
      )}
    </div>
  );
}

function SelectableCard({
  item,
  selected,
  label,
  onToggle,
  accent = 'brand',
}: {
  item: ModuleItem | ExtraItem;
  selected: boolean;
  label: string;
  onToggle: () => void;
  accent?: 'brand' | 'grape';
}) {
  const ring = accent === 'grape' ? 'border-grape-500 ring-grape-500/40' : 'border-brand-500 ring-brand-500/40';
  const iconColor = accent === 'grape' ? 'text-grape-300' : 'text-brand-400';
  const chip =
    label.startsWith('Gratis')
      ? 'bg-brand-500/15 text-brand-300'
      : accent === 'grape'
        ? 'bg-grape-500/15 text-grape-300'
        : 'bg-ink-700 text-slate-300';

  return (
    <button
      onClick={onToggle}
      aria-pressed={selected}
      className={`flex gap-3 rounded-xl border p-4 text-left transition-all ${
        selected ? `${ring} bg-white/[0.03] ring-1` : 'border-ink-700 bg-ink-850 hover:border-ink-600'
      }`}
    >
      <div
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-ink-900 ring-1 ring-inset ring-ink-700 ${iconColor}`}
      >
        <item.icon className="h-5 w-5" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <span className="font-semibold leading-tight text-white">{item.name}</span>
          <span
            className={`grid h-5 w-5 shrink-0 place-items-center rounded-md border transition-colors ${
              selected ? 'border-brand-500 bg-brand-500 text-ink-950' : 'border-ink-600'
            }`}
          >
            {selected && <Check className="h-3.5 w-3.5" />}
          </span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-slate-400">{item.description}</p>
        <span className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${chip}`}>
          {label}
        </span>
      </div>
    </button>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-ink-800 pb-2">
      <dt className="text-slate-400">{label}</dt>
      <dd className="font-semibold text-white">{value}</dd>
    </div>
  );
}
