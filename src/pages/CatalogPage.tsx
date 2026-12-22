import React, { useMemo, useRef, useState } from 'react';
import { Bookmark, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { PRODUCTS, Product, SwatchName, getProductPath } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';
import { EditorialFaqBlock } from '../components/EditorialFaqBlock';
import { CATALOG_FAQS } from '../data/pageFaqs';

const COLLECTION_OPTIONS = ['All', 'Outerwear', 'Tailoring', 'Knitwear', 'Evening'];
const FABRIC_OPTIONS = [
  'All',
  'Virgin Wool',
  'Belgian Linen',
  'Merino',
  'Mulberry Silk',
];
const OCCASION_OPTIONS = ['All', 'Everyday', 'Atelier', 'Evening'];

interface SwipeableCatalogCardProps {
  product: Product;
  isSaved: boolean;
  activeSwatch: SwatchName;
  onToggleShortlist: () => void;
  onSelectSwatch: (swatch: SwatchName) => void;
  onOpenDrawer: () => void;
  onNavigateProduct: (href: string, e: React.MouseEvent<HTMLAnchorElement>) => void;
}

const SwipeableCatalogCard: React.FC<SwipeableCatalogCardProps> = ({
  product: p,
  isSaved,
  activeSwatch,
  onToggleShortlist,
  onSelectSwatch,
  onOpenDrawer,
  onNavigateProduct,
}) => {
  const slides = useMemo(() => {
    const list = p.gallery.length > 0 ? p.gallery : [p.frontImg, p.altImg];
    return list.map((src, idx) => ({
      src,
      alt:
        idx === 0
          ? p.frontAlt
          : idx === 1
            ? p.altViewAlt
            : `${p.name} editorial detail view ${idx + 1} by Maren Atelier`,
    }));
  }, [p]);

  const [activeIdx, setActiveIdx] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const startXRef = useRef<number | null>(null);
  const didDragRef = useRef(false);

  const isWide = p.layout === 'wide';
  const colSpanClass = isWide ? 'md:col-span-2' : 'md:col-span-1';
  const aspectClass = isWide ? 'aspect-[16/10]' : 'aspect-[3/4]';
  const productHref = getProductPath(p);

  const goToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
    setActiveIdx(clamped);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    startXRef.current = e.clientX;
    didDragRef.current = false;
    setIsDragging(true);
    setDragOffset(0);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (startXRef.current === null) return;
    const delta = e.clientX - startXRef.current;
    if (Math.abs(delta) > 6) {
      didDragRef.current = true;
    }
    // Gentle edge resistance when swiping past the first or last slide
    const atStart = activeIdx === 0 && delta > 0;
    const atEnd = activeIdx === slides.length - 1 && delta < 0;
    setDragOffset(atStart || atEnd ? delta * 0.25 : delta);
  };

  const finishDrag = () => {
    if (startXRef.current === null) return;
    if (dragOffset < -45 && activeIdx < slides.length - 1) {
      setActiveIdx((prev) => prev + 1);
    } else if (dragOffset > 45 && activeIdx > 0) {
      setActiveIdx((prev) => prev - 1);
    }
    startXRef.current = null;
    setIsDragging(false);
    setDragOffset(0);
  };

  const handleCardClick = () => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    onOpenDrawer();
  };

  return (
    <article
      onClick={handleCardClick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenDrawer();
        }
      }}
      tabIndex={0}
      className={`group relative flex flex-col gap-gutter-md cursor-pointer select-none ${colSpanClass}`}
    >
      <div className={isWide ? '' : 'atelier-arch-frame'}>
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onPointerLeave={finishDrag}
          className={`relative ${aspectClass} w-full overflow-hidden atelier-sheen bg-light-surface-container touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          } ${isWide ? 'atelier-chamfer' : 'atelier-arch'}`}
        >
          {/* Sliding Gallery Track */}
          <div
            className="flex h-full w-full"
            style={{
              transform: `translate3d(calc(-${activeIdx * 100}% + ${dragOffset}px), 0, 0)`,
              transition: isDragging
                ? 'none'
                : 'transform 560ms cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            {slides.map((slide, idx) => (
              <div
                key={`${p.id}-slide-${idx}`}
                className="relative h-full w-full shrink-0 overflow-hidden"
              >
                <SafeImage
                  src={slide.src}
                  alt={slide.alt}
                  className={`h-full w-full object-cover pointer-events-none transition-transform duration-700 ease-image-crossfade ${
                    activeIdx === idx ? 'group-hover:scale-105' : 'scale-100'
                  }`}
                />
              </div>
            ))}
          </div>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleShortlist();
            }}
            aria-label={isSaved ? 'Remove from shortlist' : 'Save to shortlist'}
            aria-pressed={isSaved}
            className="absolute top-gutter-md right-gutter-md z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant hover:border-light-tertiary transition-colors cursor-pointer"
          >
            <Bookmark
              className="w-[18px] h-[18px]"
              strokeWidth={1.5}
              fill={isSaved ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>

          {/* Swipe Controls (Desktop Hover) */}
          {slides.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide(activeIdx === 0 ? slides.length - 1 : activeIdx - 1);
                }}
                aria-label={`Previous photograph of ${p.name}`}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface/90 text-light-on-surface border border-light-outline-variant hover:border-light-tertiary hover:bg-light-primary hover:text-light-on-primary transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goToSlide((activeIdx + 1) % slides.length);
                }}
                aria-label={`Next photograph of ${p.name}`}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface/90 text-light-on-surface border border-light-outline-variant hover:border-light-tertiary hover:bg-light-primary hover:text-light-on-primary transition-all duration-300 opacity-0 group-hover:opacity-100 focus:opacity-100 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
              </button>

              {/* Segmented Swipe Progress Indicator */}
              <div
                className="absolute inset-x-4 bottom-3.5 z-10 flex items-center gap-1.5"
                aria-label={`Image ${activeIdx + 1} of ${slides.length}`}
              >
                {slides.map((_, idx) => (
                  <button
                    key={`${p.id}-dot-${idx}`}
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      goToSlide(idx);
                    }}
                    aria-label={`Show image ${idx + 1} of ${p.name}`}
                    className={`h-[2px] flex-1 cursor-pointer transition-all duration-300 ${
                      idx === activeIdx
                        ? 'bg-antique-brass'
                        : 'bg-light-surface/55 hover:bg-light-surface/90'
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      <div className="flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h3 className="font-headline text-title-lg text-light-on-surface">
            <a
              href={productHref}
              onClick={(e) => {
                e.stopPropagation();
                onNavigateProduct(productHref, e);
              }}
              className="atelier-link"
            >
              {p.name}
            </a>
          </h3>
          <div className="flex items-center gap-gutter-sm font-mono text-mono-sm text-light-on-surface-variant">
            <span>{p.sku}</span>
            {slides.length > 1 && (
              <span className="text-light-tertiary tabular-nums">
                · {activeIdx + 1}/{slides.length}
              </span>
            )}
          </div>
        </div>
        <div
          className="flex items-center gap-gutter-sm pt-1.5"
          aria-label="Available finishes"
        >
          {p.swatches.map((s) => (
            <button
              key={s.name}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelectSwatch(s.name);
              }}
              aria-label={`Select ${s.name}`}
              className={`w-3.5 h-3.5 rounded-full ${s.tokenClass} border border-light-outline cursor-pointer transition-opacity ${
                s.name === activeSwatch
                  ? 'ring-1 ring-offset-2 ring-light-primary'
                  : 'opacity-75 hover:opacity-100'
              }`}
            />
          ))}
        </div>
      </div>
    </article>
  );
};

export const CatalogPage: React.FC = () => {
  const {
    route,
    navigateToHref,
    replaceCatalogParams,
    shortlist,
    toggleShortlist,
    getSelectedSwatch,
    selectSwatch,
    openProductDrawer,
  } = useAtelier();

  const collection = route.params.get('collection') || 'All';
  const fabric = route.params.get('fabric') || 'All';
  const occasion = route.params.get('occasion') || 'All';

  const setFilter = (
    key: 'collection' | 'fabric' | 'occasion',
    value: string
  ) => {
    replaceCatalogParams({
      collection: key === 'collection' ? value : collection,
      fabric: key === 'fabric' ? value : fabric,
      occasion: key === 'occasion' ? value : occasion,
    });
  };

  const resetAll = () => {
    replaceCatalogParams({ collection: 'All', fabric: 'All', occasion: 'All' });
  };

  const activeChips = useMemo(() => {
    const chips: { key: 'collection' | 'fabric' | 'occasion'; label: string }[] = [];
    if (collection !== 'All') chips.push({ key: 'collection', label: collection });
    if (fabric !== 'All') chips.push({ key: 'fabric', label: fabric });
    if (occasion !== 'All') chips.push({ key: 'occasion', label: occasion });
    return chips;
  }, [collection, fabric, occasion]);

  const filteredProducts = useMemo(
    () =>
      PRODUCTS.filter((p) => {
        if (collection !== 'All' && p.collection !== collection) return false;
        if (fabric !== 'All' && p.fabric !== fabric) return false;
        if (occasion !== 'All' && p.occasion !== occasion) return false;
        return true;
      }),
    [collection, fabric, occasion]
  );

  return (
    <>
      {/* Page Title Strip */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
              Autumn / Winter ’26
            </span>
            <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface">
              All Catalog
            </h1>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
            Filter our seasonal luxury apparel by capsule, fabric weave, or
            occasion. Learn more about each mill in the{' '}
            <a
              href="/materials"
              onClick={(e) => navigateToHref('/materials', e)}
              className="atelier-link"
            >
              Materials Library
            </a>
            .
          </p>
        </div>
      </section>

      {/* Filters & Asymmetric Catalog Grid */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-section">
        <h2 className="sr-only">Filter &amp; Browse Autumn / Winter ’26 Garments</h2>
        {/* Sticky Horizontal Filter Bar */}
        <div className="sticky top-[72px] z-20 bg-light-surface/95 backdrop-blur-sm border-y border-light-outline-variant py-gutter-md mb-gutter-lg">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-lg">
              <div className="flex items-center gap-gutter-sm">
                <label
                  htmlFor="filter-collection"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Collection
                </label>
                <select
                  id="filter-collection"
                  value={collection}
                  onChange={(e) => setFilter('collection', e.target.value)}
                  className="bg-transparent border border-light-outline-variant px-gutter-md py-1.5 pr-8 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none rounded-none cursor-pointer"
                >
                  {COLLECTION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === 'All' ? 'All Collections' : opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <label
                  htmlFor="filter-fabric"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Fabric
                </label>
                <select
                  id="filter-fabric"
                  value={fabric}
                  onChange={(e) => setFilter('fabric', e.target.value)}
                  className="bg-transparent border border-light-outline-variant px-gutter-md py-1.5 pr-8 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none rounded-none cursor-pointer"
                >
                  {FABRIC_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === 'All' ? 'All Materials' : opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex items-center gap-gutter-sm">
                <label
                  htmlFor="filter-occasion"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Occasion
                </label>
                <select
                  id="filter-occasion"
                  value={occasion}
                  onChange={(e) => setFilter('occasion', e.target.value)}
                  className="bg-transparent border border-light-outline-variant px-gutter-md py-1.5 pr-8 font-label text-label-md text-light-on-surface focus:border-light-primary focus:outline-none rounded-none cursor-pointer"
                >
                  {OCCASION_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt === 'All' ? 'All Occasions' : opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center justify-between lg:justify-end gap-gutter-lg">
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                Showing {filteredProducts.length} of {PRODUCTS.length} looks
              </span>
              <button
                type="button"
                onClick={resetAll}
                className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-tertiary cursor-pointer whitespace-nowrap"
              >
                Clear All
              </button>
            </div>
          </div>

          {/* Active Filter Chips */}
          {activeChips.length > 0 && (
            <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-md mt-gutter-md border-t border-light-outline-variant">
              {activeChips.map((chip) => (
                <span
                  key={chip.key}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm py-1 border border-light-outline-variant bg-light-surface-container-low text-light-on-surface"
                >
                  <span className="font-label text-label-sm uppercase">
                    {chip.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => setFilter(chip.key, 'All')}
                    aria-label={`Remove ${chip.label} filter`}
                    className="inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-section px-gutter-lg text-center border border-light-outline-variant bg-light-surface-container-low">
            <p className="font-headline text-headline-md text-light-on-surface mb-gutter-sm">
              No pieces match these criteria
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mb-gutter-lg">
              Reset your filters to view the full Autumn / Winter ’26 lookbook.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center justify-center bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg uppercase hover:bg-light-secondary transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-x-gutter-xl gap-y-section items-start">
            {filteredProducts.map((p) => (
              <SwipeableCatalogCard
                key={p.id}
                product={p}
                isSaved={shortlist.includes(p.id)}
                activeSwatch={getSelectedSwatch(p.id)}
                onToggleShortlist={() => toggleShortlist(p.id)}
                onSelectSwatch={(sw) => selectSwatch(p.id, sw)}
                onOpenDrawer={() => openProductDrawer(p.id)}
                onNavigateProduct={navigateToHref}
              />
            ))}
          </div>
        )}
      </section>

      {/* Catalog Guide & Q1–Q3 Questions Block */}
      <EditorialFaqBlock
        id="catalog-editorial-faq"
        eyebrow="Catalog Reference"
        heading="Catalog Guide & Sizing Questions"
        intro="Explore how our seasonal finishes, fabric weights, and garment measurements work across the Autumn / Winter ’26 archive."
        items={CATALOG_FAQS}
        surfaceVariant="subtle"
      />
    </>
  );
};
