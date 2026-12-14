/**
 * Client logos in the scrolling strip on the home page (orange logos, transparent background).
 * Every logo appears in every copy of the strip, otherwise the loop gets a hole. The gap is measured from
 * image edge to image edge, so crop away transparent margins before adding a logo.
 */
export interface ClientLogo {
  /** Client name — used as the logo alt text. */
  name: string;
  src: string;
  srcset?: string;
  /** extra class on the <img>, e.g. "swy" (smaller on mobile) */
  extraClass?: string;
}
export const clients: ClientLogo[] = [
  {
    src: '/images/peugeot-logo.webp',
    name: 'Peugeot',
  },
  {
    src: '/images/697a0964f4f2e157a47a8d8b_15_Emil%20Frey_orange.webp',
    name: 'Emil Frey',
  },
  {
    src: '/images/leapmotor-logo.webp',
    name: 'Leapmotor',
  },
  {
    src: '/images/68ee1920c78c146f2d1a367c_1_CUBO_orange.webp',
    name: 'Cubo golf',
    srcset: '/images/68ee1920c78c146f2d1a367c_1_CUBO_orange-p-500.webp 500w, /images/68ee1920c78c146f2d1a367c_1_CUBO_orange.webp 858w',
  },
  {
    src: '/images/medved-estetika-logo.webp',
    name: 'Medved Estetika',
  },
  {
    src: '/images/68ee1920e34b5da5a79bb73b_3_Bevog_orange.webp',
    name: 'Bevog Brewery',
    srcset:
      '/images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-500.webp 500w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-800.webp 800w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-1080.webp 1080w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-1600.webp 1600w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange.webp 2197w',
  },
  {
    src: '/images/68ee19209d0da3d11907f26d_4_Elan_orange.webp',
    name: 'Elan',
    srcset: '/images/68ee19209d0da3d11907f26d_4_Elan_orange-p-500.webp 500w, /images/68ee19209d0da3d11907f26d_4_Elan_orange.webp 900w',
  },
  {
    src: '/images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange.webp',
    name: 'Helen Doron',
    srcset:
      '/images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange-p-500.webp 500w, /images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange-p-800.webp 800w, /images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange-p-1080.webp 1080w, /images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange.webp 1939w',
  },
  {
    src: '/images/68ee19207d7aabe20e688458_6_SWY_orange.webp',
    name: 'Swy',
    srcset: '/images/68ee19207d7aabe20e688458_6_SWY_orange-p-500.webp 500w, /images/68ee19207d7aabe20e688458_6_SWY_orange.webp 1087w',
    extraClass: 'swy',
  },
  {
    src: '/images/68ee1920dd4ebeea334242fe_7_Kompas_orange.webp',
    name: 'Kompas',
  },
  {
    src: '/images/68ee1920e9e6a4e9a25707fe_8_Pajs_orange.webp',
    name: 'Pajs brez obresti',
    srcset: '/images/68ee1920e9e6a4e9a25707fe_8_Pajs_orange-p-500.webp 500w, /images/68ee1920e9e6a4e9a25707fe_8_Pajs_orange.webp 653w',
  },
  {
    src: '/images/eyof-logo.webp',
    name: 'EYOF – Evropski mladinski olimpijski festival',
  },
  {
    src: '/images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange.webp',
    name: 'MerchMinter',
    srcset:
      '/images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange-p-500.webp 500w, /images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange-p-800.webp 800w, /images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange-p-1080.webp 1080w, /images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange.webp 2048w',
  },
  {
    src: '/images/68ee1920bcf37dabc194af79_11_World%20game_orange.webp',
    name: 'The World Game',
    srcset:
      '/images/68ee1920bcf37dabc194af79_11_World%20game_orange-p-500.webp 500w, /images/68ee1920bcf37dabc194af79_11_World%20game_orange.webp 899w',
  },
];
