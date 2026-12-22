import React, { useRef, useState } from 'react';
import { Mail } from 'lucide-react';
import { SHOWROOMS, getProductById } from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';
import { EditorialFaqBlock } from '../components/EditorialFaqBlock';
import { SHOWROOMS_FAQS } from '../data/pageFaqs';

export const ShowroomsPage: React.FC = () => {
  const { shortlist, getSelectedSwatch, navigateToHref } = useAtelier();
  const formRef = useRef<HTMLDivElement>(null);

  const [location, setLocation] = useState('Mumbai — Worli Sea Face');
  const [date, setDate] = useState('');
  const [fullName, setFullName] = useState('');
  const [contact, setContact] = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const mumbaiShowrooms = SHOWROOMS.filter((s) => !s.isInternational);
  const internationalShowrooms = SHOWROOMS.filter((s) => s.isInternational);

  const attachedText =
    shortlist.length === 0
      ? 'No items shortlisted yet (general collection viewing).'
      : shortlist
          .map((id) => {
            const p = getProductById(id);
            return p ? `${p.sku} (${getSelectedSwatch(p.id)})` : '';
          })
          .filter(Boolean)
          .join(' · ');

  const inquireHref = `/inquire?subject=${encodeURIComponent(`Private Viewing — ${location}`)}`;

  const handleSelectShowroom = (value: string) => {
    setLocation(value);
    setConfirmed(false);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setConfirmed(true);
  };

  return (
    <>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl md:pt-section pb-gutter-xl border-b border-light-outline-variant">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
            Private Appointments
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            Showrooms &amp; Viewing
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            Experience the Autumn / Winter ’26 collection in person. Select a
            location to review displayed capsules and attach your Saved Shortlist
            to a private viewing request.
          </p>
        </div>
      </section>

      {/* City-Grouped Showrooms: Mumbai */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section border-b border-light-outline-variant">
        <div className="flex items-baseline justify-between mb-gutter-xl">
          <h2 className="font-headline text-headline-lg text-light-on-surface">
            Mumbai
          </h2>
          <span className="font-mono text-mono-sm text-light-on-surface-variant">
            02 LOCATIONS
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-xl">
          {mumbaiShowrooms.map((showroom) => (
            <article
              key={showroom.id}
              className="flex flex-col gap-gutter-md border border-light-outline-variant bg-light-surface p-gutter-lg"
            >
              {showroom.image && (
                <div className="aspect-[16/10] w-full overflow-hidden bg-light-surface-container-low">
                  <SafeImage
                    src={showroom.image}
                    alt={showroom.alt || showroom.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <div className="flex items-baseline justify-between gap-gutter-md">
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {showroom.name}
                </h3>
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant shrink-0">
                  {showroom.badge}
                </span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {showroom.address}
              </p>
              <div className="grid grid-cols-2 gap-gutter-md border-t border-light-outline-variant pt-gutter-sm">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Hours
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    {showroom.hours}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Displayed
                  </span>
                  <span className="font-body text-body-md text-light-on-surface">
                    {showroom.displayed}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-gutter-md pt-gutter-xs mt-auto">
                <button
                  type="button"
                  onClick={() => handleSelectShowroom(showroom.selectValue)}
                  className="bg-light-primary text-light-on-primary px-gutter-md py-2.5 font-label text-label-md uppercase hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
                >
                  Request Viewing
                </button>
                <a
                  href={showroom.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary"
                >
                  Directions
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* International Showrooms + Private Viewing Form */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* International List (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Europe
              </span>
              <h2 className="font-headline text-headline-lg text-light-on-surface">
                International Salons
              </h2>
            </div>

            {internationalShowrooms.map((salon) => (
              <article
                key={salon.id}
                className="border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-sm"
              >
                <div className="flex items-baseline justify-between gap-gutter-md">
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {salon.name}
                  </h3>
                  <span className="font-mono text-mono-sm text-light-on-surface-variant shrink-0">
                    {salon.badge}
                  </span>
                </div>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {salon.address}
                </p>
                <div className="flex items-center gap-gutter-md pt-gutter-xs">
                  <button
                    type="button"
                    onClick={() => handleSelectShowroom(salon.selectValue)}
                    className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary cursor-pointer"
                  >
                    Select Salon
                  </button>
                  <a
                    href={salon.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface"
                  >
                    Directions
                  </a>
                </div>
              </article>
            ))}
          </div>

          {/* Private Viewing Form (7 cols) */}
          <div
            ref={formRef}
            className="lg:col-span-7 border border-light-outline-variant bg-light-surface-container-low p-gutter-xl flex flex-col gap-gutter-md"
          >
            <div className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                Private Viewing Request
              </span>
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Book a Showroom Appointment
              </h2>
            </div>

            {/* Attached Shortlist Preview */}
            <div className="border border-light-outline-variant bg-light-surface p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between gap-gutter-md">
                <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                  Attached Saved Shortlist
                </span>
                <a
                  href="/shortlist"
                  onClick={(e) => navigateToHref('/shortlist', e)}
                  className="font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary whitespace-nowrap"
                >
                  Edit Selection
                </a>
              </div>
              <div className="font-mono text-mono-sm text-light-on-surface">
                {attachedText}
              </div>
            </div>

            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md"
            >
              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="pv-location"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Showroom Location
                </label>
                <select
                  id="pv-location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
                >
                  <option value="Mumbai — Worli Sea Face">
                    Mumbai — Worli Sea Face
                  </option>
                  <option value="Mumbai — Kala Ghoda">Mumbai — Kala Ghoda</option>
                  <option value="Copenhagen — Bredgade">
                    Copenhagen — Bredgade
                  </option>
                  <option value="Paris — Le Marais">Paris — Le Marais</option>
                </select>
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="pv-date"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Preferred Date
                </label>
                <input
                  id="pv-date"
                  type="date"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="pv-name"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Full Name
                </label>
                <input
                  id="pv-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Meera Kapoor"
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-gutter-xs">
                <label
                  htmlFor="pv-contact"
                  className="font-label text-label-sm uppercase text-light-on-surface-variant"
                >
                  Phone or Email
                </label>
                <input
                  id="pv-contact"
                  type="text"
                  required
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="+91 98200 00000"
                  className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2 flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
                <button
                  type="submit"
                  className="flex-1 bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-lg uppercase hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
                >
                  Confirm Appointment Request
                </button>
                <a
                  href={inquireHref}
                  onClick={(e) => navigateToHref(inquireHref, e)}
                  className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface px-gutter-lg py-3 border border-light-primary hover:bg-light-surface-container transition-colors"
                >
                  <Mail
                    className="w-[18px] h-[18px]"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                  <span className="font-label text-label-lg uppercase">
                    Send Written Inquiry
                  </span>
                </a>
              </div>
            </form>

            {confirmed && (
              <div className="p-gutter-md bg-light-surface border border-light-primary">
                <p className="font-body text-body-md text-light-on-surface">
                  Private viewing request received. Our salon concierge will
                  confirm your time slot and have your shortlisted pieces steamed
                  and ready.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Private Appointment & Q1–Q3 Questions Block */}
      <EditorialFaqBlock
        id="showrooms-editorial-faq"
        eyebrow="Salon Concierge"
        heading="Private Appointment Questions"
        intro="Plan your visit to our Mumbai flagship salons, European appointment spaces, or email and phone styling consultation."
        items={SHOWROOMS_FAQS}
        surfaceVariant="subtle"
      />
    </>
  );
};
