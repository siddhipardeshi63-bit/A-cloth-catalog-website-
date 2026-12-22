import React from 'react';
import { BRAND_EMAIL, BRAND_PHONE, BRAND_PHONE_TEL } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';

export const Footer: React.FC = () => {
  const { navigateToHref } = useAtelier();

  return (
    <footer className="border-t border-light-outline-variant bg-light-surface">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-3 gap-gutter-xl items-start">
        <div className="flex flex-col gap-gutter-xs">
          <a
            href="/"
            onClick={(e) => navigateToHref('/', e)}
            className="font-headline text-title-lg text-light-on-surface w-fit"
          >
            Maren Atelier
          </a>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Private showroom appointments, natural fibre outerwear &amp; seasonal
            lookbook archive.
          </p>
        </div>

        <nav aria-label="Archive navigation" className="flex flex-wrap gap-x-gutter-xl gap-y-gutter-sm">
          <a
            href="/collections/aw26"
            onClick={(e) => navigateToHref('/collections/aw26', e)}
            className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            AW ’26 Outerwear Archive
          </a>
          <a
            href="/collections/tailoring"
            onClick={(e) => navigateToHref('/collections/tailoring', e)}
            className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            Belgian Linen Tailoring
          </a>
          <a
            href="/materials"
            onClick={(e) => navigateToHref('/materials', e)}
            className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            Materials Library
          </a>
          <a
            href="/showrooms"
            onClick={(e) => navigateToHref('/showrooms', e)}
            className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface transition-colors whitespace-nowrap"
          >
            Book Private Viewing
          </a>
        </nav>

        <div className="flex flex-col md:items-end gap-gutter-xs">
          <a
            href="/inquire"
            onClick={(e) => navigateToHref('/inquire', e)}
            className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary transition-colors whitespace-nowrap"
          >
            Client Inquiry Form
          </a>
          <a
            href={`mailto:${BRAND_EMAIL}`}
            className="font-mono text-mono-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            {BRAND_EMAIL}
          </a>
          <a
            href={`tel:${BRAND_PHONE_TEL}`}
            className="font-mono text-mono-sm text-light-on-surface-variant hover:text-light-on-surface transition-colors"
          >
            {BRAND_PHONE}
          </a>
        </div>
      </div>
    </footer>
  );
};
