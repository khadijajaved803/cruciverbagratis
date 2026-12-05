import React, { useEffect } from 'react';

export const SITE_URL = 'https://cruciverbagratis.online';

interface SEOHeadProps {
  title: string;
  description: string;
  canonicalPath: string;
  schemaJson?: object;
  type?: 'website' | 'article';
}

// Sets the per-page head tags. Runs in the browser and in the prerender,
// so the static HTML already carries the right title, meta and canonical.
export const SEOHead: React.FC<SEOHeadProps> = ({
  title,
  description,
  canonicalPath,
  schemaJson,
  type = 'website',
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
  }, [title, description, canonical, schemaJson, type]);

  return null;
};
