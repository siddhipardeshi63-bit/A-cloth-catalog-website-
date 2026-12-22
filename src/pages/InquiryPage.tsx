import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Phone,
  Plus,
  Ruler,
  Scissors,
  ShoppingBag,
  X,
  type LucideIcon,
} from 'lucide-react';
import {
  BRAND_EMAIL,
  BRAND_PHONE,
  BRAND_PHONE_TEL,
  PRODUCTS,
  SHOWROOM_OPTIONS,
  SWATCH_CLASS_MAP,
  SwatchName,
  getProductById,
} from '../data/catalog';
import { useAtelier } from '../context/AtelierContext';
import { SafeImage } from '../components/SafeImage';
import { EditorialFaqBlock } from '../components/EditorialFaqBlock';
import { INQUIRY_FAQS } from '../data/pageFaqs';

type InquiryTypeId = 'pricing' | 'sizing' | 'swatches' | 'viewing';
type ContactMethod = 'Gmail / Email' | 'Telephone Call' | 'Either';

interface SubmittedRecord {
  refId: string;
  createdAt: string;
  inquiryTypeLabel: string;
  fullName: string;
  subject: string;
  salon: string;
  summaryText: string;
  mailtoHref: string;
}

const INQUIRY_TYPES: {
  id: InquiryTypeId;
  label: string;
  helper: string;
  icon: LucideIcon;
}[] = [
  {
    id: 'pricing',
    label: 'Pricing & Orders',
    helper: 'Availability, lead time & shipping',
    icon: ShoppingBag,
  },
  {
    id: 'sizing',
    label: 'Sizing & Fit',
    helper: 'Measurements & tailoring advice',
    icon: Ruler,
  },
  {
    id: 'swatches',
    label: 'Fabric & Swatches',
    helper: 'Finish samples & mill details',
    icon: Scissors,
  },
  {
    id: 'viewing',
    label: 'Private Viewing',
    helper: 'Book a salon fitting appointment',
    icon: Calendar,
  },
];

const SIZE_OPTIONS = ['XS / 34', 'S / 36', 'M / 38', 'L / 40', 'Custom / Unsure'];
const TIME_WINDOWS = ['Morning (11:00 – 13:30)', 'Afternoon (13:30 – 16:30)', 'Late Day (16:30 – 19:30)'];
const SWATCH_NAMES: SwatchName[] = ['Oat', 'Espresso', 'Slate', 'Olive', 'Noir'];
const HISTORY_STORAGE_KEY = 'maren_inquiry_history_v1';

const MESSAGE_MAX = 600;

function generateRefId(): string {
  const num = Math.floor(1000 + Math.random() * 9000);
  return `MRN-INQ-${num}`;
}

