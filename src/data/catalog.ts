export type SwatchName = 'Oat' | 'Espresso' | 'Slate' | 'Olive' | 'Noir';
export type CollectionKey = 'Outerwear' | 'Tailoring' | 'Knitwear' | 'Evening';
export type FabricKey = 'Virgin Wool' | 'Belgian Linen' | 'Merino' | 'Mulberry Silk';
export type OccasionKey = 'Everyday' | 'Atelier' | 'Evening';
export type CollectionSlug = 'aw26' | 'tailoring' | 'evening' | 'knitwear';
export type StorySlug = 'architectural-weight' | 'after-dusk-drape';

export interface Swatch {
  name: SwatchName;
  tokenClass: string;
}

export interface Product {
  id: string;
  sku: string;
  slug: string;
  name: string;
  collection: CollectionKey;
  fabric: FabricKey;
  occasion: OccasionKey;
  layout: 'portrait' | 'wide';
  frontImg: string;
  altImg: string;
  frontAlt: string;
  altViewAlt: string;
  gallery: string[];
  swatches: Swatch[];
  description: string;
  fabricSpecs: string;
  careNotes: string;
  pairedWith: string[];
}

export interface CollectionInfo {
  slug: CollectionSlug;
  name: string;
  season: string;
  count: number;
  filterKey: CollectionKey;
  image: string;
  alt: string;
  note: string;
  palette: { name: SwatchName; cls: string }[];
}

export interface MaterialItem {
  id: string;
  name: string;
  meta: string;
  fabricParam: FabricKey;
  image: string;
  alt: string;
  description: string;
  care: string;
  ctaLabel: string;
  shortLabel: string;
  shortMeta: string;
}

export interface DyeDirectoryItem {
  name: string;
  swatchClass: string;
  description: string;
}

export interface ShowroomItem {
  id: string;
  city: string;
  name: string;
  selectValue: string;
  badge: string;
  address: string;
  hours?: string;
  displayed?: string;
  summary?: string;
  image?: string;
  alt?: string;
  directionsUrl: string;
  isInternational?: boolean;
}

export interface StoryFaqItem {
  code: 'Q1' | 'Q2' | 'Q3';
  question: string;
  answer: string;
  linkLabel?: string;
  linkHref?: string;
}

export interface EditorialStory {
  slug: StorySlug;
  chapterLabel: string;
  title: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  publishedDate: string;
  readTime: string;
  image: string;
  alt: string;
  summary: string;
  bodyParagraphs: string[];
  featured: { id: string; finish: SwatchName }[];
  faqs: StoryFaqItem[];
}

export const SWATCH_CLASS_MAP: Record<SwatchName, string> = {
  Oat: 'bg-swatch-oat',
  Espresso: 'bg-swatch-espresso',
  Slate: 'bg-swatch-slate',
  Olive: 'bg-swatch-olive',
  Noir: 'bg-swatch-noir',
};

export const HERO_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrCjCu2VqeMJ0Qb5fIczkzXTrV0BoVs8GWrfaqz7MRR2dWCy3zBCY0zxqJLmsbHLAfpolc5LR2uMF-30h7SK4cgrAz8goVn46XGtkSIzZTFS09ec-dZrcwjCxWSV5Bw-nrRU8K_P0EEJphTa4EKyMwh4BOdSmoJbRb6aCdid6ibkjnOc6A_1o8dQiXYl0cMtrota3O_J8x0q04mpBduX6b-zHIHnqbLYWrz7mrny_J-JDuMh3v1Dnhd5AlkczQ';

export const LOOKBOOK_WIDE_OUTERWEAR =
  'https://lh3.googleusercontent.com/aida/ALJJyrDpTUzhBi03z33ehqPc4X53ynrG3XzRtGG8dyD4Ppif_4N1igM1An6ZFyJ_8Y4qw4udIBT1_5s1mr5ic79KvRIjJVW7GBSkyk5DG4aLaRS8G6v0xfk89gkQBjpS3uDi9Ukdgq-Op79Wv0aYM-B1npmxIT6AntxArEur1nUrKUSNsKquZCXv61rADBWknc940b2uyVsg0nlZegxzFOl5-g50aca7YBmhRrOrvs0ri83s4-QYlQIOWfPTjQliqcO_MbE';

export const LOOKBOOK_WIDE_EVENING =
  'https://lh3.googleusercontent.com/aida/ALJJyrCTfCSxEqlK_aPPVuobquYw5p6l40fYeC2Z6awk-r2oY2XfnmrZEOhN36otZMGF0gM6BJf1Bdd3axtWh_4N8gcev3XaHW6EqkhVTZjv3-j7xcVQCb0uQ56H51x1wVDI12V9lP7NOrI0R-YyAcoJwu6PnNLKDRYDXw0UHCbdRSXjx5wtEb3oMFD3RcOrjXdSD60gRAD6fiVTyvL8mh-arU6fNCHVTJvivq_vxE43ffthPmKlfCSxsCcFPSbXCqwyyw';

