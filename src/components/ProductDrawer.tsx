import React, { useEffect, useState } from 'react';
import { Bookmark, Mail, X } from 'lucide-react';
import { getProductById, getProductPath } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from './SafeImage';

export const ProductDrawer: React.FC = () => {
  const {
    activeDrawerProductId,
    closeAllOverlays,
    navigateToHref,
    shortlist,
    toggleShortlist,
    getSelectedSwatch,
    selectSwatch,
  } = useAtelier();

  const product = activeDrawerProductId
    ? getProductById(activeDrawerProductId)
    : undefined;

  const [activeImage, setActiveImage] = useState<string>('');

  useEffect(() => {
    if (product) {
      setActiveImage(product.frontImg);
    }
  }, [product]);

  if (!product) return null;

  const isSaved = shortlist.includes(product.id);
  const activeSwatch = getSelectedSwatch(product.id);
  const productHref = getProductPath(product);
  const inquireHref = `/inquire?sku=${encodeURIComponent(product.sku)}&finish=${encodeURIComponent(activeSwatch)}`;

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-drawer-title"
      className="fixed inset-y-0 right-0 z-50 w-full max-w-xl bg-light-surface text-light-on-surface border-l border-light-outline-variant flex flex-col"
    >
      <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant">
        <div className="flex flex-col">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            {product.sku}
          </span>
          <h2
            id="detail-drawer-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            {product.name}
          </h2>
        </div>
        <button
          type="button"
          onClick={closeAllOverlays}
          aria-label="Close product detail"
          className="inline-flex items-center justify-center w-9 h-9 text-light-on-surface hover:text-light-secondary cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto p-gutter-lg flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm">
          <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
            <SafeImage
              src={activeImage || product.frontImg}
              alt={product.frontAlt}
              className="w-full h-full object-cover"
              loading="eager"
            />
          </div>
          {product.gallery.length > 1 && (
            <div className="grid grid-cols-3 gap-gutter-sm">
              {product.gallery.map((src, idx) => (
                <button
                  key={`${product.id}-thumb-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(src)}
                  className={`aspect-[3/4] overflow-hidden border bg-light-surface-container-low cursor-pointer ${
                    (activeImage || product.frontImg) === src
                      ? 'border-light-primary'
                      : 'border-light-outline-variant opacity-75 hover:opacity-100'
                  }`}
                >
                  <SafeImage
                    src={src}
                    alt={`${product.name} ${idx === 0 ? 'front view' : `detail view ${idx + 1}`}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            {product.collection} · {product.fabric} · {product.occasion}
          </span>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {product.description}
          </p>
        </div>

        <div className="flex flex-col gap-gutter-sm border-t border-light-outline-variant pt-gutter-md">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Available Finishes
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
                className={`w-6 h-6 rounded-full ${s.tokenClass} border border-light-outline cursor-pointer transition-opacity ${
                  s.name === activeSwatch
                    ? 'ring-2 ring-offset-2 ring-light-primary'
                    : 'opacity-75 hover:opacity-100'
                }`}
              />
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-gutter-xs border-t border-light-outline-variant pt-gutter-md">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            Fabric &amp; Care
          </span>
          <p className="font-body text-body-md text-light-on-surface">
            {product.fabricSpecs}
          </p>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {product.careNotes}
          </p>
        </div>

        <a
          href={productHref}
          onClick={(e) => navigateToHref(productHref, e)}
          className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 text-left w-fit hover:text-light-secondary"
        >
          Open Full {product.name} Specification Sheet
        </a>
      </div>

      <footer className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col sm:flex-row gap-gutter-sm">
        <button
          type="button"
          onClick={() => toggleShortlist(product.id)}
          className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 border border-light-primary hover:bg-light-secondary transition-colors cursor-pointer"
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
        <a
          href={inquireHref}
          onClick={(e) => navigateToHref(inquireHref, e)}
          className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-transparent text-light-on-surface px-gutter-lg py-3 border border-light-primary hover:bg-light-surface-container transition-colors"
        >
          <Mail className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-label text-label-lg uppercase">Inquire Now</span>
        </a>
      </footer>
    </aside>
  );
};