export const InquiryPage: React.FC = () => {
  const { route, shortlist, getSelectedSwatch, selectSwatch, toggleShortlist, navigateToHref } =
    useAtelier();

  const skuParam = route.params.get('sku') || '';
  const finishParam = route.params.get('finish') || '';
  const subjectParam = route.params.get('subject') || '';

  const matchedProduct = skuParam
    ? PRODUCTS.find((p) => p.sku.toLowerCase() === skuParam.toLowerCase())
    : undefined;

  const initialType: InquiryTypeId = subjectParam.toLowerCase().includes('viewing')
    ? 'viewing'
    : subjectParam.toLowerCase().includes('swatch')
      ? 'swatches'
      : 'pricing';

  const initialSelectedIds = useMemo(() => {
    const base = new Set<string>(shortlist);
    if (matchedProduct) base.add(matchedProduct.id);
    return Array.from(base);
  }, [shortlist, matchedProduct]);

  const [inquiryType, setInquiryType] = useState<InquiryTypeId>(initialType);
  const [selectedProductIds, setSelectedProductIds] = useState<string[]>(initialSelectedIds);
  const [productPickerOpen, setProductPickerOpen] = useState(false);

  const [preferredSize, setPreferredSize] = useState('M / 38');
  const [requestedSwatches, setRequestedSwatches] = useState<SwatchName[]>(
    finishParam && SWATCH_NAMES.includes(finishParam as SwatchName)
      ? [finishParam as SwatchName]
      : ['Oat', 'Espresso']
  );
  const [preferredDate, setPreferredDate] = useState('');
  const [timeWindow, setTimeWindow] = useState(TIME_WINDOWS[0]);
  const [contactMethod, setContactMethod] = useState<ContactMethod>('Gmail / Email');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [salon, setSalon] = useState(SHOWROOM_OPTIONS[0]);
  const [message, setMessage] = useState('');

  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | 'summary' | 'ref' | null>(null);
  const [activeReceipt, setActiveReceipt] = useState<SubmittedRecord | null>(null);
  const [history, setHistory] = useState<SubmittedRecord[]>(() => {
    try {
      const raw = window.localStorage.getItem(HISTORY_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (matchedProduct && finishParam && SWATCH_NAMES.includes(finishParam as SwatchName)) {
      selectSwatch(matchedProduct.id, finishParam as SwatchName);
    }
  }, [matchedProduct, finishParam, selectSwatch]);

  useEffect(() => {
    if (matchedProduct) {
      setSelectedProductIds((prev) =>
        prev.includes(matchedProduct.id) ? prev : [...prev, matchedProduct.id]
      );
      setActiveReceipt(null);
    }
  }, [matchedProduct]);

  useEffect(() => {
    try {
      window.localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(history.slice(0, 5)));
    } catch {
      // Ignore storage quota issues
    }
  }, [history]);

  const activeTypeObj = INQUIRY_TYPES.find((t) => t.id === inquiryType)!;

  const selectedGarments = selectedProductIds
    .map((id) => getProductById(id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const computedSubject = useMemo(() => {
    if (subjectParam && !matchedProduct) return subjectParam;
    if (selectedGarments.length === 1) {
      const g = selectedGarments[0];
      return `${activeTypeObj.label} — ${g.name} (${g.sku})`;
    }
    if (selectedGarments.length > 1) {
      return `${activeTypeObj.label} — ${selectedGarments.length} Pieces`;
    }
    return `${activeTypeObj.label} — AW ’26 Collection`;
  }, [subjectParam, matchedProduct, selectedGarments, activeTypeObj.label]);

  // Validation
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
  const phoneNeeded = contactMethod === 'Telephone Call';
  const phoneDigits = phone.replace(/\D/g, '');
  const phoneValid = phone.trim().length === 0 ? !phoneNeeded : phoneDigits.length >= 7;
  const nameValid = fullName.trim().length >= 2;
  const messageValid = message.trim().length >= 10;

  const requiredChecks = [nameValid, emailValid, phoneValid, messageValid];
  const completionPct = Math.round(
    (requiredChecks.filter(Boolean).length / requiredChecks.length) * 100
  );

  const summaryText = useMemo(() => {
    const garmentLines =
      selectedGarments.length > 0
        ? selectedGarments
            .map((g, i) => `${i + 1}. ${g.name} (${g.sku}) — ${getSelectedSwatch(g.id)}`)
            .join('\n')
        : 'None selected (general collection inquiry)';

    const extraDetails: string[] = [];
    if (inquiryType === 'sizing') extraDetails.push(`Preferred Size: ${preferredSize}`);
    if (inquiryType === 'swatches')
      extraDetails.push(`Requested Swatches: ${requestedSwatches.join(', ') || 'None'}`);
    if (inquiryType === 'viewing')
      extraDetails.push(
        `Preferred Date: ${preferredDate || 'Flexible'} · ${timeWindow}`
      );
    if (contactMethod === 'Telephone Call' && preferredDate) {
      extraDetails.push(`Call Window: ${preferredDate} · ${timeWindow}`);
    }

    return `MAREN ATELIER — CLIENT INQUIRY
Type: ${activeTypeObj.label}
Name: ${fullName || '—'}
Email: ${email || '—'}
Phone: ${phone || 'Not provided'}
Preferred Reply: ${contactMethod}
Preferred Salon: ${salon}
${extraDetails.length > 0 ? `${extraDetails.join('\n')}\n` : ''}Subject: ${computedSubject}

Pieces Selected:
${garmentLines}

Message:
${message || '—'}`;
  }, [
    activeTypeObj.label,
    computedSubject,
    contactMethod,
    email,
    fullName,
    getSelectedSwatch,
    inquiryType,
    message,
    phone,
    preferredDate,
    preferredSize,
    requestedSwatches,
    salon,
    selectedGarments,
    timeWindow,
  ]);

  const mailtoHref = `mailto:${BRAND_EMAIL}?subject=${encodeURIComponent(
    `Maren Atelier: ${computedSubject}`
  )}&body=${encodeURIComponent(summaryText)}`;

  const handleCopy = (
    value: string,
    field: 'email' | 'phone' | 'summary' | 'ref'
  ) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).catch(() => {});
    }
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2200);
  };

  const toggleProductSelection = (id: string) => {
    setSelectedProductIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleRequestedSwatch = (sw: SwatchName) => {
    setRequestedSwatches((prev) =>
      prev.includes(sw) ? prev.filter((s) => s !== sw) : [...prev, sw]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTouched({ name: true, email: true, phone: true, message: true });
    if (!nameValid || !emailValid || !phoneValid || !messageValid) return;

    const record: SubmittedRecord = {
      refId: generateRefId(),
      createdAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      inquiryTypeLabel: activeTypeObj.label,
      fullName: fullName.trim(),
      subject: computedSubject,
      salon,
      summaryText,
      mailtoHref,
    };

    setActiveReceipt(record);
    setHistory((prev) => [record, ...prev].slice(0, 5));
  };

  const handleNewInquiry = () => {
    setActiveReceipt(null);
    setMessage('');
    setTouched({});
  };

  return (
    <>
      {/* Page Header */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin pt-gutter-xl pb-gutter-xl border-b border-light-outline-variant">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-xs max-w-xl">
            <span className="font-mono text-mono-sm uppercase tracking-[0.14em] text-light-tertiary">
              Concierge Desk
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              Client Inquiry
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Customize your request below or reach our salon team directly by
              Gmail or telephone.
            </p>
          </div>

          <div className="flex flex-wrap gap-gutter-sm">
            <button
              type="button"
              onClick={() => handleCopy(BRAND_EMAIL, 'email')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 border border-light-outline-variant hover:border-light-primary bg-light-surface text-light-on-surface font-mono text-mono-sm cursor-pointer transition-colors"
            >
              {copiedField === 'email' ? (
                <Check className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Mail className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedField === 'email' ? 'Gmail Copied' : BRAND_EMAIL}</span>
            </button>
            <button
              type="button"
              onClick={() => handleCopy(BRAND_PHONE, 'phone')}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2.5 border border-light-outline-variant hover:border-light-primary bg-light-surface text-light-on-surface font-mono text-mono-sm cursor-pointer transition-colors"
            >
              {copiedField === 'phone' ? (
                <Check className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              ) : (
                <Phone className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
              )}
              <span>{copiedField === 'phone' ? 'Number Copied' : BRAND_PHONE}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Main Interactive Workspace */}
      <section className="max-w-7xl mx-auto px-gutter-lg md:px-page-margin py-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
          {/* Left: Live Form (8 cols) */}
          <div className="lg:col-span-8">
            {activeReceipt ? (
              <div className="border border-light-primary bg-light-surface p-gutter-xl flex flex-col gap-gutter-lg">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs">
                    <span className="inline-flex items-center gap-gutter-xs font-label text-label-sm uppercase text-light-on-surface-variant">
                      <CheckCircle2 className="w-4 h-4 text-light-primary" strokeWidth={1.5} aria-hidden="true" />
                      Inquiry Ready · {activeReceipt.createdAt}
                    </span>
                    <h2 className="font-headline text-headline-lg text-light-on-surface">
                      Thank you, {activeReceipt.fullName}.
                    </h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      Share this reference with our concierge at{' '}
                      <a
                        href={`mailto:${BRAND_EMAIL}`}
                        className="text-light-on-surface underline underline-offset-4"
                      >
                        {BRAND_EMAIL}
                      </a>{' '}
                      or{' '}
                      <a
                        href={`tel:${BRAND_PHONE_TEL}`}
                        className="text-light-on-surface underline underline-offset-4"
                      >
                        {BRAND_PHONE}
                      </a>
                      .
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy(activeReceipt.refId, 'ref')}
                    className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 border border-light-outline-variant hover:border-light-primary bg-light-surface-container-low font-mono text-mono-sm text-light-on-surface cursor-pointer shrink-0"
                  >
                    {copiedField === 'ref' ? (
                      <Check className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                    )}
                    <span>{copiedField === 'ref' ? 'Copied' : activeReceipt.refId}</span>
                  </button>
                </div>

                <pre className="font-mono text-mono-sm text-light-on-surface bg-light-surface-container-low p-gutter-md border border-light-outline-variant whitespace-pre-wrap max-h-80 overflow-y-auto">
                  {activeReceipt.summaryText}
                </pre>

                <div className="flex flex-wrap gap-gutter-sm">
                  <a
                    href={activeReceipt.mailtoHref}
                    className="inline-flex items-center justify-center gap-gutter-sm bg-light-primary text-light-on-primary px-gutter-lg py-3 font-label text-label-md uppercase hover:bg-light-secondary transition-colors"
                  >
                    <Mail className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
                    Send via Gmail / Email App
                  </a>
                  <button
                    type="button"
                    onClick={() => handleCopy(activeReceipt.summaryText, 'summary')}
                    className="inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface px-gutter-lg py-3 border border-light-primary hover:bg-light-surface-container transition-colors font-label text-label-md uppercase cursor-pointer"
                  >
                    {copiedField === 'summary' ? 'Summary Copied' : 'Copy Full Summary'}
                  </button>
                  <button
                    type="button"
                    onClick={handleNewInquiry}
                    className="inline-flex items-center justify-center px-gutter-md py-3 font-label text-label-md uppercase text-light-on-surface-variant hover:text-light-on-surface underline underline-offset-4 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                className="flex flex-col gap-gutter-xl"
              >
                {/* Step 01: Inquiry Type Selector */}
                <fieldset className="flex flex-col gap-gutter-md">
                  <legend className="flex items-baseline justify-between w-full border-b border-light-outline-variant pb-gutter-xs mb-gutter-xs">
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      01 · Purpose of Inquiry
                    </h2>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant">
                      Select one
                    </span>
                  </legend>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm">
                    {INQUIRY_TYPES.map((type) => {
                      const Icon = type.icon;
                      const isActive = inquiryType === type.id;
                      return (
                        <button
                          key={type.id}
                          type="button"
                          onClick={() => setInquiryType(type.id)}
                          aria-pressed={isActive}
                          className={`p-gutter-md border text-left flex flex-col gap-gutter-xs transition-colors cursor-pointer ${
                            isActive
                              ? 'border-light-primary bg-light-primary text-light-on-primary'
                              : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                          }`}
                        >
                          <Icon className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
                          <span className="font-headline text-title-lg leading-tight pt-1">
                            {type.label}
                          </span>
                          <span
                            className={`font-body text-body-md leading-snug ${
                              isActive
                                ? 'text-light-on-primary/80'
                                : 'text-light-on-surface-variant'
                            }`}
                          >
                            {type.helper}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Contextual Controls Based on Selected Inquiry Type */}
                  {inquiryType === 'sizing' && (
                    <div className="border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        Usual Garment Size
                      </span>
                      <div className="flex flex-wrap gap-gutter-xs">
                        {SIZE_OPTIONS.map((sz) => (
                          <button
                            key={sz}
                            type="button"
                            onClick={() => setPreferredSize(sz)}
                            aria-pressed={preferredSize === sz}
                            className={`px-gutter-md py-2 border font-mono text-mono-sm cursor-pointer transition-colors ${
                              preferredSize === sz
                                ? 'border-light-primary bg-light-primary text-light-on-primary'
                                : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                            }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {inquiryType === 'swatches' && (
                    <div className="border border-light-outline-variant bg-light-surface-container-low p-gutter-md flex flex-col gap-gutter-sm">
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        Select Finish Swatches to Inspect ({requestedSwatches.length})
                      </span>
                      <div className="flex flex-wrap gap-gutter-xs">
                        {SWATCH_NAMES.map((sw) => {
                          const active = requestedSwatches.includes(sw);
                          return (
                            <button
                              key={sw}
                              type="button"
                              onClick={() => toggleRequestedSwatch(sw)}
                              aria-pressed={active}
                              className={`inline-flex items-center gap-gutter-xs px-gutter-md py-2 border font-label text-label-sm uppercase cursor-pointer transition-colors ${
                                active
                                  ? 'border-light-primary bg-light-surface text-light-on-surface ring-1 ring-light-primary'
                                  : 'border-light-outline-variant bg-light-surface text-light-on-surface-variant hover:border-light-primary'
                              }`}
                            >
                              <span
                                className={`w-3.5 h-3.5 rounded-full border border-light-outline ${SWATCH_CLASS_MAP[sw]}`}
                                aria-hidden="true"
                              />
                              <span>{sw}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {inquiryType === 'viewing' && (
                    <div className="border border-light-outline-variant bg-light-surface-container-low p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                      <div className="flex flex-col gap-gutter-xs">
                        <label
                          htmlFor="inq-date"
                          className="font-label text-label-sm uppercase text-light-on-surface-variant"
                        >
                          Preferred Date
                        </label>
                        <input
                          id="inq-date"
                          type="date"
                          value={preferredDate}
                          onChange={(e) => setPreferredDate(e.target.value)}
                          className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none"
                        />
                      </div>
                      <div className="flex flex-col gap-gutter-xs">
                        <label
                          htmlFor="inq-time"
                          className="font-label text-label-sm uppercase text-light-on-surface-variant"
                        >
                          Preferred Window
                        </label>
                        <select
                          id="inq-time"
                          value={timeWindow}
                          onChange={(e) => setTimeWindow(e.target.value)}
                          className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
                        >
                          {TIME_WINDOWS.map((tw) => (
                            <option key={tw} value={tw}>
                              {tw}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  )}
                </fieldset>

                {/* Step 02: Interactive Piece Picker */}
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      02 · Select Pieces (Optional)
                    </h2>
                    <button
                      type="button"
                      onClick={() => setProductPickerOpen((prev) => !prev)}
                      className="inline-flex items-center gap-1 font-label text-label-sm uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" strokeWidth={1.5} aria-hidden="true" />
                      {productPickerOpen ? 'Hide Catalog Picker' : 'Add / Edit Pieces'}
                    </button>
                  </div>

                  {selectedGarments.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm">
                      {selectedGarments.map((g) => {
                        const activeSw = getSelectedSwatch(g.id);
                        return (
                          <div
                            key={g.id}
                            className="border border-light-outline-variant bg-light-surface p-gutter-sm flex items-center gap-gutter-md"
                          >
                            <SafeImage
                              src={g.frontImg}
                              alt={g.frontAlt}
                              className="w-12 h-16 object-cover bg-light-surface-container-low shrink-0"
                            />
                            <div className="flex-1 min-w-0 flex flex-col gap-1">
                              <span className="font-headline text-title-lg text-light-on-surface truncate leading-tight">
                                {g.name}
                              </span>
                              <div className="flex items-center gap-1.5">
                                {g.swatches.map((s) => (
                                  <button
                                    key={s.name}
                                    type="button"
                                    onClick={() => selectSwatch(g.id, s.name)}
                                    title={s.name}
                                    aria-label={`${g.name} in ${s.name}`}
                                    className={`w-3.5 h-3.5 rounded-full border border-light-outline cursor-pointer ${s.tokenClass} ${
                                      activeSw === s.name
                                        ? 'ring-1 ring-offset-1 ring-light-primary'
                                        : 'opacity-65 hover:opacity-100'
                                    }`}
                                  />
                                ))}
                                <span className="font-mono text-mono-sm text-light-on-surface-variant ml-1">
                                  {activeSw}
                                </span>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => toggleProductSelection(g.id)}
                              aria-label={`Remove ${g.name}`}
                              className="text-light-on-surface-variant hover:text-light-on-surface p-1 cursor-pointer"
                            >
                              <X className="w-4 h-4" strokeWidth={1.5} aria-hidden="true" />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      No pieces attached yet. Click “Add / Edit Pieces” to include specific garments in your inquiry.
                    </p>
                  )}

                  {productPickerOpen && (
                    <div className="border border-light-outline-variant bg-light-surface-container-low p-gutter-md grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-sm">
                      {PRODUCTS.map((p) => {
                        const checked = selectedProductIds.includes(p.id);
                        return (
                          <button
                            key={p.id}
                            type="button"
                            onClick={() => {
                              toggleProductSelection(p.id);
                              if (!checked && !shortlist.includes(p.id)) {
                                toggleShortlist(p.id);
                              }
                            }}
                            aria-pressed={checked}
                            className={`flex items-center gap-gutter-sm p-2 border text-left cursor-pointer transition-colors ${
                              checked
                                ? 'border-light-primary bg-light-surface'
                                : 'border-light-outline-variant bg-light-surface/60 hover:border-light-primary'
                            }`}
                          >
                            <SafeImage
                              src={p.frontImg}
                              alt={p.frontAlt}
                              className="w-10 h-14 object-cover shrink-0 bg-light-surface-container"
                            />
                            <div className="flex-1 min-w-0">
                              <div className="font-headline text-title-lg text-light-on-surface truncate leading-tight">
                                {p.name}
                              </div>
                              <div className="font-mono text-mono-sm text-light-on-surface-variant">
                                {p.sku}
                              </div>
                            </div>
                            <span
                              className={`w-5 h-5 border flex items-center justify-center shrink-0 ${
                                checked
                                  ? 'bg-light-primary border-light-primary text-light-on-primary'
                                  : 'border-light-outline'
                              }`}
                            >
                              {checked && <Check className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Step 03: Contact Details & Message */}
                <div className="flex flex-col gap-gutter-md">
                  <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
                    <h2 className="font-headline text-headline-md text-light-on-surface">
                      03 · Your Details
                    </h2>
                    <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                      {completionPct}% Ready
                    </span>
                  </div>

                  <div className="h-1 w-full bg-light-surface-container overflow-hidden">
                    <div
                      className="h-full bg-light-primary transition-all duration-300"
                      style={{ width: `${completionPct}%` }}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="inq-name"
                        className="font-label text-label-sm uppercase text-light-on-surface-variant"
                      >
                        Full Name *
                      </label>
                      <input
                        id="inq-name"
                        type="text"
                        required
                        value={fullName}
                        onBlur={() => setTouched((t) => ({ ...t, name: true }))}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Ananya Rao"
                        className={`w-full bg-light-surface border px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none ${
                          touched.name && !nameValid
                            ? 'border-red-700'
                            : 'border-light-outline-variant focus:border-light-primary'
                        }`}
                      />
                      {touched.name && !nameValid && (
                        <span className="font-body text-xs text-red-700">
                          Please enter your full name.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="inq-email"
                        className="font-label text-label-sm uppercase text-light-on-surface-variant"
                      >
                        Email Address *
                      </label>
                      <input
                        id="inq-email"
                        type="email"
                        required
                        value={email}
                        onBlur={() => setTouched((t) => ({ ...t, email: true }))}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@gmail.com"
                        className={`w-full bg-light-surface border px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none ${
                          touched.email && !emailValid
                            ? 'border-red-700'
                            : 'border-light-outline-variant focus:border-light-primary'
                        }`}
                      />
                      {touched.email && !emailValid && (
                        <span className="font-body text-xs text-red-700">
                          Please enter a valid email address.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="inq-phone"
                        className="font-label text-label-sm uppercase text-light-on-surface-variant"
                      >
                        Phone Number {phoneNeeded ? '*' : '(Optional)'}
                      </label>
                      <input
                        id="inq-phone"
                        type="tel"
                        required={phoneNeeded}
                        value={phone}
                        onBlur={() => setTouched((t) => ({ ...t, phone: true }))}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98200 00000"
                        className={`w-full bg-light-surface border px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none ${
                          touched.phone && !phoneValid
                            ? 'border-red-700'
                            : 'border-light-outline-variant focus:border-light-primary'
                        }`}
                      />
                      {touched.phone && !phoneValid && (
                        <span className="font-body text-xs text-red-700">
                          Please enter a valid phone number for a callback.
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label
                        htmlFor="inq-salon"
                        className="font-label text-label-sm uppercase text-light-on-surface-variant"
                      >
                        Preferred Salon
                      </label>
                      <select
                        id="inq-salon"
                        value={salon}
                        onChange={(e) => setSalon(e.target.value)}
                        className="w-full bg-light-surface border border-light-outline-variant px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:border-light-primary focus:outline-none cursor-pointer"
                      >
                        {SHOWROOM_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
                        Preferred Reply Method
                      </span>
                      <div className="grid grid-cols-3 gap-gutter-xs">
                        {(['Gmail / Email', 'Telephone Call', 'Either'] as ContactMethod[]).map(
                          (method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setContactMethod(method)}
                              aria-pressed={contactMethod === method}
                              className={`py-2.5 px-gutter-sm border font-label text-label-sm uppercase cursor-pointer transition-colors ${
                                contactMethod === method
                                  ? 'border-light-primary bg-light-primary text-light-on-primary'
                                  : 'border-light-outline-variant bg-light-surface text-light-on-surface hover:border-light-primary'
                              }`}
                            >
                              {method}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                      <div className="flex items-center justify-between">
                        <label
                          htmlFor="inq-message"
                          className="font-label text-label-sm uppercase text-light-on-surface-variant"
                        >
                          Your Message *
                        </label>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          {message.length}/{MESSAGE_MAX}
                        </span>
                      </div>
                      <textarea
                        id="inq-message"
                        rows={4}
                        maxLength={MESSAGE_MAX}
                        required
                        value={message}
                        onBlur={() => setTouched((t) => ({ ...t, message: true }))}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your sizing questions, preferred swatch finishes, delivery city, or viewing dates..."
                        className={`w-full bg-light-surface border px-gutter-md py-2.5 font-body text-body-md text-light-on-surface focus:outline-none ${
                          touched.message && !messageValid
                            ? 'border-red-700'
                            : 'border-light-outline-variant focus:border-light-primary'
                        }`}
                      />
                      {touched.message && !messageValid && (
                        <span className="font-body text-xs text-red-700">
                          Please include at least 10 characters so our stylist can help.
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-gutter-sm pt-gutter-xs">
                    <button
                      type="submit"
                      className="flex-1 bg-light-primary text-light-on-primary px-gutter-xl py-3.5 font-label text-label-lg uppercase hover:bg-light-secondary transition-colors duration-state-change cursor-pointer"
                    >
                      Submit Inquiry
                    </button>
                    <a
                      href={mailtoHref}
                      className="flex-1 inline-flex items-center justify-center gap-gutter-sm bg-light-surface text-light-on-surface px-gutter-xl py-3.5 border border-light-primary hover:bg-light-surface-container transition-colors"
                    >
                      <Mail className="w-[18px] h-[18px]" strokeWidth={1.5} aria-hidden="true" />
                      <span className="font-label text-label-lg uppercase">
                        Email Concierge Directly
                      </span>
                    </a>
                  </div>
                </div>
              </form>
            )}
          </div>

          {/* Right: Sticky Live Summary & Recent Submissions (4 cols) */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-gutter-lg">
            <div className="border border-light-outline-variant bg-light-surface-container-low p-gutter-lg flex flex-col gap-gutter-md">
              <div className="flex items-baseline justify-between border-b border-light-outline-variant pb-gutter-xs">
                <h2 className="font-headline text-title-lg text-light-on-surface">
                  Live Summary
                </h2>
                <span className="font-mono text-mono-sm text-light-on-surface-variant">
                  {selectedGarments.length} {selectedGarments.length === 1 ? 'PIECE' : 'PIECES'}
                </span>
              </div>

              <dl className="flex flex-col gap-gutter-sm font-body text-body-md">
                <div className="flex justify-between gap-gutter-sm">
                  <dt className="text-light-on-surface-variant">Topic</dt>
                  <dd className="text-light-on-surface font-medium text-right">
                    {activeTypeObj.label}
                  </dd>
                </div>
                <div className="flex justify-between gap-gutter-sm">
                  <dt className="text-light-on-surface-variant">Reply Via</dt>
                  <dd className="text-light-on-surface text-right">{contactMethod}</dd>
                </div>
                <div className="flex justify-between gap-gutter-sm">
                  <dt className="text-light-on-surface-variant">Salon</dt>
                  <dd className="text-light-on-surface text-right truncate max-w-[190px]">
                    {salon}
                  </dd>
                </div>
                {inquiryType === 'sizing' && (
                  <div className="flex justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">Size</dt>
                    <dd className="font-mono text-mono-sm text-light-on-surface">
                      {preferredSize}
                    </dd>
                  </div>
                )}
                {inquiryType === 'swatches' && (
                  <div className="flex justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">Swatches</dt>
                    <dd className="text-light-on-surface text-right">
                      {requestedSwatches.join(', ') || 'None'}
                    </dd>
                  </div>
                )}
                {inquiryType === 'viewing' && preferredDate && (
                  <div className="flex justify-between gap-gutter-sm">
                    <dt className="text-light-on-surface-variant">Date</dt>
                    <dd className="font-mono text-mono-sm text-light-on-surface">
                      {preferredDate}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="border-t border-light-outline-variant pt-gutter-sm flex flex-col gap-1 font-mono text-mono-sm text-light-on-surface-variant">
                <a
                  href={`mailto:${BRAND_EMAIL}`}
                  className="hover:text-light-on-surface underline underline-offset-4 break-all"
                >
                  {BRAND_EMAIL}
                </a>
                <a
                  href={`tel:${BRAND_PHONE_TEL}`}
                  className="hover:text-light-on-surface underline underline-offset-4"
                >
                  {BRAND_PHONE}
                </a>
                <span className="pt-1 font-body text-body-md text-light-on-surface-variant">
                  Tue – Sun, 11:00 – 19:30 IST
                </span>
              </div>
            </div>

            {history.length > 0 && (
              <div className="border border-light-outline-variant bg-light-surface p-gutter-lg flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between">
                  <h3 className="font-label text-label-sm uppercase text-light-on-surface-variant">
                    Recent Inquiries ({history.length})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setHistory([])}
                    className="font-label text-label-sm uppercase text-light-on-surface-variant hover:text-light-on-surface underline cursor-pointer"
                  >
                    Clear
                  </button>
                </div>
                <ul className="divide-y divide-light-outline-variant">
                  {history.map((rec) => (
                    <li key={rec.refId} className="py-2 flex flex-col gap-0.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-mono-sm text-light-on-surface">
                          {rec.refId}
                        </span>
                        <span className="font-mono text-mono-sm text-light-on-surface-variant">
                          {rec.createdAt}
                        </span>
                      </div>
                      <span className="font-body text-body-md text-light-on-surface-variant truncate">
                        {rec.subject}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <a
              href="/shortlist"
              onClick={(e) => navigateToHref('/shortlist', e)}
              className="font-label text-label-md uppercase text-light-on-surface underline underline-offset-4 hover:text-light-secondary w-fit"
            >
              Manage Saved Shortlist
            </a>
          </aside>
        </div>
      </section>

      <EditorialFaqBlock
        id="inquiry-editorial-faq"
        eyebrow="Concierge Guide"
        heading="Inquiry & Response Questions"
        intro="How to reach Maren Atelier by web form, Gmail, or telephone for sizing, swatches, and salon fittings."
        items={INQUIRY_FAQS}
        surfaceVariant="subtle"
      />
    </>
  );
};
