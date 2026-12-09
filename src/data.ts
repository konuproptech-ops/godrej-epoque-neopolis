// Ground-truth project data extracted solely from:
// 1. Epoque_Flipchart_6c670edd.pdf (31 pages)
// 2. unit_plan_e58eb65c.pdf (20 pages)
// 3. Exclusive Pricing Chart (image_9f43b13f.png)

export type BhkGroup = '3 BHK' | '4 BHK';

export interface CampaignImage {
  key:
    | 'hero-tower'
    | 'arrival'
    | 'clubhouse-exterior'
    | 'staircase'
    | 'banquet'
    | 'gym'
    | 'outdoor'
    | 'terrace'
    | 'site-plan'
    | 'location-map'
    | 'plan-3bhk-premium'
    | 'plan-3bhk-luxe'
    | 'plan-3bhk-grande'
    | 'plan-4bhk-luxe'
    | 'plan-4bhk-grande';
  src: string;
  alt: string;
  caption: string;
}

export interface GallerySlide {
  id: string;
  category: 'Clubhouse' | 'Residences' | 'Outdoors' | 'Architecture';
  title: string;
  subtitle: string;
  src: string;
  alt: string;
}

export interface UnitVariantSpec {
  sourcePage: string;
  carpetSqFt: string;
  balconySqFt: string;
  utilitySqFt: string;
  saleableSqFt: string;
}

export interface UnitType {
  id: '3bhk-premium' | '3bhk-luxe' | '3bhk-grande' | '4bhk-luxe' | '4bhk-grande';
  bhk: BhkGroup;
  name: '3 BHK Premium' | '3 BHK Luxe' | '3 BHK Grande' | '4 BHK Luxe' | '4 BHK Grande';
  sourcePages: string;
  carpetArea: string;
  balconyArea: string;
  utilityArea: string;
  saleableArea: string;
  priceFrom: string;
  originalPrice: string;
  eoiOffer: string;
  spotOffer: string;
  totalBenefit: string;
  imageKey: CampaignImage['key'];
  variants: UnitVariantSpec[];
}

export interface LocationItem {
  name: string;
  upcoming?: boolean;
}

export interface LocationCategory {
  id: 'work' | 'education' | 'hospitals' | 'shopping' | 'roads';
  label: string;
  sourcePages: string;
  items: LocationItem[];
}

