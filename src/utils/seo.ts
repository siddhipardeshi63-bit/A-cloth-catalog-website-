export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  ogType?: 'website' | 'article' | 'product';
  ogImage?: string;
  jsonLd?: Record<string, unknown>;
}

const DEFAULT_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCjCu2VqeMJ0Qb5fIczkzXTrV0BoVs8GWrfaqz7MRR2dWCy3zBCY0zxqJLmsbHLAfpolc5LR2uMF-30h7SK4cgrAz8goVn46XGtkSIzZTFS09ec-dZrcwjCxWSV5Bw-nrRU8K_P0EEJphTa4EKyMwh4BOdSmoJbRb6aCdid6ibkjnOc6A_1o8dQiXYl0cMtrota3O_J8x0q04mpBduX6b-zHIHnqbLYWrz7mrny_J-JDuMh3v1Dnhd5AlkczQ';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.querySelector('link[rel="canonical"]');
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertDynamicJsonLd(data?: Record<string, unknown>) {
  const id = 'maren-dynamic-jsonld';
  const existing = document.getElementById(id);
  if (!data) {
    existing?.remove();
    return;
  }
  let script = existing as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyPageSeo(config: PageSeoConfig) {
  document.title = config.title;

  const origin =
    typeof window !== 'undefined' ? window.location.origin : '';
  const canonicalUrl = `${origin}${config.canonicalPath}`;
  const ogImage = config.ogImage || DEFAULT_IMAGE;

  upsertMeta('name', 'description', config.description);
  upsertMeta('name', 'keywords', config.keywords);
  upsertMeta('property', 'og:type', config.ogType || 'website');
  upsertMeta('property', 'og:title', config.title);
  upsertMeta('property', 'og:description', config.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('name', 'twitter:title', config.title);
  upsertMeta('name', 'twitter:description', config.description);
  upsertMeta('name', 'twitter:image', ogImage);
  upsertCanonical(canonicalUrl);
  upsertDynamicJsonLd(config.jsonLd);
}
