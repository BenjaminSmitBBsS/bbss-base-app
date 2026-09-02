import { useEffect, useMemo, useState } from 'react';
import { HelpCircle, Mail, ShieldCheck, Zap } from 'lucide-react';
import Header from '@/components/Header';
import BottomNav from '@/components/BottomNav';
import MenuDrawer from '@/components/MenuDrawer';
import Hero from '@/components/Hero';
import Pricing from '@/components/Pricing';
import Calculator from '@/components/Calculator';
import ContactForm from '@/components/ContactForm';
import FaqModal from '@/components/FaqModal';
import Logo from '@/components/Logo';
import {
  basePackages,
  modules,
  extras,
  euro,
  computeQuote,
  CONTACT_EMAIL,
} from '@/lib/data';

export default function App() {
  const [bigText, setBigText] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [faqOpen, setFaqOpen] = useState(false);

  const [baseId, setBaseId] = useState('basis');
  const [selectedModules, setSelectedModules] = useState<string[]>(['agenda', 'crm']);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);

  useEffect(() => {
    document.documentElement.style.setProperty('--app-font-scale', bigText ? '112.5%' : '100%');
  }, [bigText]);

  const toggle = (list: string[], id: string) =>
    list.includes(id) ? list.filter((x) => x !== id) : [...list, id];

  const chooseTier = (tierId: string) => {
    setBaseId(tierId);
    setTimeout(
      () => document.getElementById('calculator')?.scrollIntoView({ behavior: 'smooth' }),
      60,
    );
  };

  const reset = () => {
    setBaseId('none');
    setSelectedModules([]);
    setSelectedExtras([]);
  };

  const packageSummary = useMemo(() => {
    const quote = computeQuote(baseId, selectedModules, selectedExtras);
    const base = basePackages.find((b) => b.id === baseId)!;
    const modLines = selectedModules
      .map((id) => modules.find((m) => m.id === id))
      .filter(Boolean)
      .map((m) => {
        const price =
          m!.price === 0 || quote.waivedModuleIds.has(m!.id) ? 'gratis' : `${euro(m!.price)}/mnd`;
        return `  • ${m!.name} (${price})`;
      });
    const extraLines = selectedExtras
      .map((id) => extras.find((e) => e.id === id))
      .filter(Boolean)
      .map((e) => `  • ${e!.name} (+${euro(e!.price)}/mnd)`);

    return [
      `Basispakket: ${base.name}${base.price ? ` (${euro(base.price)}/mnd)` : ''}`,
      `Modules:${modLines.length ? '\n' + modLines.join('\n') : ' geen'}`,
      `Extra's:${extraLines.length ? '\n' + extraLines.join('\n') : ' geen'}`,
      `Totaal: ${euro(quote.total)}/mnd`,
    ].join('\n');
  }, [baseId, selectedModules, selectedExtras]);

  return (
    <div id="top" className="min-h-screen pb-16">
      <Header
        bigText={bigText}
        onToggleBigText={() => setBigText((v) => !v)}
        onOpenMenu={() => setMenuOpen(true)}
      />

      <main>
        <Hero />
        <Pricing onChoose={chooseTier} />
        <Calculator
          baseId={baseId}
          selectedModules={selectedModules}
          selectedExtras={selectedExtras}
          onSetBase={setBaseId}
          onToggleModule={(id) => setSelectedModules((l) => toggle(l, id))}
          onToggleExtra={(id) => setSelectedExtras((l) => toggle(l, id))}
          onReset={reset}
        />
        <ContactForm packageSummary={packageSummary} />
      </main>

      <footer className="border-t border-ink-800 bg-ink-950">
        <div className="mx-auto max-w-6xl px-4 py-10">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div>
              <Logo />
              <p className="mt-3 max-w-sm text-sm text-slate-500">
                Bloedsnelle websites en slimme automatisering voor ondernemers die willen groeien.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <button
                onClick={() => setFaqOpen(true)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"
              >
                <HelpCircle className="h-4 w-4 text-brand-400" />
                Veelgestelde vragen
              </button>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-slate-300 hover:text-white"
              >
                <Mail className="h-4 w-4 text-brand-400" />
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-ink-800 pt-6 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-500" />
              AVG-proof & SSL beveiligd
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Zap className="h-4 w-4 text-brand-500" />
              Per kwartaal opzegbaar
            </span>
            <span className="ml-auto">© {new Date().getFullYear()} BenBuilds Solutions</span>
          </div>
        </div>
      </footer>

      <BottomNav onOpenSettings={() => setMenuOpen(true)} />

      <MenuDrawer
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        bigText={bigText}
        onToggleBigText={() => setBigText((v) => !v)}
        onOpenFaq={() => setFaqOpen(true)}
      />

      <FaqModal open={faqOpen} onClose={() => setFaqOpen(false)} />
    </div>
  );
}
