import { useEffect, useState } from 'react';
import { Menu, Type, PhoneCall, Info } from 'lucide-react';
import Logo from '@/components/Logo';

export default function Header({
  bigText,
  onToggleBigText,
  onOpenMenu,
}: {
  bigText: boolean;
  onToggleBigText: () => void;
  onOpenMenu: () => void;
}) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollable = document.body.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-ink-800/80 bg-ink-950/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4">
        <div className="flex items-center gap-3">
          <button onClick={() => scrollTo('top')} aria-label="Naar boven">
            <Logo />
          </button>
          <span className="hidden items-center gap-1.5 rounded-full border border-ink-700 bg-ink-850 px-3 py-1 text-xs font-medium text-slate-300 md:inline-flex">
            <Info className="h-3.5 w-3.5 text-brand-400" />
            BenBuilds Solutions
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => scrollTo('contact')}
            className="btn-primary hidden px-4 py-2 text-sm sm:inline-flex"
          >
            <PhoneCall className="h-4 w-4" />
            Gratis Adviesgesprek
          </button>
          <button
            onClick={onToggleBigText}
            aria-pressed={bigText}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-2 text-xs font-semibold transition-colors ${
              bigText
                ? 'border-brand-500/60 bg-brand-500/10 text-brand-300'
                : 'border-ink-700 bg-ink-850 text-slate-300 hover:text-white'
            }`}
          >
            <Type className="h-4 w-4" />
            <span className="hidden sm:inline">Lees groter</span>
          </button>
          <button
            onClick={onOpenMenu}
            aria-label="Menu"
            className="grid h-9 w-9 place-items-center rounded-full border border-ink-700 bg-ink-850 text-slate-200 hover:text-white"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="h-0.5 w-full bg-ink-800">
        <div
          className="h-full bg-gradient-to-r from-brand-500 to-grape-500 transition-[width] duration-150"
          style={{ width: `${progress}%` }}
        />
      </div>
    </header>
  );
}
