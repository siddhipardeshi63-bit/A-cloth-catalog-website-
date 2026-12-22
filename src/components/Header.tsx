import React, { useState } from 'react';
import { Bookmark, Menu, Search, X } from 'lucide-react';
import { RoutePath, useAtelier } from '../context/AtelierContext';

const NAV_ITEMS: {
  label: string;
  href: string;
  path: RoutePath;
  matchPaths: RoutePath[];
  title: string;
}[] = [
  {
    label: 'Catalog',
    href: '/catalog',
    path: '/catalog',
    matchPaths: ['/catalog', '/product'],
    title: 'Browse the Autumn / Winter ’26 Garment Catalog',
  },
  {
    label: 'Collections',
    href: '/collections',
    path: '/collections',
    matchPaths: ['/collections'],
    title: 'Explore Maren Atelier Seasonal Capsules & Collections',
  },
  {
    label: 'Lookbooks',
    href: '/lookbooks',
    path: '/lookbooks',
    matchPaths: ['/lookbooks'],
    title: 'Read Maren Atelier Lookbook Stories & Editorial Journal',
  },
  {
    label: 'Materials',
    href: '/materials',
    path: '/materials',
    matchPaths: ['/materials'],
    title: 'Biella Wool, Belgian Linen & Mulberry Silk Materials Library',
  },
  {
    label: 'Showrooms',
    href: '/showrooms',
    path: '/showrooms',
    matchPaths: ['/showrooms'],
    title: 'Book a Private Viewing at Mumbai, Copenhagen & Paris Showrooms',
  },
  {
    label: 'Inquire',
    href: '/inquire',
    path: '/inquire',
    matchPaths: ['/inquire'],
    title: 'Send an Inquiry to Maren Atelier Concierge via Form, Gmail or Phone',
  },
];

export const Header: React.FC = () => {
  const { route, navigateToHref, shortlist, openSearch, openShortlistDrawer } =
    useAtelier();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    href: string,
    e: React.MouseEvent<HTMLAnchorElement>
  ) => {
    setMobileMenuOpen(false);
    navigateToHref(href, e);
  };

  const isShortlistPage = route.path === '/shortlist';

  return (
    <header className="sticky top-0 z-30 bg-light-surface/95 backdrop-blur-sm border-t-[3px] border-t-deep-forest border-b border-b-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin h-[72px] flex items-center justify-between gap-gutter-lg">
        <a
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          aria-label="Maren Atelier Home"
          className="font-headline text-[26px] tracking-[0.14em] text-deep-forest hover:text-light-tertiary transition-colors whitespace-nowrap shrink-0"
        >
          MAREN ATELIER
        </a>

        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-gutter-xl">
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPaths.includes(route.path);
            return (
              <a
                key={item.href}
                href={item.href}
                title={item.title}
                onClick={(e) => handleLinkClick(item.href, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`atelier-nav-link font-label text-label-md uppercase whitespace-nowrap shrink-0 transition-colors duration-state-change ${
                  isActive
                    ? 'text-light-tertiary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              openSearch();
            }}
            aria-label="Search catalog by name or SKU"
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 border border-light-outline-variant hover:border-light-primary bg-light-surface text-light-on-surface transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-label text-label-md uppercase hidden sm:inline">
              Search
            </span>
          </button>

          {isShortlistPage ? (
            <a
              href="/shortlist"
              onClick={(e) => handleLinkClick('/shortlist', e)}
              aria-current="page"
              aria-label="Saved Shortlist page"
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 border border-light-primary bg-light-surface text-light-on-surface transition-colors duration-state-change whitespace-nowrap shrink-0"
            >
              <Bookmark
                className="w-[18px] h-[18px]"
                strokeWidth={1.5}
                fill="currentColor"
                aria-hidden="true"
              />
              <span className="font-label text-label-md uppercase hidden sm:inline">
                Shortlist
              </span>
              <span className="font-mono text-mono-sm tabular-nums bg-light-primary text-light-on-primary px-1.5 py-0.5 rounded-full leading-none">
                {shortlist.length}
              </span>
            </a>
          ) : (
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                openShortlistDrawer();
              }}
              aria-label="Open Saved Shortlist"
              className="inline-flex items-center gap-gutter-sm px-gutter-md py-2 border border-light-outline-variant hover:border-light-primary bg-light-surface text-light-on-surface transition-colors duration-state-change cursor-pointer whitespace-nowrap shrink-0"
            >
              <Bookmark
                className="w-[18px] h-[18px]"
                strokeWidth={1.5}
                fill="none"
                aria-hidden="true"
              />
              <span className="font-label text-label-md uppercase hidden sm:inline">
                Shortlist
              </span>
              <span className="font-mono text-mono-sm tabular-nums bg-light-primary text-light-on-primary px-1.5 py-0.5 rounded-full leading-none">
                {shortlist.length}
              </span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-9 h-9 border border-light-outline-variant text-light-on-surface hover:border-light-primary cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            ) : (
              <Menu className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-light-outline-variant bg-light-surface px-gutter-lg py-gutter-md flex flex-col gap-gutter-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.matchPaths.includes(route.path);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(item.href, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`block py-2 font-label text-label-md uppercase border-b border-light-outline-variant/60 ${
                  isActive
                    ? 'text-light-on-surface font-medium'
                    : 'text-light-on-surface-variant'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <a
            href="/shortlist"
            onClick={(e) => handleLinkClick('/shortlist', e)}
            className="block py-2 font-label text-label-md uppercase text-light-on-surface-variant"
          >
            Saved Shortlist ({shortlist.length})
          </a>
        </nav>
      )}
    </header>
  );
};