export const PRODUCTS: Product[] = [
  {
    id: 'mrn-001',
    sku: 'MRN-AW26-001',
    slug: 'double-faced-wool-coat',
    name: 'Double-Faced Wool Coat',
    collection: 'Outerwear',
    fabric: 'Virgin Wool',
    occasion: 'Atelier',
    layout: 'portrait',
    frontImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrBiF-FIiTmDOeAG-elzAISx446mvjxEClzbygnyXYdaP_gfAkFkzWzOooKvbuKbtNhjODlRGp4HKJe9uDta-k-30aHLPPSz-ELCLjeUMAWLzZsv2eBDBizsiO2wyF1rbKxIpWjndXCz7SS3uStOaflvVnyGtcxiFdb3zhzWTZijcNWH1KujOG_h9IzAQCFR0r6__7w__7c1ShrscauhwRnaUF4MNdgOaXLRj0ABiCZpl6w2LySLNbbaTmkmDg',
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrCzg3ptbZV-wkCoX1x-UjGHVDGqoK4jvBcwCGcM_bsNx36bZoeyllaBQd82Ctnl3lVnyIuB9u_06BLgaE6jHKKByFdMzdZR0NeaVFocKd-rlTnC0TANxHjo_sjvb6gHNtiC0aReJaNaMpbQNXIROFkv6MkmCQc4TY0tMhRItKRaRIWVsbR7leECCH0CiRMIhW3HHxpmv0WLCt8Eg7F1mZSjggFa-znDm-yWnkO5WDAUOSIliVYSnFSjdn4',
    frontAlt:
      'Double-Faced Wool Coat in raw oat Biella virgin wool, front editorial view by Maren Atelier',
    altViewAlt:
      'Double-Faced Wool Coat in raw oat showing hand-finished drape and dropped shoulder detail',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrBiF-FIiTmDOeAG-elzAISx446mvjxEClzbygnyXYdaP_gfAkFkzWzOooKvbuKbtNhjODlRGp4HKJe9uDta-k-30aHLPPSz-ELCLjeUMAWLzZsv2eBDBizsiO2wyF1rbKxIpWjndXCz7SS3uStOaflvVnyGtcxiFdb3zhzWTZijcNWH1KujOG_h9IzAQCFR0r6__7w__7c1ShrscauhwRnaUF4MNdgOaXLRj0ABiCZpl6w2LySLNbbaTmkmDg',
      'https://lh3.googleusercontent.com/aida/ALJJyrCzg3ptbZV-wkCoX1x-UjGHVDGqoK4jvBcwCGcM_bsNx36bZoeyllaBQd82Ctnl3lVnyIuB9u_06BLgaE6jHKKByFdMzdZR0NeaVFocKd-rlTnC0TANxHjo_sjvb6gHNtiC0aReJaNaMpbQNXIROFkv6MkmCQc4TY0tMhRItKRaRIWVsbR7leECCH0CiRMIhW3HHxpmv0WLCt8Eg7F1mZSjggFa-znDm-yWnkO5WDAUOSIliVYSnFSjdn4',
      LOOKBOOK_WIDE_OUTERWEAR,
    ],
    swatches: [
      { name: 'Oat', tokenClass: 'bg-swatch-oat' },
      { name: 'Espresso', tokenClass: 'bg-swatch-espresso' },
      { name: 'Noir', tokenClass: 'bg-swatch-noir' },
    ],
    description:
      'Hand-finished unlined overcoat cut from Italian double-faced virgin wool with architectural dropped shoulders and horn buttons.',
    fabricSpecs: '100% Virgin Wool (620 gsm) · Woven in Biella, Italy',
    careNotes: 'Dry clean only with mild hydrocarbon solvent. Steam lightly on reverse.',
    pairedWith: ['mrn-002', 'mrn-006', 'mrn-003'],
  },
  {
    id: 'mrn-002',
    sku: 'MRN-AW26-014',
    slug: 'unlined-belgian-linen-blazer',
    name: 'Unlined Belgian Linen Blazer',
    collection: 'Tailoring',
    fabric: 'Belgian Linen',
    occasion: 'Atelier',
    layout: 'portrait',
    frontImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrBP6KYR20hMQy9icN_hUa2jATgMNgfjWv9UQeU8CwHTcli4uVSsWfmHs72yvKMsT5AA2mLxQOjUDjdvYAgWpn7Mu6c-W_bePJ4bt5Od95_fiZWdzSVuyXppo7mhU1guojS4nG-XudU5OzzaKNFK6MyRicp9ydq7YCXMRatg3AqOPkQVSX4LlDRJH2O3Uwn5SOIAIbYkhEWIuqAEICVOXxSpVO-Zwh2bmshr2eS1yfov9o6tGBWbClHKZYDwoYQ',
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrDfV0zQbTB35pu46nmZRTdLJxOpzk0fNiWhyUWUh1lR2_x2aHgVGr5HYErtLCnmxJlp0dKW8dh1nP1WJrnoj4qzYLkQKOw6DIvJcw4hevYVxcaOSIUbN8kdJT2fV--VnpvEbGYhDsT13TfIdyoLsr2lJgSV9bxt41zSfsannRXTaxgYkI_XHS-L4emiWz5PA_i4r16J0MnLBTf1mM4HagLBI5AicLLaUJcYcg95V65v6v0o_uKl3y2mh77HIw',
    frontAlt:
      'Unlined Belgian Linen Blazer in espresso flax tailoring, front studio portrait by Maren Atelier',
    altViewAlt:
      'Unlined Belgian Linen Blazer alternate angle highlighting natural shoulders and corozo buttons',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrBP6KYR20hMQy9icN_hUa2jATgMNgfjWv9UQeU8CwHTcli4uVSsWfmHs72yvKMsT5AA2mLxQOjUDjdvYAgWpn7Mu6c-W_bePJ4bt5Od95_fiZWdzSVuyXppo7mhU1guojS4nG-XudU5OzzaKNFK6MyRicp9ydq7YCXMRatg3AqOPkQVSX4LlDRJH2O3Uwn5SOIAIbYkhEWIuqAEICVOXxSpVO-Zwh2bmshr2eS1yfov9o6tGBWbClHKZYDwoYQ',
      'https://lh3.googleusercontent.com/aida/ALJJyrDfV0zQbTB35pu46nmZRTdLJxOpzk0fNiWhyUWUh1lR2_x2aHgVGr5HYErtLCnmxJlp0dKW8dh1nP1WJrnoj4qzYLkQKOw6DIvJcw4hevYVxcaOSIUbN8kdJT2fV--VnpvEbGYhDsT13TfIdyoLsr2lJgSV9bxt41zSfsannRXTaxgYkI_XHS-L4emiWz5PA_i4r16J0MnLBTf1mM4HagLBI5AicLLaUJcYcg95V65v6v0o_uKl3y2mh77HIw',
    ],
    swatches: [
      { name: 'Espresso', tokenClass: 'bg-swatch-espresso' },
      { name: 'Oat', tokenClass: 'bg-swatch-oat' },
      { name: 'Slate', tokenClass: 'bg-swatch-slate' },
    ],
    description:
      'Single-breasted architectural blazer tailored from heavyweight washed Belgian flax with corozo buttons.',
    fabricSpecs: '100% Belgian Flax Linen (340 gsm) · Corozo buttons',
    careNotes: 'Steam lightly on reverse while damp; hang on wide cedar hanger.',
    pairedWith: ['mrn-006', 'mrn-001', 'mrn-003'],
  },
  {
    id: 'mrn-003',
    sku: 'MRN-AW26-022',
    slug: 'ribbed-merino-turtleneck',
    name: 'Ribbed Merino Turtleneck',
    collection: 'Knitwear',
    fabric: 'Merino',
    occasion: 'Everyday',
    layout: 'portrait',
    frontImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrBI9xQG0XttUNP2fJ6lF8s5GmhGbhPxs91WYqP71DzLjwlcbMWLw7HfBY2Lo-iytE2rT1MmeUs0vavWE2hBQ-QyLKcJe8fakp6P_t1KKBR1u8I1PLjilKV-KrvlEl7kU94S5H3lYnNl2kIiTq8MkRk04U-BA_aEAKArhXwqmy79nglWZESVKfx4FC63AUgdnqsSy43zkF4WsJliMcRaEuTRj3SfW0XMedWeFqipYtVSgb_gU3BE6oo8vRI2',
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrDj6oCeUKNtH8-YR_UJbfL8XevJoIHPdK0sgE9UEdxwjRVlTlsx4VPXD9dFKhw1AO4YPlri6bXzbIcHEJS8ks_Qsai2etUOkYiQdV6musJMuw1Tyqdfm_R6RHDG-ckMT3MVT5e-2Mk0BxLClRJRPNgRN2NF454m8yJK6Sf8MThO5wApXQ5TZVexiNTSwP9VM5edVzymwSSdDn3NfW5X0mKlZyLNML9VSXdKF5H3jrkUC5paDOyNhrWvCA',
    frontAlt:
      'Ribbed Merino Turtleneck in moss olive 5-gauge extrafine wool knit, front lookbook shot',
    altViewAlt:
      'Ribbed Merino Turtleneck alternate view showing dense fisherman-rib collar and cuff texture',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrBI9xQG0XttUNP2fJ6lF8s5GmhGbhPxs91WYqP71DzLjwlcbMWLw7HfBY2Lo-iytE2rT1MmeUs0vavWE2hBQ-QyLKcJe8fakp6P_t1KKBR1u8I1PLjilKV-KrvlEl7kU94S5H3lYnNl2kIiTq8MkRk04U-BA_aEAKArhXwqmy79nglWZESVKfx4FC63AUgdnqsSy43zkF4WsJliMcRaEuTRj3SfW0XMedWeFqipYtVSgb_gU3BE6oo8vRI2',
      'https://lh3.googleusercontent.com/aida/ALJJyrDj6oCeUKNtH8-YR_UJbfL8XevJoIHPdK0sgE9UEdxwjRVlTlsx4VPXD9dFKhw1AO4YPlri6bXzbIcHEJS8ks_Qsai2etUOkYiQdV6musJMuw1Tyqdfm_R6RHDG-ckMT3MVT5e-2Mk0BxLClRJRPNgRN2NF454m8yJK6Sf8MThO5wApXQ5TZVexiNTSwP9VM5edVzymwSSdDn3NfW5X0mKlZyLNML9VSXdKF5H3jrkUC5paDOyNhrWvCA',
    ],
    swatches: [
      { name: 'Olive', tokenClass: 'bg-swatch-olive' },
      { name: 'Oat', tokenClass: 'bg-swatch-oat' },
      { name: 'Noir', tokenClass: 'bg-swatch-noir' },
    ],
    description:
      'Sculptural 5-gauge fisherman-rib turtleneck knitted from superfine extrafine merino.',
    fabricSpecs: '100% Extrafine Merino Wool (19.5 micron) · 5-gauge knit',
    careNotes: 'Hand wash cold; reshape and dry flat on a cotton towel.',
    pairedWith: ['mrn-006', 'mrn-001', 'mrn-002'],
  },
  {
    id: 'mrn-004',
    sku: 'MRN-AW26-L01',
    slug: 'cashmere-espresso-study',
    name: 'Look 04 — Cashmere & Espresso Study',
    collection: 'Outerwear',
    fabric: 'Virgin Wool',
    occasion: 'Atelier',
    layout: 'wide',
    frontImg: LOOKBOOK_WIDE_OUTERWEAR,
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrCzg3ptbZV-wkCoX1x-UjGHVDGqoK4jvBcwCGcM_bsNx36bZoeyllaBQd82Ctnl3lVnyIuB9u_06BLgaE6jHKKByFdMzdZR0NeaVFocKd-rlTnC0TANxHjo_sjvb6gHNtiC0aReJaNaMpbQNXIROFkv6MkmCQc4TY0tMhRItKRaRIWVsbR7leECCH0CiRMIhW3HHxpmv0WLCt8Eg7F1mZSjggFa-znDm-yWnkO5WDAUOSIliVYSnFSjdn4',
    frontAlt:
      'Two models wearing Maren Atelier raw oat virgin wool coat and espresso Belgian linen tailoring in sunlit studio',
    altViewAlt:
      'Detail view of Look 04 brushed virgin wool overcoat lapel and tonal layering',
    gallery: [
      LOOKBOOK_WIDE_OUTERWEAR,
      'https://lh3.googleusercontent.com/aida/ALJJyrBiF-FIiTmDOeAG-elzAISx446mvjxEClzbygnyXYdaP_gfAkFkzWzOooKvbuKbtNhjODlRGp4HKJe9uDta-k-30aHLPPSz-ELCLjeUMAWLzZsv2eBDBizsiO2wyF1rbKxIpWjndXCz7SS3uStOaflvVnyGtcxiFdb3zhzWTZijcNWH1KujOG_h9IzAQCFR0r6__7w__7c1ShrscauhwRnaUF4MNdgOaXLRj0ABiCZpl6w2LySLNbbaTmkmDg',
    ],
    swatches: [
      { name: 'Oat', tokenClass: 'bg-swatch-oat' },
      { name: 'Espresso', tokenClass: 'bg-swatch-espresso' },
    ],
    description:
      'Two-piece tonal study pairing brushed wool overcoat with espresso tailored suiting.',
    fabricSpecs: 'Virgin Wool & Cashmere Blend · Bemberg cupro lining',
    careNotes: 'Specialist dry clean only.',
    pairedWith: ['mrn-001', 'mrn-002', 'mrn-006'],
  },
  {
    id: 'mrn-005',
    sku: 'MRN-AW26-031',
    slug: 'bias-cut-mulberry-silk-slip',
    name: 'Bias-Cut Mulberry Silk Slip',
    collection: 'Evening',
    fabric: 'Mulberry Silk',
    occasion: 'Evening',
    layout: 'portrait',
    frontImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrBkBIS407hzsaAcprParno8YR-kCdoeK5gQ5UoWLMKdRfi9G5eYC5KtU6Y4iKh9R-gsLxd7c4CK8quF9Gwkp0_y5sWenRf5AL0KuChIBVhtS98S6rO6SPjA4gDWQ-pnmes2c8zCqrviOdSE6XHLr8s0TOqjzRzewdkH8IfGu32BB6_XP_Xrg-FiiBoxONYa42zmG7HZtzvjD5c0NwcDVEJg-sybYEvtstAgJ1kYnEPz8_DhaYDEDk7Rpvlz3w',
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrAm5bYTRnVkzNOxZ3XISgC_dOpsl4y6-BFisSyq1zlabqv7XyAYJgXEP2l-mm5z8mNqYRIaWYAhseahUMqb-xftd96QwzQlRqqHRtZnWXV9TpEzHDGRZrcv6dABBAD5yokT2hfLVbKK6xvblW2nGKhAS_x4WLC65WLDcjf6PAtp9g0tcbxFRwyt5ZLWdEmqxkJOaO1m9-KrbRD3MaRHZcD4-n1YiRif29BZTiutPEYl4xiw8a_8G2ySijM',
    frontAlt:
      'Bias-Cut Mulberry Silk Slip dress in Atelier Noir 30-momme Como silk, full portrait view',
    altViewAlt:
      'Bias-Cut Mulberry Silk Slip alternate view illustrating fluid 45-degree bias drape and matte sheen',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrBkBIS407hzsaAcprParno8YR-kCdoeK5gQ5UoWLMKdRfi9G5eYC5KtU6Y4iKh9R-gsLxd7c4CK8quF9Gwkp0_y5sWenRf5AL0KuChIBVhtS98S6rO6SPjA4gDWQ-pnmes2c8zCqrviOdSE6XHLr8s0TOqjzRzewdkH8IfGu32BB6_XP_Xrg-FiiBoxONYa42zmG7HZtzvjD5c0NwcDVEJg-sybYEvtstAgJ1kYnEPz8_DhaYDEDk7Rpvlz3w',
      'https://lh3.googleusercontent.com/aida/ALJJyrAm5bYTRnVkzNOxZ3XISgC_dOpsl4y6-BFisSyq1zlabqv7XyAYJgXEP2l-mm5z8mNqYRIaWYAhseahUMqb-xftd96QwzQlRqqHRtZnWXV9TpEzHDGRZrcv6dABBAD5yokT2hfLVbKK6xvblW2nGKhAS_x4WLC65WLDcjf6PAtp9g0tcbxFRwyt5ZLWdEmqxkJOaO1m9-KrbRD3MaRHZcD4-n1YiRif29BZTiutPEYl4xiw8a_8G2ySijM',
      LOOKBOOK_WIDE_EVENING,
    ],
    swatches: [
      { name: 'Noir', tokenClass: 'bg-swatch-noir' },
      { name: 'Oat', tokenClass: 'bg-swatch-oat' },
      { name: 'Slate', tokenClass: 'bg-swatch-slate' },
    ],
    description:
      'Fluid ankle-length column dress cut on the true 45-degree bias with French seams.',
    fabricSpecs: '100% 30-Momme Mulberry Silk · Woven in Como, Italy',
    careNotes: 'Green dry clean recommended. Never wring or tumble dry.',
    pairedWith: ['mrn-001', 'mrn-002', 'mrn-006'],
  },
  {
    id: 'mrn-006',
    sku: 'MRN-AW26-019',
    slug: 'pleated-wool-silk-trouser',
    name: 'Pleated Wool-Silk Trouser',
    collection: 'Tailoring',
    fabric: 'Virgin Wool',
    occasion: 'Everyday',
    layout: 'portrait',
    frontImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrBFj9d9t_9_HI3rIOY3y7GXSPdVoJ5YuR1-cav_fZnb4avq6IyabPsAQsEChljvhpbJztl0Ri3TGxLpq3UkN5iI1Sjnz3hOSiHXmYyIz5xiw7EoVHNNYAfaSKNBmAZfx14ThX-3iHvSLphdQ0AtpTi0NVYZxkFMzU6HAj5qEx0SXNjMXOP8F8PsS5veJb5E1Nm8Xsv56lNI_gPHba47Y2Kx1HR83OtwGHMtOw7lYbkKd_CIH_XMNS4m4PxiaSCppg',
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrBwQUOt4ZQ8njIYnKziQm7rWxLHdLHCZrznlAMfsohjfOaTp8vfgQHCFZjuUJCLKumnvWwCGIbzsteKS2WgM8KaP9INSeRokoG4zfMT1CoN6M19Xu39OR63vS62GZq2Z7y49flOn-8zeTKlfYNJNhRFprE8r6odL0qg_V-NCvwarKxi18ukHOHYKeUZuKkiQw7wpxc9e31xynzKX_JY6c4eLBYp9HO4ddt0L6FpT08kwdQ_dp--KLQ0re8qKA',
    frontAlt:
      'Pleated Wool-Silk Trouser in mineral slate with wide leg and double front pleats by Maren Atelier',
    altViewAlt:
      'Pleated Wool-Silk Trouser alternate view displaying tailored waist tab and crisp center crease',
    gallery: [
      'https://lh3.googleusercontent.com/aida/ALJJyrBFj9d9t_9_HI3rIOY3y7GXSPdVoJ5YuR1-cav_fZnb4avq6IyabPsAQsEChljvhpbJztl0Ri3TGxLpq3UkN5iI1Sjnz3hOSiHXmYyIz5xiw7EoVHNNYAfaSKNBmAZfx14ThX-3iHvSLphdQ0AtpTi0NVYZxkFMzU6HAj5qEx0SXNjMXOP8F8PsS5veJb5E1Nm8Xsv56lNI_gPHba47Y2Kx1HR83OtwGHMtOw7lYbkKd_CIH_XMNS4m4PxiaSCppg',
      'https://lh3.googleusercontent.com/aida/ALJJyrBwQUOt4ZQ8njIYnKziQm7rWxLHdLHCZrznlAMfsohjfOaTp8vfgQHCFZjuUJCLKumnvWwCGIbzsteKS2WgM8KaP9INSeRokoG4zfMT1CoN6M19Xu39OR63vS62GZq2Z7y49flOn-8zeTKlfYNJNhRFprE8r6odL0qg_V-NCvwarKxi18ukHOHYKeUZuKkiQw7wpxc9e31xynzKX_JY6c4eLBYp9HO4ddt0L6FpT08kwdQ_dp--KLQ0re8qKA',
    ],
    swatches: [
      { name: 'Slate', tokenClass: 'bg-swatch-slate' },
      { name: 'Noir', tokenClass: 'bg-swatch-noir' },
      { name: 'Espresso', tokenClass: 'bg-swatch-espresso' },
    ],
    description:
      'High-waisted wide-leg trouser with deep double front pleats and horn waist tab.',
    fabricSpecs: '78% Virgin Wool, 22% Mulberry Silk (290 gsm)',
    careNotes: 'Dry clean only; press along center crease with damp cloth.',
    pairedWith: ['mrn-002', 'mrn-003', 'mrn-001'],
  },
  {
    id: 'mrn-007',
    sku: 'MRN-AW26-L02',
    slug: 'evening-silk-linen-look',
    name: 'Look 07 — Evening Silk & Linen',
    collection: 'Evening',
    fabric: 'Mulberry Silk',
    occasion: 'Evening',
    layout: 'wide',
    frontImg: LOOKBOOK_WIDE_EVENING,
    altImg:
      'https://lh3.googleusercontent.com/aida/ALJJyrAm5bYTRnVkzNOxZ3XISgC_dOpsl4y6-BFisSyq1zlabqv7XyAYJgXEP2l-mm5z8mNqYRIaWYAhseahUMqb-xftd96QwzQlRqqHRtZnWXV9TpEzHDGRZrcv6dABBAD5yokT2hfLVbKK6xvblW2nGKhAS_x4WLC65WLDcjf6PAtp9g0tcbxFRwyt5ZLWdEmqxkJOaO1m9-KrbRD3MaRHZcD4-n1YiRif29BZTiutPEYl4xiw8a_8G2ySijM',
    frontAlt:
      'Evening Silk and Linen capsule look featuring bias-cut mulberry silk paired with espresso linen blazer',
    altViewAlt:
      'Look 07 close-up view of heavyweight satin-back mulberry silk drape in evening salon light',
    gallery: [
      LOOKBOOK_WIDE_EVENING,
      'https://lh3.googleusercontent.com/aida/ALJJyrBkBIS407hzsaAcprParno8YR-kCdoeK5gQ5UoWLMKdRfi9G5eYC5KtU6Y4iKh9R-gsLxd7c4CK8quF9Gwkp0_y5sWenRf5AL0KuChIBVhtS98S6rO6SPjA4gDWQ-pnmes2c8zCqrviOdSE6XHLr8s0TOqjzRzewdkH8IfGu32BB6_XP_Xrg-FiiBoxONYa42zmG7HZtzvjD5c0NwcDVEJg-sybYEvtstAgJ1kYnEPz8_DhaYDEDk7Rpvlz3w',
    ],
    swatches: [
      { name: 'Noir', tokenClass: 'bg-swatch-noir' },
      { name: 'Espresso', tokenClass: 'bg-swatch-espresso' },
    ],
    description:
      'Evening layering pairing heavy bias-cut silk with crisp structured linen.',
    fabricSpecs: '30-Momme Mulberry Silk & Belgian Flax Linen',
    careNotes: 'Specialist silk & linen dry clean.',
    pairedWith: ['mrn-005', 'mrn-002', 'mrn-001'],
  },
];

