import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS, getProductPath } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, closeAllOverlays, navigateToHref } = useAtelier();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setQuery('');
      const timer = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(timer);
    }
  }, [isSearchOpen]);

  const matches = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return PRODUCTS;
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(term) ||
        p.sku.toLowerCase().includes(term) ||
        p.collection.toLowerCase().includes(term) ||
        p.fabric.toLowerCase().includes(term)
    );
  }, [query]);

  if (!isSearchOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search Catalog"
      className="fixed inset-x-0 top-16 z-50 bg-light-surface border-b border-light-outline-variant"
    >
      <div className="max-w-4xl mx-auto px-gutter-lg py-gutter-lg flex flex-col gap-gutter-md">
        <div className="flex items-center gap-gutter-md border-b border-light-primary pb-gutter-sm">
          <Search
            className="w-5 h-5 text-light-on-surface-variant shrink-0"
            strokeWidth={1.5}
            aria-hidden="true"
          />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by garment name or SKU (e.g. MRN-AW26-001, Linen)..."
            className="flex-1 bg-transparent border-0 p-0 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
          />
          <button
            type="button"
            onClick={closeAllOverlays}
            aria-label="Close search"
            className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface cursor-pointer whitespace-nowrap"
          >
            Close
          </button>
        </div>

        <div className="divide-y divide-light-outline-variant max-h-72 overflow-y-auto">
          {matches.length === 0 ? (
            <p className="py-gutter-lg text-center font-body text-body-md text-light-on-surface-variant">
              No garments found matching &ldquo;{query}&rdquo;.
            </p>
          ) : (
            matches.map((p) => {
              const href = getProductPath(p);
              return (
                <a
                  key={p.id}
                  href={href}
                  onClick={(e) => navigateToHref(href, e)}
                  className="w-full flex items-center justify-between py-gutter-sm hover:bg-light-surface-container-low px-gutter-sm text-left transition-colors"
                >
                  <span className="font-headline text-title-lg text-light-on-surface">
                    {p.name}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0 ml-4">
                    {p.sku}
                  </span>
                </a>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
