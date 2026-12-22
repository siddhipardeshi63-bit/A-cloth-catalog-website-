import React, { useRef } from 'react';
import {
  COLLECTIONS,
  CollectionSlug,
  PRODUCTS,
  getProductPath,
} from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';
import { EditorialFaqBlock } from '../components/EditorialFaqBlock';
import { COLLECTIONS_FAQS } from '../data/pageFaqs';

export const CollectionsPage: React.FC = () => {
  const { route, replaceCollectionSlug, navigateToHref } = useAtelier();
  const detailRef = useRef<HTMLElement>(null);

  const slugParam = (route.subSlug || route.params.get('slug')) as CollectionSlug | null;
  const activeCollection =
    COLLECTIONS.find((c) => c.slug === slugParam) || COLLECTIONS[0];

  const handleSelectCollection = (
    slug: CollectionSlug,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    replaceCollectionSlug(slug);
    setTimeout(() => {
      detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const collectionProducts = PRODUCTS.filter(
    (p) => p.collection === activeCollection.filterKey
  );

  return (
    <>
      {/* Collections Index */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-section border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-xs mb-gutter-xl">
          <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
            Seasonal &amp; Capsule Drops
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface">
            Collections Index
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {COLLECTIONS.map((col) => {
            const isActive = col.slug === activeCollection.slug;
            const colHref = `/collections/${col.slug}`;
            return (
              <a
                key={col.slug}
                href={colHref}
                onClick={(e) => handleSelectCollection(col.slug, e)}
                className={`group text-left flex flex-col gap-gutter-md border p-gutter-md transition-colors ${
                  isActive
                    ? 'border-light-primary bg-light-surface-container-low'
                    : 'border-light-outline-variant hover:border-light-primary'
                }`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden atelier-chamfer atelier-sheen bg-light-surface-container-low">
                  <SafeImage
                    src={col.image}
                    alt={col.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-crossfade"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-gutter-md w-full">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {col.season}
                    </span>
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      {col.name}
                    </h2>
                  </div>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                    0{col.count} PIECES
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Active Collection Detail View */}
      <section
        ref={detailRef}
        className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg pb-gutter-xl mb-gutter-xl border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <span className="font-mono text-mono-sm text-light-on-surface-variant">
              {activeCollection.season}
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              {activeCollection.name}
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {activeCollection.note} Browse companion pieces in our{' '}
              <a
                href="/catalog"
                onClick={(e) => navigateToHref('/catalog', e)}
                className="text-light-on-surface underline underline-offset-4 hover:text-light-secondary"
              >
                full Autumn / Winter ’26 catalog
              </a>
              .
            </p>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Collection Palette
            </span>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              {activeCollection.palette.map((sw) => (
                <span
                  key={sw.name}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 border border-light-outline-variant"
                >
                  <span
                    className={`w-3.5 h-3.5 rounded-full ${sw.cls} border border-light-outline`}
                  />
                  <span className="font-label text-label-sm uppercase">
                    {sw.name}
                  </span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-gutter-xl gap-y-section">
          {collectionProducts.map((p) => {
            const productHref = getProductPath(p);
            return (
              <a
                key={p.id}
                href={productHref}
                onClick={(e) => navigateToHref(productHref, e)}
                className="group flex flex-col gap-gutter-md text-left"
              >
                <div className="atelier-arch-frame">
                  <div className="aspect-[3/4] w-full overflow-hidden atelier-arch atelier-sheen bg-light-surface-container-low">
                    <SafeImage
                      src={p.frontImg}
                      alt={p.frontAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-image-crossfade"
                    />
                  </div>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                    {p.name}
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {p.sku}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Capsule Architecture & Q1–Q3 Questions Block */}
      <EditorialFaqBlock
        id="collections-editorial-faq"
        eyebrow="Capsule Notes"
        heading="Capsule Architecture & Styling Questions"
        intro="Learn how Outerwear, Linen Tailoring, Silk & Evening, and Fine Knitwear combine for effortless tonal layering."
        items={COLLECTIONS_FAQS}
        surfaceVariant="subtle"
      />
    </>
  );
};
