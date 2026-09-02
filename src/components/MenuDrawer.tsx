import { X, Type, HelpCircle, PhoneCall, Home, LayoutGrid, Tag, Calculator } from 'lucide-react';
import Logo from '@/components/Logo';

const links = [
  { label: 'Home', target: 'top', icon: Home },
  { label: 'Diensten', target: 'diensten', icon: LayoutGrid },
  { label: 'Pakketten & Prijzen', target: 'pakketten', icon: Tag },
  { label: 'Pakket Calculator', target: 'calculator', icon: Calculator },
  { label: 'Contact', target: 'contact', icon: PhoneCall },
];

export default function MenuDrawer({
  open,
  onClose,
  bigText,
  onToggleBigText,
  onOpenFaq,
}: {
  open: boolean;
  onClose: () => void;
  bigText: boolean;
  onToggleBigText: () => void;
  onOpenFaq: () => void;
}) {
  const go = (target: string) => {
    onClose();
    setTimeout(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' }), 120);
  };

  return (
    <div
      className={`fixed inset-0 z-50 transition ${open ? 'visible' : 'invisible'}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      <aside
        className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col border-l border-ink-700 bg-ink-900 shadow-2xl transition-transform duration-300 ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-ink-800 px-5 py-4">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Sluiten"
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-700 text-slate-300 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-4">
          <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Navigatie
          </p>
          {links.map((link) => (
            <button
              key={link.target}
              onClick={() => go(link.target)}
              className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-semibold text-slate-200 transition-colors hover:bg-ink-800"
            >
              <link.icon className="h-5 w-5 text-brand-400" />
              {link.label}
            </button>
          ))}

          <p className="px-2 pb-2 pt-5 text-xs font-semibold uppercase tracking-widest text-slate-500">
            Instellingen
          </p>
          <button
            onClick={onToggleBigText}
            className="flex w-full items-center justify-between gap-3 rounded-xl px-3 py-3 text-left font-semibold text-slate-200 transition-colors hover:bg-ink-800"
          >
            <span className="flex items-center gap-3">
              <Type className="h-5 w-5 text-brand-400" />
              Grotere tekst
            </span>
            <span
              className={`relative h-6 w-11 rounded-full transition-colors ${
                bigText ? 'bg-brand-500' : 'bg-ink-600'
              }`}
            >
              <span
                className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                  bigText ? 'left-[22px]' : 'left-0.5'
                }`}
              />
            </span>
          </button>
          <button
            onClick={() => {
              onClose();
              onOpenFaq();
            }}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left font-semibold text-slate-200 transition-colors hover:bg-ink-800"
          >
            <HelpCircle className="h-5 w-5 text-brand-400" />
            Veelgestelde vragen
          </button>
        </nav>

        <div className="border-t border-ink-800 p-4">
          <button onClick={() => go('contact')} className="btn-primary w-full">
            <PhoneCall className="h-4 w-4" />
            Gratis Adviesgesprek
          </button>
        </div>
      </aside>
    </div>
  );
}
