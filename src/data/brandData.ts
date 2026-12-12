export type PageRoute =
  | '/'
  | '/flake-quartz'
  | '/solid-epoxy'
  | '/our-work'
  | '/about'
  | '/contact';

export const OFFICIAL_LINKS = {
  whatsapp: 'https://wa.me/message/F6MII6SPDFBMH1',
  phoneDisplay: '786-642-5226',
  phoneHref: 'tel:+17866425226',
  instagram: 'https://www.instagram.com/expoxyflooravalos/',
  instagramReels: 'https://www.instagram.com/expoxyflooravalos/reels/',
  facebook: 'https://www.facebook.com/477829875422227',
  facebookVideos: 'https://www.facebook.com/477829875422227/videos/',
  tiktok: 'https://www.tiktok.com/@rjoseavalos',
} as const;

export const BRAND_PROFILE = {
  name: 'AVALOS EPOXY FLOOR',
  legalName: 'Avalos Epoxy Floor, LLC',
  instagramHandle: '@expoxyflooravalos',
  tiktokHandle: '@rjoseavalos',
  serviceArea: 'Miami & South Florida',
  whatsappPrompt: 'Where is your project located?',
  heroVisual: {
    src: '/src/assets/images/hero_owner_crafted_epoxy_1797067501571.jpg',
    alt: 'Owner of Avalos Epoxy Floor standing proudly inside a completed luxury South Florida garage with mirror-gloss silver, charcoal, and cobalt flake quartz flooring',
  },
  ownerPhoto: {
    src: '/src/assets/images/avalos_owner.jpg',
    alt: 'Owner of Avalos Epoxy Floor wearing the official Avalos Epoxy Floor shirt with verified flooring services and 786-642-5226 contact',
    caption: 'Official Owner & Brand Card — Avalos Epoxy Floor (Miami & South Florida · 786-642-5226)',
  },
  verifiedOfferings: [
    'Epoxy Solid',
    'Epoxy Flake & Quartz',
    'Concrete Polishing',
    'Grinder & Sealer',
    'Industrial & Commercial Kitchens',
    'Certified Cove Base',
    'One-Day Installation (Qualifying Projects)',
  ],
} as const;

export interface ArchitecturalVisual {
  id: string;
  src: string;
  alt: string;
  category:
    | 'Garage Transformations'
    | 'Flake Quartz'
    | 'Solid Epoxy'
    | 'Residential'
    | 'Installation Process'
    | 'Before & After';
  title: string;
  caption: string;
  sourceLabel: string;
}

export const ARCHITECTURAL_VISUALS: ArchitecturalVisual[] = [
  {
    id: 'hero-garage-flake',
    src: '/src/assets/images/hero_luxury_garage_flake_1797065488957.jpg',
    alt: 'Luxury multi-car garage featuring seamless decorative grey and slate epoxy flake quartz flooring in bright architectural daylight',
    category: 'Garage Transformations',
    title: 'Multi-Bay Architectural Garage',
    caption:
      'Seamless decorative flake quartz flooring engineered for clean daily vehicle bays and bright architectural reflections.',
    sourceLabel: 'Conceptual System Visual · Flake Quartz Garage',
  },
  {
    id: 'flake-quartz-macro',
    src: '/src/assets/images/flake_quartz_closeup_1797065488074.jpg',
    alt: 'Close-up of decorative epoxy flake quartz surface showing dense mineral aggregates in titanium grey, silver, and warm stone tones',
    category: 'Flake Quartz',
    title: 'Decorative Flake Quartz Texture',
    caption:
      'Multi-tone mineral flake broadcast locked beneath a seamless, bright protective topcoat.',
    sourceLabel: 'Conceptual System Visual · Quartz Aggregate Detail',
  },
  {
    id: 'solid-epoxy-studio',
    src: '/src/assets/images/solid_epoxy_showroom_1797065488572.jpg',
    alt: 'Modern commercial automotive studio and gallery with a mirror-smooth deep slate solid epoxy floor reflecting overhead skylights',
    category: 'Solid Epoxy',
    title: 'Commercial Showroom Solid Epoxy',
    caption:
      'Monolithic solid-color epoxy finish delivering crisp skylight reflections across expansive commercial concrete.',
    sourceLabel: 'Conceptual System Visual · Commercial Solid Epoxy',
  },
  {
    id: 'residential-solid-ivory',
    src: '/src/assets/images/residential_solid_ivory_1797065488298.jpg',
    alt: 'Sunlit Miami contemporary residence interior with seamless warm-ivory satin solid epoxy concrete floor',
    category: 'Residential',
    title: 'South Florida Residential Living',
    caption:
      'Warm-ivory satin solid epoxy creating a continuous, joint-free architectural floor across sunlit interiors.',
    sourceLabel: 'Conceptual System Visual · Residential Solid Epoxy',
  },
  {
    id: 'grinding-prep-process',
    src: '/src/assets/images/installation_grinding_prep_1797065489137.jpg',
    alt: 'Flooring technician operating a commercial planetary diamond concrete grinder with dust extraction in a residential garage',
    category: 'Installation Process',
    title: 'Mechanical Diamond Concrete Prep',
    caption:
      'Thorough concrete grinding and dust extraction prepare the bare slab for lasting epoxy adhesion.',
    sourceLabel: 'Conceptual System Visual · Surface Preparation',
  },
  {
    id: 'before-after-split',
    src: '/src/assets/images/before_after_garage_split_1797065489140.jpg',
    alt: 'Side-by-side garage floor comparison showing raw untreated concrete slab next to a finished silver-slate flake quartz epoxy surface',
    category: 'Before & After',
    title: 'Raw Concrete to Seamless Flake Quartz',
    caption:
      'Visual contrast from dusty, hairline-cracked slab concrete to a crisp, easy-to-maintain flake quartz garage floor.',
    sourceLabel: 'Conceptual System Visual · Transformation Comparison',
  },
];

