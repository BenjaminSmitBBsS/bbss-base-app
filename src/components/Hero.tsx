import { ArrowRight, Sparkles } from 'lucide-react';
import { services } from '@/lib/data';

export default function Hero() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="diensten" className="mx-auto max-w-6xl px-4 pt-28 pb-16 sm:pt-32">
      <div className="mx-auto max-w-2xl text-center">
        <span className="eyebrow animate-rise">
          <Sparkles className="h-3.5 w-3.5" />
          Wat wij aanbieden
        </span>
        <h1 className="mt-5 animate-rise text-4xl font-extrabold text-white sm:text-5xl">
          Ontwikkeling op maat met{' '}
          <span className="bg-gradient-to-r from-brand-400 to-grape-400 bg-clip-text text-transparent">
            krachtige functies
          </span>{' '}
          voor optimaal resultaat.
        </h1>
        <p className="mx-auto mt-4 max-w-xl animate-rise text-base leading-relaxed text-slate-400">
          Bloedsnelle websites en slimme automatisering die van bezoekers klanten maken —
          voor een fractie van wat anderen vragen.
        </p>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {services.map((service, i) => (
          <div
            key={service.title}
            style={{ animationDelay: `${i * 90}ms` }}
            className="card group animate-rise p-6 transition-colors hover:border-brand-500/40"
          >
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-brand-500/20 to-grape-500/20 text-brand-400 ring-1 ring-inset ring-brand-500/30 transition-transform group-hover:scale-105">
              <service.icon className="h-6 w-6" />
            </div>
            <h3 className="mt-5 text-lg font-bold text-white">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-400">{service.description}</p>
          </div>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <button onClick={() => scrollTo('pakketten')} className="btn-primary">
          Bekijk onze Pakketten
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