export const COLLECTIONS: CollectionInfo[] = [
  {
    slug: 'aw26',
    name: 'Quiet Architecture Outerwear',
    season: 'AW ’26 · DROP 01',
    count: 2,
    filterKey: 'Outerwear',
    image: LOOKBOOK_WIDE_OUTERWEAR,
    alt: 'Quiet Architecture Outerwear collection featuring double-faced Biella wool coats',
    note: 'Double-faced Biella wool coats and architectural layering designed for unhurried winter movement.',
    palette: [
      { name: 'Oat', cls: 'bg-swatch-oat' },
      { name: 'Espresso', cls: 'bg-swatch-espresso' },
      { name: 'Noir', cls: 'bg-swatch-noir' },
    ],
  },
  {
    slug: 'tailoring',
    name: 'Atelier Tailoring',
    season: 'AW ’26 · CAPSULE',
    count: 2,
    filterKey: 'Tailoring',
    image: PRODUCTS[1].frontImg,
    alt: 'Atelier Tailoring capsule showcasing unlined Belgian flax linen blazer and pleated trousers',
    note: 'Unlined Belgian flax and tropical wool-silk suiting with soft natural shoulders and horn hardware.',
    palette: [
      { name: 'Espresso', cls: 'bg-swatch-espresso' },
      { name: 'Slate', cls: 'bg-swatch-slate' },
      { name: 'Oat', cls: 'bg-swatch-oat' },
    ],
  },
  {
    slug: 'evening',
    name: 'Silk & Evening',
    season: 'AW ’26 · DROP 02',
    count: 2,
    filterKey: 'Evening',
    image: LOOKBOOK_WIDE_EVENING,
    alt: 'Silk and Evening capsule displaying bias-cut 30-momme mulberry silk column dresses',
    note: '30-momme matte mulberry silk cut on the true 45-degree bias for fluid evening silhouettes.',
    palette: [
      { name: 'Noir', cls: 'bg-swatch-noir' },
      { name: 'Slate', cls: 'bg-swatch-slate' },
      { name: 'Oat', cls: 'bg-swatch-oat' },
    ],
  },
  {
    slug: 'knitwear',
    name: 'Merino Essentials',
    season: 'CORE ARCHIVE',
    count: 1,
    filterKey: 'Knitwear',
    image: PRODUCTS[2].frontImg,
    alt: 'Merino Essentials capsule featuring 5-gauge fisherman-rib turtleneck in moss olive',
    note: 'Seamless 5-gauge fisherman rib knitwear spun from 19.5-micron extrafine merino wool.',
    palette: [
      { name: 'Olive', cls: 'bg-swatch-olive' },
      { name: 'Oat', cls: 'bg-swatch-oat' },
    ],
  },
];

