/**
 * "Ekipa" cards on /about, in display order.
 */
export interface TeamMember {
  firstName: string;
  lastName: string;
  position: string;
  photo: {
    src: string;
    srcset?: string;
    sizes?: string;
    alt?: string;
    /** extra class on the <img> (eye-* crops defined in src/styles/site.css) */ extraClass?: string;
  };
}
export const team: TeamMember[] = [
  {
    firstName: 'MIHA',
    lastName: 'KRAJNC',
    position: 'CEO & ustanovitelj',
    photo: {
      src: '/images/miha-krajnc.webp',
      srcset:
        '/images/miha-krajnc-500.webp 500w, /images/miha-krajnc-800.webp 800w, /images/miha-krajnc-1080.webp 1080w, /images/miha-krajnc-1600.webp 1600w, /images/miha-krajnc.webp 2000w',
      sizes: '(max-width: 6016px) 100vw, 6016px',
      alt: 'Miha Krajnc – CEO & ustanovitelj',
    },
  },
  {
    firstName: 'NIKA',
    lastName: 'PERNUŠ',
    position: 'Oblikovalka & SM managerka',
    photo: {
      src: '/images/nika-edited.webp',
      extraClass: 'eye-nika',
      srcset:
        '/images/nika-edited-500.webp 500w, /images/nika-edited-800.webp 800w, /images/nika-edited-1080.webp 1080w, /images/nika-edited.webp 1179w',
      sizes: '(max-width: 1179px) 100vw, 1179px',
    },
  },
  {
    firstName: 'ČRT',
    lastName: 'ŽNIDARŠIČ',
    position: 'Snemalec & video montažer',
    photo: {
      src: '/images/crt-znidarsic-v2.webp',
      extraClass: 'eye-crt',
      srcset:
        '/images/crt-znidarsic-v2-500.webp 500w, /images/crt-znidarsic-v2-800.webp 800w, /images/crt-znidarsic-v2-1080.webp 1080w, /images/crt-znidarsic-v2.webp 1600w',
      sizes: '(max-width: 2294px) 100vw, 2294px',
      alt: 'Črt Žnidaršič – snemalec & video montažer',
    },
  },
  {
    firstName: 'TOMAŽ',
    lastName: 'ORNIK',
    position: 'Snemalec & video montažer',
    photo: {
      src: '/images/tomaz-edited.webp',
      extraClass: 'eye-tomaz',
      srcset:
        '/images/tomaz-edited-500.webp 500w, /images/tomaz-edited-800.webp 800w, /images/tomaz-edited-1080.webp 1080w, /images/tomaz-edited.webp 1334w',
      sizes: '(max-width: 1334px) 100vw, 1334px',
    },
  },
];
