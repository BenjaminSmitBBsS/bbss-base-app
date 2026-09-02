export type FaqCategory =
  | 'Modules & Prijzen'
  | 'Contracten'
  | 'Service & Hulp'
  | 'Veiligheid & Snelheid';

export interface FaqItem {
  question: string;
  answer: string;
  category: FaqCategory;
}

export const faqItems: FaqItem[] = [
  {
    category: 'Modules & Prijzen',
    question: 'Wat is een module en wat kost het?',
    answer:
      'Een module is een losse superkracht die je aan je pakket toevoegt, zoals een online agenda, nieuwsbrieven of een CRM. Je betaalt alleen voor wat je écht gebruikt. De meeste modules kosten vanaf €4,22 per maand, en bij elk basispakket zitten een aantal modules gratis inbegrepen.',
  },
  {
    category: 'Contracten',
    question: 'Zit ik vast aan een lang contract?',
    answer:
      'Nee. Alles is per 3 maanden (per kwartaal) opzegbaar. Geen jaarcontracten, geen kleine lettertjes. Groeit je bedrijf, dan groei je mee; past het even niet, dan stop je gewoon aan het einde van je kwartaal.',
  },
  {
    category: 'Modules & Prijzen',
    question: 'Kan ik later upgraden of modules toevoegen?',
    answer:
      'Zeker. Je begint klein en voegt op elk moment modules toe of stapt over naar een groter pakket. Je nieuwe module staat meestal binnen een dag live en je betaalt pas vanaf het moment dat je hem activeert.',
  },
  {
    category: 'Service & Hulp',
    question: 'Hoe werkt Digitale Hulp & onderhoud?',
    answer:
      'Wij houden je website en modules up-to-date, veilig en snel. Kleine aanpassingen en vragen pak je eenvoudig op via de chat of e-mail, en wij zorgen dat alles blijft draaien zodat jij je op je bedrijf kunt richten.',
  },
  {
    category: 'Veiligheid & Snelheid',
    question: 'Hoe snel staat mijn nieuwe website of module live?',
    answer:
      'Een losse module activeren we vaak binnen 24 uur. Een complete website op maat leveren we doorgaans binnen enkele dagen tot een paar weken op, afhankelijk van de grootte en hoe snel we jouw content en wensen ontvangen.',
  },
  {
    category: 'Veiligheid & Snelheid',
    question: 'Zijn mijn gegevens en die van mijn klanten veilig?',
    answer:
      'Ja. We werken met versleutelde verbindingen (SSL), veilige en snelle hosting en dagelijkse back-ups. Je gegevens worden AVG-proof verwerkt, zodat jij en je klanten met een gerust hart kunnen werken.',
  },
];
