import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  EDITORIAL_STORIES,
  EditorialStory,
  getProductById,
  getProductPath,
  getStoryBySlug,
} from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';

const StoryFaqSection: React.FC<{ story: EditorialStory }> = ({ story }) => {
  const { navigateToHref } = useAtelier();
  return (
    <section
      aria-labelledby={`faq-${story.slug}`}
      className="pt-gutter-xl border-t border-light-outline-variant flex flex-col gap-gutter-lg"
    >
      <div className="flex flex-col gap-gutter-xs">
        <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
          Editorial Notes &amp; Guide
        </span>
        <h2
          id={`faq-${story.slug}`}
          className="font-headline text-headline-md text-light-on-surface"
        >
          Frequently Asked Questions
        </h2>
      </div>

      <div className="divide-y divide-light-outline-variant border-y border-light-outline-variant">
        {story.faqs.map((faq) => (
          <article key={`${story.slug}-${faq.code}`} className="py-gutter-md flex flex-col gap-gutter-xs">
            <h3 className="font-headline text-title-lg text-light-on-surface">
              <span className="font-mono text-mono-sm text-light-on-surface-variant mr-gutter-sm">
                {faq.code}
              </span>
              {faq.question}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              {faq.answer}{' '}
              {faq.linkHref && faq.linkLabel && (
                <a
                  href={faq.linkHref}
                  onClick={(e) => navigateToHref(faq.linkHref!, e)}
                  className="text-light-on-surface underline underline-offset-4 hover:text-light-secondary"
                >
                  {faq.linkLabel}
                </a>
              )}
              .
            </p>
          </article>
        ))}
      </div>
    </section>
  );
};

const FeaturedRail: React.FC<{ story: EditorialStory }> = ({ story }) => {
  const { shortlist, toggleShortlist, navigateToHref } = useAtelier();

  return (
    <aside className="lg:col-span-4 border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
      <h2 className="font-label text-label-sm uppercase text-light-on-surface-variant">
        Featured in This Scene
      </h2>
      <div className="divide-y divide-light-outline-variant">
        {story.featured.map((item) => {
          const p = getProductById(item.id);
          if (!p) return null;
          const saved = shortlist.includes(p.id);
          const productHref = getProductPath(p);
          return (
            <div
              key={`${story.slug}-${p.id}`}
              className="py-gutter-md flex items-center justify-between gap-gutter-md"
            >
              <a
                href={productHref}
                onClick={(e) => navigateToHref(productHref, e)}
                className="flex items-center gap-gutter-md group text-left"
              >
                <SafeImage
                  src={p.frontImg}
                  alt={p.frontAlt}
                  className="w-14 h-[72px] object-cover bg-light-surface-container shrink-0"
                />
                <div className="flex flex-col">
                  <span className="font-headline text-title-lg text-light-on-surface group-hover:underline">
                    {p.name}
                  </span>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant">
                    {p.sku} · {item.finish}
                  </span>
                </div>
              </a>
              <button
                type="button"
                onClick={() => toggleShortlist(p.id)}
                className={`px-gutter-sm py-1.5 border font-label text-label-sm uppercase transition-colors cursor-pointer shrink-0 ${
                  saved
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'border-light-outline-variant hover:border-light-primary text-light-on-surface'
                }`}
              >
                {saved ? 'Saved' : 'Save'}
              </button>
            </div>
          );
        })}
      </div>
    </aside>
  );
};

