export interface EditorialFaqItem {
  code: 'Q1' | 'Q2' | 'Q3';
  question: string;
  answer: string;
  linkLabel: string;
  linkHref: string;
}

export const HOME_FAQS: EditorialFaqItem[] = [
  {
    code: 'Q1',
    question: 'What defines AW ’26?',
    answer:
      'Unlined Biella wool, Belgian flax linen, and 30-momme Como silk in five calm tones.',
    linkLabel: 'View Catalog',
    linkHref: '/catalog',
  },
  {
    code: 'Q2',
    question: 'How do capsules layer?',
    answer:
      'Relaxed double-faced coats fit cleanly over linen blazers and fine merino knitwear.',
    linkLabel: 'Read Lookbook',
    linkHref: '/lookbooks/architectural-weight',
  },
  {
    code: 'Q3',
    question: 'How do I inquire or visit?',
    answer:
      'Submit the online inquiry form or book Mumbai, Copenhagen, and Paris salons.',
    linkLabel: 'Open Inquiry Form',
    linkHref: '/inquire',
  },
];

export const CATALOG_FAQS: EditorialFaqItem[] = [
  {
    code: 'Q1',
    question: 'How can I filter the catalog by luxury fabric weight and weave?',
    answer:
      'Use the Fabric filter bar above to isolate pieces crafted in Virgin Wool, Belgian Linen, Merino, or Mulberry Silk. Each product specification sheet details mill origin, gsm or momme weight, and seam construction.',
    linkLabel: 'Explore the Materials & Craft Library',
    linkHref: '/materials',
  },
  {
    code: 'Q2',
    question: 'Are seasonal finishes like Raw Oat, Espresso, Slate, and Atelier Noir consistent across drops?',
    answer:
      'Yes. Maren Atelier dyes every AW ’26 silhouette against five house tonal swatches—Oat, Espresso, Slate, Olive, and Noir—so wool coats, linen blazers, and silk slip dresses pair seamlessly across capsules.',
    linkLabel: 'Explore all seasonal capsules',
    linkHref: '/collections',
  },
  {
    code: 'Q3',
    question: 'How do I check garment dimensions or save pieces for a stylist review?',
    answer:
      'Open any garment sheet to review XS–L chest, shoulder, and length measurements in centimetres. Bookmark items to your Saved Shortlist to attach sizing notes and share a direct link with our showroom team.',
    linkLabel: 'Open your Saved Shortlist',
    linkHref: '/shortlist',
  },
];

export const COLLECTIONS_FAQS: EditorialFaqItem[] = [
  {
    code: 'Q1',
    question: 'How are the four Autumn / Winter ’26 capsule drops structured?',
    answer:
      'The AW ’26 monograph is organized into four cohesive chapters: architectural Outerwear in Biella virgin wool, unlined Belgian Linen Tailoring, 30-momme Silk & Evening column pieces, and Fine Knitwear in extrafine merino.',
    linkLabel: 'Filter the complete garment catalog',
    linkHref: '/catalog',
  },
  {
    code: 'Q2',
    question: 'Which capsule works best for transitioning from studio daytime to evening events?',
    answer:
      'Combine pieces from Linen Tailoring with Silk & Evening. Pairing an Espresso Belgian Linen Blazer over the Atelier Noir Bias-Cut Mulberry Silk Slip moves smoothly from gallery openings to private salon dinners.',
    linkLabel: 'Read Chapter II: After Dusk Drape',
    linkHref: '/lookbooks/after-dusk-drape',
  },
  {
    code: 'Q3',
    question: 'Can I request multiple pieces from different capsules for a single viewing?',
    answer:
      'Yes. Save pieces across any capsule to your shortlist and select your preferred salon location so our concierge can prepare all sizes and dye finishes ahead of your private fitting.',
    linkLabel: 'View showroom locations & hours',
    linkHref: '/showrooms',
  },
];

