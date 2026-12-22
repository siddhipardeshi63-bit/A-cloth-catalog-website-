import React from 'react';
import { BRAND_EMAIL, BRAND_PHONE, BRAND_PHONE_TEL } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';

export const Footer: React.FC = () => {
  const { navigateToHref } = useAtelier();

  return (
    <footer className="bg-light-inverse-surface text-light-inverse-on-surface border-t-2 border-light-tertiary">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
        <div className="flex flex-col gap-gutter-sm">
          <a
            href="/"
            onClick={(e) => navigateToHref('/', e)}
            className="font-headline text-[28px] tracking-[0.12em] text-light-inverse-on-surface hover:text-antique-brass transition-colors w-fit"
          >
            MAREN ATELIER
          </a>
          <p className="font-body text-body-md text-light-inverse-on-surface/75 max-w-xs">
            Private showroom appointments, natural fibre outerwear &amp; seasonal
            lookbook archive.
          </p>
        </div>

        <nav aria-label="Archive navigation" className="grid grid-cols-2 gap-x-gutter-lg gap-y-gutter-sm">
          <a
            href="/collections/aw26"
            onClick={(e) => navigateToHref('/collections/aw26', e)}
            className="font-label text-label-md uppercase text-light-inverse-on-surface/80 hover:text-antique-brass transition-colors underline decoration-antique-brass/40 hover:decoration-antique-brass underline-offset-4 whitespace-nowrap w-fit"
          >
            AW ’26 Outerwear
          </a>
          <a
            href="/collections/tailoring"
            onClick={(e) => navigateToHref('/collections/tailoring', e)}
            className="font-label text-label-md uppercase text-light-inverse-on-surface/80 hover:text-antique-brass transition-colors underline decoration-antique-brass/40 hover:decoration-antique-brass underline-offset-4 whitespace-nowrap w-fit"
          >
            Linen Tailoring
          </a>
          <a
            href="/materials"
            onClick={(e) => navigateToHref('/materials', e)}
            className="font-label text-label-md uppercase text-light-inverse-on-surface/80 hover:text-antique-brass transition-colors underline decoration-antique-brass/40 hover:decoration-antique-brass underline-offset-4 whitespace-nowrap w-fit"
          >
            Materials Library
          </a>
          <a
            href="/showrooms"
            onClick={(e) => navigateToHref('/showrooms', e)}
            className="font-label text-label-md uppercase text-light-inverse-on-surface/80 hover:text-antique-brass transition-colors underline decoration-antique-brass/40 hover:decoration-antique-brass underline-offset-4 whitespace-nowrap w-fit"
          >
            Private Viewing
          </a>
        </nav>

        <div className="flex flex-col md:items-end gap-gutter-xs">
          <a
            href="/inquire"
            onClick={(e) => navigateToHref('/inquire', e)}
            className="font-label text-label-md uppercase text-antique-brass hover:text-light-inverse-on-surface underline decoration-antique-brass underline-offset-4 transition-colors whitespace-nowrap"
          >
            Client Inquiry Form
          </a>
          <a
            href={`mailto:${BRAND_EMAIL}`}
            className="font-mono text-mono-sm text-light-inverse-on-surface/75 hover:text-antique-brass transition-colors"
          >
            {BRAND_EMAIL}
          </a>
          <a
            href={`tel:${BRAND_PHONE_TEL}`}
            className="font-mono text-mono-sm text-light-inverse-on-surface/75 hover:text-antique-brass transition-colors"
          >
            {BRAND_PHONE}
          </a>
        </div>
      </div>
    </footer>
  );
};
