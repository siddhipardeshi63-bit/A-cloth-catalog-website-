import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  PRODUCTS,
  SwatchName,
  getProductById,
} from '../data/catalog';

export type RoutePath =
  | '/'
  | '/catalog'
  | '/collections'
  | '/lookbooks'
  | '/materials'
  | '/showrooms'
  | '/shortlist'
  | '/inquire'
  | '/product';

export interface RouteState {
  path: RoutePath;
  subSlug: string | null;
  params: URLSearchParams;
  fullPath: string;
}

const STORAGE_KEY = 'maren_lookbook_state_v1';

const DEFAULT_SHORTLIST = ['mrn-001', 'mrn-005'];
const DEFAULT_SWATCHES: Record<string, SwatchName> = {
  'mrn-001': 'Oat',
  'mrn-002': 'Espresso',
  'mrn-003': 'Olive',
  'mrn-004': 'Oat',
  'mrn-005': 'Noir',
  'mrn-006': 'Slate',
  'mrn-007': 'Noir',
};

function parsePathnameRoute(pathname: string, search: string): RouteState {
  const cleanPath = pathname.replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  // Support legacy query-string deep links on root
  if (cleanPath === '/') {
    if (params.has('items')) {
      return { path: '/shortlist', subSlug: null, params, fullPath: '/shortlist' };
    }
    if (params.has('sku')) {
      return {
        path: '/product',
        subSlug: params.get('sku'),
        params,
        fullPath: `/product/${params.get('sku')}`,
      };
    }
    if (
      params.has('collection') ||
      params.has('fabric') ||
      params.has('occasion')
    ) {
      return { path: '/catalog', subSlug: null, params, fullPath: '/catalog' };
    }
    if (params.has('slug')) {
      return {
        path: '/collections',
        subSlug: params.get('slug'),
        params,
        fullPath: `/collections/${params.get('slug')}`,
      };
    }
    return { path: '/', subSlug: null, params, fullPath: '/' };
  }

  const segments = cleanPath.split('/').filter(Boolean);
  const head = segments[0]?.toLowerCase();
  const subSlug = segments[1] ? decodeURIComponent(segments[1]) : null;

  switch (head) {
    case 'catalog':
      return { path: '/catalog', subSlug: null, params, fullPath: cleanPath };
    case 'collections':
      return {
        path: '/collections',
        subSlug: subSlug || params.get('slug'),
        params,
        fullPath: cleanPath,
      };
    case 'lookbooks':
      return {
        path: '/lookbooks',
        subSlug,
        params,
        fullPath: cleanPath,
      };
    case 'materials':
      return { path: '/materials', subSlug: null, params, fullPath: cleanPath };
    case 'showrooms':
      return { path: '/showrooms', subSlug: null, params, fullPath: cleanPath };
    case 'shortlist':
      return { path: '/shortlist', subSlug: null, params, fullPath: cleanPath };
    case 'inquire':
      return { path: '/inquire', subSlug: null, params, fullPath: cleanPath };
    case 'product':
      return {
        path: '/product',
        subSlug: subSlug || params.get('sku'),
        params,
        fullPath: cleanPath,
      };
    default:
      return { path: '/', subSlug: null, params, fullPath: '/' };
  }
}

function readCurrentRoute(): RouteState {
  // Gracefully migrate legacy hash URLs if opened directly
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    const withoutHash = window.location.hash.slice(1);
    const [rawPath, rawSearch = ''] = withoutHash.split('?');
    return parsePathnameRoute(rawPath || '/', rawSearch);
  }
  return parsePathnameRoute(window.location.pathname, window.location.search);
}

export function buildCleanUrl(
  path: RoutePath,
  options?: { subSlug?: string; params?: Record<string, string | undefined> }
): string {
  const basePath = options?.subSlug
    ? `${path}/${encodeURIComponent(options.subSlug)}`
    : path;
  const usp = new URLSearchParams();
  if (options?.params) {
    Object.entries(options.params).forEach(([key, value]) => {
      if (value && value !== 'All') {
        usp.set(key, value);
      }
    });
  }
  const qs = usp.toString();
  return qs ? `${basePath}?${qs}` : basePath;
}

