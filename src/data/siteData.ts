export interface HeroSlide {
  id: string;
  eyebrow: string;
  highlightWord: string;
  headlineRest: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  primaryCtaLabel: string;
}

export interface SupportCard {
  id: string;
  number: string;
  icon: "meal" | "elder" | "children";
  title: string;
  description: string;
  metric: string;
  highlights: string[];
  image?: string;
}

export interface ImpactStat {
  id: string;
  target: number;
  suffix: string;
  label: string;
  accent: "orange" | "green";
}

export interface ProgramItem {
  id: string;
  icon: "ration" | "van" | "festival" | "relief";
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  location: string;
  initials: string;
  avatarTone: "green" | "orange";
  rating: number;
}

export interface StoryItem {
  id: string;
  title: string;
  date: string;
  location: string;
  excerpt: string;
  fullText: string[];
  image: string;
  imageAlt: string;
  mealsServedLabel: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

/**
 * CENTRALIZED MEDIA CONFIG
 * Swap any image URL/path here to update photos across the entire site.
 * All local assets live inside /public/images/
 */
export const SITE_MEDIA = {
  logo: "/images/donate-meal.webp",
  heroImage: "/images/gallery-elder.jpg",
  heroImageAlt:
    "South Indian volunteer warmly delivering a fresh hot steel tiffin meal to a smiling elderly Tamil grandfather doing vanakkam",
  aboutVideoThumbnail: "/images/gallery-van.jpg",
  aboutVideoAlt:
    "Donate Meal volunteers in green aprons serving hot lunch boxes from a mobile food van on a shaded Chennai street",
  /** Optional: replace with a real YouTube/Vimeo embed URL to embed live video */
  aboutVideoEmbedUrl: "",
  programsPortrait: "/images/story-rations.jpg",
  programsPortraitAlt:
    "Four smiling South Indian volunteers packing dry grocery ration kits inside a sunlit community hall",
  footerBackdrop: "/images/story-children.jpg",
} as const;

export const SITE_INFO = {
  name: "Donate Meal",
  legalName: "Donate Meal Charitable Trust",
  tagline: "Hunger Relief & Community Meal Support in South India",
  locationBadge: "Chennai, Tamil Nadu | Reg. Charitable Trust",
  address: "No. 42, Anna Salai, Teynampet, Chennai – 600018, Tamil Nadu, India",
  email: "info@donatemeal.org",
  phone: "+91 98400 00000",
  phoneHref: "tel:+919840000000",
  regNumber: "Reg. No. TN/CHE/2021/04819",
  taxExemption: "80G & 12A Certified NGO",
  costPerMealInr: 50,
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Programs", href: "#programs" },
  { label: "Impact", href: "#impact" },
  { label: "Stories", href: "#stories" },
  { label: "Contact", href: "#contact" },
] as const;

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: "slide-1",
    eyebrow: "Non-Profit Charitable Trust · South India",
    highlightWord: "Together,",
    headlineRest: "We Can End Hunger For Every Child",
    subtitle:
      "Every morning, our kitchens serve warm, nutritious South Indian meals to schoolchildren, abandoned elders, and daily-wage families across Tamil Nadu.",
    image: "/images/story-children.jpg",
    imageAlt:
      "Joyful South Indian schoolchildren smiling together over warm mid-day meals on stainless steel plates",
    imagePosition: "center 32%",
    primaryCtaLabel: "Donate Now",
  },
  {
    id: "slide-2",
    eyebrow: "Elder & Destitute Care · Chennai",
    highlightWord: "Nourishing",
    headlineRest: "Every Elder With Warmth & Dignity",
    subtitle:
      "Doorstep stainless-steel tiffin boxes and monthly grocery ration kits delivered personally by caring volunteers to seniors across 45+ centers.",
    image: "/images/gallery-elder.jpg",
    imageAlt:
      "Smiling elderly Tamil grandfather welcoming a Donate Meal volunteer with folded hands beside a steel tiffin box",
    imagePosition: "center 26%",
    primaryCtaLabel: "Sponsor a Meal",
  },
  {
    id: "slide-3",
    eyebrow: "Daily Anna Dhanam & Relief",
    highlightWord: "Sharing",
    headlineRest: "Fresh Festive Meals That Warm Hearts",
    subtitle:
      "From daily mobile lunch vans to banana-leaf Pongal feasts, every ₹50 donation serves one wholesome meal directly with zero middlemen.",
    image: "/images/story-pongal.jpg",
    imageAlt:
      "South Indian volunteers serving hot Pongal and vada on fresh green banana leaves to smiling senior residents",
    imagePosition: "center 30%",
    primaryCtaLabel: "Donate Now",
  },
];

