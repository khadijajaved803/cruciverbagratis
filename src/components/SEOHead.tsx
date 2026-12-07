import React, { useEffect } from 'react';

export const SITE_URL = 'https://cruciverbagratis.pages.dev';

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

  useEffect(() => {
    document.title = title;
    document.documentElement.lang = 'it';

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
    if (schemaJson) {
      if (!scriptTag) {
        scriptTag = document.createElement('script');
        scriptTag.id = 'page-structured-data';
        scriptTag.setAttribute('type', 'application/ld+json');
        document.head.appendChild(scriptTag);
      }
      scriptTag.textContent = JSON.stringify(schemaJson);
    } else if (scriptTag) {
      scriptTag.remove();
    }
  }, [title, description, canonical, schemaJson, type, noindex]);

  return null;
};
