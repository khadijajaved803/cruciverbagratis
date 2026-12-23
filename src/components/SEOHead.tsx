import React, { useEffect } from 'react';
import { isGoogleTranslateActive } from '../lib/translate';

export const SITE_URL = 'https://cruciverbaonlinegratis.com';
export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
export const OG_IMAGE_ALT =
  'Cruciverba Gratis — cruciverba online gratis in italiano';

const ORG_ID = `${SITE_URL}/#organization`;
const LOGO_URL = `${SITE_URL}/favicon.png`;
const CONTACT_EMAIL = 'ammarjaved1703@gmail.com';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  schemaJson?: object;
  type?: 'website' | 'article';
  /** True per le pagine che non si devono indicizzare (es. i cruciverba
   *  condivisi). Il tag è separato dal meta globale di anteprima e viene
   *  rimosso quando si va su un'altra pagina. */
  noindex?: boolean;
}

// Dati di schema per pagina, indicizzati dal canonicalPath. I nomi dei giochi
// e i passi "Come si gioca" sono copiati parola per parola dalle sezioni
// visibili degli articoli (h2 "Come si gioca" / "come-si-gioca" /
// "come-giocare"): niente passi inventati. Le pagine senza sezione
// "Come si gioca" (/cruciverba/) non hanno HowTo.
interface PageSchema {
  /** Etichetta nel percorso di navigazione (breadcrumb). */
  label: string;
  /** Gioco della pagina: VideoGame JSON-LD. */
  game?: { name: string; genre: string };
  /** Sezione "Come si gioca" visibile nella pagina: HowTo JSON-LD. */
  howTo?: { name: string; steps: string[] };
}