export const MATERIALS: MaterialItem[] = [
  {
    id: 'wool',
    name: 'Biella Virgin Wool',
    shortLabel: 'Biella Virgin Wool',
    meta: '620 GSM · ITALY',
    shortMeta: '620 GSM · ITALY',
    fabricParam: 'Virgin Wool',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBxpCoCIH3Xw-PzmynxsX_4RO5GCfwH0_g-02MHjaaH-ioNdLvZ4dAcHsPB_uqhHQIZDy6cqfEdJrkLWoYlmCBq94FHLQCe1yV2dnNneITR5zfskMjFKECUl6-Abfgx02qB_5GRRg5_YtM-RPhNbi3VHpoYbzZjiX0hYp01l95yYZhDJFXQH_VAi8rS12XrEAbxkQEgrpWVXSqu0_hLcaSze-vHUwg06M6DBDyiec2i_8O7_B1t7-lP37iwag',
    alt: 'Macro weave photograph of 620 gsm Italian Biella double-faced virgin wool fabric',
    description:
      'Double-faced twill woven in Biella without chemical stiffening. Hand-split edges allow completely unlined outerwear construction with clean interior seams.',
    care: 'Air after wear on a wide cedar hanger; dry clean only with mild hydrocarbon solvent.',
    ctaLabel: 'View Virgin Wool Pieces',
  },
  {
    id: 'linen',
    name: 'Belgian Flax Linen',
    shortLabel: 'Belgian Flax Linen',
    meta: '340 GSM · FLANDERS',
    shortMeta: '340 GSM · FLANDERS',
    fabricParam: 'Belgian Linen',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB3fqK7SmwainxO4ot6jxrzgJgUWffJ6PfZWOg5rIlw8NPyZm0yCzhRil1k1dHsKUnXrt4l1rR367AIzBPKnUSyif4T_h6qDdfXAzD7xdearhx9pEhUuwKEeVUfugKY2p7tvHzmrbkAYPG-3o48z_yTjbL2lBrFxw0lHUqt7Bi8aUf5R30Jxwf5IX32pBEy1CpoG6COIMq8lsI1XCIwqHmD2NoVhYszqo-QmV0I8zph-OT0zmEavffNP7JUa1anDKA',
    alt: 'Macro textile photograph of 340 gsm Flanders heavyweight dew-retted Belgian flax linen',
    description:
      'Dew-retted long-staple flax spun for structured tailoring. Enzyme-washed in small batches to soften hand-feel while retaining crisp architectural drape.',
    care: 'Steam lightly on reverse while slightly damp; avoid high-heat direct pressing.',
    ctaLabel: 'View Belgian Linen Pieces',
  },
  {
    id: 'silk',
    name: '30-Momme Mulberry Silk',
    shortLabel: '30-Momme Silk',
    meta: 'COMO · BIAS-CUT',
    shortMeta: 'BIAS-CUT · COMO',
    fabricParam: 'Mulberry Silk',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAiMfNpxoWqQlrQJOmmVvg-WUairZ3ZxYfXFvwMbrcpeOjdilIzr45uAFqTMikZDgURLRFfnpFoAW-q2b5tjnKQ2Dv8QKVQS757rzBXeG9IoUjwBOzK6rXQBb58lYf1yiG4y0QOfviyEImql-I1rzEVkd7glWn4LBEII00VS7V-_Rqi2YmdZ1pzXTgbHTB15iYrBK8d3jUD7OW2uc5M8_TUVWnbbCaA2XyUFKUfjvc93RCsBtGlHMUYFwJZSZHDn0E',
    alt: 'Close-up texture of heavyweight 30-momme Como satin-back mulberry silk with matte sheen',
    description:
      'High-density satin-back crepe with a muted, liquid luster. Heavyweight 30-momme gauge resists creasing and skims the body cleanly along the 45-degree bias.',
    care: 'Green dry clean recommended. Store flat or on padded silk hangers away from direct sun.',
    ctaLabel: 'View Mulberry Silk Pieces',
  },
  {
    id: 'merino',
    name: 'Extrafine Merino',
    shortLabel: 'Extrafine Merino',
    meta: '19.5 MICRON · 5-GAUGE',
    shortMeta: '19.5 MICRON · 5-GAUGE',
    fabricParam: 'Merino',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrB25GfYQAS-cF7LeOft4jqcC6nbIPOYyxIC2ZW9QTqwZ8pBMbAVaI8FFDLSi_b7h1gBObOl6DpTSqNpbES0Bt5rRnQhJGdIMeAlXucIvVO8RE7Hnvgbp4JXfGn6-J7lcg3MKH5MHqhnjrmEPejWTY5NSUB9FtTeN-UKB5i29SESFvfmIhDp7VcKlQiCDev0q2IpTkJz14VaOBGnMl5lTy0NyjNgijPBRt_RqXADDymRWF9roymNM9wRkWGTDO6_',
    alt: 'Detailed macro photograph of 5-gauge 19.5-micron extrafine merino fisherman rib knitwear',
    description:
      'Combed worsted-spun merino knitted in a dense 5-gauge fisherman rib. Naturally thermoregulating with strong memory recovery at cuffs and collar.',
    care: 'Hand wash cold with neutral wool soap; press in a towel and dry flat. Fold for storage.',
    ctaLabel: 'View Merino Pieces',
  },
];

