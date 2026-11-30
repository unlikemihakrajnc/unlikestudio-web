/**
 * "Ekipa" cards on /about, in display order.
 * revealId = Webflow interaction id for the orange curtain reveal on the photo. New members can reuse
 * any existing id (the animation is the same) — see AGENTS.md.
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
    /** extra class on the <img> (eye-* crops from the Webflow CSS) */ extraClass?: string;
  };
  revealId: string;
}
export const team: TeamMember[] = [
  {
    firstName: 'MIHA',
    lastName: 'KRAJNC',
    position: 'CEO & ustanovitelj',
    photo: {
      src: '/images/6ac78a25e6149bfdca5ebe91_miha-krajnc.webp',
      srcset:
        '/images/6ac78a25e6149bfdca5ebe91_miha-krajnc-p-500.webp 500w, /images/6ac78a25e6149bfdca5ebe91_miha-krajnc-p-800.webp 800w, /images/6ac78a25e6149bfdca5ebe91_miha-krajnc-p-1080.webp 1080w, /images/6ac78a25e6149bfdca5ebe91_miha-krajnc-p-1600.webp 1600w, /images/6ac78a25e6149bfdca5ebe91_miha-krajnc.webp 2000w',
      sizes: '(max-width: 6016px) 100vw, 6016px',
      alt: 'Miha Krajnc – CEO & ustanovitelj',
    },
    revealId: '42b5d530-a199-c63b-7747-d2cfb773d075',
  },
  {
    firstName: 'NIKA',
    lastName: 'PERNUŠ',
    position: 'Oblikovalka & SM managerka',
    photo: {
      src: '/images/68f1c80375016a8626c5cfa7_Nika_edited.webp',
      extraClass: 'eye-nika',
      srcset:
        '/images/68f1c80375016a8626c5cfa7_Nika_edited-p-500.webp 500w, /images/68f1c80375016a8626c5cfa7_Nika_edited-p-800.webp 800w, /images/68f1c80375016a8626c5cfa7_Nika_edited-p-1080.webp 1080w, /images/68f1c80375016a8626c5cfa7_Nika_edited.webp 1179w',
      sizes: '(max-width: 1179px) 100vw, 1179px',
    },
    revealId: 'f67a606f-e240-3b67-2b9b-a908b7568ad9',
  },
  {
    firstName: 'ČRT',
    lastName: 'ŽNIDARŠIČ',
    position: 'Snemalec & video montažer',
    photo: {
      src: '/images/6ac7895d60d35412e9c0b0c4_crt-znidarsic-v2.webp',
      extraClass: 'eye-crt',
      srcset:
        '/images/6ac7895d60d35412e9c0b0c4_crt-znidarsic-v2-p-500.webp 500w, /images/6ac7895d60d35412e9c0b0c4_crt-znidarsic-v2-p-800.webp 800w, /images/6ac7895d60d35412e9c0b0c4_crt-znidarsic-v2-p-1080.webp 1080w, /images/6ac7895d60d35412e9c0b0c4_crt-znidarsic-v2.webp 1600w',
      sizes: '(max-width: 2294px) 100vw, 2294px',
      alt: 'Črt Žnidaršič – snemalec & video montažer',
    },
    revealId: 'e07def9c-ed58-2d13-a1cc-952f87400c3b',
  },
  {
    firstName: 'TOMAŽ',
    lastName: 'ORNIK',
    position: 'Snemalec & video montažer',
    photo: {
      src: '/images/68f1c80388e13fff4943ebe4_Tomaz%CC%8C_edited.webp',
      extraClass: 'eye-tomaz',
      srcset:
        '/images/68f1c80388e13fff4943ebe4_Tomaz%CC%8C_edited-p-500.webp 500w, /images/68f1c80388e13fff4943ebe4_Tomaz%CC%8C_edited-p-800.webp 800w, /images/68f1c80388e13fff4943ebe4_Tomaz%CC%8C_edited-p-1080.webp 1080w, /images/68f1c80388e13fff4943ebe4_Tomaz%CC%8C_edited.webp 1334w',
      sizes: '(max-width: 1334px) 100vw, 1334px',
    },
    revealId: '1acd0790-9fc3-26ad-3994-a4ea664fa1b5',
  },
];
