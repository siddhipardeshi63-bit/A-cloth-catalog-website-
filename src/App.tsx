import React, { useEffect } from 'react';
import { AtelierProvider, useAtelier } from './context/AtelierContext';
import {
  COLLECTIONS,
  EDITORIAL_STORIES,
  getProductBySlugOrSku,
  getProductPath,
  getStoryBySlug,
} from './data/catalog';
import { applyPageSeo } from './utils/seo';
import {
  CATALOG_FAQS,
  COLLECTIONS_FAQS,
  HOME_FAQS,
  INQUIRY_FAQS,
  MATERIALS_FAQS,
  SHOWROOMS_FAQS,
  type EditorialFaqItem,
} from './data/pageFaqs';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { ProductDrawer } from './components/ProductDrawer';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { HomePage } from './pages/HomePage';
import { CatalogPage } from './pages/CatalogPage';
import { CollectionsPage } from './pages/CollectionsPage';
import { LookbooksPage } from './pages/LookbooksPage';
import { MaterialsPage } from './pages/MaterialsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ShortlistPage } from './pages/ShortlistPage';
import { ShowroomsPage } from './pages/ShowroomsPage';
import { InquiryPage } from './pages/InquiryPage';

function buildFaqJsonLd(items: EditorialFaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

const AtelierShell: React.FC = () => {
  const {
    route,
    isSearchOpen,
    isShortlistDrawerOpen,
    activeDrawerProductId,
    closeAllOverlays,
  } = useAtelier();

  const hasOverlay =
    isSearchOpen || isShortlistDrawerOpen || Boolean(activeDrawerProductId);

  useEffect(() => {
    switch (route.path) {
      case '/catalog':
        applyPageSeo({
          title: 'All Catalog – Luxury Outerwear & Tailoring | Maren Atelier',
          description:
            'Browse the complete Maren Atelier AW ’26 catalog of double-faced wool coats, Belgian linen blazers, merino knitwear, and mulberry silk slips.',
          keywords:
            'Maren Atelier catalog, luxury outerwear, double-faced wool coat, Belgian linen blazer, merino knitwear, mulberry silk slip',
          canonicalPath: '/catalog',
          jsonLd: buildFaqJsonLd(CATALOG_FAQS),
        });
        break;
      case '/collections': {
        const col = COLLECTIONS.find((c) => c.slug === route.subSlug);
        if (col) {
          applyPageSeo({
            title: `${col.name} Capsule – AW ’26 | Maren Atelier`,
            description: `${col.note} Explore ${col.count} pieces from the ${col.name} (${col.season}) capsule at Maren Atelier.`,
            keywords: `${col.name}, ${col.filterKey}, Maren Atelier capsules, architectural apparel, AW 26 collection`,
            canonicalPath: `/collections/${col.slug}`,
            ogImage: col.image,
            jsonLd: buildFaqJsonLd(COLLECTIONS_FAQS),
          });
        } else {
          applyPageSeo({
            title: 'Seasonal Collections – AW ’26 Capsules | Maren Atelier',
            description:
              'Explore Maren Atelier’s curated Autumn / Winter ’26 capsules across Outerwear, Linen Tailoring, Silk & Evening, and Fine Knitwear.',
            keywords:
              'Maren Atelier collections, AW 26 capsules, architectural outerwear, linen tailoring, silk eveningwear, fine knitwear',
            canonicalPath: '/collections',
            jsonLd: buildFaqJsonLd(COLLECTIONS_FAQS),
          });
        }
        break;
      }
      case '/lookbooks': {
        if (route.subSlug) {
          const story = getStoryBySlug(route.subSlug);
          applyPageSeo({
            title: story.metaTitle,
            description: story.metaDescription,
            keywords: story.keywords,
            canonicalPath: `/lookbooks/${story.slug}`,
            ogType: 'article',
            ogImage: story.image,
            jsonLd: {
              '@context': 'https://schema.org',
              '@graph': [
                {
                  '@type': 'Article',
                  headline: story.headline,
                  description: story.metaDescription,
                  image: story.image,
                  author: {
                    '@type': 'Organization',
                    name: 'Maren Atelier',
                  },
                  publisher: {
                    '@type': 'Organization',
                    name: 'Maren Atelier',
                  },
                },
                {
                  '@type': 'FAQPage',
                  mainEntity: story.faqs.map((faq) => ({
                    '@type': 'Question',
                    name: faq.question,
                    acceptedAnswer: {
                      '@type': 'Answer',
                      text: faq.answer,
                    },
                  })),
                },
              ],
            },
          });
        } else {
          const allFaqs = EDITORIAL_STORIES.flatMap((s) => s.faqs);
          applyPageSeo({
            title: 'Lookbook Stories & Journal | Maren Atelier',
            description:
              'Read the Autumn / Winter ’26 editorial chapters exploring Biella double-faced wool, Belgian flax tailoring, 30-momme mulberry silk, and styling FAQs.',
            keywords:
              'Maren Atelier lookbook, editorial fashion journal, double-faced wool guide, mulberry silk care, architectural weight, after dusk drape',
            canonicalPath: '/lookbooks',
            jsonLd: {
              '@context': 'https://schema.org',
              '@type': 'FAQPage',
              mainEntity: allFaqs.map((faq) => ({
                '@type': 'Question',
                name: faq.question,
                acceptedAnswer: {
                  '@type': 'Answer',
                  text: faq.answer,
                },
              })),
            },
          });
        }
        break;
      }
      case '/materials':
        applyPageSeo({
          title: 'Materials & Craft Library | Maren Atelier',
          description:
            'Discover the natural fibres behind Maren Atelier: 620 gsm Biella virgin wool, Belgian flax linen, extrafine merino, and 30-momme Como mulberry silk.',
          keywords:
            'Biella virgin wool, Belgian flax linen, extrafine merino, Como mulberry silk, luxury textile provenance, garment care guide',
          canonicalPath: '/materials',
          jsonLd: buildFaqJsonLd(MATERIALS_FAQS),
        });
        break;
      case '/showrooms':
        applyPageSeo({
          title: 'Showrooms & Private Viewing | Maren Atelier',
          description:
            'Book a private appointment to view the AW ’26 collection at Maren Atelier salons in Mumbai (Worli Sea Face & Kala Ghoda), Copenhagen, and Paris.',
          keywords:
            'Maren Atelier showrooms, Mumbai luxury fashion salon, Worli Sea Face showroom, Kala Ghoda atelier, Copenhagen Paris private viewing',
          canonicalPath: '/showrooms',
          jsonLd: buildFaqJsonLd(SHOWROOMS_FAQS),
        });
        break;
      case '/shortlist':
        applyPageSeo({
          title: 'Saved Shortlist & Stylist Handoff | Maren Atelier',
          description:
            'Review your saved Maren Atelier pieces, record sizing or finish notes, share a direct link, and forward your selection to a showroom stylist.',
          keywords:
            'Maren Atelier shortlist, private wardrobe selection, showroom stylist request, bespoke viewing list',
          canonicalPath: '/shortlist',
        });
        break;
      case '/inquire':
        applyPageSeo({
          title: 'Client Inquiry – Concierge, Gmail & Phone | Maren Atelier',
          description:
            'Contact Maren Atelier concierge using our online inquiry form, brand Gmail, or telephone line for sizing, swatch availability, and salon fittings.',
          keywords:
            'Maren Atelier inquiry, contact Maren Atelier, luxury fashion concierge, showroom email phone, private viewing inquiry',
          canonicalPath: '/inquire',
          jsonLd: buildFaqJsonLd(INQUIRY_FAQS),
        });
        break;
      case '/product': {
        const product = getProductBySlugOrSku(
          route.subSlug || route.params.get('sku')
        );
        applyPageSeo({
          title: `${product.name} (${product.sku}) | Maren Atelier`,
          description: `${product.description} ${product.fabricSpecs}. Available finishes: ${product.swatches
            .map((s) => s.name)
            .join(', ')}.`,
          keywords: `${product.name}, ${product.sku}, ${product.fabric}, ${product.collection}, Maren Atelier`,
          canonicalPath: getProductPath(product),
          ogType: 'product',
          ogImage: product.frontImg,
          jsonLd: {
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            sku: product.sku,
            description: product.description,
            image: [product.frontImg, product.altImg],
            material: product.fabricSpecs,
            category: product.collection,
            brand: {
              '@type': 'Brand',
              name: 'Maren Atelier',
            },
          },
        });
        break;
      }
      default:
        applyPageSeo({
          title: 'Maren Atelier – Architectural Luxury Apparel & AW ’26',
          description:
            'Discover Maren Atelier Autumn / Winter ’26: double-faced Biella wool coats, Belgian linen tailoring, fine merino knitwear, and 30-momme mulberry silk.',
          keywords:
            'Maren Atelier, architectural luxury apparel, Autumn Winter 26, double-faced wool coat, Belgian linen blazer, mulberry silk slip, quiet luxury',
          canonicalPath: '/',
          jsonLd: buildFaqJsonLd(HOME_FAQS),
        });
        break;
    }
  }, [route]);

  const renderPage = () => {
    switch (route.path) {
      case '/catalog':
        return <CatalogPage />;
      case '/collections':
        return <CollectionsPage />;
      case '/lookbooks':
        return <LookbooksPage />;
      case '/materials':
        return <MaterialsPage />;
      case '/showrooms':
        return <ShowroomsPage />;
      case '/shortlist':
        return <ShortlistPage />;
      case '/inquire':
        return <InquiryPage />;
      case '/product':
        return <ProductDetailPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header />
      <main className="flex-1">{renderPage()}</main>
      <Footer />

      {hasOverlay && (
        <div
          onClick={closeAllOverlays}
          className="fixed inset-0 z-40 bg-light-scrim/40"
          aria-hidden="true"
        />
      )}

      <SearchModal />
      <ProductDrawer />
      <ShortlistDrawer />
    </div>
  );
};

export default function App() {
  return (
    <AtelierProvider>
      <AtelierShell />
    </AtelierProvider>
  );
}
