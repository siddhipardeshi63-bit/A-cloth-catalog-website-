import React, { useEffect, useState } from 'react';
import { FileText, Link as LinkIcon, Mail, X } from 'lucide-react';
import { SHOWROOM_OPTIONS, getProductById, getProductPath } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';

export const ShortlistPage: React.FC = () => {
  const {
    shortlist,
    removeFromShortlist,
    getSelectedSwatch,
    selectSwatch,
    notes,
    setItemNote,
    buildShareUrl,
    buildShortlistSummaryText,
    navigateToHref,
  } = useAtelier();

  const [bannerText, setBannerText] = useState<string | null>(null);
  const [summaryModalOpen, setSummaryModalOpen] = useState(false);
  const [summaryCopyStatus, setSummaryCopyStatus] = useState(
    'Formatted for email or showroom notes.'
  );

  const [repName, setRepName] = useState('');
  const [repContact, setRepContact] = useState('');
  const [repShowroom, setRepShowroom] = useState(SHOWROOM_OPTIONS[0]);
  const [repNotes, setRepNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSummaryModalOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const summaryText = buildShortlistSummaryText();
  const inquireHref = '/inquire?subject=Shortlist%20Inquiry';

  const handleCopyShareLink = () => {
    const url = buildShareUrl();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    setBannerText('Shareable shortlist link copied to clipboard.');
  };

  const handleCopySummary = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(summaryText).catch(() => {});
    }
    setSummaryCopyStatus('Summary copied to clipboard.');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl md:pt-section pb-gutter-xl border-b border-light-outline-variant flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-sm max-w-xl">
          <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
            Private Selection
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Saved Shortlist
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant">
            Review your selected pieces, add sizing or styling notes, share a
            direct link, or send your selection to a showroom stylist.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <button
            type="button"
            onClick={handleCopyShareLink}
            className="inline-flex items-center gap-gutter-sm bg-transparent text-light-on-surface px-gutter-md py-2.5 border border-light-primary hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            <LinkIcon className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-label text-label-md uppercase">Copy Share Link</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setSummaryCopyStatus('Formatted for email or showroom notes.');
              setSummaryModalOpen(true);
            }}
            className="inline-flex items-center gap-gutter-sm bg-transparent text-light-on-surface px-gutter-md py-2.5 border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
          >
            <FileText className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
            <span className="font-label text-label-md uppercase">Export Summary</span>
          </button>
        </div>
      </section>

      {bannerText && (
        <div className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-md">
          <div className="p-gutter-md bg-light-surface-container border border-light-outline-variant flex items-center justify-between gap-gutter-md">
            <span className="font-body text-body-md text-light-on-surface">
              {bannerText}
            </span>
            <button
              type="button"
              onClick={() => setBannerText(null)}
              className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
            >
              Dismiss
            </button>
          </div>
        </div>
      )}

      {/* Main Grid: Shortlist Items + Stylist Form */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Saved Items (7 cols) */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Selected Pieces
              </h2>
              <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                {shortlist.length} {shortlist.length === 1 ? 'ITEM' : 'ITEMS'}
              </span>
            </div>

            {shortlist.length === 0 ? (
              <div className="py-section text-center flex flex-col items-center gap-gutter-md">
                <p className="font-body text-body-lg text-light-on-surface-variant">
                  Your saved shortlist is empty.
                </p>
                <a
                  href="/catalog"
                  onClick={(e) => navigateToHref('/catalog', e)}
                  className="bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-md uppercase hover:bg-light-secondary transition-colors"
                >
                  Explore All Catalog
                </a>
              </div>
            ) : (
              <div className="divide-y divide-light-outline-variant">
                {shortlist.map((id) => {
                  const p = getProductById(id);
                  if (!p) return null;
                  const productHref = getProductPath(p);
                  const activeSw = getSelectedSwatch(p.id);
                  const noteVal = notes[p.id] || '';
                  return (
                    <article
                      key={p.id}
                      className="py-gutter-lg flex flex-col sm:flex-row gap-gutter-lg items-start"
                    >
                      <a
                        href={productHref}
                        onClick={(e) => navigateToHref(productHref, e)}
                        className="w-24 aspect-[3/4] shrink-0 overflow-hidden bg-light-surface-container-low border border-light-outline-variant block"
                      >
                        <SafeImage
                          src={p.frontImg}
                          alt={p.frontAlt}
                          className="w-full h-full object-cover"
                        />
                      </a>

                      <div className="flex-1 w-full flex flex-col gap-gutter-sm">
                        <div className="flex items-start justify-between gap-gutter-md">
                          <div>
                            <span className="font-mono text-mono-sm text-light-on-surface-variant">
                              {p.sku} · {p.collection}
                            </span>
                            <h3 className="font-headline text-title-lg text-light-on-surface">
                              <a
                                href={productHref}
                                onClick={(e) => navigateToHref(productHref, e)}
                                className="hover:underline underline-offset-4 text-left"
                              >
                                {p.name}
                              </a>
                            </h3>
                          </div>
                          <button
                            type="button"
                            onClick={() => removeFromShortlist(p.id)}
                            className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface underline cursor-pointer shrink-0"
                          >
                            Remove
                          </button>
                        </div>

                        <div className="flex items-center gap-gutter-md pt-gutter-xs">
                          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                            Finish: {activeSw}
                          </span>
                          <div className="flex items-center gap-gutter-sm">
                            {p.swatches.map((s) => (
                              <button
                                key={s.name}
                                type="button"
                                onClick={() => selectSwatch(p.id, s.name)}
                                aria-label={`${p.name} ${s.name}`}
                                className={`w-4 h-4 rounded-full ${s.tokenClass} border border-light-outline cursor-pointer ${
                                  s.name === activeSw
                                    ? 'ring-1 ring-offset-2 ring-light-primary'
                                    : 'opacity-70 hover:opacity-100'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <div className="pt-gutter-xs">
                          <input
                            type="text"
                            value={noteVal}
                            onChange={(e) => setItemNote(p.id, e.target.value)}
                            placeholder="Add sizing, quantity, or styling note..."
                            className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:outline-none"
                          />
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Send to Stylist / Sales Rep (5 cols) */}
          <aside className="lg:col-span-5 border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col gap-gutter-md lg:sticky lg:top-24">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Concierge Handoff
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Send to Stylist / Sales Rep
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Our showroom team will confirm fabric availability and prepare
                these pieces for your private viewing.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="rep-name"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Your Name
                </label>
                <input
                  id="rep-name"
                  type="text"
                  required
                  value={repName}
                  onChange={(e) => setRepName(e.target.value)}
                  placeholder="Ananya Rao"
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="rep-contact"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Phone or Email
                </label>
                <input
                  id="rep-contact"
                  type="text"
                  required
                  value={repContact}
                  onChange={(e) => setRepContact(e.target.value)}
                  placeholder="+91 98200 00000 / ananya@example.com"
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="rep-showroom"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Preferred Showroom
                </label>
                <select
                  id="rep-showroom"
                  value={repShowroom}
                  onChange={(e) => setRepShowroom(e.target.value)}
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
                >
                  {SHOWROOM_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="rep-notes"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  General Notes
                </label>
                <textarea
                  id="rep-notes"
                  rows={3}
                  value={repNotes}
                  onChange={(e) => setRepNotes(e.target.value)}
                  placeholder="Preferred dates, sizing questions, or alterations..."
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg uppercase hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
              >
                Send Selection to Showroom
              </button>

              <a
                href={inquireHref}
                onClick={(e) => navigateToHref(inquireHref, e)}
                className="w-full inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface px-gutter-lg py-3 border border-light-primary hover:bg-light-surface-container transition-colors"
              >
                <Mail
                  className="w-[18px] h-[18px]"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <span className="font-label text-label-lg uppercase">
                  Open Inquiry Form
                </span>
              </a>
            </form>

            {submitted && (
              <div className="p-gutter-md bg-light-surface border border-light-primary">
                <p className="font-body text-body-md text-light-on-surface">
                  Your shortlist has been logged for the showroom team. A stylist
                  will reach out shortly to confirm your appointment.
                </p>
              </div>
            )}
          </aside>
        </div>
      </section>

      {/* Export Summary Modal */}
      {summaryModalOpen && (
        <>
          <div
            onClick={() => setSummaryModalOpen(false)}
            className="fixed inset-0 z-40 bg-light-scrim/40"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="summary-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-gutter-lg pointer-events-none"
          >
            <div className="bg-light-surface border border-light-primary max-w-lg w-full p-gutter-xl flex flex-col gap-gutter-md pointer-events-auto">
              <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Shortlist Summary
                  </span>
                  <h2
                    id="summary-modal-title"
                    className="font-headline text-headline-md text-light-on-surface"
                  >
                    Maren Atelier — AW ’26
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setSummaryModalOpen(false)}
                  aria-label="Close summary"
                  className="text-light-on-surface hover:text-light-secondary cursor-pointer"
                >
                  <X className="w-5 h-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
              <pre className="font-mono text-mono-sm text-light-on-surface bg-light-surface-container-low p-gutter-md border border-light-outline-variant whitespace-pre-wrap max-h-72 overflow-y-auto">
                {summaryText}
              </pre>
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {summaryCopyStatus}
                </span>
                <button
                  type="button"
                  onClick={handleCopySummary}
                  className="bg-light-primary text-light-on-primary px-gutter-lg py-2.5 font-label text-label-md uppercase hover:bg-light-secondary transition-colors cursor-pointer whitespace-nowrap"
                >
                  Copy Text
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
};
