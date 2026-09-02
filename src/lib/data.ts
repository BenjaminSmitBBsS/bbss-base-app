import {
  Monitor,
  Settings2,
  Zap,
  Calendar,
  Mail,
  ClipboardList,
  Star,
  Users,
  CalendarClock,
  LayoutGrid,
  Megaphone,
  Inbox,
  GraduationCap,
  Sparkles,
  MousePointerClick,
  MessageCircle,
  Wand2,
  Plug,
  Bot,
  LucideIcon,
} from 'lucide-react';

export const PRICE_CAP = 59;
export const CONTACT_EMAIL = 'b-t-w.top@proton.me';

export interface Service {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const services: Service[] = [
  {
    icon: Monitor,
    title: 'Webdesign op Maat',
    description:
      'Bloedsnel, modern en strak vormgegeven om van bezoekers direct klanten te maken.',
  },
  {
    icon: Settings2,
    title: 'Groeitools & Automatisering',
    description:
      'Slimme systemen die herhalend handwerk automatisch van je overnemen.',
  },
  {
    icon: Zap,
    title: 'Slimme Integraties & Funnels',
    description:
      'Koppel je favoriete software, betaalsystemen en sociale kanalen naadloos aan elkaar.',
  },
];

export interface Tier {
  id: string;
  name: string;
  tagline: string;
  price: number;
  credits: number;
  highlight?: boolean;
  badge?: string;
  features: string[];
}

export const tiers: Tier[] = [
  {
    id: 'start',
    name: 'Start',
    tagline: 'Snel & voordelig online',
    price: 8,
    credits: 1,
    features: ['Online visitekaartje', 'Incl. 1 module (t.w.v. €4,22)', 'Veilige & snelle hosting'],
  },
  {
    id: 'basis',
    name: 'Basis',
    tagline: 'Voor de actieve ondernemer',
    price: 16,
    credits: 2,
    features: ['Single page website', 'Incl. 2 modules (t.w.v. €8,44)', 'Slimme online agenda'],
  },
  {
    id: 'groei',
    name: 'Groei',
    tagline: 'Automatiseer & schaal op',
    price: 24,
    credits: 3,
    highlight: true,
    badge: 'Meest gekozen',
    features: ['Alles uit Basis', 'Incl. 3 modules (t.w.v. €12,66)', "Meerdere pagina's"],
  },
  {
    id: 'plus',
    name: 'Plus',
    tagline: 'Maximale controle & bereik',
    price: 36,
    credits: 4,
    features: ['Alles uit Groei', 'Incl. 4 modules (t.w.v. €21,10)', 'WhatsApp & Klanten CRM'],
  },
];

export interface BasePackage {
  id: string;
  name: string;
  note: string;
  price: number;
  credits: number;
}

export const basePackages: BasePackage[] = [
  { id: 'none', name: 'Geen Basis', note: 'Alleen losse modules', price: 0, credits: 0 },
  { id: 'start', name: 'Start', note: '1 gratis module incl.', price: 8, credits: 1 },
  { id: 'basis', name: 'Basis', note: '2 gratis modules incl.', price: 16, credits: 2 },
  { id: 'groei', name: 'Groei', note: '3 gratis modules incl.', price: 24, credits: 3 },
  { id: 'plus', name: 'Plus', note: '4 gratis modules incl.', price: 36, credits: 4 },
];

export interface ModuleItem {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: LucideIcon;
}

export const modules: ModuleItem[] = [
  {
    id: 'agenda',
    name: 'Slimme Agenda',
    price: 0,
    icon: Calendar,
    description:
      'Stuur klanten een linkje zodat ze zelf op elk moment kunnen prikken in jouw agenda (incl. SMS-herinneringen).',
  },
  {
    id: 'crm',
    name: 'Klanten Overzicht (CRM)',
    price: 0,
    icon: Users,
    description:
      'Een digitaal prikbord (CRM) met al je potentiële klanten. Sleep ze simpelweg naar de volgende fase.',
  },
  {
    id: 'newsletter',
    name: 'Nieuwsbrieven & E-mail',
    price: 4.22,
    icon: Mail,
    description:
      'Stuur prachtige nieuwsbrieven en aanbiedingen naar duizenden klanten tegelijk met één druk op de knop.',
  },
  {
    id: 'forms',
    name: 'Slimme Formulieren',
    price: 4.22,
    icon: ClipboardList,
    description:
      'Maak enquêtes of contactformulieren en zet ze op je website om makkelijk gegevens te verzamelen.',
  },
  {
    id: 'reviews',
    name: '5-Sterren Magneet',
    price: 4.22,
    icon: Star,
    description:
      'Stuur klanten automatisch een reviewlink voor een Google Review na een aankoop of afspraak.',
  },
  {
    id: 'social',
    name: 'Social Media Planner',
    price: 8.44,
    icon: CalendarClock,
    description:
      'Plan en plaats automatisch posts voor de hele maand op Facebook, Insta, LinkedIn en TikTok.',
  },
  {
    id: 'widgets-basis',
    name: 'Website Widgets (Basis)',
    price: 8.44,
    icon: LayoutGrid,
    description:
      'Kies 4 widgets: Google Reviews, Instagram feed, fotogalerij/slideshow, countdown timer, FAQ & social icons.',
  },
  {
    id: 'funnels',
    name: "Verkoop Pagina's",
    price: 8.44,
    icon: Megaphone,
    description:
      'Bouw funnels en pagina\u2019s met één doel: de bezoeker direct actie laten ondernemen.',
  },
  {
    id: 'inbox',
    name: 'Alle Berichten op 1 Plek',
    price: 12.66,
    icon: Inbox,
    description:
      'Koppel je Instagram, Facebook, e-mail, Google reviews en SMS aan één centrale inbox.',
  },
  {
    id: 'courses',
    name: 'Online Leeromgeving',
    price: 12.66,
    icon: GraduationCap,
    description:
      'Verkoop je eigen videocursussen of maak een afgeschermde exclusieve community voor je klanten.',
  },
  {
    id: 'widgets-plus',
    name: 'Website Widgets (Plus)',
    price: 12.66,
    icon: Sparkles,
    description:
      'Kies 6 widgets: Inclusief slimme AI Chatbot (mini-kloon), Testimonials Slider, All-in-One Reviews & pop-ups.',
  },
  {
    id: 'builder',
    name: 'Website Maker',
    price: 12.66,
    icon: MousePointerClick,
    description:
      'Klik en sleep razendsnel je eigen professionele website in elkaar, zonder technische kennis.',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp Automatisering',
    price: 16.88,
    icon: MessageCircle,
    description:
      'Automatiseer je klantcontact, reacties en marketingberichten direct via WhatsApp.',
  },
  {
    id: 'widgets-pro',
    name: 'Website Widgets (Pro)',
    price: 16.88,
    icon: Wand2,
    description:
      'Kies 16 widgets: AI Chatbot, rad van fortuin, WhatsApp widget, video gallery, audio player & rekentools.',
  },
];

export interface ExtraItem {
  id: string;
  name: string;
  price: number;
  description: string;
  icon: LucideIcon;
}

export const extras: ExtraItem[] = [
  {
    id: 'wp-plugins',
    name: 'Premium WP Plugins (Worldpressit)',
    price: 1.4,
    icon: Plug,
    description:
      'Proefversies van premium WordPress plugins via Worldpressit (gefactureerd als €4,22 per 3 maanden per plugin).',
  },
  {
    id: 'ai-agent',
    name: 'AI Voice, Chatbot & Gemiste Oproep Agent',
    price: 25.33,
    icon: Bot,
    description:
      'De ultieme AI-assistent die 24/7 telefoontjes aanneemt, gemiste oproepen opvangt via SMS, vragen beantwoordt via de chat en afspraken inplant.',
  },
];

export function euro(value: number): string {
  return `€${value.toFixed(2).replace('.', ',')}`;
}

export interface Quote {
  basePrice: number;
  waivedModuleIds: Set<string>;
  packageSubtotal: number;
  cappedPackage: number;
  extrasTotal: number;
  total: number;
  capApplied: boolean;
}

export function computeQuote(
  baseId: string,
  selectedModuleIds: string[],
  selectedExtraIds: string[],
): Quote {
  const base = basePackages.find((b) => b.id === baseId) ?? basePackages[0];

  const selected = selectedModuleIds
    .map((id) => modules.find((m) => m.id === id))
    .filter((m): m is ModuleItem => Boolean(m));

  // The most expensive selected modules are waived first, up to the base credits.
  const byPriceDesc = [...selected].sort((a, b) => b.price - a.price);
  const waivedModuleIds = new Set(byPriceDesc.slice(0, base.credits).map((m) => m.id));

  const paidModules = selected.filter((m) => !waivedModuleIds.has(m.id));
  const modulesTotal = paidModules.reduce((sum, m) => sum + m.price, 0);

  const packageSubtotal = base.price + modulesTotal;
  const cappedPackage = Math.min(packageSubtotal, PRICE_CAP);

  const extrasTotal = selectedExtraIds
    .map((id) => extras.find((e) => e.id === id)?.price ?? 0)
    .reduce((sum, p) => sum + p, 0);

  return {
    basePrice: base.price,
    waivedModuleIds,
    packageSubtotal,
    cappedPackage,
    extrasTotal,
    total: cappedPackage + extrasTotal,
    capApplied: packageSubtotal > PRICE_CAP,
  };
}
