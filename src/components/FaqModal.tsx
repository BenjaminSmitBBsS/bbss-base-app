import { useMemo, useState } from 'react';
import { X, Search, ChevronDown, HelpCircle } from 'lucide-react';
import { faqItems, FaqCategory } from '@/lib/faq';

const categories: (FaqCategory | 'Alles')[] = [
  'Alles',
  'Modules & Prijzen',
  'Contracten',
  'Service & Hulp',
  'Veiligheid & Snelheid',
];

export default function FaqModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<FaqCategory | 'Alles'>('Alles');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const counts = useMemo(() => {
    const map: Record<string, number> = { Alles: faqItems.length };
    for (const item of faqItems) map[item.category] = (map[item.category] ?? 0) + 1;
    return map;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqItems.filter((item) => {
      const matchesCat = category === 'Alles' || item.category === category;
      const matchesQuery =
        !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [query, category]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto bg-black/70 p-4 backdrop-blur-sm sm:items-center"
      onClick={onClose}
    >
      <div
        className="my-8 w-full max-w-2xl animate-pop rounded-2xl border border-ink-700 bg-ink-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-ink-800 px-6 py-4">
          <h2 className="flex items-center gap-2 text-lg font-extrabold text-white">
            <HelpCircle className="h-5 w-5 text-brand-400" />
            Veelgestelde Vragen (FAQ)
          </h2>
          <button onClick={onClose} aria-label="Sluiten" className="text-slate-400 hover:text-white">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-3 border-b border-ink-800 px-6 py-4">
          <p className="text-sm text-slate-400">Zoek direct in alle vragen of filter op categorie.</p>
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="field pl-10"
              placeholder="Zoek een vraag..."
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                  category === cat
                    ? 'border-brand-500 bg-brand-500/15 text-brand-300'
                    : 'border-ink-700 bg-ink-850 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
                <span className="rounded-full bg-ink-700 px-1.5 text-[10px] text-slate-300">
                  {counts[cat] ?? 0}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="max-h-[50vh] space-y-2 overflow-y-auto p-4">
          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-500">
              Geen vragen gevonden. Probeer een andere zoekterm.
            </p>
          )}
          {filtered.map((item, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={item.question} className="overflow-hidden rounded-xl border border-ink-700 bg-ink-850">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                >
                  <span className="font-semibold text-white">{item.question}</span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-brand-400 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <div
                  className={`grid transition-all duration-300 ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-4 pb-4 text-sm leading-relaxed text-slate-400">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