export const MATERIALS_FAQS: EditorialFaqItem[] = [
  {
    code: 'Q1',
    question: 'Where does Maren Atelier source its virgin wool, flax linen, and mulberry silk?',
    answer:
      'Our 620 gsm double-faced virgin wool is woven in Biella, Italy, our 340 gsm flax linen is dew-retted and milled in Flanders, Belgium, our extrafine merino is spun from certified growers, and our 30-momme satin-back silk comes from Como, Italy.',
    linkLabel: 'Read our textile lookbook journal',
    linkHref: '/lookbooks/architectural-weight',
  },
  {
    code: 'Q2',
    question: 'Why does fabric weight like 620 gsm wool or 30-momme silk matter for longevity?',
    answer:
      'Higher density natural weaves hold architectural tailoring lines without fusing, resist creasing during travel, and drape softly with age. Unlined double-faced coats also stay lighter and more breathable than synthetically lined alternatives.',
    linkLabel: 'Inspect garments in All Catalog',
    linkHref: '/catalog',
  },
  {
    code: 'Q3',
    question: 'How should I care for unlined wool coats, Belgian linen, and bias-cut silk?',
    answer:
      'Use mild hydrocarbon or green dry cleaning for virgin wool and Como mulberry silk, steam lightly on the reverse, air linen blazers between wears, and fold merino knitwear flat to preserve shoulder geometry.',
    linkLabel: 'View care notes on the wool coat sheet',
    linkHref: '/product/double-faced-wool-coat',
  },
];

export const SHOWROOMS_FAQS: EditorialFaqItem[] = [
  {
    code: 'Q1',
    question: 'Which Maren Atelier capsules are displayed at Worli Sea Face and Kala Ghoda?',
    answer:
      'Our flagship Worli Sea Face salon displays Outerwear, Tailoring, and Evening silhouettes, while the Kala Ghoda Atelier & Archive houses the full AW ’26 collection alongside our tactile Materials Library and dye swatches.',
    linkLabel: 'Preview the Materials Library',
    linkHref: '/materials',
  },
  {
    code: 'Q2',
    question: 'How do I prepare my Saved Shortlist before booking a private viewing?',
    answer:
      'Bookmark your favourite garments from the catalog, select preferred finishes such as Oat, Espresso, or Atelier Noir, and add sizing notes. Your shortlist attaches automatically when you submit the appointment form above.',
    linkLabel: 'Review or edit your Saved Shortlist',
    linkHref: '/shortlist',
  },
  {
    code: 'Q3',
    question: 'Are Copenhagen, Paris, and email or phone consultations available by appointment?',
    answer:
      'Yes. Both our Bredgade salon in Copenhagen and Le Marais salon in Paris operate strictly by appointment, and international clients can submit the online inquiry form or email our concierge directly.',
    linkLabel: 'Open the Client Inquiry Form',
    linkHref: '/inquire',
  },
];

export const INQUIRY_FAQS: EditorialFaqItem[] = [
  {
    code: 'Q1',
    question: 'How quickly does the Maren Atelier concierge reply to inquiries?',
    answer:
      'Our team responds to all online inquiries, Gmail messages, and phone requests within one business day with fabric availability, sizing guidance, and pricing details.',
    linkLabel: 'Browse All Catalog',
    linkHref: '/catalog',
  },
  {
    code: 'Q2',
    question: 'Will my Saved Shortlist be included with my inquiry?',
    answer:
      'Yes. Any garments you bookmark in your Saved Shortlist attach automatically to the inquiry form so you never have to re-type SKUs or finishes.',
    linkLabel: 'Review Saved Shortlist',
    linkHref: '/shortlist',
  },
  {
    code: 'Q3',
    question: 'Can I book an in-person fitting through the same inquiry form?',
    answer:
      'Yes. Choose your preferred salon—Mumbai (Worli Sea Face or Kala Ghoda), Copenhagen, or Paris—or visit our Showrooms page to pick a preferred date.',
    linkLabel: 'Explore Showrooms',
    linkHref: '/showrooms',
  },
];
