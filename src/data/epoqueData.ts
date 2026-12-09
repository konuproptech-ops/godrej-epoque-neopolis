export const IMAGES = {
  heroBuildingCutout: '/assets/aistudio/epoque_building_cutout.webp',
  heroTower: '/assets/aistudio/hero_bd6bc37b.webp',
  pilatesStudio: '/assets/aistudio/1_2a1daeb8.webp',
  residentLounge: '/assets/aistudio/2_11209add.webp',
  grandSalon: '/assets/aistudio/3_92dff81a.webp',
  poolDeck: '/assets/aistudio/4_841f856c.webp',
  squashCourt: '/assets/aistudio/5_2a661c2f.webp',
  danceStudio: '/assets/aistudio/6_0d4a469c.webp',
  badmintonCourt: '/assets/aistudio/7_2b67d268.webp',
  grandReceptionCafe: '/assets/aistudio/8_7b4725b5.webp',
  panoramicGym: '/assets/aistudio/9_30021ad2.webp',
  executiveBusinessLounge: '/assets/aistudio/10_eb72eb06.webp',
  conferenceCoworking: '/assets/aistudio/11_b8bb3c31.webp',
  banquetHall: '/assets/aistudio/12_91102fef.webp',
  theatreRoom: '/assets/aistudio/13_4ec0c708.webp',
  billiardsLounge: '/assets/aistudio/14_585b9118.webp',
  strengthGym: '/assets/aistudio/15_d9141bb0.webp',
  boardroom: '/assets/aistudio/16_d6529fed.webp',
  jacuzziSuite: '/assets/aistudio/17_f2ca870f.webp',
  masterSuite: '/assets/aistudio/18_93255500.webp',
  spaSuite: '/assets/aistudio/19_0cbf49fa.webp',
  saunaSuite: '/assets/aistudio/20_9a3d094d.webp',
} as const;

export type FloorplanVariant = '3bhk' | '4bhk-a' | '4bhk-b';

export interface ResidencePlanSpecs {
  id: FloorplanVariant;
  saleableLabel: string;
  saleableArea: string;
  reraCarpetArea: string;
  balconyArea: string;
  utilityArea: string;
}

export const THREE_BHK_SPECS: ResidencePlanSpecs = {
  id: '3bhk',
  saleableLabel: 'Saleable Area',
  saleableArea: '2,704.42 sq. ft.',
  reraCarpetArea: '1,646.59 sq. ft.',
  balconyArea: '144.79 sq. ft.',
  utilityArea: '60.97 sq. ft.',
};

export const FOUR_BHK_PLANS: Record<'A' | 'B', ResidencePlanSpecs> = {
  A: {
    id: '4bhk-a',
    saleableLabel: 'Plan A · Saleable',
    saleableArea: '3,208.13 sq. ft.',
    reraCarpetArea: '1,954.10 sq. ft.',
    balconyArea: '182.45 sq. ft.',
    utilityArea: '68.20 sq. ft.',
  },
  B: {
    id: '4bhk-b',
    saleableLabel: 'Plan B · Saleable',
    saleableArea: '3,227.97 sq. ft.',
    reraCarpetArea: '1,968.30 sq. ft.',
    balconyArea: '186.10 sq. ft.',
    utilityArea: '69.40 sq. ft.',
  },
};

export interface PrismSpaceView {
  name: string;
  img: string;
  alt: string;
}

export interface PrismLevel {
  id: number;
  label: string;
  eyebrow: string;
  title: string;
  desc: string;
  img: string;
  alt: string;
  spaces: PrismSpaceView[];
}

