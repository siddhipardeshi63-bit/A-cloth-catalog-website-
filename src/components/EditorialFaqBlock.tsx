import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useAtelier } from '../context/AtelierContext';
import type { EditorialFaqItem } from '../data/pageFaqs';

interface EditorialFaqBlockProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro: string;
  items: EditorialFaqItem[];
  surfaceVariant?: 'default' | 'subtle';
  borderTop?: boolean;
}

export const EditorialFaqBlock: React.FC<EditorialFaqBlockProps> = ({
  id,
  eyebrow,
  heading,
  intro,
  items,
  surfaceVariant = 'default',
  borderTop = true,
}) => {
  const { navigateToHref } = useAtelier();

  const bgClass =
    surfaceVariant === 'subtle'
      ? 'bg-light-surface-container-low'
      : 'bg-light-surface';

  return (
    <section
      aria-labelledby={id}
      className={`${bgClass} ${
        borderTop ? 'border-t border-light-outline-variant' : ''
      }`}
    >
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md mb-gutter-xl">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
              {eyebrow}
            </span>
            <h2
              id={id}
              className="font-headline text-headline-lg text-light-on-surface"
            >
              {heading}
            </h2>
          </div>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-md text-pretty">
            {intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg">
          {items.map((item) => (
            <article
              key={`${id}-${item.code}`}
              className="group border border-light-outline-variant hover:border-light-tertiary bg-light-surface-bright p-gutter-lg flex flex-col gap-gutter-md transition-colors duration-state-change"
            >
              <div className="flex items-center gap-gutter-sm">
                <span className="font-mono text-mono-sm text-light-tertiary">
                  {item.code}
                </span>
                <span className="h-px flex-1 bg-light-outline-variant group-hover:bg-light-tertiary/60 transition-colors" aria-hidden="true" />
              </div>
              <h3 className="font-headline text-title-lg text-light-on-surface text-balance">
                {item.question}
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                {item.answer}
              </p>
              <a
                href={item.linkHref}
                onClick={(e) => navigateToHref(item.linkHref, e)}
                className="mt-auto pt-gutter-sm border-t border-light-outline-variant inline-flex items-center justify-between gap-gutter-sm font-label text-label-sm uppercase text-light-on-surface hover:text-light-tertiary transition-colors"
              >
                <span className="underline decoration-light-tertiary/70 underline-offset-4">
                  {item.linkLabel}
                </span>
                <ArrowRight
                  className="w-4 h-4 shrink-0 text-light-tertiary group-hover:translate-x-1 transition-transform"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
