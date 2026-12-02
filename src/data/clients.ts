/**
 * Client logos in the scrolling strip on the home page (orange logos, transparent background).
 * The strip is rendered 4x for the endless loop. Logos with `marqueeLoop: false`
 * appear only in the first copy. New logos: add them without `marqueeLoop` so they appear in every copy.
 */
export interface ClientLogo {
  /** Client name — used as the logo alt text. */
  name: string;
  src: string;
  srcset?: string;
  sizes?: string;
  /** extra class on the <img>, e.g. "swy" (size tweak defined in src/styles/site.css) */
  extraClass?: string;
  /** false = only in the first copy of the strip */
  marqueeLoop?: false;
  /** image attributes used in the repeated copies, when they differ from the first copy */
  loopCopy?: { srcset?: string; sizes?: string; extraClass?: string };
}
export const clients: ClientLogo[] = [
  {
    src: '/images/16-peugeot-orange.webp',
    name: 'Peugeot',
    srcset:
      '/images/16-peugeot-orange-500.webp 500w, /images/16-peugeot-orange-800.webp 800w, /images/16-peugeot-orange-1080.webp 1080w, /images/16-peugeot-orange.webp 2400w',
    sizes: '(max-width: 2400px) 100vw, 2400px',
    marqueeLoop: false,
  },
  {
    src: '/images/15-emil-frey-orange.webp',
    name: 'Emil Frey',
    marqueeLoop: false,
  },
  {
    src: '/images/14-leap-motor-orange.webp',
    name: 'Leapmotor',
    srcset:
      '/images/14-leap-motor-orange-500.webp 500w, /images/14-leap-motor-orange-800.webp 800w, /images/14-leap-motor-orange-1080.webp 1080w, /images/14-leap-motor-orange-1600.webp 1600w, /images/14-leap-motor-orange-2000.webp 2000w, /images/14-leap-motor-orange-2600.webp 2600w, /images/14-leap-motor-orange.webp 3840w',
    sizes: '(max-width: 3840px) 100vw, 3840px',
    marqueeLoop: false,
  },
  {
    src: '/images/1-cubo-orange.webp',
    name: 'Cubo golf',
    srcset: '/images/1-cubo-orange-500.webp 500w, /images/1-cubo-orange.webp 858w',
    sizes: '(max-width: 858px) 100vw, 858px',
  },
  {
    src: '/images/2-medved-estetika-orange.webp',
    name: 'Medved Estetika',
    srcset:
      '/images/2-medved-estetika-orange-500.webp 500w, /images/2-medved-estetika-orange-800.webp 800w, /images/2-medved-estetika-orange-1080.webp 1080w, /images/2-medved-estetika-orange-1600.webp 1600w, /images/2-medved-estetika-orange.webp 2048w',
    sizes: '(max-width: 2048px) 100vw, 2048px',
  },
  {
    src: '/images/3-bevog-orange.webp',
    name: 'Bevog Brewery',
    srcset:
      '/images/3-bevog-orange-500.webp 500w, /images/3-bevog-orange-800.webp 800w, /images/3-bevog-orange-1080.webp 1080w, /images/3-bevog-orange-1600.webp 1600w, /images/3-bevog-orange.webp 2197w',
    sizes: '(max-width: 2197px) 100vw, 2197px',
  },
  {
    src: '/images/4-elan-orange.webp',
    name: 'Elan',
    srcset: '/images/4-elan-orange-500.webp 500w, /images/4-elan-orange.webp 900w',
    sizes: '(max-width: 900px) 100vw, 900px',
  },
  {
    src: '/images/5-helen-doron-orange.webp',
    name: 'Helen Doron',
    srcset:
      '/images/5-helen-doron-orange-500.webp 500w, /images/5-helen-doron-orange-800.webp 800w, /images/5-helen-doron-orange-1080.webp 1080w, /images/5-helen-doron-orange.webp 1939w',
    sizes: '100vw',
  },
  {
    src: '/images/6-swy-orange.webp',
    name: 'Swy',
    srcset: '/images/6-swy-orange-500.webp 500w, /images/6-swy-orange.webp 1087w',
    sizes: '100vw',
    extraClass: 'swy',
    loopCopy: {
      srcset: '/images/6-swy-orange-500.webp 500w, /images/6-swy-orange.webp 1087w',
      sizes: '100vw',
    },
  },
  {
    src: '/images/7-kompas-orange.webp',
    name: 'Kompas',
  },
  {
    src: '/images/8-pajs-orange.webp',
    name: 'Pajs brez obresti',
    srcset: '/images/8-pajs-orange-500.webp 500w, /images/8-pajs-orange.webp 653w',
    sizes: '100vw',
  },
  {
    src: '/images/9-eyof-mladinske-olimpijske-orange.webp',
    name: 'EYOF – Evropski mladinski olimpijski festival',
    srcset:
      '/images/9-eyof-mladinske-olimpijske-orange-500.webp 500w, /images/9-eyof-mladinske-olimpijske-orange-800.webp 800w, /images/9-eyof-mladinske-olimpijske-orange.webp 1024w',
    sizes: '100vw',
  },
  {
    src: '/images/10-merch-minter-orange.webp',
    name: 'MerchMinter',
    srcset:
      '/images/10-merch-minter-orange-500.webp 500w, /images/10-merch-minter-orange-800.webp 800w, /images/10-merch-minter-orange-1080.webp 1080w, /images/10-merch-minter-orange.webp 2048w',
    sizes: '100vw',
  },
  {
    src: '/images/11-world-game-orange.webp',
    name: 'The World Game',
    srcset: '/images/11-world-game-orange-500.webp 500w, /images/11-world-game-orange.webp 899w',
    sizes: '100vw',
  },
];