export const DYE_DIRECTORY: DyeDirectoryItem[] = [
  {
    name: 'Raw Oat',
    swatchClass: 'bg-swatch-oat',
    description: 'Undyed ecru wool & unbleached cotton garment bags.',
  },
  {
    name: 'Espresso',
    swatchClass: 'bg-swatch-espresso',
    description: 'Vegetable-tanned leather tabs & matte corozo buttons.',
  },
  {
    name: 'Slate',
    swatchClass: 'bg-swatch-slate',
    description: 'Mineral-dyed suiting & brushed gunmetal closures.',
  },
  {
    name: 'Moss Olive',
    swatchClass: 'bg-swatch-olive',
    description: 'Low-impact botanical vat dye for merino knitwear.',
  },
  {
    name: 'Atelier Noir',
    swatchClass: 'bg-swatch-noir',
    description: 'Smoked horn buttons & deep charcoal evening silk.',
  },
];

export const SHOWROOMS: ShowroomItem[] = [
  {
    id: 'worli',
    city: 'Mumbai',
    name: 'Worli Sea Face',
    selectValue: 'Mumbai — Worli Sea Face',
    badge: 'Flagship Salon',
    address: '14 Sea Face Promenade, Worli, Mumbai 400018',
    hours: 'Tue – Sun, 11:00 – 19:30',
    displayed: 'Outerwear, Tailoring, Evening',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrAe7YLfDSkTWmMNXihXTPsPQdCHDFz7yhWSzKboNMTYu7F1RA4yoJLfha3KHDA9eOrf9y8F5L3jA3PICkMKeFegqQo9BU_PNl9BDIJPiT2S50ll6LY28lOhZSr836-cY43kz_LUtfvgWcS3w-r1bZfxTUoHtFF7bjNwJwbOpVGTis5wL93lzDUWs6c1o05pJHNct-1F8OkwhaKt4QTQlEm2mummSm31P5sW85iSxoKdP_OIzKGSMQNw',
    alt: 'Maren Atelier Worli Sea Face flagship luxury apparel salon in Mumbai',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Worli+Sea+Face+Mumbai',
  },
  {
    id: 'kalaghoda',
    city: 'Mumbai',
    name: 'Kala Ghoda',
    selectValue: 'Mumbai — Kala Ghoda',
    badge: 'Atelier & Archive',
    address: '8 Rope Walk Lane, Fort, Mumbai 400001',
    hours: 'Wed – Sun, 11:30 – 20:00',
    displayed: 'Full AW ’26 & Material Library',
    image:
      'https://lh3.googleusercontent.com/aida/ALJJyrBtZZSWuYhZ4eI0sIAwQ_Wzsy4SiQY4XOn2FGV-5eW2i1I1A0A381Lq7DRXvQInt8ljrmRzyhnpe3atuGDS8mVIuwgjUGp9ZLE44k2_dBy5r3FMHpfM6n_hL9dcu1gB0VKuF68tiRfwmSt3GbByakifITKyvAgiNs2Vwq_APXrtd8ZTGPKsQPgqz_yb8FA2Z2q1IYTd4XfzzLs4vywE-y8DSJLie8rA5AonZdAqaRITWNXwiTnrz2PT6Sqg',
    alt: 'Maren Atelier Kala Ghoda heritage showroom and textile material library in Fort Mumbai',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Kala+Ghoda+Mumbai',
  },
  {
    id: 'copenhagen',
    city: 'Europe',
    name: 'Copenhagen — Bredgade',
    selectValue: 'Copenhagen — Bredgade',
    badge: 'BY APPT',
    address: 'Bredgade 42, 1260 København · Outerwear & Knitwear',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Bredgade+42+Copenhagen',
    isInternational: true,
  },
  {
    id: 'paris',
    city: 'Europe',
    name: 'Paris — Le Marais',
    selectValue: 'Paris — Le Marais',
    badge: 'BY APPT',
    address: '19 Rue de Saintonge, 75003 Paris · Evening & Tailoring',
    directionsUrl: 'https://www.google.com/maps/search/?api=1&query=Rue+de+Saintonge+Paris',
    isInternational: true,
  },
];