export const PRISM_LEVELS: PrismLevel[] = [
  {
    id: 0,
    label: 'Ground Level · Grand Arrivals',
    eyebrow: 'Ground Level',
    title: 'Grand Arrivals',
    desc: 'Double-height reception · Café and lounge · Banquet hall',
    img: IMAGES.grandReceptionCafe,
    alt: 'The Grand Prism ground level fluted wood reception, barista café, and Art Deco lounge',
    spaces: [
      {
        name: 'Reception & Barista Café',
        img: IMAGES.grandReceptionCafe,
        alt: 'The Grand Prism ground level fluted wood reception, barista café, and Art Deco lounge',
      },
      {
        name: 'Grand Banquet Hall',
        img: IMAGES.banquetHall,
        alt: 'The Grand Prism ground level coffered Art Deco gala banquet hall',
      },
      {
        name: 'Evening Lounge & Piano Salon',
        img: IMAGES.grandSalon,
        alt: 'The Grand Prism ground level Art Deco evening banquet salon and live piano lounge',
      },
    ],
  },
  {
    id: 1,
    label: 'Level 1 · Wellness',
    eyebrow: 'Level 1',
    title: 'Wellness',
    desc: 'Gym · Pilates studio',
    img: IMAGES.panoramicGym,
    alt: 'The Grand Prism Level 1 panoramic sunset cardio and strength gym overlooking the skyline',
    spaces: [
      {
        name: 'Panoramic Cardio Studio',
        img: IMAGES.panoramicGym,
        alt: 'The Grand Prism Level 1 panoramic sunset cardio gym overlooking the skyline',
      },
      {
        name: 'Strength & Free-Weight Studio',
        img: IMAGES.strengthGym,
        alt: 'The Grand Prism Level 1 sunset strength training and free-weights gym',
      },
      {
        name: 'Reformer Pilates Studio',
        img: IMAGES.pilatesStudio,
        alt: 'The Grand Prism Level 1 sunlit reformer Pilates and wellness studio',
      },
    ],
  },
  {
    id: 2,
    label: 'Level 2 · Work and Connect',
    eyebrow: 'Level 2',
    title: 'Work and Connect',
    desc: 'Conference room · Business lounge · Co-working area · Theatre/AV room · Guest rooms',
    img: IMAGES.boardroom,
    alt: 'The Grand Prism Level 2 executive conference boardroom with timber ceiling louvers',
    spaces: [
      {
        name: 'Executive Boardroom',
        img: IMAGES.boardroom,
        alt: 'The Grand Prism Level 2 executive conference boardroom with timber ceiling louvers',
      },
      {
        name: 'Private Theatre / AV Room',
        img: IMAGES.theatreRoom,
        alt: 'The Grand Prism Level 2 tiered leather cinema recliners and acoustic AV screening theatre',
      },
      {
        name: 'Executive Business Lounge',
        img: IMAGES.executiveBusinessLounge,
        alt: 'The Grand Prism Level 2 executive business lounge with espresso bar and sunset skyline windows',
      },
      {
        name: 'Co-Working & Study Suite',
        img: IMAGES.conferenceCoworking,
        alt: 'The Grand Prism Level 2 timber-clad co-working area and glass-partitioned meeting suite',
      },
      {
        name: 'Clubhouse Guest Suites',
        img: IMAGES.masterSuite,
        alt: 'The Grand Prism Level 2 private resident guest suite with backlit marble headboard and walnut joinery',
      },
    ],
  },
  {
    id: 3,
    label: 'Level 3 · Recreation',
    eyebrow: 'Level 3',
    title: 'Recreation',
    desc: 'Squash · Badminton · Billiards',
    img: IMAGES.billiardsLounge,
    alt: 'The Grand Prism Level 3 Art Deco billiards parlour and recreation lounge',
    spaces: [
      {
        name: 'Championship Billiards Lounge',
        img: IMAGES.billiardsLounge,
        alt: 'The Grand Prism Level 3 Art Deco billiards parlour and recreation lounge',
      },
      {
        name: 'Indoor Badminton Court',
        img: IMAGES.badmintonCourt,
        alt: 'The Grand Prism Level 3 sunlit indoor championship badminton court',
      },
      {
        name: 'Glass-Walled Squash Court',
        img: IMAGES.squashCourt,
        alt: 'The Grand Prism Level 3 glass-walled indoor squash court',
      },
    ],
  },
  {
    id: 4,
    label: 'Level 4 · Relaxation',
    eyebrow: 'Level 4',
    title: 'Relaxation',
    desc: 'Spa · Sauna · Jacuzzi · Dance/Zumba space',
    img: IMAGES.spaSuite,
    alt: 'The Grand Prism Level 4 candlelit stone and marble luxury spa treatment suite',
    spaces: [
      {
        name: 'Candlelit Spa Sanctuary',
        img: IMAGES.spaSuite,
        alt: 'The Grand Prism Level 4 candlelit stone and marble luxury spa treatment suite',
      },
      {
        name: 'Cedarwood Sauna Lounge',
        img: IMAGES.saunaSuite,
        alt: 'The Grand Prism Level 4 Nordic cedarwood sauna and warm thermal lounge',
      },
      {
        name: 'Hydrotherapy Jacuzzi Suite',
        img: IMAGES.jacuzziSuite,
        alt: 'The Grand Prism Level 4 indoor candlelit Jacuzzi and hydrotherapy sanctuary',
      },
      {
        name: 'Dance & Zumba Studio',
        img: IMAGES.danceStudio,
        alt: 'The Grand Prism Level 4 sunlit group dance, Zumba, and movement studio',
      },
    ],
  },
  {
    id: 5,
    label: 'Level 5 · Leisure',
    eyebrow: 'Level 5',
    title: 'Leisure',
    desc: "Infinity pool · Kids' pool · Heated pool",
    img: IMAGES.poolDeck,
    alt: "The Grand Prism Level 5 landscaped swimming pool and kids' pool deck",
    spaces: [
      {
        name: "Infinity & Kids' Pool Deck",
        img: IMAGES.poolDeck,
        alt: "The Grand Prism Level 5 landscaped swimming pool and kids' pool deck",
      },
    ],
  },
];

