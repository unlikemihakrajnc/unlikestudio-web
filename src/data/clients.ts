/**
 * Client logos in the scrolling strip on the home page (orange logos, transparent background).
 * The strip is rendered 4x for the endless loop. As on Webflow, logos with `marqueeLoop: false`
 * appear only in the first copy. New logos: add them without `marqueeLoop` so they appear in every copy.
 */
export interface ClientLogo {
  /** Client name — used as the logo alt text. */
  name: string;
  src: string;
  srcset?: string;
  sizes?: string;
  /** extra class on the <img>, e.g. "swy" (size tweak defined in the Webflow CSS) */
  extraClass?: string;
  /** false = only in the first copy of the strip (Webflow original) */
  marqueeLoop?: false;
  /** image attributes used in the repeated copies, when they differ from the first copy */
  loopCopy?: { srcset?: string; sizes?: string; extraClass?: string };
}
export const clients: ClientLogo[] = [
  {
    src: '/images/697a096455e24f93554cb562_16_Peugeot_orange.webp',
    name: 'Peugeot',
    srcset:
      '/images/697a096455e24f93554cb562_16_Peugeot_orange-p-500.webp 500w, /images/697a096455e24f93554cb562_16_Peugeot_orange-p-800.webp 800w, /images/697a096455e24f93554cb562_16_Peugeot_orange-p-1080.webp 1080w, /images/697a096455e24f93554cb562_16_Peugeot_orange.webp 2400w',
    sizes: '(max-width: 2400px) 100vw, 2400px',
    marqueeLoop: false,
  },
  {
    src: '/images/697a0964f4f2e157a47a8d8b_15_Emil%20Frey_orange.webp',
    name: 'Emil Frey',
    marqueeLoop: false,
  },
  {
    src: '/images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange.webp',
    name: 'Leapmotor',
    srcset:
      '/images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange-p-500.webp 500w, /images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange-p-800.webp 800w, /images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange-p-1080.webp 1080w, /images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange-p-1600.webp 1600w, /images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange-p-2000.webp 2000w, /images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange-p-2600.webp 2600w, /images/697a0964e6155673a54fa5e8_14_Leap%20Motor_orange.webp 3840w',
    sizes: '(max-width: 3840px) 100vw, 3840px',
    marqueeLoop: false,
  },
  {
    src: '/images/68ee1920c78c146f2d1a367c_1_CUBO_orange.webp',
    name: 'Cubo golf',
    srcset: '/images/68ee1920c78c146f2d1a367c_1_CUBO_orange-p-500.webp 500w, /images/68ee1920c78c146f2d1a367c_1_CUBO_orange.webp 858w',
    sizes: '(max-width: 858px) 100vw, 858px',
  },
  {
    src: '/images/68ee192031500dcd720dc86a_2_Medved%20estetika_orange.webp',
    name: 'Medved Estetika',
    srcset:
      '/images/68ee192031500dcd720dc86a_2_Medved%20estetika_orange-p-500.webp 500w, /images/68ee192031500dcd720dc86a_2_Medved%20estetika_orange-p-800.webp 800w, /images/68ee192031500dcd720dc86a_2_Medved%20estetika_orange-p-1080.webp 1080w, /images/68ee192031500dcd720dc86a_2_Medved%20estetika_orange-p-1600.webp 1600w, /images/68ee192031500dcd720dc86a_2_Medved%20estetika_orange.webp 2048w',
    sizes: '(max-width: 2048px) 100vw, 2048px',
  },
  {
    src: '/images/68ee1920e34b5da5a79bb73b_3_Bevog_orange.webp',
    name: 'Bevog Brewery',
    srcset:
      '/images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-500.webp 500w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-800.webp 800w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-1080.webp 1080w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange-p-1600.webp 1600w, /images/68ee1920e34b5da5a79bb73b_3_Bevog_orange.webp 2197w',
    sizes: '(max-width: 2197px) 100vw, 2197px',
  },
  {
    src: '/images/68ee19209d0da3d11907f26d_4_Elan_orange.webp',
    name: 'Elan',
    srcset: '/images/68ee19209d0da3d11907f26d_4_Elan_orange-p-500.webp 500w, /images/68ee19209d0da3d11907f26d_4_Elan_orange.webp 900w',
    sizes: '(max-width: 900px) 100vw, 900px',
  },
  {
    src: '/images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange.webp',
    name: 'Helen Doron',
    srcset:
      '/images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange-p-500.webp 500w, /images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange-p-800.webp 800w, /images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange-p-1080.webp 1080w, /images/68ee19204eb4cb9d70a16a46_5_Helen%20doron_orange.webp 1939w',
    sizes: '100vw',
  },
  {
    src: '/images/68ee19207d7aabe20e688458_6_SWY_orange.webp',
    name: 'Swy',
    srcset: '/images/68ee19207d7aabe20e688458_6_SWY_orange-p-500.webp 500w, /images/68ee19207d7aabe20e688458_6_SWY_orange.webp 1087w',
    sizes: '100vw',
    extraClass: 'swy',
    loopCopy: {
      srcset: '/images/68ee19207d7aabe20e688458_6_SWY_orange-p-500.webp 500w, /images/68ee19207d7aabe20e688458_6_SWY_orange.webp 1087w',
      sizes: '100vw',
    },
  },
  {
    src: '/images/68ee1920dd4ebeea334242fe_7_Kompas_orange.webp',
    name: 'Kompas',
  },
  {
    src: '/images/68ee1920e9e6a4e9a25707fe_8_Pajs_orange.webp',
    name: 'Pajs brez obresti',
    srcset: '/images/68ee1920e9e6a4e9a25707fe_8_Pajs_orange-p-500.webp 500w, /images/68ee1920e9e6a4e9a25707fe_8_Pajs_orange.webp 653w',
    sizes: '100vw',
  },
  {
    src: '/images/68ee1920d2e47015423d65ca_9_EYOF%20mladinske%20olimpijske_orange.webp',
    name: 'EYOF – Evropski mladinski olimpijski festival',
    srcset:
      '/images/68ee1920d2e47015423d65ca_9_EYOF%20mladinske%20olimpijske_orange-p-500.webp 500w, /images/68ee1920d2e47015423d65ca_9_EYOF%20mladinske%20olimpijske_orange-p-800.webp 800w, /images/68ee1920d2e47015423d65ca_9_EYOF%20mladinske%20olimpijske_orange.webp 1024w',
    sizes: '100vw',
  },
  {
    src: '/images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange.webp',
    name: 'MerchMinter',
    srcset:
      '/images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange-p-500.webp 500w, /images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange-p-800.webp 800w, /images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange-p-1080.webp 1080w, /images/68ee19200b05eb515977a9d6_10_Merch%20minter_orange.webp 2048w',
    sizes: '100vw',
  },
  {
    src: '/images/68ee1920bcf37dabc194af79_11_World%20game_orange.webp',
    name: 'The World Game',
    srcset:
      '/images/68ee1920bcf37dabc194af79_11_World%20game_orange-p-500.webp 500w, /images/68ee1920bcf37dabc194af79_11_World%20game_orange.webp 899w',
    sizes: '100vw',
  },
];