export const EDITORIAL_STORIES: EditorialStory[] = [
  {
    slug: 'architectural-weight',
    chapterLabel: 'CHAPTER I · STUDIO DAYLIGHT',
    title: 'Architectural Weight',
    headline: 'Architectural Weight: Double-Faced Wool & Flax Tailoring',
    metaTitle: 'Architectural Weight – Lookbook Journal | Maren Atelier',
    metaDescription:
      'Discover how Maren Atelier pairs unlined 620 gsm Biella double-faced virgin wool coats with 340 gsm Belgian flax linen tailoring in Chapter I.',
    keywords:
      'double-faced wool coat, Biella virgin wool, Belgian flax linen blazer, architectural tailoring, unlined overcoat, Maren Atelier journal',
    publishedDate: 'October 2026',
    readTime: '4 min read',
    image: LOOKBOOK_WIDE_OUTERWEAR,
    alt: 'Editorial lookbook photograph for Chapter I showing raw oat double-faced wool coat and espresso Belgian linen blazer in studio daylight',
    summary:
      'Photographed in natural morning light, Chapter I pairs unlined Biella wool coats with heavyweight Belgian flax tailoring.',
    bodyParagraphs: [
      'Unlined outerwear demands absolute discipline at the seam. For our Autumn / Winter ’26 opening chapter, every Double-Faced Wool Coat begins with 620 gsm virgin wool woven in Biella, Italy. Our pattern cutters split each edge by hand and blind-stitch the two faces together, eliminating synthetic linings and letting the coat move like draped stone.',
      'Beneath the coat, heavyweight 340 gsm Belgian flax linen provides crisp structural counterpoint. Dew-retted in Flanders and enzyme-washed in small batches, the blazer keeps a calm architectural shoulder line without stiffness—bridging studio mornings, travel days, and evening salon appointments.',
    ],
    featured: [
      { id: 'mrn-001', finish: 'Oat' },
      { id: 'mrn-002', finish: 'Espresso' },
      { id: 'mrn-006', finish: 'Slate' },
    ],
    faqs: [
      {
        code: 'Q1',
        question: 'Why does Maren Atelier leave the Double-Faced Wool Coat unlined?',
        answer:
          'Hand-split double-faced construction uses two fused layers of 620 gsm Biella virgin wool, creating natural warmth and smooth interior seams with half the bulk of a canvassed coat.',
        linkLabel: 'Inspect the Double-Faced Wool Coat specifications',
        linkHref: '/product/double-faced-wool-coat',
      },
      {
        code: 'Q2',
        question: 'How should I layer Belgian flax linen tailoring for cooler months?',
        answer:
          'Pair the unlined Belgian Linen Blazer over our 5-gauge extrafine merino knitwear and beneath the wool overcoat so natural fibres regulate temperature seamlessly indoors and out.',
        linkLabel: 'Explore the full Materials Library',
        linkHref: '/materials',
      },
      {
        code: 'Q3',
        question: 'Can I compare Oat, Espresso, and Slate finishes in person?',
        answer:
          'Yes. Add the pieces to your Saved Shortlist and book a private viewing at our Worli Sea Face, Kala Ghoda, Copenhagen, or Paris salons.',
        linkLabel: 'Request a private showroom appointment',
        linkHref: '/showrooms',
      },
    ],
  },
  {
    slug: 'after-dusk-drape',
    chapterLabel: 'CHAPTER II · PRIVATE SALON',
    title: 'After Dusk Drape',
    headline: 'After Dusk Drape: 30-Momme Mulberry Silk & Evening Linen',
    metaTitle: 'After Dusk Drape – Silk Lookbook Journal | Maren Atelier',
    metaDescription:
      'Explore Chapter II of the Maren Atelier AW ’26 monograph featuring bias-cut 30-momme Como mulberry silk dresses and structured evening tailoring.',
    keywords:
      '30-momme mulberry silk, bias-cut silk slip dress, Como silk eveningwear, matte silk dress, Atelier Noir, Maren Atelier lookbook',
    publishedDate: 'November 2026',
    readTime: '3 min read',
    image: LOOKBOOK_WIDE_EVENING,
    alt: 'Editorial lookbook photograph for Chapter II featuring bias-cut Atelier Noir mulberry silk slip paired with espresso evening linen tailoring',
    summary:
      'Bias-cut 30-momme mulberry silk meets raw linen structure for intimate gallery openings and evening appointments.',
    bodyParagraphs: [
      'Most evening silk sacrifices substance for sheen. In Chapter II, we source heavyweight 30-momme satin-back crepe woven in Como, Italy, giving our Bias-Cut Mulberry Silk Slip a quiet matte luster and natural crease resistance after hours in a private salon.',
      'Each column dress is cut strictly on the true 45-degree bias and finished with enclosed French seams. Grounded beneath an Espresso Belgian Linen Blazer or draped over Slate wool-silk trousers, the capsule offers serene tonal contrast across Atelier Noir, Raw Oat, and Slate.',
    ],
    featured: [
      { id: 'mrn-005', finish: 'Noir' },
      { id: 'mrn-002', finish: 'Espresso' },
    ],
    faqs: [
      {
        code: 'Q1',
        question: 'What makes 30-momme mulberry silk different from standard silk slips?',
        answer:
          'Momme measures silk weight and thread density. At 30 momme, our Como silk drapes with liquid heaviness, avoids clinging, and holds its clean bias line without transparency.',
        linkLabel: 'View the Bias-Cut Mulberry Silk Slip sheet',
        linkHref: '/product/bias-cut-mulberry-silk-slip',
      },
      {
        code: 'Q2',
        question: 'How do I care for and store a bias-cut silk column dress?',
        answer:
          'Always use green dry cleaning rather than home washing, avoid hanging heavy bias silk on thin wire hangers, and store flat or on padded silk hangers away from direct sunlight.',
        linkLabel: 'Read fabric care notes in our Materials Library',
        linkHref: '/materials',
      },
      {
        code: 'Q3',
        question: 'Which tailoring pieces pair naturally with the Silk & Evening capsule?',
        answer:
          'The Unlined Belgian Linen Blazer in Espresso adds crisp shoulder geometry over the slip dress, while our Pleated Wool-Silk Trouser carries the same palette into daytime.',
        linkLabel: 'Browse the Silk & Evening capsule',
        linkHref: '/collections/evening',
      },
    ],
  },
];

