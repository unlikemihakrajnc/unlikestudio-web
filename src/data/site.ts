/**
 * Site-wide facts. Change them here; BaseLayout, the sitemap and JSON-LD read from this file.
 * (Navbar/Footer markup is kept 1:1 with Webflow, so contact details there are written out as well —
 * update both when they change.)
 */
export const site = {
  name: 'Unlike Studios',
  url: 'https://www.unlikestudios.io',
  lang: 'sl',
  locale: 'sl_SI',
  email: 'info@unlikestudios.io',
  phone: '+38631376099',
  phoneDisplay: '+386 31 376 099',
  social: {
    instagram: 'https://www.instagram.com/unlikestudios.io/',
    linkedin: 'https://www.linkedin.com/company/unlike-studios1',
  },
  /** Default share image (used when a page sets none). */
  ogImage: '/images/68f9d60061f58c56e7248ffb_Open%20graph%20slika.webp',
  favicon: '/images/68f9d7fc905d76966a6923a7_UNLIKE%20webclip.jpg',
  appleTouchIcon: '/images/68f9d7e91a73c1c38127d7a6_UNLIKE%20webclip.jpg',
  /** Webflow site id — webflow.js (interactions) needs it on <html>. Never change. */
  webflowSiteId: '68c991d36bc0c4704d1d4234',
  /**
   * Webflow page id used by project pages. Project pages only use navbar/footer interactions,
   * which are page-independent, so any new project can reuse this id.
   */
  defaultProjectPageId: '6adc668b6e2eedb06b1ca177',
} as const;