const PAGE_SCHEMA: Record<string, PageSchema> = {
  '/': {
    label: 'Home',
    howTo: {
      name: 'Come si gioca a un cruciverba online',
      steps: [
        'Clicca una casella: la parola si evidenzia e appare la definizione.',
        'Scrivi le lettere con la tastiera: il cursore avanza da solo dopo ogni lettera.',
        'Clicca di nuovo la stessa casella, o premi la barra spaziatrice, per cambiare direzione tra orizzontale e verticale.',
        'Usa le frecce per spostarti e il tasto Tab per passare alla definizione successiva; Backspace cancella la lettera.',
        'Una volta terminato lo schema, con il tasto VERIFICA, potrai controllare se hai commesso qualche errore.',
      ],
    },
  },
  '/cruciverba/': {
    label: 'Cruciverba',
    game: { name: 'Cruciverba', genre: 'Parole crociate' },
  },
  '/cruciverba-per-bambini/': {
    label: 'Cruciverba per bambini',
    howTo: {
      name: 'Come si gioca a un cruciverba per bambini',
      steps: [
        'Leggi la definizione e indovina la parola: se non la sai, passa alla prossima e torna dopo.',
        "Scrivi una lettera per casella, da sinistra a destra o dall'alto in basso, seguendo il numero.",
        'Usa le lettere già scritte: una parola incrociata ti regala le lettere della parola difficile.',
        'Controlla alla fine con Verifica, oppure chiedi un Suggerimento per una lettera.',
      ],
    },
  },
  '/cruciverba-per-anziani/': {
    label: 'Cruciverba per anziani',
    howTo: {
      name: 'Come si gioca',
      steps: [
        'Scegli uno schema facile: comincia da quello con meno parole.',
        'Leggi la definizione e cerca la parola nella tua memoria.',
        'Scrivi le lettere nelle caselle, una per casella.',
        'Controlla con Verifica e, se ti blocchi, usa Suggerimento per una lettera.',
      ],
    },
  },
  '/cruciverba-da-stampare/': { label: 'Cruciverba da stampare' },
  '/soluzioni-cruciverba/': { label: 'Soluzioni cruciverba' },
  '/crea-cruciverba-online/': { label: 'Crea cruciverba' },
  '/crucipuzzle/': {
    label: 'Crucipuzzle',
    game: { name: 'Crucipuzzle', genre: 'Ricerca di parole' },
    howTo: {
      name: 'Cruci puzzle: come si gioca in tre passi',
      steps: [
        "Scegli una parola dall'elenco. Leggi tutte le parole prima di cominciare, così sai cosa cercare e non salti una voce.",
        "Trascina sulla parola. Premi sulla prima lettera e trascina fino all'ultima, con il dito o con il mouse, oppure tocca la prima lettera e poi l'ultima. Una parola giusta si colora nella griglia e viene barrata nell'elenco.",
        'Trovale tutte. Continua finché non hai barrato ogni parola. La schermata finale mostra quante parole hai trovato, quanti aiuti hai usato e il tuo tempo, se il cronometro è attivo.',
      ],
    },
  },
  '/cruciverba-schema-libero/': { label: 'Cruciverba a schema libero' },
  '/cruciverba-in-inglese/': {
    label: 'Cruciverba in inglese',
    howTo: {
      name: 'Come si gioca al cruciverba in inglese',
      steps: [
        'Leggi la definizione in italiano.',
        'Pensa alla parola inglese che significa quella cosa.',
        'Scrivi la parola nelle caselle, una lettera per casella.',
        'Usa gli incroci: le lettere già scritte ti aiutano con le parole che non sai.',
        'Premi Verifica per controllare le lettere, Suggerimento per una lettera, Rivela per una parola intera.',
      ],
    },
  },
  '/impiccato/': {
    label: 'Impiccato',
    game: { name: 'Impiccato', genre: 'Impiccato' },
    howTo: {
      name: 'Come si gioca a Impiccato online',
      steps: [
        "Leggi l'indizio: è la definizione della parola nascosta.",
        'Scegli una lettera sulla tastiera sullo schermo o premi un tasto sulla tastiera fisica.',
        'Se la lettera è nella parola, compare in ogni posizione in cui si trova.',
        'Se la lettera manca, perdi un tentativo e la figura cresce di un tratto.',
        'Trova tutte le lettere prima del sesto errore e vinci la parola del giorno.',
      ],
    },
  },
  '/anagrammi/': {
    label: 'Anagrammi',
    game: { name: 'Anagrammi', genre: 'Anagrammi' },
    howTo: {
      name: 'Come si gioca: le regole in cinque passi',
      steps: [
        "Leggi l'indizio del dizionario e guarda le lettere rimescolate: l'indizio ti dice che cosa significa la parola.",
        'Tocca una tessera per metterla nella prima casella libera, oppure trascinala dove vuoi, oppure digita la risposta con la tastiera.',
        "Se le lettere non ti aiutano, premi Mescola per vederle in un altro ordine.",
        'Se resti bloccato, premi Suggerimento: il gioco rivela una lettera della parola e la blocca al suo posto.',
        'Quando tutte le caselle sono piene e la parola è giusta, si apre il pannello con i punti, il tempo e la serie di giorni.',
      ],
    },
  },
  '/quiz-di-parole/': {
    label: 'Quiz di parole',
    game: { name: 'Quiz di parole', genre: 'Quiz di parole' },
    howTo: {
      name: 'Come si gioca al quiz di parole',
      steps: [
        'Apri la pagina del quiz e leggi la prima definizione.',
        'Scegli una delle 4 risposte: una sola è la parola giusta.',
        'Tocca la risposta e scopri subito se è corretta e qual è quella giusta.',
        'Passa alla domanda successiva e continua fino alla quinta.',
        'Alla fine vedi il punteggio su 5, i punti guadagnati e la serie.',
      ],
    },
  },
  '/parola-del-giorno/': {
    label: 'Parola del giorno',
    game: { name: 'Parola del giorno', genre: 'Indovina la parola' },
    howTo: {
      name: 'Wordle italiano: come si gioca in 6 tentativi',
      steps: [
        'Scrivi una parola italiana di 5 lettere nella prima riga della griglia.',
        'Premi Invio: le caselle si colorano di verde, giallo o grigio.',
        'Usa i colori per scegliere la parola successiva, senza ripetere le lettere grigie.',
        'Trova la parola nascosta entro 6 tentativi.',
      ],
    },
  },
  '/sette-lettere/': {
    label: 'Sette lettere',
    game: { name: 'Sette lettere', genre: 'Gioco di lettere' },
    howTo: {
      name: 'Come si gioca a Sette lettere',
      steps: [
        "Guarda le sette lettere e trova la lettera centrale, evidenziata al centro dell'alveare.",
        'Tocca le lettere per formare una parola, oppure scrivila con la tastiera.',
        'Premi Invia per confermare la parola.',
        'Se la parola è valida, entra nella tua lista e guadagni punti.',
        'Se la parola non è valida, il gioco ti dice perché, per esempio perché è troppo corta o perché manca la lettera centrale.',
        'Premi Mescola per rimescolare le lettere e vedere la combinazione in un ordine diverso.',
        'Continua finché non raggiungi il traguardo del giorno.',
      ],
    },
  },
  '/cruciverba-crittografato/': {
    label: 'Cruciverba crittografato',
    game: { name: 'Cruciverba crittografato', genre: 'Parole crociate' },
    howTo: {
      name: 'Come si gioca alle parole crociate crittografate',
      steps: [
        'Guarda le tre lettere in chiaro e cerca una parola che si legge quasi tutta.',
        'Scrivi la lettera che manca per quel numero: compare in tutte le caselle con lo stesso numero.',
        'Usa le parole che si incrociano per ricavare le altre lettere, una alla volta.',
        'Quando ogni numero ha la sua lettera, premi Verifica.',
        'Se la Verifica dice che alcune lettere sono sbagliate, correggi quelle parole e riprova.',
      ],
    },
  },
  '/catena-di-parole/': {
    label: 'Catena di parole',
    game: { name: 'Catena di parole', genre: 'Catena di parole' },
    howTo: {
      name: 'Come si gioca alla catena di parole',
      steps: [
        'Leggi la prima e l’ultima parola: sono i due estremi della catena e il punto di partenza per ragionare.',
        'Scegli una parola coperta e guarda il numero di lettere e la lettera iniziale.',
        'Pensa a un’espressione italiana che unisce la parola che hai con quella che cerchi.',
        'Scrivi la parola e conferma: se è giusta, la casella si apre e la catena avanza.',
        'Se una parola non ti viene, rileggi le parole già scoperte: ogni anello aperto restringe le possibilità.',
        'Chiudi tutte e 6 le parole nascoste per completare la catena e vedere il punteggio.',
      ],
    },
  },
  '/cinque-indizi/': {
    label: 'Cinque indizi',
    game: { name: 'Cinque indizi', genre: 'Ghigliottina' },
    howTo: {
      name: 'Come si gioca a Cinque indizi',
      steps: [
        'Guarda la prima coppia di parole e scegli quella che si lega alla parola nascosta.',
        'La parola giusta viene mostrata comunque, anche se hai scelto l’altra.',
        'Ripeti la scelta per tutte e cinque le coppie, una alla volta.',
        'Leggi i cinque indizi corretti e cerca la parola che li collega tutti.',
        'Scrivi la tua risposta: hai tre tentativi per trovare la parola nascosta.',
      ],
    },
  },
  '/quattro-gruppi/': {
    label: 'Quattro gruppi',
    game: { name: 'Quattro gruppi', genre: 'Gruppi di parole' },
    howTo: {
      name: 'Gruppi di parole: come si gioca',
      steps: [
        'Guarda la griglia di 16 parole e cerca quattro parole che condividono un legame evidente.',
        'Tocca le quattro parole per selezionarle, poi conferma il gruppo.',
        'Se il legame è quello giusto, le quattro parole lasciano la griglia e formano una riga colorata con il nome del legame scritto sopra.',
        'Se il legame è sbagliato, perdi uno dei 4 errori a disposizione e le parole tornano nella griglia.',
        'Continua finché trovi tutti e quattro i gruppi o finisci gli errori.',
        'Con il quarto errore la giornata si chiude e il gioco mostra i gruppi rimasti.',
      ],
    },
  },
  '/classifica/': { label: 'Classifica' },
  '/condividi/': { label: 'Cruciverba condiviso' },
  '/privacy/': { label: 'Privacy' },
  '/termini/': { label: 'Termini di utilizzo' },
  '/chi-siamo/': { label: 'Chi siamo' },
  '/contatti/': { label: 'Contatti' },
  '/disclaimer/': { label: 'Disclaimer' },
};

