/**
 * Site-wide facts. Change them here; BaseLayout, the sitemap and JSON-LD read from this file.
 * (Navbar/Footer write the contact details out as well — update both when they change.)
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
  ogImage: '/images/open-graph-slika.webp',
  favicon: '/images/unlike-webclip-2.jpg',
  appleTouchIcon: '/images/unlike-webclip.jpg',
} as const;