export const SUPPORT_CARDS: SupportCard[] = [
  {
    id: "daily-drives",
    number: "01",
    icon: "meal",
    title: "Daily Meal Drives",
    description:
      "Freshly cooked, piping-hot South Indian meals prepared hygienically each morning at 4:30 AM and served warm with dignity across Chennai and nearby towns.",
    metric: "1,800+ hot meals served every morning",
    highlights: [
      "Balanced rice, sambar, poriyal & curd rice",
      "Biodegradable banana-leaf & steel plate service",
      "Zero-waste insulated mobile transport",
    ],
    image: "/images/gallery-van.jpg",
  },
  {
    id: "elder-care",
    number: "02",
    icon: "elder",
    title: "Elder & Destitute Care",
    description:
      "Compassionate doorstep steel tiffin boxes and monthly grocery kits supporting abandoned, frail, and bedridden senior citizens.",
    metric: "Doorstep Tiffin · 320+ Seniors",
    highlights: [
      "Soft, low-spice senior-friendly menus",
      "Friendly daily volunteer wellness check-in",
    ],
  },
  {
    id: "children-nutrition",
    number: "03",
    icon: "children",
    title: "Children's Nutrition",
    description:
      "Wholesome mid-day meal partnerships fueling attendance, energy, and brighter classrooms for underprivileged schoolchildren.",
    metric: "8 Partner Schools · 640+ Kids",
    highlights: [
      "Protein-rich dal, greens & seasonal sundal",
      "Stronger classroom focus & attendance",
    ],
  },
];

export const IMPACT_STATS: ImpactStat[] = [
  {
    id: "centers",
    target: 45,
    suffix: "+",
    label: "Daily Feeding Centers",
    accent: "orange",
  },
  {
    id: "meals",
    target: 69000,
    suffix: "+",
    label: "Meals Served Monthly",
    accent: "green",
  },
  {
    id: "volunteers",
    target: 437,
    suffix: "+",
    label: "Active Volunteers",
    accent: "orange",
  },
  {
    id: "drives",
    target: 170,
    suffix: "+",
    label: "Community Drives Held",
    accent: "green",
  },
];

export const PROGRAMS_LIST: ProgramItem[] = [
  {
    id: "ration-kits",
    icon: "ration",
    title: "Grocery Ration Kits",
    description:
      "Monthly essentials including rice, toor dal, cooking oil, and spices delivered to vulnerable families.",
  },
  {
    id: "mobile-van",
    icon: "van",
    title: "Mobile Food Van",
    description:
      "Insulated lunch vans carrying warm sambar rice and curd rice directly to transit hubs and hospital wards.",
  },
  {
    id: "festival-sponsorship",
    icon: "festival",
    title: "Festival Meal Sponsorship",
    description:
      "Celebrate birthdays, anniversaries, or Pongal & Diwali by sharing banana-leaf feasts with 50 to 500 souls.",
  },
  {
    id: "emergency-relief",
    icon: "relief",
    title: "Emergency Relief Food",
    description:
      "Rapid-response community kitchens deploying safe drinking water and hot food packs during floods and crises.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    quote:
      "We sponsored our parents' 40th wedding anniversary meals through Donate Meal. Receiving photos of smiling elders in Mylapore enjoying warm banana-leaf meals filled our entire family with gratitude.",
    author: "Meenakshi Sundaram",
    role: "Monthly Donor",
    location: "Chennai",
    initials: "MS",
    avatarTone: "green",
    rating: 5,
  },
  {
    id: "t2",
    quote:
      "After my husband passed, walking to the market became impossible. The volunteers bring a warm tiffin box every afternoon with a kind smile and genuine respect—they are like my own grandchildren.",
    author: "Kamala Ammal",
    role: "Senior Beneficiary",
    location: "Adyar",
    initials: "KA",
    avatarTone: "orange",
    rating: 5,
  },
  {
    id: "t3",
    quote:
      "Every weekend I spend three hours helping pack ration kits at the Teynampet kitchen. The cleanliness, transparent accounting, and respect shown to every guest make Donate Meal truly special.",
    author: "Karthikeyan Rajan",
    role: "Lead Volunteer",
    location: "Bengaluru & Chennai",
    initials: "KR",
    avatarTone: "green",
    rating: 5,
  },
];