function loadInitialState() {
  let shortlist = [...DEFAULT_SHORTLIST];
  let selectedSwatches: Record<string, SwatchName> = { ...DEFAULT_SWATCHES };
  let notes: Record<string, string> = {};

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.shortlist)) {
        shortlist = parsed.shortlist.filter((id: string) =>
          PRODUCTS.some((p) => p.id === id)
        );
      }
      if (parsed.selectedSwatches && typeof parsed.selectedSwatches === 'object') {
        selectedSwatches = { ...DEFAULT_SWATCHES, ...parsed.selectedSwatches };
      }
      if (parsed.notes && typeof parsed.notes === 'object') {
        notes = { ...parsed.notes };
      }
    }
  } catch {
    // Ignore storage access errors
  }

  const route = readCurrentRoute();
  const itemsParam = route.params.get('items');
  if (itemsParam) {
    const hydrated: string[] = [];
    itemsParam.split(',').forEach((entry) => {
      const [sku, sw] = entry.split(':');
      const product = PRODUCTS.find((p) => p.sku === sku);
      if (product) {
        if (!hydrated.includes(product.id)) {
          hydrated.push(product.id);
        }
        if (
          sw &&
          product.swatches.some((candidate) => candidate.name === sw)
        ) {
          selectedSwatches[product.id] = sw as SwatchName;
        }
      }
    });
    if (hydrated.length > 0) {
      shortlist = hydrated;
    }
  }

  return { shortlist, selectedSwatches, notes };
}

interface NavigateOptions {
  subSlug?: string;
  params?: Record<string, string | undefined>;
}

