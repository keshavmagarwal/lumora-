export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  accent?: boolean;
}

export interface BenefitItem {
  id: string;
  icon: 'droplets' | 'droplet' | 'sun' | 'shield-check' | 'sparkles' | 'shield';
  title: string;
  description: string;
}

export interface IngredientItem {
  id: string;
  concentration: string;
  name: string;
  description: string;
}

export interface ProtocolStep {
  step: string;
  title: string;
  description: string;
}

export interface ReviewItem {
  id: string;
  quote: string;
  name: string;
  city: string;
  avatar: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'why-lumora', label: 'Why LUMORA', href: '#why-lumora' },
  { id: 'benefits', label: 'Benefits', href: '#benefits' },
  { id: 'ingredients', label: 'Actives', href: '#ingredients' },
  { id: 'how-it-works', label: 'Protocol', href: '#how-it-works' },
  { id: 'reviews', label: 'Reviews', href: '#reviews' },
  { id: 'faq', label: 'FAQ', href: '#faq' },
];

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_lumora_tube_1797840113657.jpg',
  alt: 'LUMORA dark matte and cyan face wash tube on wet dark slate',
};

export const WHY_IMAGE = {
  src: '/src/assets/images/why_lumora_foam_1797840112569.jpg',
  alt: 'Crystal-clear aqua cleanser foam',
};

export const HERO_METRICS: HeroMetric[] = [
  { value: 'pH 5.5', label: 'Barrier Balanced', accent: true },
  { value: '0%', label: 'Sulfates & Parabens' },
  { value: '30s', label: 'Daily Protocol' },
];

export const WHY_HIGHLIGHTS = [
  {
    title: 'Dermatologist Validated',
    description: 'Clinically tested for acne-prone and sensitive skin.',
  },
  {
    title: 'Accessible Pricing',
    description: 'Lab-grade formulation between ₹400 and ₹800.',
  },
];

export const BENEFITS: BenefitItem[] = [
  {
    id: 'oil-control',
    icon: 'droplets',
    title: 'Oil Control',
    description: 'Balances excess sebum across the T-zone for a clean matte finish.',
  },
  {
    id: 'hydration',
    icon: 'droplet',
    title: 'Hydration',
    description: 'Multi-weight humectants prevent post-wash tightness.',
  },
  {
    id: 'brightening',
    icon: 'sun',
    title: 'Brightening',
    description: 'Removes dulling dead cells for visibly clearer tone.',
  },
  {
    id: 'acne-defense',
    icon: 'shield-check',
    title: 'Acne Defense',
    description: 'Decongests pores and calms breakout-prone zones.',
  },
  {
    id: 'deep-cleansing',
    icon: 'sparkles',
    title: 'Deep Cleansing',
    description: 'Lifts sunscreen, sweat, and fine grime without friction.',
  },
  {
    id: 'pollution-protection',
    icon: 'shield',
    title: 'Pollution Protection',
    description: 'Antioxidant defense against PM2.5 urban stressors.',
  },
];

export const INGREDIENTS: IngredientItem[] = [
  {
    id: 'niacinamide',
    concentration: '2.0% CONC.',
    name: 'Niacinamide',
    description: 'Regulates oil and refines visible pores.',
  },
  {
    id: 'salicylic-acid',
    concentration: '0.5% BHA',
    name: 'Salicylic Acid',
    description: 'Oil-soluble pore clarifier for acne defense.',
  },
  {
    id: 'hyaluronic-acid',
    concentration: 'HYDRO-COMPLEX',
    name: 'Hyaluronic Acid',
    description: 'Maintains cellular hydration post-rinse.',
  },
  {
    id: 'green-tea',
    concentration: 'POLYPHENOLS',
    name: 'Green Tea Extract',
    description: 'Neutralizes pollution-induced oxidative stress.',
  },
];

export const PROTOCOL_STEPS: ProtocolStep[] = [
  {
    step: '01',
    title: 'Activate with Water',
    description: 'Wet face and work a coin-sized drop into an even micro-foam.',
  },
  {
    step: '02',
    title: '30-Second Cleanse',
    description: 'Massage gently over T-zone and jawline so actives bind to oil and pollutants.',
  },
  {
    step: '03',
    title: 'Rinse & Reveal Glow',
    description: 'Rinse thoroughly and pat dry for a balanced, hydrated finish.',
  },
];

export const REVIEWS: ReviewItem[] = [
  {
    id: 'rohan',
    quote: 'Zero tightness after washing, and my afternoon shine dropped dramatically in two weeks.',
    name: 'Rohan S., 23',
    city: 'Bengaluru',
    avatar: '/src/assets/images/avatar_rohan_1797840113270.jpg',
  },
  {
    id: 'ananya',
    quote: 'Clears city grime effortlessly. My skin looks brighter and stays hydrated all night.',
    name: 'Ananya K., 26',
    city: 'Mumbai',
    avatar: '/src/assets/images/avatar_ananya_1797840114046.jpg',
  },
  {
    id: 'kabir',
    quote: 'Breakouts calmed down fast and the ₹400–₹800 pricing makes it easy to stick with.',
    name: 'Kabir M., 19',
    city: 'Delhi',
    avatar: '/src/assets/images/avatar_kabir_1797840113740.jpg',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'audience',
    question: 'Who is LUMORA formulated for?',
    answer: 'Both men and women aged 15–30 across oily, combination, acne-prone, and normal skin.',
  },
  {
    id: 'pricing',
    question: 'What is the retail price range?',
    answer: 'Priced between ₹400 and ₹800 depending on bottle volume.',
  },
  {
    id: 'frequency',
    question: 'Can I use it twice daily?',
    answer: 'Yes—morning and evening use keeps pores clear without disrupting your pH 5.5 barrier.',
  },
];