export interface ClubhouseCategory {
  id: string;
  title: string;
  sourcePages: string;
  items: string[];
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const CONFIG = {
  // Epoque_Flipchart.pdf p.1, p.4, p.5; unit_plan.pdf p.20
  projectName: 'Godrej Epoque',
  developer: 'Godrej Properties',
  locationShort: 'Neopolis, Kokapet, Hyderabad',
  taglinePrefix: 'A life cast in',
  taglineAccent: 'gold.',
  landArea: '5.02 acres', // Epoque_Flipchart.pdf p.5
  configurations: '3 & 4 BHK residences', // Epoque_Flipchart.pdf p.5
  startingPrice: '₹2.60 Cr*', // Exclusive Pricing Chart
  carpetSummary: '1,235 – 1,997 sq ft carpet', // unit_plan.pdf pp.2–15
  possession: '', // Not stated in Epoque_Flipchart.pdf or unit_plan.pdf
  reraNumber: 'P02400011291', // Epoque_Flipchart.pdf p.1; unit_plan.pdf p.20
  hmdaPermitNumber: '2439/HMDA/SWBP/2026', // Epoque_Flipchart.pdf p.1; unit_plan.pdf p.20
  reraWebsiteUrl: 'https://rera.telangana.gov.in/',
  reraWebsiteLabel: 'rera.telangana.gov.in',
  siteAddress:
    'Survey No.: 239 & 240, Plot No. Of Site: 16, at Kokapet, Gandipet, Ranga Reddy, 500075', // Epoque_Flipchart.pdf p.1
  marketingPartner: 'KONU Proptech',
  contactPhone: '9100505070',
  contactPhoneHref: 'tel:+919100505070',
  whatsappHref:
    'https://wa.me/919100505070?text=Hello%2C%20I%20would%20like%20to%20unlock%20the%20pricing%20chart%20and%20floor%20plans%20for%20Godrej%20Epoque%2C%20Neopolis%2C%20Kokapet.',
  // Optional CRM webhook URL; when empty, submissions log cleanly and confirm on-screen.
  leadEndpoint: '',
  brandLogos: {
    epoque: '/assets/aistudio/godrej-epoque-logo_47063e71.webp',
    godrejProperty: '/assets/aistudio/godrej-logo_04e2b82b.webp',
    konu: '/assets/aistudio/konu-logo-transparent.webp',
  },
} as const;

export const IMAGE_CAPTION_STANDARD = "Artist's impression · AI-generated for representation";
export const IMAGE_CAPTION_MAP =
  "Artist's impression · Schematic representation · Map not to scale";

export const IMAGES: Record<CampaignImage['key'], CampaignImage> = {
  'hero-tower': {
    key: 'hero-tower',
    src: '/images/hero-tower.webp',
    alt: 'Godrej Epoque facade at dusk in Neopolis, Kokapet, Hyderabad',
    caption: IMAGE_CAPTION_STANDARD,
  },
  arrival: {
    key: 'arrival',
    src: '/images/arrival.webp',
    alt: 'Godrej Epoque fluted wood reception and arrival café lounge',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'clubhouse-exterior': {
    key: 'clubhouse-exterior',
    src: '/images/clubhouse-exterior.webp',
    alt: 'The Grand Prism poolside deck and clubhouse terrace at Godrej Epoque',
    caption: IMAGE_CAPTION_STANDARD,
  },
  staircase: {
    key: 'staircase',
    src: '/images/staircase.webp',
    alt: 'The Grand Salon illuminated arches and lounge inside The Grand Prism',
    caption: IMAGE_CAPTION_STANDARD,
  },
  banquet: {
    key: 'banquet',
    src: '/images/banquet.webp',
    alt: 'Banquet Hall inside The Grand Prism clubhouse at Godrej Epoque',
    caption: IMAGE_CAPTION_STANDARD,
  },
  gym: {
    key: 'gym',
    src: '/images/gym.webp',
    alt: 'Fitness gym inside The Grand Prism clubhouse at Godrej Epoque',
    caption: IMAGE_CAPTION_STANDARD,
  },
  outdoor: {
    key: 'outdoor',
    src: '/images/outdoor.jpg',
    alt: 'Godrej Epoque landscaped outdoor gardens and walkways',
    caption: IMAGE_CAPTION_STANDARD,
  },
  terrace: {
    key: 'terrace',
    src: '/images/terrace.jpg',
    alt: 'Godrej Epoque rooftop pool terrace cabanas and twilight deck',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'site-plan': {
    key: 'site-plan',
    src: '/images/site-plan.jpg',
    alt: 'Godrej Epoque aerial masterplan showing towers, clubhouse, and open greens',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'location-map': {
    key: 'location-map',
    src: '',
    alt: 'Godrej Epoque Neopolis location map',
    caption: IMAGE_CAPTION_MAP,
  },
  'plan-3bhk-premium': {
    key: 'plan-3bhk-premium',
    src: '/images/plan-3bhk-premium.jpg',
    alt: 'Godrej Epoque 3 BHK Premium unit floor plan',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'plan-3bhk-luxe': {
    key: 'plan-3bhk-luxe',
    src: '/images/plan-3bhk-luxe.jpg',
    alt: 'Godrej Epoque 3 BHK Luxe unit floor plan',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'plan-3bhk-grande': {
    key: 'plan-3bhk-grande',
    src: '/images/plan-3bhk-grande.jpg',
    alt: 'Godrej Epoque 3 BHK Grande unit floor plan',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'plan-4bhk-luxe': {
    key: 'plan-4bhk-luxe',
    src: '/images/plan-4bhk-luxe.jpg',
    alt: 'Godrej Epoque 4 BHK Luxe unit floor plan',
    caption: IMAGE_CAPTION_STANDARD,
  },
  'plan-4bhk-grande': {
    key: 'plan-4bhk-grande',
    src: '/images/plan-4bhk-grande.jpg',
    alt: 'Godrej Epoque 4 BHK Grande unit floor plan',
    caption: IMAGE_CAPTION_STANDARD,
  },
};

// Full HD uploaded gallery collection (all 20 upgraded WebP renders + exterior aerials)
export const GALLERY_SLIDES: GallerySlide[] = [
  {
    id: 'gal-hero',
    category: 'Architecture',
    title: 'Crown Facade at Dusk',
    subtitle: 'Illuminated Art Deco bronze filigree crowning Neopolis',
    src: '/images/hero-tower.webp',
    alt: 'Godrej Epoque crown facade render at twilight',
  },
  {
    id: 'gal-reception',
    category: 'Clubhouse',
    title: 'Grand Arrivals & Barista Café',
    subtitle: 'Fluted timber reception lobby and artisanal coffee counter',
    src: '/assets/aistudio/8_7b4725b5.webp',
    alt: 'Grand Arrivals fluted wood reception and barista lounge',
  },
  {
    id: 'gal-salon',
    category: 'Clubhouse',
    title: 'The Grand Salon & Piano Lounge',
    subtitle: 'Gilded arches and twilight social entertaining lounge',
    src: '/assets/aistudio/3_92dff81a.webp',
    alt: 'The Grand Salon Art Deco lounge and piano bar',
  },
  {
    id: 'gal-pool',
    category: 'Outdoors',
    title: 'Infinity & Kids’ Pool Deck',
    subtitle: 'Sun loungers, cabanas, and temperature-controlled waters',
    src: '/assets/aistudio/4_841f856c.webp',
    alt: 'Landscaped swimming pool and kids pool deck',
  },
  {
    id: 'gal-banquet',
    category: 'Clubhouse',
    title: 'The Grand Banquet Hall',
    subtitle: 'Coffered ceilings curated for private celebrations',
    src: '/assets/aistudio/12_91102fef.webp',
    alt: 'Grand Banquet Hall celebration venue',
  },
  {
    id: 'gal-gym',
    category: 'Clubhouse',
    title: 'Skyline Cardio & Strength Gym',
    subtitle: 'Sunset-facing cardio deck and athletic training zone',
    src: '/assets/aistudio/9_30021ad2.webp',
    alt: 'Panoramic sunset gym overlooking Neopolis',
  },
  {
    id: 'gal-strength',
    category: 'Clubhouse',
    title: 'Strength & Conditioning Room',
    subtitle: 'Dedicated free weights and functional athletic studio',
    src: '/assets/aistudio/15_d9141bb0.webp',
    alt: 'Strength training studio inside The Grand Prism',
  },
  {
    id: 'gal-pilates',
    category: 'Clubhouse',
    title: 'Reformer Pilates Sanctuary',
    subtitle: 'Natural daylight wellness and core movement studio',
    src: '/assets/aistudio/1_2a1daeb8.webp',
    alt: 'Reformer Pilates wellness studio',
  },
  {
    id: 'gal-spa',
    category: 'Clubhouse',
    title: 'Stone & Marble Spa Suite',
    subtitle: 'Candlelit private treatment rooms for complete restoration',
    src: '/assets/aistudio/19_0cbf49fa.webp',
    alt: 'Luxury candlelit spa suite',
  },
  {
    id: 'gal-sauna',
    category: 'Clubhouse',
    title: 'Cedarwood Thermal Sauna',
    subtitle: 'Warm timber sauna and thermal relaxation deck',
    src: '/assets/aistudio/20_9a3d094d.webp',
    alt: 'Nordic cedarwood sauna lounge',
  },
  {
    id: 'gal-jacuzzi',
    category: 'Clubhouse',
    title: 'Hydrotherapy Jacuzzi Sanctuary',
    subtitle: 'Indoor candlelit hydrotherapy relaxation pool',
    src: '/assets/aistudio/17_f2ca870f.webp',
    alt: 'Indoor Jacuzzi hydrotherapy suite',
  },
  {
    id: 'gal-lounge',
    category: 'Residences',
    title: 'Residents’ Timber Lounge',
    subtitle: 'Walnut panelling and veined marble conversation seating',
    src: '/assets/aistudio/2_11209add.webp',
    alt: 'Warm walnut and marble resident lounge',
  },
  {
    id: 'gal-master',
    category: 'Residences',
    title: 'Signature Master Bedroom Suite',
    subtitle: 'Backlit marble headboard and bespoke walnut wardrobe joinery',
    src: '/assets/aistudio/18_93255500.webp',
    alt: 'Master suite with backlit marble headboard',
  },
  {
    id: 'gal-cowork',
    category: 'Clubhouse',
    title: 'Co-Working & Study Lounge',
    subtitle: 'Glass-partitioned workspaces and private focus pods',
    src: '/assets/aistudio/11_b8bb3c31.webp',
    alt: 'Timber co-working and collaboration suite',
  },
  {
    id: 'gal-business',
    category: 'Clubhouse',
    title: 'Executive Business Lounge',
    subtitle: 'Quiet espresso bar with west-facing sunset skyline views',
    src: '/assets/aistudio/10_eb72eb06.webp',
    alt: 'Executive business lounge',
  },
  {
    id: 'gal-boardroom',
    category: 'Clubhouse',
    title: 'Executive Boardroom',
    subtitle: 'Private conference suite for uninterrupted leadership calls',
    src: '/assets/aistudio/16_d6529fed.webp',
    alt: 'Executive conference boardroom',
  },
  {
    id: 'gal-theatre',
    category: 'Clubhouse',
    title: 'Private AV & Cinema Room',
    subtitle: 'Acoustic-panelled theatre with tiered leather recliners',
    src: '/assets/aistudio/13_4ec0c708.webp',
    alt: 'Private cinema screening theatre',
  },
  {
    id: 'gal-billiards',
    category: 'Clubhouse',
    title: 'Championship Billiards Parlour',
    subtitle: 'Games lounge crafted for relaxed evening matches',
    src: '/assets/aistudio/14_585b9118.webp',
    alt: 'Art Deco billiards parlour',
  },
  {
    id: 'gal-badminton',
    category: 'Clubhouse',
    title: 'Indoor Badminton Courts',
    subtitle: 'Full-height indoor wooden badminton courts',
    src: '/assets/aistudio/7_2b67d268.webp',
    alt: 'Indoor badminton court',
  },
  {
    id: 'gal-squash',
    category: 'Clubhouse',
    title: 'Glass-Walled Squash Court',
    subtitle: 'Regulation indoor squash arena inside The Grand Prism',
    src: '/assets/aistudio/5_2a661c2f.webp',
    alt: 'Glass-walled squash court',
  },
  {
    id: 'gal-dance',
    category: 'Clubhouse',
    title: 'Movement, Dance & Zumba Room',
    subtitle: 'Mirrored studio bathed in warm natural light',
    src: '/assets/aistudio/6_0d4a469c.webp',
    alt: 'Dance and Zumba movement studio',
  },
];

// unit_plan_e58eb65c.pdf pp.2–15
export const UNIT_PLAN_NOTES: string[] = [
  'All dimensions mentioned are structure to structure dimensions.',
  'Carpet area is calculated from the unfinished wall and includes toilet / utility ledge walls.',
  'Balcony area and dimensions include the up-stands.',
];

export const PRICING_NOTES: string[] = [
  'Includes HVAC, car park, clubhouse, infra & amenities cost.',
  'Floor rise, premium location charges & taxes are additional.',
];

// unit_plan_e58eb65c.pdf pp.2–15 + Exclusive Pricing Chart
export const UNITS: UnitType[] = [
  {
    id: '3bhk-premium',
    bhk: '3 BHK',
    name: '3 BHK Premium',
    sourcePages: 'unit_plan.pdf p.9 · Pricing Chart',
    carpetArea: '1,235.36 sq ft',
    balconyArea: '55.52 sq ft',
    utilityArea: '51.52 sq ft',
    saleableArea: '1,960.00 sq ft',
    priceFrom: '₹2.60 Cr*',
    originalPrice: '₹2.75 Cr*',
    eoiOffer: '8L',
    spotOffer: '7L',
    totalBenefit: '15L',
    imageKey: 'plan-3bhk-premium',
    variants: [
      {
        sourcePage: 'Page 9 (114.77 sq m carpet)',
        carpetSqFt: '1,235.36 sq ft',
        balconySqFt: '55.52 sq ft',
        utilitySqFt: '51.52 sq ft',
        saleableSqFt: '1,960.00 sq ft',
      },
    ],
  },
  {
    id: '3bhk-luxe',
    bhk: '3 BHK',
    name: '3 BHK Luxe',
    sourcePages: 'unit_plan.pdf pp.7, 8, 10, 11, 12, 15 · Pricing Chart',
    carpetArea: '1,369.07 – 1,492.09 sq ft',
    balconyArea: '113.99 – 141.44 sq ft',
    utilityArea: '43.51 – 69.99 sq ft',
    saleableArea: '2,263.31 – 2,487.14 sq ft',
    priceFrom: '₹3.10 Cr*',
    originalPrice: '₹3.30 Cr*',
    eoiOffer: '12L',
    spotOffer: '8L',
    totalBenefit: '20L',
    imageKey: 'plan-3bhk-luxe',
    variants: [
      {
        sourcePage: 'Page 7 (Unit 2)',
        carpetSqFt: '1,369.07 sq ft',
        balconySqFt: '134.42 sq ft',
        utilitySqFt: '46.72 sq ft',
        saleableSqFt: '2,263.31 sq ft',
      },
      {
        sourcePage: 'Page 15 (Unit 2)',
        carpetSqFt: '1,383.44 sq ft',
        balconySqFt: '127.12 sq ft',
        utilitySqFt: '43.51 sq ft',
        saleableSqFt: '2,268.95 sq ft',
      },
      {
        sourcePage: 'Pages 10 & 12 (Unit 4)',
        carpetSqFt: '1,407.67 sq ft',
        balconySqFt: '113.99 sq ft',
        utilitySqFt: '54.44 sq ft',
        saleableSqFt: '2,301.12 sq ft',
      },
      {
        sourcePage: 'Page 11 (Unit 3)',
        carpetSqFt: '1,407.67 sq ft',
        balconySqFt: '113.99 sq ft',
        utilitySqFt: '54.35 sq ft',
        saleableSqFt: '2,302.44 sq ft',
      },
      {
        sourcePage: 'Page 8 (Unit 4)',
        carpetSqFt: '1,492.09 sq ft',
        balconySqFt: '141.44 sq ft',
        utilitySqFt: '69.99 sq ft',
        saleableSqFt: '2,487.14 sq ft',
      },
    ],
  },
  {
    id: '3bhk-grande',
    bhk: '3 BHK',
    name: '3 BHK Grande',
    sourcePages: 'unit_plan.pdf pp.4–5 · Pricing Chart',
    carpetArea: '1,646.59 sq ft',
    balconyArea: '144.79 sq ft',
    utilityArea: '60.97 sq ft',
    saleableArea: '2,704.42 sq ft',
    priceFrom: '₹3.60 Cr*',
    originalPrice: '₹3.85 Cr*',
    eoiOffer: '15L',
    spotOffer: '10L',
    totalBenefit: '25L',
    imageKey: 'plan-3bhk-grande',
    variants: [
      {
        sourcePage: 'Pages 4 & 5 (152.97 sq m carpet)',
        carpetSqFt: '1,646.59 sq ft',
        balconySqFt: '144.79 sq ft',
        utilitySqFt: '60.97 sq ft',
        saleableSqFt: '2,704.42 sq ft',
      },
    ],
  },
  {
    id: '4bhk-luxe',
    bhk: '4 BHK',
    name: '4 BHK Luxe',
    sourcePages: 'unit_plan.pdf p.6 · Pricing Chart',
    carpetArea: '1,893.04 sq ft',
    balconyArea: '205.28 sq ft',
    utilityArea: '57.70 sq ft',
    saleableArea: '3,147.79 sq ft',
    priceFrom: '₹4.35 Cr*',
    originalPrice: '₹4.65 Cr*',
    eoiOffer: '20L',
    spotOffer: '10L',
    totalBenefit: '30L',
    imageKey: 'plan-4bhk-luxe',
    variants: [
      {
        sourcePage: 'Page 6 (175.87 sq m carpet)',
        carpetSqFt: '1,893.04 sq ft',
        balconySqFt: '205.28 sq ft',
        utilitySqFt: '57.70 sq ft',
        saleableSqFt: '3,147.79 sq ft',
      },
    ],
  },
  {
    id: '4bhk-grande',
    bhk: '4 BHK',
    name: '4 BHK Grande',
    sourcePages: 'unit_plan.pdf pp.2, 3, 13, 14 · Pricing Chart',
    carpetArea: '1,983.33 – 1,997.34 sq ft',
    balconyArea: '135.29 – 151.77 sq ft',
    utilityArea: '62.25 – 83.83 sq ft',
    saleableArea: '3,208.13 – 3,236.03 sq ft',
    priceFrom: '₹4.35 Cr*',
    originalPrice: '₹4.65 Cr*',
    eoiOffer: '20L',
    spotOffer: '10L',
    totalBenefit: '30L',
    imageKey: 'plan-4bhk-grande',
    variants: [
      {
        sourcePage: 'Page 3 (Unit 1)',
        carpetSqFt: '1,983.33 sq ft',
        balconySqFt: '151.77 sq ft',
        utilitySqFt: '62.25 sq ft',
        saleableSqFt: '3,208.13 sq ft',
      },
      {
        sourcePage: 'Page 14 (Unit 2)',
        carpetSqFt: '1,987.86 sq ft',
        balconySqFt: '140.70 sq ft',
        utilitySqFt: '78.31 sq ft',
        saleableSqFt: '3,222.03 sq ft',
      },
      {
        sourcePage: 'Page 2 (Unit 2)',
        carpetSqFt: '1,993.46 sq ft',
        balconySqFt: '135.30 sq ft',
        utilitySqFt: '82.17 sq ft',
        saleableSqFt: '3,227.97 sq ft',
      },
      {
        sourcePage: 'Page 13 (Unit 1)',
        carpetSqFt: '1,997.34 sq ft',
        balconySqFt: '135.29 sq ft',
        utilitySqFt: '83.83 sq ft',
        saleableSqFt: '3,236.03 sq ft',
      },
    ],
  },
];

// Epoque_Flipchart.pdf pp.16–23 (number of levels omitted per guideline)
export const CLUBHOUSE_CATEGORIES: ClubhouseCategory[] = [
  {
    id: 'wellness',
    title: 'Wellness',
    sourcePages: 'Flipchart pp.19, 23',
    items: [
      'Spa, Sauna & Jacuzzi',
      'Meditation Room',
      'Pilates',
      'Space Provision for Dance / Zumba Room',
      'Infinity Pool',
      'Heated Pool',
    ],
  },
  {
    id: 'sports',
    title: 'Sports',
    sourcePages: 'Flipchart pp.19, 21',
    items: ['Gym', 'Squash Court', 'Badminton Court', 'Indoor Games'],
  },
  {
    id: 'work',
    title: 'Work',
    sourcePages: 'Flipchart p.20',
    items: [
      'Business Lounge',
      'Co-working Spaces',
      'Conference Room',
      'Reading Lounge',
      'Association Office',
    ],
  },
  {
    id: 'social',
    title: 'Social',
    sourcePages: 'Flipchart pp.18, 20, 22',
    items: [
      'Banquet Hall',
      'Pre-function and Party Room',
      'Theatre / AV Room',
      'Music Room',
      'Guest Rooms',
      'Staircase of Life',
    ],
  },
];

// Epoque_Flipchart.pdf pp.25–26
export const OUTDOOR_AMENITIES: string[] = [
  'Reflexology Walk',
  'Outdoor Fitness Gym',
  'Board Games',
  'Butterfly Garden',
  'Pickleball Court',
  'Outdoor Workstation',
  'BBQ Area',
  'Stargazing Deck',
  "Elders' Zone",
  'Pet Park',
  "Kids' Play Area",
  'Skating Rink',
  'Forest Walk',
  'Jogging Track',
  'Sunken Sit-out',
  "Toddlers' Play Area",
  'Meditation Deck',
  'Celebration Lawn',
  'Surprise Fountain',
  'Cricket Practice Pitch',
  'Networking Court',
  'Sand Pit',
];

// Epoque_Flipchart.pdf pp.28–29
export const TERRACE_AMENITIES: string[] = [
  'Outdoor Working Pods',
  'Barbeque Lawn',
  'Constellation Plaza',
  'Zen Garden',
  'Networking Plaza',
  'Connecting Bridge',
  'Adventure Play Area',
  'Glasshouse Suite: Le Parlour and Le Gourmet',
  'Meditation Deck',
  'Wellness Plaza',
  'Fitness Court',
  'Dialogue Court',
  'Yoga Lawn',
  'Party Lawn',
  'Laugh Out Plaza',
  "Kids' Corner",
];

// Epoque_Flipchart.pdf pp.7–12 (names only; no distances or drive times; Upcoming tagged as Upcoming)
export const LOCATION_CATEGORIES: LocationCategory[] = [
  {
    id: 'work',
    label: 'Work',
    sourcePages: 'Flipchart pp.7, 12',
    items: [
      {name: 'Waverock SEZ'},
      {name: 'DLF Cyber City'},
      {name: 'HITEC City'},
      {name: 'Knowledge City'},
      {name: 'Mindspace'},
      {name: 'Amazon'},
      {name: 'Microsoft'},
      {name: 'Google', upcoming: true},
      {name: 'Wipro'},
      {name: 'Infosys'},
      {name: 'GAR Infobahn'},
      {name: 'Capgemini'},
      {name: 'The Sky View'},
      {name: 'LSR Tudor - Vantage Tech Park'},
    ],
  },
  {
    id: 'education',
    label: 'Schools & colleges',
    sourcePages: 'Flipchart pp.7, 8',
    items: [
      {name: 'Gaudium School - Kokapet'},
      {name: 'Oakridge International School - Gachibowli'},
      {name: 'Rockwell International School - Kokapet'},
      {name: 'Phoenix Greens International School - Kokapet'},
      {name: 'Indus International School - Mokila'},
      {name: 'The Global Edge School - Kokapet'},
      {name: 'Indian School Of Business (ISB)'},
      {name: 'IIIT Hyderabad'},
      {name: 'University Of Hyderabad'},
      {name: 'Chaitanya Bharathi Institute Of Technology (CBIT)'},
      {name: 'ICFAI Business School'},
    ],
  },
  {
    id: 'hospitals',
    label: 'Hospitals',
    sourcePages: 'Flipchart pp.7, 10',
    items: [
      {name: 'Continental Hospital - Financial District'},
      {name: 'AIG Hospital - Gachibowli'},
      {name: 'CARE Hospital - Gachibowli'},
      {name: 'STAR Hospital - Nanakramguda'},
      {name: 'Apollo Hospital - Nanakramguda', upcoming: true},
      {name: 'KIMS Hospital - Kondapur'},
      {name: 'Premier Super Specialty Hospital - Kokapet'},
      {name: 'Medicover Hospitals'},
    ],
  },
  {
    id: 'shopping',
    label: 'Shopping & leisure',
    sourcePages: 'Flipchart p.11',
    items: [
      {name: 'IKEA Hyderabad'},
      {name: 'Sarath City Capital Mall'},
      {name: 'Inorbit Mall'},
      {name: 'Kokapet One'},
      {name: 'Allu Cinemas'},
      {name: 'One Downtown', upcoming: true},
      {name: 'Fairmount Golden Mile', upcoming: true},
    ],
  },
  {
    id: 'roads',
    label: 'Roads',
    sourcePages: 'Flipchart p.9',
    items: [
      {name: 'ORR - Neopolis Exit / Trumpet Road'},
      {name: 'Neopolis Circle'},
      {name: 'Golden Mile Road'},
      {name: 'Nanakramguda Junction'},
      {name: 'Gachibowli Junction'},
      {name: 'Financial District'},
      {name: 'HITEC City'},
      {name: 'Raidurg'},
      {name: 'Airport'},
      {name: 'Wipro Circle'},
    ],
  },
];

// Epoque_Flipchart.pdf pp.2–3
export const WHY_GODREJ = {
  eyebrow: 'Why Godrej',
  headline: '129 years of trust, since 1897',
  sourcePages: 'Flipchart pp.2–3',
  body: 'Founded in 1897 with the manufacturing of locks, the Godrej group brings more than a century of engineering and trust. Godrej Properties develops residential communities across India, including three other addresses in Hyderabad.',
  footnote:
    "India's most trusted* developer. *As per Brand trust report 2019 | SOURCE: Godrej Properties Integrated Report 2024–25 (godrejproperties.com/investors/financials).",
  hyderabadProjects: [
    'Godrej Regal Pavilion, Rajendra Nagar, Hyderabad',
    'Godrej Brooklyn Avenue, Kukatpally, Hyderabad',
    'Godrej Madison Avenue, Kokapet, Hyderabad',
  ],
};

// Grounded FAQs only (no invented dates, distances, or level counts)
export const FAQS: FaqEntry[] = [
  {
    question: 'Where is Godrej Epoque located?',
    answer:
      'Godrej Epoque is located in Neopolis, Kokapet, Hyderabad (Survey No. 239 & 240, Plot No. 16, Kokapet, Gandipet, Ranga Reddy, 500075).',
  },
  {
    question: 'What are the apartment sizes and current offer prices?',
    answer:
      '3 BHK Premium (1,960 sq ft saleable) starts at ₹2.60 Cr* (post ₹15L benefit), 3 BHK Luxe (2,200–2,500 sq ft) at ₹3.10 Cr* (post ₹20L benefit), 3 BHK Grande (2,700 sq ft) at ₹3.60 Cr* (post ₹25L benefit), and 4 BHK (3,150–3,236 sq ft) at ₹4.35 Cr* (post ₹30L benefit). Unlock the complete cost sheet by submitting the enquiry form.',
  },
  {
    question: 'What is the total land area of the project?',
    answer: 'Godrej Epoque spans 5.02 acres in Neopolis, Kokapet, Hyderabad.',
  },
  {
    question: 'How is saleable area and carpet area measured in the plans?',
    answer:
      'All dimensions are structure to structure. Carpet area is calculated from the unfinished wall and includes toilet and utility ledge walls. Balcony area includes up-stands.',
  },
  {
    question: 'What amenities are inside The Grand Prism clubhouse?',
    answer:
      'The Grand Prism includes a spa, sauna and Jacuzzi, meditation room, Pilates, dance/Zumba space, infinity pool, heated pool, gym, squash court, badminton court, indoor games, business lounge, co-working spaces, conference room, reading lounge, banquet hall, party room, theatre/AV room, music room, and guest rooms.',
  },
  {
    question: 'What outdoor and rooftop terrace spaces are planned?',
    answer:
      'Ground-level outdoors include a jogging track, forest walk, pickleball court, cricket practice pitch, kids play area, pet park, and celebration lawn. Terrace amenities include yoga and party lawns, working pods, constellation plaza, zen garden, and Glasshouse Suite: Le Parlour and Le Gourmet.',
  },
  {
    question: 'What are the Telangana RERA and HMDA permit details?',
    answer:
      'Project TGRERA No. is P02400011291 (rera.telangana.gov.in) and the HMDA Permit No. is 2439/HMDA/SWBP/2026.',
  },
  {
    question: 'How can I unlock floor plans, payment schedule, or book a site visit?',
    answer:
      'Submit the quick enquiry form on this page to unlock all detailed floor plans and pricing, or call/WhatsApp KONU Proptech on 9100505070.',
  },
];

// Copied verbatim from Epoque_Flipchart_6c670edd.pdf page 1 footer (and unit_plan_e58eb65c.pdf page 20)
export const VERBATIM_DISCLAIMER =
  'RERA Registered. RERA No: P02400011291; Project: Godrej Epoque, Permit No: 2439/HMDA/SWBP/2026 Website: https://rera.telangana.gov.in/. Survey No.: 239 & 240, Plot No. Of Site: 16, at koKapet, Gandipet, Ranga Reddy, 500075. AI generated image used for representational purpose only. The images contain artist’s impressions. No warranty is expressly or impliedly given that the completed development will comply in any degree with such artist’s impression as depicted. The furniture, accessories, paintings, plantations, landscaping, items, electronic goods, additional fittings/fixtures, decorative items, false ceiling including finishing materials, specifications, shades, sizes and colour of the tiles, etc. shown in the image are only indicative in nature and are only for the purpose of illustrating/indicating a conceived layout and do not form part of the standard specifications/amenities/services to be provided in the unit and/or the Project. The Sale is subject to terms of Application Form and Agreement for Sale. All specifications of the unit shall be as per the final agreement between the Parties. Recipients are advised to apprise themselves of the necessary and relevant information of the project prior to making any purchase decisions. The official website of Godrej Properties Ltd. is www.godrejproperties.com. Please do not rely on the information provided on any other website. T&C Apply.';