export interface VideoChannelFeature {
  id: 'tiktok' | 'facebook' | 'instagram';
  label: string;
  handle: string;
  headline: string;
  description: string;
  url: string;
  ctaLabel: string;
  highlights: string[];
}

export const VIDEO_FEATURES: VideoChannelFeature[] = [
  {
    id: 'tiktok',
    label: 'TikTok Videos',
    handle: '@rjoseavalos',
    headline: 'Live Floor Pours, Grinding & Flake Broadcasts',
    description:
      'Watch real-time installation clips straight from Avalos Epoxy Floor jobsites—planetary diamond grinding, full flake quartz broadcasts, and high-gloss solid epoxy pours.',
    url: OFFICIAL_LINKS.tiktok,
    ctaLabel: 'Watch All Videos on TikTok',
    highlights: [
      'Diamond Concrete Grinding & Dust Prep',
      'Full Epoxy Flake & Quartz Broadcasts',
      'Commercial Kitchen & Certified Cove Base',
      'Concrete Polishing & Sealer Applications',
    ],
  },
  {
    id: 'facebook',
    label: 'Facebook Videos',
    handle: 'Avalos Epoxy Floor',
    headline: 'Before-and-After Project Walkthroughs',
    description:
      'Browse full project video reels, residential garage upgrades, and commercial floor transformations published directly on our official Facebook page.',
    url: OFFICIAL_LINKS.facebookVideos,
    ctaLabel: 'Watch Facebook Video Reels',
    highlights: [
      'Residential Multi-Car Garage Transformations',
      'Epoxy Solid Monolithic Finishes',
      'Industrial & Commercial Kitchen Floors',
      'Miami & South Florida Jobsites',
    ],
  },
  {
    id: 'instagram',
    label: 'Instagram Reels',
    handle: '@expoxyflooravalos',
    headline: '98+ Posts & Transformation Reels',
    description:
      'Follow our verified Instagram gallery for daily reel updates, close-up flake quartz textures, and completed garage showcases across South Florida.',
    url: OFFICIAL_LINKS.instagramReels,
    ctaLabel: 'Open Instagram Reels',
    highlights: [
      'One-Day Installation Reel Highlights',
      'Decorative Quartz & Metallic Flake Blends',
      'Solid Epoxy Mirror Reflections',
      'Direct WhatsApp Estimate Access',
    ],
  },
];

export const PAGE_SEO: Record<PageRoute, { title: string; description: string }> = {
  '/': {
    title: 'Avalos Epoxy Floor | Flake Quartz & Solid Epoxy Flooring',
    description:
      'Professional flake quartz and solid epoxy flooring by Avalos Epoxy Floor in Miami & South Florida. Call 786-642-5226 or message us on WhatsApp.',
  },
  '/flake-quartz': {
    title: 'Epoxy Flake Quartz Flooring | Avalos Epoxy Floor',
    description:
      'Explore decorative epoxy flake quartz garage, residential, and commercial floor finishes installed by Avalos Epoxy Floor in Miami & South Florida.',
  },
  '/solid-epoxy': {
    title: 'Solid Epoxy Flooring | Avalos Epoxy Floor',
    description:
      'Seamless, smooth solid epoxy flooring for modern garages, residential interiors, and commercial spaces by Avalos Epoxy Floor.',
  },
  '/our-work': {
    title: 'Our Work & Project Videos | Avalos Epoxy Floor',
    description:
      'Explore Avalos Epoxy Floor installations, before-and-after concrete upgrades, and live project videos on TikTok, Facebook, and Instagram.',
  },
  '/about': {
    title: 'About Avalos Epoxy Floor | Miami & South Florida',
    description:
      'Meet the founder of Avalos Epoxy Floor, LLC and explore our epoxy flake quartz, solid epoxy, concrete polishing, and commercial kitchen flooring services.',
  },
  '/contact': {
    title: 'Contact & Free Quote | Avalos Epoxy Floor',
    description:
      'Request your free epoxy flooring quote from Avalos Epoxy Floor. Message us directly on WhatsApp or call 786-642-5226.',
  },
};