function breadcrumbLabel(canonicalPath: string): string {
  const known = PAGE_SCHEMA[canonicalPath];
  if (known) return known.label;
  // Percorso non in tabella: etichetta ricavata dal percorso stesso.
  const seg = canonicalPath.replace(/^\/|\/$/g, '').split('/').pop() ?? '';
  const label = seg.replace(/-/g, ' ').trim();
  return label ? label.charAt(0).toUpperCase() + label.slice(1) : 'Pagina';
}

// Un unico @graph per pagina: Organization arricchita, BreadcrumbList,
// VideoGame e HowTo dove esistono, e la FAQPage passata dalla pagina (già
// generata da splitArticleFaq). L'Organization usa lo stesso @id del blocco
// scarno in index.html, così i due nodi si fondono in un'unica entità.
function buildPageSchema(
  canonical: string,
  canonicalPath: string,
  description: string,
  schemaJson?: object,
): object {
  const page = PAGE_SCHEMA[canonicalPath];
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: 'Cruciverba Gratis',
      url: `${SITE_URL}/`,
      logo: LOGO_URL,
      // Il sito non ha profili social: niente sameAs inventato.
      contactPoint: {
        '@type': 'ContactPoint',
        email: CONTACT_EMAIL,
        contactType: 'customer support',
        availableLanguage: 'Italian',
      },
    },
  ];

  const crumbs: { name: string; item: string }[] = [
    { name: 'Home', item: `${SITE_URL}/` },
  ];
  // Pagine definizione sotto la hub soluzioni: percorso a tre livelli.
  if (
    canonicalPath.startsWith('/soluzioni-cruciverba/') &&
    canonicalPath !== '/soluzioni-cruciverba/'
  ) {
    crumbs.push({
      name: 'Soluzioni cruciverba',
      item: `${SITE_URL}/soluzioni-cruciverba/`,
    });
  }
  if (canonicalPath !== '/') {
    crumbs.push({ name: breadcrumbLabel(canonicalPath), item: canonical });
  }
  graph.push({
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: c.item,
    })),
  });

  if (page?.game) {
    graph.push({
      '@type': 'VideoGame',
      name: page.game.name,
      url: canonical,
      description,
      genre: page.game.genre,
      inLanguage: 'it',
      applicationCategory: 'Game',
      operatingSystem: 'Web browser',
      isAccessibleForFree: true,
      offers: {
        '@type': 'Offer',
        price: 0,
        priceCurrency: 'EUR',
        availability: 'https://schema.org/InStock',
      },
      author: { '@id': ORG_ID },
    });
  }

  if (page?.howTo) {
    graph.push({
      '@type': 'HowTo',
      name: page.howTo.name,
      step: page.howTo.steps.map((text) => ({ '@type': 'HowToStep', text })),
    });
  }

  // FAQPage dalla pagina: entra nel grafo senza il suo @context. Le domande
  // senza risposta (o senza testo) vengono scartate: una risposta vuota
  // renderebbe il blocco non valido per Google.
  if (schemaJson && typeof schemaJson === 'object') {
    const { '@context': _context, ...rest } = schemaJson as Record<
      string,
      unknown
    >;
    if (
      rest['@type'] === 'FAQPage' &&
      Array.isArray(rest.mainEntity)
    ) {
      const valid = (rest.mainEntity as Record<string, unknown>[]).filter(
        (q) =>
          typeof q.name === 'string' &&
          q.name.trim() !== '' &&
          q.acceptedAnswer &&
          typeof q.acceptedAnswer === 'object' &&
          typeof (q.acceptedAnswer as Record<string, unknown>).text ===
            'string' &&
          ((q.acceptedAnswer as Record<string, unknown>).text as string).trim() !==
            '',
      );
      if (valid.length > 0) graph.push({ ...rest, mainEntity: valid });
    } else if (Object.keys(rest).length > 0) {
      graph.push(rest);
    }
  }

  return { '@context': 'https://schema.org', '@graph': graph };
}

