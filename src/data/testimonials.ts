/**
 * "Kaj pravijo naše stranke" slider (home + o nas).
 * - headline: optional bold pull-quote above the text
 * - body: HTML allowed (<br> for line breaks)
 * - image: kept from Webflow; the image column is hidden by the design (.slider-left-box.hide)
 */
export interface Testimonial {
  headline?: string;
  body: string;
  author: string;
  role: string;
  image: { src: string; srcset?: string; sizes?: string; alt?: string };
}
export const testimonials: Testimonial[] = [
  {
    body: 'Vedno pridejo izjemno pripravljeni, z jasnimi predlogi in vizijo, zato hitro ujamemo skupni ritem. Poleg profesionalnosti pa je njihova velika prednost tudi odzivnost in sposobnost, da izvlečejo bistvo ter ga spremenijo v profesionalen in dinamičen video. Med snemanjem ustvarijo sproščeno energijo in poskrbijo, da se pred kamero počutimo samozavestno in pristno. Postali so nepogrešljiv del naše ekipe in iskreno se veselimo še veliko skupnih projektov.',
    author: 'dr. med. Nevio Medved',
    role: 'Estetika Medved',
    image: {
      src: '/images/68c991d46bc0c4704d1d42ed_Slider%20Image.jpg',
      srcset:
        '/images/68c991d46bc0c4704d1d42ed_Slider%2520Image-p-500.jpg 500w, /images/68c991d46bc0c4704d1d42ed_Slider%2520Image-p-800.jpg 800w, /images/68c991d46bc0c4704d1d42ed_Slider%2520Image-p-1080.jpg 1080w, /images/68c991d46bc0c4704d1d42ed_Slider%20Image.jpg 1340w',
      sizes: '100vw',
    },
  },
  {
    headline: '“Unlike Studios so pravi profesionalci – prilagodljivi, zanesljivi in izjemno kreativni.”',
    body: 'Imajo neverjetno sposobnost, da iz vsebine, ki jim jo predamo, izvlečejo bistvo in jo spremenijo v privlačne videe, pripravljene za TikTok.<br>Ekipa poskrbi, da je snemanje sproščeno in prijetno, kar nam pomaga, da se pred kamero počutimo samozavestno.<br>Postali so dragocen del skupnosti Helen Doron, veselim pa se še dolgega in uspešnega sodelovanja.<br>',
    author: 'Nina Žerjal',
    role: 'master franšizij Helen Doron English Slovenija',
    image: {
      src: '/images/68c991d46bc0c4704d1d42ed_Slider%20Image.jpg',
      srcset:
        '/images/68c991d46bc0c4704d1d42ed_Slider%2520Image-p-500.jpg 500w, /images/68c991d46bc0c4704d1d42ed_Slider%2520Image-p-800.jpg 800w, /images/68c991d46bc0c4704d1d42ed_Slider%2520Image-p-1080.jpg 1080w, /images/68c991d46bc0c4704d1d42ed_Slider%20Image.jpg 1340w',
      sizes: '100vw',
    },
  },
  {
    headline: '"Unlike Studios je prevzel ta del dela, kar nam omogoča, da se osredotočimo na druge ključne vidike vodenja podjetja”',
    body: 'Ustvarjanje video vsebin je danes ena najučinkovitejših metod promocije in komunikacije. A čeprav prinaša številne prednosti, s seboj prinese tudi kar nekaj izzivov.<br>&nbsp;Uspešne kampanje na družbenih omrežjih zahtevajo veliko časa in truda. Ta del dela je zdaj v rokah ekipe Unlike Studios, mi pa se lahko posvetimo drugim pomembnim nalogam v podjetju.',
    author: 'Tina Kravina',
    role: 'direktorica podjetja Pajs brez obresti',
    image: {
      src: '/images/68c991d46bc0c4704d1d42ee_Slider%20Image%20Two.jpg',
      srcset:
        '/images/68c991d46bc0c4704d1d42ee_Slider%2520Image%2520Two-p-500.jpg 500w, /images/68c991d46bc0c4704d1d42ee_Slider%2520Image%2520Two-p-800.jpg 800w, /images/68c991d46bc0c4704d1d42ee_Slider%2520Image%2520Two-p-1080.jpg 1080w, /images/68c991d46bc0c4704d1d42ee_Slider%20Image%20Two.jpg 1340w',
      sizes: '100vw',
    },
  },
  {
    headline:
      '“Unlike Studios nas je prijetno presenetil s svežimi idejami za okrepitev prisotnosti Muzeja alpskega smučanja Elan na družbenih omrežjih.”',
    body: 'Hitro so prepoznali potencial bogate dediščine Elana in z njihovo pripovedno spretnostjo smo skupaj ustvarili kratke zgodbe iz Elanove preteklosti.<br>&nbsp;Ekipa je bila odzivna, učinkovita in je projektu pristopila zelo profesionalno, hkrati pa je na dan snemanja prinesla sproščeno in pozitivno energijo.<br>&nbsp;Z zaključenimi videi smo bili izjemno zadovoljni in se veselimo ponovnega sodelovanja.',
    author: 'Daša Ozimek',
    role: 'muzejska strokovnjakinja, Muzej alpskega smučanja Elan',
    image: {
      src: '/images/68c991d46bc0c4704d1d42ec_Slider%20Image%20Three.jpg',
      srcset:
        '/images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-500.jpg 500w, /images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-800.jpg 800w, /images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-1080.jpg 1080w, /images/68c991d46bc0c4704d1d42ec_Slider%20Image%20Three.jpg 1340w',
      sizes: '100vw',
    },
  },
  {
    headline: '“Navdušeni nad kreativnostjo in rezultati.”',
    body: 'Njihova ustvarjalnost in sproščen pristop k produkciji videov sta bila res nekaj posebnega! Sveže, inovativne in drzne ideje so se popolnoma ujemale z našo blagovno znamko.<br>&nbsp;Takoj smo pridobili nove sledilce, videi so postali viralni, z njihovo predanostjo pa nam je uspelo utrditi podobo mladostne znamke, ki premika meje tradicionalnih maturantskih potovanj.',
    author: 'Igor Bećirić',
    role: 'projektni manager, Kompas Young',
    image: {
      src: '/images/68c991d46bc0c4704d1d42ec_Slider%20Image%20Three.jpg',
      srcset:
        '/images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-500.jpg 500w, /images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-800.jpg 800w, /images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-1080.jpg 1080w, /images/68c991d46bc0c4704d1d42ec_Slider%20Image%20Three.jpg 1340w',
      sizes: '100vw',
    },
  },
  {
    body: 'Pri poplavi "strokovnjakov" za socialna omrežja, smo dolgo iskali pravo rešitev....In ta rešitev so Unilike studios. Profesionalnost, ažurnost, predvsem pa relevantnost ter samoiniciativnost so vrednote, ki jih pri njih najbolj cenimo.&nbsp;&nbsp;Njihova prednost je, da dobro razumejo tudi potrebe in karakter naročnika.',
    author: 'Dejan Podgrošek',
    role: 'direktor Cubo golf',
    image: {
      src: '/images/68c991d46bc0c4704d1d42ec_Slider%20Image%20Three.jpg',
      srcset:
        '/images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-500.jpg 500w, /images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-800.jpg 800w, /images/68c991d46bc0c4704d1d42ec_Slider%2520Image%2520Three-p-1080.jpg 1080w, /images/68c991d46bc0c4704d1d42ec_Slider%20Image%20Three.jpg 1340w',
      sizes: '100vw',
    },
  },
];
