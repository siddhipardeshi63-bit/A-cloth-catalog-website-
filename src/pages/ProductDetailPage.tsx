import React, { useEffect, useState } from 'react';
import { Bookmark, FileText, Mail, X } from 'lucide-react';
import {
  COLLECTIONS,
  DIMENSION_ROWS,
  getProductById,
  getProductBySlugOrSku,
  getProductPath,
} from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';

export const ProductDetailPage: React.FC = () => {
  const {
    route,
    navigateToHref,
    shortlist,
    toggleShortlist,
    getSelectedSwatch,
    selectSwatch,
  } = useAtelier();

  const identifier = route.subSlug || route.params.get('sku');
  const product = getProductBySlugOrSku(identifier);
  const collectionInfo = COLLECTIONS.find((c) => c.filterKey === product.collection);
  const collectionHref = collectionInfo ? `/collections/${collectionInfo.slug}` : '/collections';

  const [thumbIdx, setThumbIdx] = useState<0 | 1>(0);
  const [specOpen, setSpecOpen] = useState(false);
  const [specCopyStatus, setSpecCopyStatus] = useState(
    'Ready to copy for showroom reference.'
  );

  useEffect(() => {
    setThumbIdx(0);
    setSpecOpen(false);
    setSpecCopyStatus('Ready to copy for showroom reference.');
  }, [product.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSpecOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const activeSwatch = getSelectedSwatch(product.id);
  const isSaved = shortlist.includes(product.id);
  const mainImg = thumbIdx === 0 ? product.frontImg : product.altImg;
  const mainAlt = thumbIdx === 0 ? product.frontAlt : product.altViewAlt;

  const inquireHref = `/inquire?sku=${encodeURIComponent(product.sku)}&finish=${encodeURIComponent(activeSwatch)}`;

  const specText = `MAREN ATELIER — SPECIFICATION SHEET
SKU: ${product.sku}
Garment: ${product.name}
Collection: ${product.collection}
Selected Finish: ${activeSwatch}
Available Finishes: ${product.swatches.map((s) => s.name).join(', ')}
Composition: ${product.fabricSpecs}
Care: ${product.careNotes}`;

  const handleCopySpec = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(specText).catch(() => {});
    }
    setSpecCopyStatus('Specifications copied to clipboard.');
  };

  const pairedProducts = product.pairedWith
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      {/* Breadcrumb */}
      <div className="border-b border-light-outline-variant bg-light-surface">
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-gutter-sm font-label text-label-sm uppercase text-light-on-surface-variant flex-wrap"
          >
            <a
              href="/catalog"
              onClick={(e) => navigateToHref('/catalog', e)}
              className="hover:text-light-on-surface underline underline-offset-4"
            >
              All Catalog
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={collectionHref}
              onClick={(e) => navigateToHref(collectionHref, e)}
              className="hover:text-light-on-surface underline underline-offset-4"
            >
              {product.collection}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-mono text-mono-sm text-light-on-surface">
              {product.sku}
            </span>
          </nav>
          <a
            href="/catalog"
            onClick={(e) => navigateToHref('/catalog', e)}
            className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface whitespace-nowrap shrink-0"
          >
            Back to Catalog
          </a>
        </div>
      </div>

      {/* Product Main Section */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl md:py-section border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low border border-light-outline-variant">
              <SafeImage
                src={mainImg}
                alt={mainAlt}
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            <div className="grid grid-cols-2 gap-gutter-md">
              <button
                type="button"
                onClick={() => setThumbIdx(0)}
                aria-label={`View front photograph of ${product.name}`}
                className={`aspect-[4/3] overflow-hidden bg-light-surface-container-low border cursor-pointer transition-opacity ${
                  thumbIdx === 0
                    ? 'border-light-primary'
                    : 'border-light-outline-variant opacity-75 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={product.frontImg}
                  alt={product.frontAlt}
                  className="w-full h-full object-cover"
                />
              </button>
              <button
                type="button"
                onClick={() => setThumbIdx(1)}
                aria-label={`View alternate photograph of ${product.name}`}
                className={`aspect-[4/3] overflow-hidden bg-light-surface-container-low border cursor-pointer transition-opacity ${
                  thumbIdx === 1
                    ? 'border-light-primary'
                    : 'border-light-outline-variant opacity-75 hover:opacity-100'
                }`}
              >
                <SafeImage
                  src={product.altImg}
                  alt={product.altViewAlt}
                  className="w-full h-full object-cover"
                />
              </button>
            </div>
          </div>

          {/* Right: Specifications & Actions (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg lg:sticky lg:top-24">
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  {product.collection} · {product.fabric} · {product.occasion}
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                  {product.sku}
                </span>
              </div>
              <h1 className="font-display text-display-md-mobile md:text-display-md text-light-on-surface">
                {product.name}
              </h1>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty pt-gutter-xs">
                {product.description}
              </p>
            </div>

            {/* Swatch Selector */}
            <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Selected Finish
                </span>
                <span className="font-body text-body-md text-light-on-surface">
                  {activeSwatch}
                </span>
              </div>
              <div className="flex items-center gap-gutter-md">
                {product.swatches.map((s) => (
                  <button
                    key={s.name}
                    type="button"
                    onClick={() => selectSwatch(product.id, s.name)}
                    aria-label={`Select ${s.name}`}
                    className={`w-7 h-7 rounded-full ${s.tokenClass} border border-light-outline cursor-pointer transition-opacity ${
                      s.name === activeSwatch
                        ? 'ring-2 ring-offset-2 ring-light-primary'
                        : 'opacity-75 hover:opacity-100'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Primary Actions */}
            <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
              <button
                type="button"
                onClick={() => toggleShortlist(product.id)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 border border-light-primary hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
              >
                <Bookmark
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.5}
                  fill={isSaved ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg uppercase">
                  {isSaved ? 'Saved in Shortlist' : 'Save to Shortlist'}
                </span>
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                <a
                  href={inquireHref}
                  onClick={(e) => navigateToHref(inquireHref, e)}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-transparent text-light-on-surface px-gutter-md py-3 border border-light-primary hover:bg-light-surface-container transition-colors duration-state-change"
                >
                  <Mail
                    className="w-[18px] h-[18px]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-md uppercase">
                    Inquire Now
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSpecCopyStatus('Ready to copy for showroom reference.');
                    setSpecOpen(true);
                  }}
                  className="inline-flex items-center justify-center gap-gutter-sm bg-transparent text-light-on-surface px-gutter-md py-3 border border-light-outline-variant hover:border-light-primary transition-colors duration-state-change cursor-pointer"
                >
                  <FileText
                    className="w-[18px] h-[18px]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-md uppercase">
                    Spec Sheet
                  </span>
                </button>
              </div>
            </div>

            {/* Material & Care Specs */}
            <div className="flex flex-col gap-gutter-md border-t border-light-outline-variant pt-gutter-md">
              <h2 className="sr-only">Composition, Care &amp; Sizing</h2>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Composition &amp; Provenance
                </span>
                <p className="font-body text-body-md text-light-on-surface">
                  {product.fabricSpecs}
                </p>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Care Instructions
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {product.careNotes}{' '}
                  <a
                    href="/materials"
                    onClick={(e) => navigateToHref('/materials', e)}
                    className="text-light-on-surface underline underline-offset-4 hover:text-light-secondary transition-colors"
                  >
                    Explore natural fibre care
                  </a>
                  .
                </p>
              </div>
            </div>

            {/* Sizing & Dimensions Chart */}
            <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Garment Dimensions (CM)
              </span>
              <div className="overflow-x-auto border border-light-outline-variant">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-light-surface-container-low border-b border-light-outline-variant">
                    <tr>
                      <th className="px-gutter-md py-2 font-label text-label-sm uppercase text-light-on-surface-variant">
                        Size
                      </th>
                      <th className="px-gutter-md py-2 font-label text-label-sm uppercase text-light-on-surface-variant">
                        Chest
                      </th>
                      <th className="px-gutter-md py-2 font-label text-label-sm uppercase text-light-on-surface-variant">
                        Shoulder
                      </th>
                      <th className="px-gutter-md py-2 font-label text-label-sm uppercase text-light-on-surface-variant">
                        Length
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant font-mono text-mono-sm text-light-on-surface tabular-nums">
                    {DIMENSION_ROWS.map((row) => (
                      <tr key={row.size}>
                        <td className="px-gutter-md py-2">{row.size}</td>
                        <td className="px-gutter-md py-2">{row.chest}</td>
                        <td className="px-gutter-md py-2">{row.shoulder}</td>
                        <td className="px-gutter-md py-2">{row.length}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Paired With Row */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
        <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Styled Together
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Paired With
            </h2>
          </div>
          <a
            href="/lookbooks"
            onClick={(e) => navigateToHref('/lookbooks', e)}
            className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary whitespace-nowrap"
          >
            View Lookbook Stories
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-xl">
          {pairedProducts.map((item) => {
            const itemHref = getProductPath(item);
            return (
              <a
                key={item.id}
                href={itemHref}
                onClick={(e) => navigateToHref(itemHref, e)}
                className="group flex flex-col gap-gutter-sm text-left"
              >
                <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
                  <SafeImage
                    src={item.frontImg}
                    alt={item.frontAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-gutter-md w-full">
                  <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                    {item.name}
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                    {item.sku}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Spec Sheet Preview Modal */}
      {specOpen && (
        <>
          <div
            onClick={() => setSpecOpen(false)}
            className="fixed inset-0 z-40 bg-light-scrim/40"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="spec-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg pointer-events-none"
          >
            <div className="bg-light-surface border border-light-primary max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-md pointer-events-auto">
              <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Atelier Spec Sheet
                  </span>
                  <h2
                    id="spec-modal-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    {product.name} ({product.sku})
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSpecOpen(false)}
                  aria-label="Close spec sheet"
                  className="text-light-on-surface hover:text-light-secondary cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              <pre className="font-mono text-mono-sm text-light-on-surface bg-light-surface-container-low p-gutter-md border border-light-outline-variant whitespace-pre-wrap">
                {specText}
              </pre>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {specCopyStatus}
                </span>
                <button
                  type="button"
                  onClick={handleCopySpec}
                  className="bg-light-primary text-light-on-primary px-gutter-lg py-2.5 font-label text-label-md uppercase hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap"
                >
                  Copy Specs
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