// Sets the per-page head tags. Runs in the browser and in the prerender,
// so the static HTML already carries the right title, meta and canonical.
export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath,
  schemaJson,
  type = 'website',
  noindex = false,
}) => {
  const canonical = `${SITE_URL}${canonicalPath}`;
  const pageSchema = buildPageSchema(
    canonical,
    canonicalPath,
    description,
    schemaJson,
  );
  const schemaText = JSON.stringify(pageSchema);

  useEffect(() => {
    document.title = title;
    // Non sovrascrivere lang quando Google Translate è attivo: lo ha
    // impostato sulla lingua di destinazione e riscriverlo a 'it'
    // cancellerebbe il segnale della traduzione attiva.
    if (!isGoogleTranslateActive()) {
      document.documentElement.lang = 'it';
    }

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector) as HTMLMetaElement | null;
      if (!el) {
        el = document.createElement('meta');
        const [key, val] = attr.split('=');
        el.setAttribute(key, val);
        document.head.appendChild(el);
      }
      el.setAttribute('content', value);
    };

    setMeta('meta[name="description"]', 'name=description', description);
    setMeta('meta[property="og:title"]', 'property=og:title', title);
    setMeta('meta[property="og:description"]', 'property=og:description', description);
    setMeta('meta[property="og:url"]', 'property=og:url', canonical);
    setMeta('meta[property="og:type"]', 'property=og:type', type);
    setMeta('meta[property="og:image"]', 'property=og:image', OG_IMAGE_URL);
    setMeta(
      'meta[property="og:image:width"]',
      'property=og:image:width',
      '1200',
    );
    setMeta(
      'meta[property="og:image:height"]',
      'property=og:image:height',
      '630',
    );
    setMeta(
      'meta[property="og:image:alt"]',
      'property=og:image:alt',
      OG_IMAGE_ALT,
    );
    setMeta(
      'meta[name="twitter:card"]',
      'name=twitter:card',
      'summary_large_image',
    );
    setMeta('meta[name="twitter:title"]', 'name=twitter:title', title);
    setMeta(
      'meta[name="twitter:description"]',
      'name=twitter:description',
      description,
    );
    setMeta('meta[name="twitter:image"]', 'name=twitter:image', OG_IMAGE_URL);

    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', canonical);

    // Noindex solo per questa pagina: un tag separato (data-page-robots),
    // così il meta globale di anteprima non si tocca mai. Quando si va su
    // un'altra pagina il tag si rimuove.
    const pageRobots = document.querySelector(
      'meta[data-page-robots="true"]',
    ) as HTMLMetaElement | null;
    if (noindex) {
      let el = pageRobots;
      if (!el) {
        el = document.createElement('meta');
        el.setAttribute('name', 'robots');
        el.setAttribute('data-page-robots', 'true');
        document.head.appendChild(el);
      }
      el.setAttribute('content', 'noindex');
    } else if (pageRobots) {
      pageRobots.remove();
    }

    let scriptTag = document.getElementById('page-structured-data');
    if (!scriptTag) {
      scriptTag = document.createElement('script');
      scriptTag.id = 'page-structured-data';
      scriptTag.setAttribute('type', 'application/ld+json');
      document.head.appendChild(scriptTag);
    }
    scriptTag.textContent = schemaText;
  }, [title, description, canonical, schemaText, type, noindex]);

  return null;
};
