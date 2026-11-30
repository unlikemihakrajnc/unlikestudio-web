/** "Naše storitve" cards on the home page, in display order. Also the vocabulary for project `services` badges. */
export interface Service {
  title: string;
  description: string;
}
export const services: Service[] = [
  {
    title: 'Video vsebina kratkega formata',
    description: 'Instagram Reels in TikTok vsebina',
  },
  {
    title: 'Grafično oblikovanje',
    description: 'Grafike, plakati in vse ostalo za uspešno kampanjo',
  },
  {
    title: 'Social media management',
    description: 'Upravljanje profilov: Instagram, TikTok, Facebook, LinkedIn',
  },
  {
    title: 'Meta oglaševanje',
    description: 'Učinkoviti oglasi na Facebooku in Instagramu za večji doseg in prodajo.',
  },
  {
    title: 'Video produkcija',
    description: 'Od ideje do videa – snemanje, montaža, zgodba.',
  },
  {
    title: 'Copywriting',
    description: 'Besedila, ki prodajo in pritegnejo pozornost',
  },
];