export const DIMENSION_ROWS = [
  { size: 'XS / 34', chest: '108', shoulder: '46', length: '118' },
  { size: 'S / 36', chest: '112', shoulder: '48', length: '120' },
  { size: 'M / 38', chest: '118', shoulder: '50', length: '122' },
  { size: 'L / 40', chest: '124', shoulder: '52', length: '124' },
];

export const BRAND_EMAIL = 'concierge.marenatelier@gmail.com';
export const BRAND_PHONE = '+91 22 4019 8820';
export const BRAND_PHONE_TEL = '+912240198820';

export const SHOWROOM_OPTIONS = [
  'Mumbai — Worli Sea Face',
  'Mumbai — Kala Ghoda',
  'Copenhagen — Bredgade',
  'Paris — Le Marais',
  'Digital / Email Consultation',
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductBySlugOrSku(identifier: string | null): Product {
  if (!identifier) return PRODUCTS[0];
  const normalized = identifier.toLowerCase();
  return (
    PRODUCTS.find(
      (p) =>
        p.slug === normalized ||
        p.sku.toLowerCase() === normalized ||
        p.id.toLowerCase() === normalized
    ) || PRODUCTS[0]
  );
}

export function getProductPath(product: Product): string {
  return `/product/${product.slug}`;
}

export function getStoryBySlug(slug: string | null): EditorialStory {
  return (
    EDITORIAL_STORIES.find((s) => s.slug === slug) || EDITORIAL_STORIES[0]
  );
}