interface AtelierContextValue {
  route: RouteState;
  navigate: (path: RoutePath, options?: NavigateOptions) => void;
  navigateToHref: (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => void;
  replaceCatalogParams: (params: Record<string, string | undefined>) => void;
  replaceCollectionSlug: (slug: string) => void;
  shortlist: string[];
  selectedSwatches: Record<string, SwatchName>;
  notes: Record<string, string>;
  toggleShortlist: (productId: string) => void;
  removeFromShortlist: (productId: string) => void;
  selectSwatch: (productId: string, swatch: SwatchName) => void;
  setItemNote: (productId: string, note: string) => void;
  getSelectedSwatch: (productId: string) => SwatchName;
  buildShareUrl: () => string;
  buildShortlistSummaryText: () => string;
  isSearchOpen: boolean;
  isShortlistDrawerOpen: boolean;
  activeDrawerProductId: string | null;
  openSearch: () => void;
  openShortlistDrawer: () => void;
  openProductDrawer: (productId: string) => void;
  closeAllOverlays: () => void;
}

const AtelierContext = createContext<AtelierContextValue | null>(null);

export const AtelierProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [route, setRoute] = useState<RouteState>(() => readCurrentRoute());
  const [initial] = useState(() => loadInitialState());
  const [shortlist, setShortlist] = useState<string[]>(initial.shortlist);
  const [selectedSwatches, setSelectedSwatches] = useState<Record<string, SwatchName>>(
    initial.selectedSwatches
  );
  const [notes, setNotes] = useState<Record<string, string>>(initial.notes);

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isShortlistDrawerOpen, setIsShortlistDrawerOpen] = useState(false);
  const [activeDrawerProductId, setActiveDrawerProductId] = useState<string | null>(
    null
  );

  // Sync localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ shortlist, selectedSwatches, notes })
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [shortlist, selectedSwatches, notes]);

  // Listen to browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(readCurrentRoute());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global Escape handler for overlays
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsShortlistDrawerOpen(false);
        setActiveDrawerProductId(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const closeAllOverlays = useCallback(() => {
    setIsSearchOpen(false);
    setIsShortlistDrawerOpen(false);
    setActiveDrawerProductId(null);
  }, []);

  const commitHref = useCallback(
    (href: string, scrollTop = true) => {
      closeAllOverlays();
      const [rawPath, rawSearch = ''] = href.split('?');
      window.history.pushState(null, '', href);
      setRoute(parsePathnameRoute(rawPath || '/', rawSearch));
      if (scrollTop) {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    },
    [closeAllOverlays]
  );

  const navigate = useCallback(
    (path: RoutePath, options?: NavigateOptions) => {
      const href = buildCleanUrl(path, options);
      commitHref(href, true);
    },
    [commitHref]
  );

  const navigateToHref = useCallback(
    (href: string, e?: React.MouseEvent<HTMLAnchorElement>) => {
      if (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
          return;
        }
        e.preventDefault();
      }
      commitHref(href, true);
    },
    [commitHref]
  );

  const replaceCatalogParams = useCallback(
    (params: Record<string, string | undefined>) => {
      const href = buildCleanUrl('/catalog', { params });
      window.history.replaceState(null, '', href);
      const [rawPath, rawSearch = ''] = href.split('?');
      setRoute(parsePathnameRoute(rawPath, rawSearch));
    },
    []
  );

  const replaceCollectionSlug = useCallback((slug: string) => {
    const href = `/collections/${encodeURIComponent(slug)}`;
    window.history.replaceState(null, '', href);
    setRoute(parsePathnameRoute(href, ''));
  }, []);

  const toggleShortlist = useCallback((productId: string) => {
    setShortlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  }, []);

  const removeFromShortlist = useCallback((productId: string) => {
    setShortlist((prev) => prev.filter((id) => id !== productId));
  }, []);

  const selectSwatch = useCallback((productId: string, swatch: SwatchName) => {
    setSelectedSwatches((prev) => ({ ...prev, [productId]: swatch }));
  }, []);

  const setItemNote = useCallback((productId: string, note: string) => {
    setNotes((prev) => ({ ...prev, [productId]: note }));
  }, []);

  const getSelectedSwatch = useCallback(
    (productId: string): SwatchName => {
      const found = getProductById(productId);
      return selectedSwatches[productId] || found?.swatches[0]?.name || 'Oat';
    },
    [selectedSwatches]
  );

  const buildShareUrl = useCallback(() => {
    const skus = shortlist
      .map((id) => {
        const p = getProductById(id);
        return p ? `${p.sku}:${selectedSwatches[p.id] || p.swatches[0].name}` : '';
      })
      .filter(Boolean)
      .join(',');
    return `${window.location.origin}/shortlist?items=${encodeURIComponent(skus)}`;
  }, [shortlist, selectedSwatches]);

  const buildShortlistSummaryText = useCallback(() => {
    if (shortlist.length === 0) return 'Shortlist is currently empty.';
    return shortlist
      .map((id, idx) => {
        const p = getProductById(id);
        if (!p) return '';
        const sw = selectedSwatches[p.id] || p.swatches[0].name;
        const note = notes[p.id] ? `\n   Note: ${notes[p.id]}` : '';
        return `${idx + 1}. ${p.name} (${p.sku}) — Finish: ${sw}${note}`;
      })
      .filter(Boolean)
      .join('\n');
  }, [shortlist, selectedSwatches, notes]);

  const openSearch = useCallback(() => {
    closeAllOverlays();
    setIsSearchOpen(true);
  }, [closeAllOverlays]);

  const openShortlistDrawer = useCallback(() => {
    closeAllOverlays();
    setIsShortlistDrawerOpen(true);
  }, [closeAllOverlays]);

  const openProductDrawer = useCallback(
    (productId: string) => {
      closeAllOverlays();
      setActiveDrawerProductId(productId);
    },
    [closeAllOverlays]
  );

  const value = useMemo<AtelierContextValue>(
    () => ({
      route,
      navigate,
      navigateToHref,
      replaceCatalogParams,
      replaceCollectionSlug,
      shortlist,
      selectedSwatches,
      notes,
      toggleShortlist,
      removeFromShortlist,
      selectSwatch,
      setItemNote,
      getSelectedSwatch,
      buildShareUrl,
      buildShortlistSummaryText,
      isSearchOpen,
      isShortlistDrawerOpen,
      activeDrawerProductId,
      openSearch,
      openShortlistDrawer,
      openProductDrawer,
      closeAllOverlays,
    }),
    [
      route,
      navigate,
      navigateToHref,
      replaceCatalogParams,
      replaceCollectionSlug,
      shortlist,
      selectedSwatches,
      notes,
      toggleShortlist,
      removeFromShortlist,
      selectSwatch,
      setItemNote,
      getSelectedSwatch,
      buildShareUrl,
      buildShortlistSummaryText,
      isSearchOpen,
      isShortlistDrawerOpen,
      activeDrawerProductId,
      openSearch,
      openShortlistDrawer,
      openProductDrawer,
      closeAllOverlays,
    ]
  );

  return (
    <AtelierContext.Provider value={value}>{children}</AtelierContext.Provider>
  );
};

export function useAtelier() {
  const ctx = useContext(AtelierContext);
  if (!ctx) {
    throw new Error('useAtelier must be used inside AtelierProvider');
  }
  return ctx;
}
