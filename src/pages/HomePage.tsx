import React from 'react';
import { ArrowRight } from 'lucide-react';
import {
  BRAND_EMAIL,
  BRAND_PHONE,
  BRAND_PHONE_TEL,
  HERO_IMAGE,
  LOOKBOOK_WIDE_EVENING,
  LOOKBOOK_WIDE_OUTERWEAR,
  MATERIALS,
  PRODUCTS,
} from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';
import { HOME_FAQS } from '../data/pageFaqs';

export const HomePage: React.FC = () => {
  const { navigateToHref, openProductDrawer } = useAtelier();

  const coat = PRODUCTS[0];
  const blazer = PRODUCTS[1];
  const knit = PRODUCTS[2];
  const silk = PRODUCTS[4];

  return (
    <>
      {/* 1. Full-Bleed Campaign Hero */}
      <section className="relative w-full border-b border-light-outline-variant">
        <div className="relative aspect-[16/9] max-h-[760px] min-h-[440px] w-full overflow-hidden bg-light-surface-container-low">
          <SafeImage
            src={HERO_IMAGE}
            alt="Maren Atelier Autumn Winter 26 campaign showcasing double-faced Biella virgin wool outerwear in a sunlit limestone gallery"
            className="w-full h-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-light-scrim/60 via-light-scrim/15 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 max-w-7xl mx-auto px-gutter-lg md:px-page-margin pb-gutter-xl md:pb-section flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg text-light-on-primary">
            <div className="flex flex-col gap-gutter-xs max-w-xl">
              <span className="font-mono text-mono-sm uppercase tracking-widest opacity-90">
                AW ’26 · Drop
              </span>
              <h1 className="font-display text-display-lg-mobile md:text-display-lg text-balance">
                Quiet Architecture of Drape
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-md">
              <a
                href="/catalog"
                onClick={(e) => navigateToHref('/catalog', e)}
                className="inline-flex items-center gap-gutter-sm bg-light-surface text-light-on-surface px-gutter-lg py-3 border border-light-surface hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">
                  Explore Catalog
                </span>
                <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a
                href="/inquire"
                onClick={(e) => navigateToHref('/inquire', e)}
                className="inline-flex items-center gap-gutter-sm bg-transparent text-light-on-primary px-gutter-lg py-3 border border-light-on-primary/80 hover:bg-light-on-primary/10 transition-colors duration-state-change whitespace-nowrap"
              >
                <span className="font-label text-label-lg uppercase">
                  Inquire
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Minimal Capsule Grid */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section border-b border-light-outline-variant">
        <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            AW ’26 Capsules
          </h2>
          <a
            href="/catalog"
            onClick={(e) => navigateToHref('/catalog', e)}
            className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary shrink-0"
          >
            All 07 Pieces
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-x-gutter-xl gap-y-gutter-xl">
          <a
            href="/catalog?collection=Outerwear"
            onClick={(e) => navigateToHref('/catalog?collection=Outerwear', e)}
            className="group flex flex-col gap-gutter-sm"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={coat.frontImg}
                alt={coat.frontAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
              />
            </div>
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                Outerwear
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                01
              </span>
            </div>
          </a>

          <a
            href="/catalog?collection=Tailoring"
            onClick={(e) => navigateToHref('/catalog?collection=Tailoring', e)}
            className="group flex flex-col gap-gutter-sm"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={blazer.frontImg}
                alt={blazer.frontAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
              />
            </div>
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                Tailoring
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                02
              </span>
            </div>
          </a>

          <a
            href="/catalog?collection=Evening"
            onClick={(e) => navigateToHref('/catalog?collection=Evening', e)}
            className="group flex flex-col gap-gutter-sm"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={silk.frontImg}
                alt={silk.frontAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
              />
            </div>
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                Evening
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                03
              </span>
            </div>
          </a>

          <a
            href="/catalog?collection=Knitwear"
            onClick={(e) => navigateToHref('/catalog?collection=Knitwear', e)}
            className="group flex flex-col gap-gutter-sm"
          >
            <div className="aspect-[3/4] w-full overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={knit.frontImg}
                alt={knit.frontAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
              />
            </div>
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                Knitwear
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                04
              </span>
            </div>
          </a>

          <a
            href="/collections"
            onClick={(e) => navigateToHref('/collections', e)}
            className="group md:col-span-2 flex flex-col gap-gutter-sm"
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={LOOKBOOK_WIDE_EVENING}
                alt="Evening 30-momme mulberry silk and structured Belgian linen capsule collection at Maren Atelier"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
              />
            </div>
            <div className="flex items-baseline justify-between gap-gutter-sm">
              <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                All Collections
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                04 Drops
              </span>
            </div>
          </a>
        </div>
      </section>

      {/* 3. Expansive Interactive Look Frame */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section border-b border-light-outline-variant">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-3 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-mono text-mono-sm uppercase text-light-on-surface-variant">
                Chapter I
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                Look 01
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Select a pin to inspect.
              </p>
            </div>

            <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
              <button
                type="button"
                onClick={() => openProductDrawer('mrn-001')}
                className="w-full flex items-center justify-between py-3 text-left hover:underline underline-offset-4 cursor-pointer gap-gutter-sm"
              >
                <span className="font-headline text-title-lg text-light-on-surface">
                  Wool Coat
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  01
                </span>
              </button>
              <button
                type="button"
                onClick={() => openProductDrawer('mrn-002')}
                className="w-full flex items-center justify-between py-3 text-left hover:underline underline-offset-4 cursor-pointer gap-gutter-sm"
              >
                <span className="font-headline text-title-lg text-light-on-surface">
                  Linen Blazer
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  02
                </span>
              </button>
              <button
                type="button"
                onClick={() => openProductDrawer('mrn-006')}
                className="w-full flex items-center justify-between py-3 text-left hover:underline underline-offset-4 cursor-pointer gap-gutter-sm"
              >
                <span className="font-headline text-title-lg text-light-on-surface">
                  Wool-Silk Trouser
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  03
                </span>
              </button>
            </div>

            <a
              href="/lookbooks/architectural-weight"
              onClick={(e) => navigateToHref('/lookbooks/architectural-weight', e)}
              className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary w-fit"
            >
              Read Story
            </a>
          </div>

          <div className="lg:col-span-9">
            <figure className="relative aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
              <SafeImage
                src={LOOKBOOK_WIDE_OUTERWEAR}
                alt="Two models wearing raw oat Biella virgin wool overcoat and espresso Belgian flax linen blazer in natural morning light"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => openProductDrawer('mrn-001')}
                aria-label="Inspect Double-Faced Wool Coat"
                style={{ top: '38%', left: '31%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-light-surface text-light-on-surface border border-light-primary flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-mono text-mono-sm">1</span>
              </button>
              <button
                type="button"
                onClick={() => openProductDrawer('mrn-002')}
                aria-label="Inspect Unlined Belgian Linen Blazer"
                style={{ top: '36%', left: '53%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-light-surface text-light-on-surface border border-light-primary flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-mono text-mono-sm">2</span>
              </button>
              <button
                type="button"
                onClick={() => openProductDrawer('mrn-006')}
                aria-label="Inspect Pleated Wool-Silk Trouser"
                style={{ top: '66%', left: '54%' }}
                className="absolute -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-light-surface text-light-on-surface border border-light-primary flex items-center justify-center hover:bg-light-primary hover:text-light-on-primary transition-colors duration-state-change cursor-pointer"
              >
                <span className="font-mono text-mono-sm">3</span>
              </button>
            </figure>
          </div>
        </div>
      </section>

      {/* 4. Minimal Materials Strip */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section border-b border-light-outline-variant">
        <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Materials
          </h2>
          <a
            href="/materials"
            onClick={(e) => navigateToHref('/materials', e)}
            className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary shrink-0"
          >
            Material Library
          </a>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          {MATERIALS.map((mat) => (
            <a
              key={mat.id}
              href={`/catalog?fabric=${encodeURIComponent(mat.fabricParam)}`}
              onClick={(e) =>
                navigateToHref(
                  `/catalog?fabric=${encodeURIComponent(mat.fabricParam)}`,
                  e
                )
              }
              className="group flex flex-col gap-gutter-xs text-left"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-light-surface-container-low border border-light-outline-variant mb-1">
                <SafeImage
                  src={mat.image}
                  alt={mat.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
                />
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface group-hover:underline">
                {mat.shortLabel}
              </h3>
              <span className="font-mono text-mono-sm text-light-on-surface-variant">
                {mat.shortMeta}
              </span>
            </a>
          ))}
        </div>
      </section>

      {/* 5. Concise Q1–Q3 Editorial Strip */}
      <section
        aria-labelledby="home-faq-title"
        className="bg-light-surface-container-low border-b border-light-outline-variant"
      >
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
          <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-xl">
            <h2
              id="home-faq-title"
              className="font-headline text-headline-lg text-light-on-surface"
            >
              Questions
            </h2>
            <a
              href="/lookbooks"
              onClick={(e) => navigateToHref('/lookbooks', e)}
              className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary shrink-0"
            >
              Lookbooks
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
            {HOME_FAQS.map((item) => (
              <article
                key={item.code}
                className="border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {item.code}
                </span>
                <h3 className="font-headline text-title-lg text-light-on-surface">
                  {item.question}
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {item.answer}
                </p>
                <a
                  href={item.linkHref}
                  onClick={(e) => navigateToHref(item.linkHref, e)}
                  className="mt-auto pt-gutter-sm border-t border-light-outline-variant inline-flex items-center justify-between gap-gutter-sm font-label text-label-sm uppercase text-light-on-surface hover:text-light-secondary transition-colors"
                >
                  <span className="underline underline-offset-4">
                    {item.linkLabel}
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Minimal Concierge Inquiry Bar */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Private Inquiries
          </h2>
          <div className="flex flex-wrap items-center gap-x-gutter-lg gap-y-1 font-mono text-mono-sm text-light-on-surface-variant">
            <a
              href={`mailto:${BRAND_EMAIL}`}
              className="hover:text-light-on-surface underline underline-offset-4"
            >
              {BRAND_EMAIL}
            </a>
            <a
              href={`tel:${BRAND_PHONE_TEL}`}
              className="hover:text-light-on-surface underline underline-offset-4"
            >
              {BRAND_PHONE}
            </a>
          </div>
        </div>

        <a
          href="/inquire"
          onClick={(e) => navigateToHref('/inquire', e)}
          className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-xl py-3 border border-light-primary hover:bg-light-secondary transition-colors duration-state-change w-fit whitespace-nowrap"
        >
          <span className="font-label text-label-lg uppercase">Inquire</span>
          <ArrowRight className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
        </a>
      </section>
    </>
  );
};