export const LookbooksPage: React.FC = () => {
  const { route, navigateToHref } = useAtelier();

  // Dedicated individual blog / editorial story view (/lookbooks/:slug)
  if (route.subSlug) {
    const story = getStoryBySlug(route.subSlug);
    const otherStory = EDITORIAL_STORIES.find((s) => s.slug !== story.slug)!;

    return (
      <article>
        <div className="border-b border-light-outline-variant bg-light-surface">
          <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-md">
            <div className="flex items-center gap-gutter-sm font-label text-label-sm uppercase text-light-on-surface-variant flex-wrap">
              <a
                href="/lookbooks"
                onClick={(e) => navigateToHref('/lookbooks', e)}
                className="inline-flex items-center gap-gutter-xs hover:text-light-on-surface underline underline-offset-4"
              >
                <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                <span>All Lookbook Stories</span>
              </a>
              <span aria-hidden="true">/</span>
              <span className="text-light-on-surface">{story.title}</span>
            </div>
            <span className="font-mono text-mono-sm text-light-on-surface-variant whitespace-nowrap">
              {story.publishedDate} · {story.readTime}
            </span>
          </div>
        </div>

        <header className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-lg border-b border-light-outline-variant">
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            {story.chapterLabel}
          </span>
          <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-gutter-xs max-w-4xl text-balance">
            {story.headline}
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl mt-gutter-md">
            {story.summary}
          </p>
        </header>

        <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              <figure className="flex flex-col gap-gutter-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
                  <SafeImage
                    src={story.image}
                    alt={story.alt}
                    className="w-full h-full object-cover"
                    loading="eager"
                  />
                </div>
                <figcaption className="font-mono text-mono-sm text-light-on-surface-variant">
                  {story.alt}
                </figcaption>
              </figure>

              <div className="flex flex-col gap-gutter-md">
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  Textile Construction &amp; Styling Notes
                </h2>
                {story.bodyParagraphs.map((para, i) => (
                  <p
                    key={i}
                    className="font-body text-body-lg text-light-on-surface-variant max-w-prose"
                  >
                    {para}
                  </p>
                ))}
              </div>

              <StoryFaqSection story={story} />

              <nav
                aria-label="Continue reading"
                className="pt-gutter-lg border-t border-light-outline-variant flex items-center justify-between gap-gutter-md"
              >
                <a
                  href={`/lookbooks/${otherStory.slug}`}
                  onClick={(e) =>
                    navigateToHref(`/lookbooks/${otherStory.slug}`, e)
                  }
                  className="inline-flex items-center gap-gutter-sm font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary"
                >
                  <span>Read Next: {otherStory.title}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
                <a
                  href="/showrooms"
                  onClick={(e) => navigateToHref('/showrooms', e)}
                  className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface"
                >
                  Book a Private Viewing
                </a>
              </nav>
            </div>

            <FeaturedRail story={story} />
          </div>
        </section>
      </article>
    );
  }

  // Monograph index page (/lookbooks)
  return (
    <>
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-lg border-b border-light-outline-variant">
        <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
          Editorial Monograph · AW ’26
        </span>
        <h1 className="font-display text-display-md-mobile md:text-display-lg text-light-on-surface mt-gutter-xs">
          Lookbook Stories
        </h1>
        <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl mt-gutter-sm">
          Seasonal essays exploring double-faced Biella wool tailoring, Belgian
          flax linen structure, and 30-momme mulberry silk eveningwear. Select any
          chapter to read the full story and garment Q&amp;A.
        </p>
      </section>

      {EDITORIAL_STORIES.map((story, idx) => (
        <section
          key={story.slug}
          className={`max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section ${
            idx === 0 ? 'border-b border-light-outline-variant' : ''
          }`}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-8 flex flex-col gap-gutter-lg">
              <a
                href={`/lookbooks/${story.slug}`}
                onClick={(e) => navigateToHref(`/lookbooks/${story.slug}`, e)}
                className="group block"
              >
                <figure className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
                  <SafeImage
                    src={story.image}
                    alt={story.alt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-image-crossfade"
                    loading={idx === 0 ? 'eager' : 'lazy'}
                  />
                </figure>
              </a>
              <div className="flex flex-col gap-gutter-xs">
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {story.chapterLabel} · {story.readTime}
                </span>
                <h2 className="font-headline text-headline-lg text-light-on-surface">
                  <a
                    href={`/lookbooks/${story.slug}`}
                    onClick={(e) => navigateToHref(`/lookbooks/${story.slug}`, e)}
                    className="hover:underline underline-offset-4"
                  >
                    {story.title}
                  </a>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
                  {story.summary}
                </p>
                <a
                  href={`/lookbooks/${story.slug}`}
                  onClick={(e) => navigateToHref(`/lookbooks/${story.slug}`, e)}
                  className="inline-flex items-center gap-gutter-xs font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary w-fit mt-gutter-xs"
                >
                  <span>Read Full Story: {story.title}</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>

              <StoryFaqSection story={story} />
            </div>

            <FeaturedRail story={story} />
          </div>
        </section>
      ))}
    </>
  );
};