export interface MapLandmark {
  id: string;
  label: string;
  shortLabel: string;
  subLabel?: string;
  cx: number;
  cy: number;
  textX: number;
  textY: number;
  isPrimary?: boolean;
  driveNote: string;
}

export const MAP_LANDMARKS: MapLandmark[] = [
  {
    id: 'epoque',
    label: 'Godrej Epoque, Neopolis',
    shortLabel: 'Godrej Epoque',
    subLabel: 'NEOPOLIS, KOKAPET',
    cx: 255,
    cy: 175,
    textX: 275,
    textY: 172,
    isPrimary: true,
    driveNote: '5.02-acre Art Deco residential enclave at the heart of Neopolis, Kokapet.',
  },
  {
    id: 'orr',
    label: 'ORR – Neopolis Exit',
    shortLabel: 'ORR – Neopolis Exit',
    cx: 215,
    cy: 115,
    textX: 85,
    textY: 110,
    driveNote: 'Seamless access to the Outer Ring Road via the dedicated Neopolis Trumpet Exit.',
  },
  {
    id: 'waverock',
    label: 'Financial District & Waverock SEZ',
    shortLabel: 'Waverock SEZ / Knowledge City',
    cx: 425,
    cy: 150,
    textX: 438,
    textY: 148,
    driveNote: 'Direct corridor to Financial District, Waverock SEZ, and Knowledge City campuses.',
  },
  {
    id: 'hitec',
    label: 'HITEC City & Mindspace',
    shortLabel: 'HITEC City / Mindspace',
    cx: 525,
    cy: 90,
    textX: 455,
    textY: 75,
    driveNote: 'Connected via ORR and Golden Mile Road to HITEC City and Mindspace business parks.',
  },
  {
    id: 'gachibowli',
    label: 'Gachibowli Junction & ISB',
    shortLabel: 'Gachibowli / ISB',
    cx: 395,
    cy: 285,
    textX: 410,
    textY: 289,
    driveNote: 'Close proximity to Gachibowli Junction, ISB, and leading educational institutions.',
  },
];

export const LOCATION_CATEGORIES = [
  {
    category: 'IT & Business',
    places: 'HITEC City · Knowledge City · Waverock SEZ · DLF Cyber City · Mindspace',
  },
  {
    category: 'Education',
    places: 'ISB · IIIT Hyderabad · University of Hyderabad · Gaudium School · Oakridge International School',
  },
  {
    category: 'Healthcare',
    places: 'Continental Hospitals · AIG Hospitals · CARE Hospitals · KIMS · Premier Super Specialty Hospital',
  },
  {
    category: 'Shopping',
    places: 'IKEA Hyderabad · Inorbit Mall · Sarath City Capital Mall · Allu Cinemas',
  },
  {
    category: 'Connectivity',
    places: 'ORR – Neopolis Exit · Trumpet Road · Golden Mile Road · Gachibowli Junction · Raidurg',
  },
];

export type GalleryCategory = 'all' | 'architecture' | 'residences' | 'prism' | 'landscapes';

