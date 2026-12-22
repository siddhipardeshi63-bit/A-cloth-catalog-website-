import React, { useEffect, useState } from 'react';
import { Link as LinkIcon, X } from 'lucide-react';
import { getProductById, getProductPath } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from './SafeImage';

export const ShortlistDrawer: React.FC = () => {
  const {
    isShortlistDrawerOpen,
    closeAllOverlays,
    shortlist,
    removeFromShortlist,
    getSelectedSwatch,
    buildShareUrl,
    navigateToHref,
  } = useAtelier();

  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    if (!isShortlistDrawerOpen) {
      setFeedback(null);
    }
  }, [isShortlistDrawerOpen]);

  if (!isShortlistDrawerOpen) return null;

  const handleCopyLink = () => {
    const url = buildShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setFeedback('Shareable shortlist link copied.');
  };

  return (
    <aside
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortlist-drawer-title"
      className="fixed inset-y-0 right-0 z-50 w-full max-w-md bg-light-surface text-light-on-surface border-l border-light-outline-variant flex flex-col"
    >
      <header className="flex items-center justify-between px-gutter-lg py-gutter-md border-b border-light-outline-variant">
        <div className="flex items-baseline gap-gutter-sm">
          <h2
            id="shortlist-drawer-title"
            className="font-headline text-headline-md text-light-on-surface"
          >
            Saved Shortlist
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
            ({shortlist.length})
          </span>
        </div>
        <button
          type="button"
          onClick={closeAllOverlays}
          aria-label="Close saved shortlist"
          className="inline-flex items-center justify-center w-9 h-9 text-light-on-surface hover:text-light-secondary cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </header>

      <div className="flex-1 overflow-y-auto px-gutter-lg divide-y divide-light-outline-variant">
        {shortlist.length === 0 ? (
          <p className="py-section text-center font-body text-body-md text-light-on-surface-variant">
            Your shortlist is empty.
          </p>
        ) : (
          shortlist.map((id) => {
            const p = getProductById(id);
            if (!p) return null;
            const sw = getSelectedSwatch(p.id);
            const productHref = getProductPath(p);
            return (
              <article
                key={p.id}
                className="flex items-center justify-between gap-gutter-md py-gutter-md"
              >
                <a
                  href={productHref}
                  onClick={(e) => navigateToHref(productHref, e)}
                  className="flex items-center gap-gutter-md text-left group"
                >
                  <SafeImage
                    src={p.frontImg}
                    alt={p.frontAlt}
                    className="w-14 h-[72px] object-cover bg-light-surface-container-low shrink-0"
                  />
                  <div className="flex flex-col">
                    <span className="font-headline text-title-lg text-light-on-surface group-hover:underline underline-offset-4">
                      {p.name}
                    </span>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      {p.sku} · {sw}
                    </span>
                  </div>
                </a>
                <button
                  type="button"
                  onClick={() => removeFromShortlist(p.id)}
                  className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface underline cursor-pointer shrink-0"
                >
                  Remove
                </button>
              </article>
            );
          })
        )}
      </div>

      {feedback && (
        <div className="px-gutter-lg py-gutter-sm bg-light-surface-container text-light-on-surface border-t border-light-outline-variant">
          <p className="font-body text-body-md">{feedback}</p>
        </div>
      )}

      <footer className="p-gutter-lg border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-sm">
        <button
          type="button"
          onClick={handleCopyLink}
          className="w-full inline-flex items-center justify-center gap-gutter-sm bg-transparent text-light-on-surface px-gutter-lg py-3 border border-light-primary hover:bg-light-surface-container transition-colors cursor-pointer"
        >
          <LinkIcon className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
          <span className="font-label text-label-lg uppercase">Copy Share Link</span>
        </button>
        <a
          href="/shortlist"
          onClick={(e) => navigateToHref('/shortlist', e)}
          className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 border border-light-primary hover:bg-light-secondary transition-colors"
        >
          <span className="font-label text-label-lg uppercase">
            Open Full Shortlist &amp; Send
          </span>
        </a>
      </footer>
    </aside>
  );
};
