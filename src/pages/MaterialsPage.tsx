import React from 'react';
import { ArrowRight } from 'lucide-react';
import { DYE_DIRECTORY, MATERIALS } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';
import { EditorialFaqBlock } from '../components/EditorialFaqBlock';
import { MATERIALS_FAQS } from '../data/pageFaqs';

export const MaterialsPage: React.FC = () => {
  const { navigateToHref } = useAtelier();

  return (
    <>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl md:pt-section pb-gutter-xl border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
            Craft &amp; Provenance
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Materials Library
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Every silhouette begins at the mill. Explore our core natural fibres,
            woven textures, hardware trims, and archival care guidance, or read
            how they shape our{' '}
            <a
              href="/lookbooks/architectural-weight"
              onClick={(e) => navigateToHref('/lookbooks/architectural-weight', e)}
              className="atelier-link"
            >
              AW ’26 lookbook stories
            </a>
            .
          </p>
        </div>
      </section>

      {/* Core Textile Directory */}
      <section
        aria-label="Core textile directory"
        className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section border-b border-light-outline-variant"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {MATERIALS.map((mat) => {
            const catalogHref = `/catalog?fabric=${encodeURIComponent(mat.fabricParam)}`;
            return (
              <article
                key={mat.id}
                className="group flex flex-col gap-gutter-md border border-light-outline-variant hover:border-light-tertiary bg-light-surface-bright p-gutter-lg transition-colors"
              >
                <div className="aspect-[16/10] w-full overflow-hidden atelier-chamfer atelier-sheen bg-light-surface-container-low">
                  <SafeImage
                    src={mat.image}
                    alt={mat.alt}
                    className="w-full h-full object-cover group-hover:scale-106 transition-transform duration-700 ease-image-crossfade"
                  />
                </div>
                <div className="flex items-baseline justify-between gap-gutter-md">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    {mat.name}
                  </h2>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                    {mat.meta}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {mat.description}
                </p>
                <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Care Guidance
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    {mat.care}
                  </span>
                </div>
                <div className="pt-gutter-xs mt-auto">
                  <a
                    href={catalogHref}
                    onClick={(e) => navigateToHref(catalogHref, e)}
                    className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary transition-colors"
                  >
                    <span>{mat.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Trims, Hardware & Packaging Finishes */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              Finishes &amp; Hardware
            </span>
            <h2 className="font-headline text-headline-lg text-light-on-surface">
              Seasonal Dye &amp; Trim Directory
            </h2>
          </div>
          <a
            href="/showrooms"
            onClick={(e) => navigateToHref('/showrooms', e)}
            className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            Inspect swatches in showroom
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-lg">
          {DYE_DIRECTORY.map((dye) => (
            <div
              key={dye.name}
              className="border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm bg-light-surface"
            >
              <div
                className={`h-20 w-full ${dye.swatchClass} border border-light-outline`}
                aria-hidden="true"
              />
              <h3 className="font-headline text-title-lg text-light-on-surface">
                {dye.name}
              </h3>
              <span className="font-body text-body-md text-light-on-surface-variant">
                {dye.description}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Textile Provenance & Q1–Q3 Questions Block */}
      <EditorialFaqBlock
        id="materials-editorial-faq"
        eyebrow="Fibre & Care Notes"
        heading="Textile Provenance & Care Questions"
        intro="Understand our Italian and Belgian mill sourcing, heavyweight natural weaves, and archival care routines."
        items={MATERIALS_FAQS}
        surfaceVariant="subtle"
      />
    </>
  );
};