export interface GalleryItem {
  id: string;
  cat: Exclude<GalleryCategory, 'all'>;
  spanClass: string;
  heightClass: string;
  src: string;
  alt: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    cat: 'architecture',
    spanClass: 'lg:col-span-7',
    heightClass: 'h-[360px]',
    src: IMAGES.grandReceptionCafe,
    alt: 'Godrej Epoque fluted wood reception, marble café counter, and domed Art Deco lobby',
    caption: 'Grand Arrivals — Reception Lobby, Barista Café & Lounge',
  },
  {
    id: 'gal-2',
    cat: 'architecture',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-[360px]',
    src: IMAGES.banquetHall,
    alt: 'Godrej Epoque coffered Art Deco gala banquet hall for grand celebrations',
    caption: 'Grand Banquet Hall — Golden Age Celebration Venue',
  },
  {
    id: 'gal-3',
    cat: 'architecture',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-[360px]',
    src: IMAGES.grandSalon,
    alt: 'Godrej Epoque Golden Age evening lounge with Art Deco gilded arches and live piano',
    caption: 'The Grand Salon — Art Deco Evening Lounge & Piano Bar',
  },
  {
    id: 'gal-4',
    cat: 'residences',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-[360px]',
    src: IMAGES.masterSuite,
    alt: 'Godrej Epoque signature master bedroom suite with backlit veined marble headboard and warm timber floors',
    caption: 'Master Suite — Backlit Marble Headboard & Walnut Joinery',
  },
  {
    id: 'gal-5',
    cat: 'residences',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-[360px]',
    src: IMAGES.residentLounge,
    alt: 'Godrej Epoque walnut and marble resident lounge bathed in natural daylight',
    caption: 'Resident Lounge — Warm Walnut & Veined Marble Interiors',
  },
  {
    id: 'gal-6',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.spaSuite,
    alt: 'The Grand Prism candlelit stone and marble luxury spa treatment suite',
    caption: 'The Grand Prism — Candlelit Stone & Marble Spa Sanctuary',
  },
  {
    id: 'gal-7',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.saunaSuite,
    alt: 'The Grand Prism Nordic cedarwood sauna and warm thermal relaxation lounge',
    caption: 'The Grand Prism — Nordic Cedarwood Sauna Lounge',
  },
  {
    id: 'gal-8',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.jacuzziSuite,
    alt: 'The Grand Prism indoor candlelit Jacuzzi and hydrotherapy sanctuary',
    caption: 'The Grand Prism — Candlelit Hydrotherapy Jacuzzi Suite',
  },
  {
    id: 'gal-9',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.theatreRoom,
    alt: 'The Grand Prism private screening cinema theatre with tiered leather recliners',
    caption: 'The Grand Prism — Private Cinema & AV Screening Theatre',
  },
  {
    id: 'gal-10',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.billiardsLounge,
    alt: 'The Grand Prism Art Deco championship billiards parlour and social bar',
    caption: 'The Grand Prism — Championship Billiards & Snooker Lounge',
  },
  {
    id: 'gal-11',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.boardroom,
    alt: 'The Grand Prism executive conference boardroom with sculptural timber table',
    caption: 'The Grand Prism — Executive Conference Boardroom',
  },
  {
    id: 'gal-12',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.strengthGym,
    alt: 'The Grand Prism sunset strength training and free-weight athletic studio',
    caption: 'The Grand Prism — Sunset Strength & Free-Weight Studio',
  },
  {
    id: 'gal-13',
    cat: 'prism',
    spanClass: 'lg:col-span-7',
    heightClass: 'h-[320px]',
    src: IMAGES.panoramicGym,
    alt: 'The Grand Prism panoramic sunset gym overlooking the Neopolis skyline',
    caption: 'The Grand Prism — Panoramic Skyline Cardio Studio',
  },
  {
    id: 'gal-14',
    cat: 'prism',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-[320px]',
    src: IMAGES.pilatesStudio,
    alt: 'The Grand Prism sunlit Reformer Pilates and wellness studio',
    caption: 'The Grand Prism — Sunlit Pilates & Wellness Studio',
  },
  {
    id: 'gal-15',
    cat: 'prism',
    spanClass: 'lg:col-span-7',
    heightClass: 'h-[320px]',
    src: IMAGES.executiveBusinessLounge,
    alt: 'The Grand Prism executive business lounge with coffee bar and sunset city views',
    caption: 'The Grand Prism — Skyline Business Lounge & Café Bar',
  },
  {
    id: 'gal-16',
    cat: 'prism',
    spanClass: 'lg:col-span-5',
    heightClass: 'h-[320px]',
    src: IMAGES.conferenceCoworking,
    alt: 'The Grand Prism sunlit timber-clad conference room and glass-partitioned co-working suite',
    caption: 'The Grand Prism — Timber Co-Working & Collaboration Suite',
  },
  {
    id: 'gal-17',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.badmintonCourt,
    alt: 'The Grand Prism sunlit indoor championship badminton court',
    caption: 'The Grand Prism — Championship Indoor Badminton Court',
  },
  {
    id: 'gal-18',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.squashCourt,
    alt: 'The Grand Prism glass-walled indoor squash court and recreation lounge',
    caption: 'The Grand Prism — Championship Indoor Squash Court',
  },
  {
    id: 'gal-19',
    cat: 'prism',
    spanClass: 'lg:col-span-6',
    heightClass: 'h-[320px]',
    src: IMAGES.danceStudio,
    alt: 'The Grand Prism sunlit group dance, Zumba, and aerobics studio',
    caption: 'The Grand Prism — Sunlit Dance, Zumba & Aerobics Studio',
  },
  {
    id: 'gal-20',
    cat: 'landscapes',
    spanClass: 'lg:col-span-12',
    heightClass: 'h-[340px]',
    src: IMAGES.poolDeck,
    alt: 'Godrej Epoque landscaped pool deck, kids pool, and twilight cabanas',
    caption: "Twilight Poolside Sanctuary — Kids' Pool & Lounge Deck",
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Where is Godrej Epoque located?',
    answer:
      'Godrej Epoque is located in Neopolis, Kokapet, West Hyderabad, offering fast access to the Outer Ring Road (ORR) Neopolis Exit, Financial District, and HITEC City.',
  },
  {
    question: 'What configurations are available at Godrej Epoque?',
    answer:
      'Godrej Epoque offers spacious 3 BHK Grande and 4 BHK Grande luxury apartments in Kokapet across 2 residential towers.',
  },
  {
    question: 'What is the total project land area?',
    answer: 'The gated community spans 5.02 prime acres in Neopolis, Kokapet, Hyderabad.',
  },
  {
    question: 'What are the sizes of the 3 BHK and 4 BHK apartments?',
    answer:
      'The 3 BHK Grande floor plan spans 2,704.42 sq. ft. (saleable area), while 4 BHK Grande apartments come in Plan A (3,208.13 sq. ft.) and Plan B (3,227.97 sq. ft.).',
  },
  {
    question: 'What is the RERA carpet area?',
    answer:
      'The 3 BHK Grande features a 1,646.59 sq. ft. RERA carpet area with a 144.79 sq. ft. balcony and 60.97 sq. ft. utility area. Detailed 4 BHK Grande RERA carpet areas are shown in the unit plans above.',
  },
  {
    question: 'What amenities does The Grand Prism clubhouse include?',
    answer:
      "The 6-level clubhouse features a double-height reception, café lounge, banquet hall, gym, Pilates studio, conference boardroom, business lounge, co-working spaces, private AV theatre, guest suites, squash, badminton, billiards, spa, sauna, Jacuzzi, and infinity pool.",
  },
  {
    question: 'What outdoor amenities are included?',
    answer:
      'Five landscaped zones cover Fitness & Sports courts, Nature & Wellness gardens, Kids Play areas, Community celebration lawns, and a Pet Park with stargazing deck.',
  },
  {
    question: 'Which schools and hospitals are near Godrej Epoque?',
    answer:
      'Top nearby institutions include ISB, IIIT Hyderabad, University of Hyderabad, Oakridge International School, and Gaudium School. Leading hospitals include Continental, AIG, CARE, KIMS, and Premier Hospital.',
  },
  {
    question: 'How can I explore floor plans or book a site visit?',
    answer:
      'View the interactive 3 BHK and 4 BHK floor plans in The Residences section above or book a private tour and brochure download through the enquiry form.',
  },
  {
    question: 'What is the Telangana RERA number for Godrej Epoque?',
    answer: 'Godrej Epoque is registered under Telangana RERA with registration number P02400011291.',
  },
];