export const LATEST_STORIES: StoryItem[] = [
  {
    id: "story-1",
    title: "Sunday Anna Dhanam Across 12 Chennai Halls",
    date: "March 18, 2026",
    location: "Mylapore & Triplicane",
    excerpt:
      "Over 1,800 elders and daily-wage workers gathered for freshly steamed rice, vegetable sambar, and sweet pongal served on banana leaves.",
    fullText: [
      "Early last Sunday morning, more than 60 Donate Meal volunteers arrived at our Teynampet community kitchen before sunrise to prepare a traditional South Indian feast.",
      "Freshly harvested vegetables, aromatic sambar, crispy appalam, rice, and warm jaggery pongal were transported in insulated stainless-steel drums to 12 local neighborhood halls across Mylapore, Triplicane, and Saidapet.",
      "Every guest was welcomed with water, seated comfortably, and served warmly on biodegradable green banana leaves—preserving both cultural dignity and environmental care.",
    ],
    image: "/images/gallery-van.jpg",
    imageAlt:
      "Donate Meal volunteers serving hot meal packs from a mobile food van to smiling elders in Chennai",
    mealsServedLabel: "1,850 Meals Served",
  },
  {
    id: "story-2",
    title: "Mid-Day Meals Brightening Rural Classrooms",
    date: "February 26, 2026",
    location: "Kanchipuram District",
    excerpt:
      "Nutritious steel-plate lunches have helped boost regular school attendance and energy levels across eight government primary schools.",
    fullText: [
      "A hungry child struggles to concentrate on lessons. Working closely with headmasters and local mothers' collectives, Donate Meal supplies balanced protein-rich mid-day lunches across eight schools in Kanchipuram.",
      "Each rotating weekly menu includes lentil sambar, seasonal greens poriyal, boiled sundal, and curd rice—cooked fresh every morning without preservatives.",
      "Teachers report stronger afternoon participation and a 22% improvement in consistent attendance over the last academic term.",
    ],
    image: "/images/story-children.jpg",
    imageAlt:
      "Smiling South Indian schoolchildren enjoying a warm mid-day meal on stainless steel plates",
    mealsServedLabel: "640 Kids Daily",
  },
  {
    id: "story-3",
    title: "Monthly Ration Drive Reaches 320 Families",
    date: "February 09, 2026",
    location: "Madurai & Coimbatore",
    excerpt:
      "Volunteers carefully packed 12 kg dry grocery kits containing rice, dal, spices, and cold-pressed oil to sustain households for a full month.",
    fullText: [
      "Beyond cooked meal drives, single-parent households and elderly couples need reliable pantry supplies to cook independently with dignity.",
      "This month, teams in Madurai and Coimbatore packed 320 reusable cloth bags filled with Ponni rice, toor dal, tamarind, turmeric, mustard, cooking oil, and nutritious ragi flour.",
      "Every kit is delivered directly to verified families with transparent batch tracking shared back to sponsoring donors.",
    ],
    image: "/images/story-rations.jpg",
    imageAlt:
      "South Indian volunteers packing burlap and cloth grocery ration kits in a sunlit community hall",
    mealsServedLabel: "320 Family Kits",
  },
  {
    id: "story-4",
    title: "Pongal Festive Feast Shared Across 6 Senior Homes",
    date: "January 16, 2026",
    location: "Madurai & Trichy",
    excerpt:
      "Fresh sakkarai pongal, vada, and traditional festive meals brought warmth, music, and smiles to 950 elderly residents during harvest week.",
    fullText: [
      "Festivals feel brightest when shared. During Pongal, our Madurai and Trichy volunteer chapters partnered with local farmers and generous sponsors to bring home-style festive banquets to six senior care homes.",
      "Menus featured aromatic ven pongal, jaggery-rich sakkarai pongal, crisp medu vada, vegetable kootu, and fresh bananas served warmly alongside classical music.",
      "Over 40 student volunteers spent the afternoon listening to elders' stories, turning a simple meal service into an unforgettable celebration of belonging.",
    ],
    image: "/images/story-pongal.jpg",
    imageAlt:
      "Smiling South Indian volunteers serving steaming pongal and vada on green banana leaves to joyful elderly residents",
    mealsServedLabel: "950 Festive Meals",
  },
  {
    id: "story-5",
    title: "Rain-Relief Kitchens Serve Flood-Hit Wards",
    date: "December 22, 2025",
    location: "Tambaram & Velachery",
    excerpt:
      "Rapid-response volunteer teams deployed mobile kitchens delivering 2,400 warm food packs and clean drinking water within hours of heavy rain.",
    fullText: [
      "When unexpected monsoon showers disrupted daily livelihoods in low-lying neighborhoods around Tambaram and Velachery, Donate Meal activated its emergency relief protocol before noon.",
      "Our central kitchen doubled output within three hours, preparing hygienic lemon rice, sambar rice, and bottled drinking water distributed safely by four mobile vans.",
      "Thanks to rapid donor support, over 2,400 warm packs reached stranded elders, hospital attendants, and daily-wage households over two critical days.",
    ],
    image: "/images/story-relief.jpg",
    imageAlt:
      "Volunteers in green aprons handing warm sealed food packets and drinking water to Chennai residents after rain",
    mealsServedLabel: "2,400 Relief Packs",
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    src: "/images/gallery-elder.jpg",
    alt: "Elderly grandfather thanking volunteer at doorstep",
    caption: "Doorstep tiffin delivery bringing smiles to senior citizens",
  },
  {
    id: "g2",
    src: "/images/gallery-van.jpg",
    alt: "Mobile food van serving hot lunch boxes",
    caption: "Mobile food van route near Government General Hospital, Chennai",
  },
  {
    id: "g3",
    src: "/images/story-children.jpg",
    alt: "Schoolchildren enjoying mid-day meals",
    caption: "Daily mid-day nutrition program in Kanchipuram",
  },
  {
    id: "g4",
    src: "/images/story-rations.jpg",
    alt: "Volunteers packing monthly grocery ration kits",
    caption: "Monthly dry grocery kit packing by weekend volunteers",
  },
  {
    id: "g5",
    src: "/images/story-pongal.jpg",
    alt: "Pongal banana-leaf meal served to joyful senior residents",
    caption: "Pongal festive banana-leaf feast across six senior care homes",
  },
  {
    id: "g6",
    src: "/images/story-relief.jpg",
    alt: "Volunteers distributing hot relief food packs and water after rain",
    caption: "Rapid-response rain-relief food distribution in Chennai",
  },
];

export const DONATION_TIERS = [
  { amount: 500, meals: 10, label: "10 Hot Meals", tag: "Starter" },
  { amount: 1500, meals: 30, label: "30 Hot Meals", tag: "Most Popular" },
  { amount: 3000, meals: 60, label: "60 Hot Meals", tag: "Community Hero" },
] as const;

export const SOCIAL_LINKS = [
  { name: "Facebook", icon: "bi-facebook", href: "#contact" },
  { name: "Instagram", icon: "bi-instagram", href: "#contact" },
  { name: "YouTube", icon: "bi-youtube", href: "#contact" },
  { name: "X / Twitter", icon: "bi-twitter-x", href: "#contact" },
] as const;
