// ============================================================
// Site Configuration — Marsella Maria Goretti Sebayang Portfolio
// ============================================================

// --- Site ---

export interface SiteConfig {
  language: string
  brandName: string
}

export const siteConfig: SiteConfig = {
  language: "en",
  brandName: "MARSELLA",
}

// --- Navigation ---

export interface NavigationConfig {
  menuLabel: string
  closeLabel: string
  fullscreenMenuLinks: { label: string; target: string }[]
  menuSideInfo: string[]
}

export const navigationConfig: NavigationConfig = {
  menuLabel: "MENU",
  closeLabel: "CLOSE",
  fullscreenMenuLinks: [
    { label: "THE ROOMS", target: "hero" },
    { label: "MY STORY", target: "consciousness" },
    { label: "WANDERLUST", target: "lighthouse" },
    { label: "GALLERY", target: "waves-gallery" },
    { label: "DREAMS", target: "waves-video" },
  ],
  menuSideInfo: [
    "MARSELLA MARIA",
    "GORETTI SEBAYANG",
    "CREATIVE SOUL",
    "INDONESIA",
  ],
}

// --- Hero Room Gallery ---

export interface RoomConfig {
  name: string
  className: string
  theme: "light" | "dark"
  images: {
    back: string[]
    left: string[]
    right: string[]
  }
}

export interface HeroConfig {
  mainTitle: string
  rooms: RoomConfig[]
  metaLines: string[]
}

export const heroConfig: HeroConfig = {
  mainTitle: "Marsella Maria",
  rooms: [
    {
      name: "The Creative Space",
      className: "room--waves",
      theme: "dark",
      images: {
        back: ["images/rooms/room1-back.jpg"],
        left: ["images/rooms/room1-left.jpg"],
        right: ["images/rooms/room1-right.jpg"],
      },
    },
    {
      name: "The Explorer",
      className: "room--monk",
      theme: "light",
      images: {
        back: ["images/rooms/room2-back.jpg"],
        left: ["images/rooms/room2-left.jpg"],
        right: ["images/rooms/room2-right.jpg"],
      },
    },
    {
      name: "The Artist",
      className: "room--lighthouse",
      theme: "dark",
      images: {
        back: ["images/rooms/room3-back.jpg"],
        left: ["images/rooms/room3-left.jpg"],
        right: ["images/rooms/room3-right.jpg"],
      },
    },
    {
      name: "The Connector",
      className: "room--orlando",
      theme: "light",
      images: {
        back: ["images/rooms/room4-back.jpg"],
        left: ["images/rooms/room4-left.jpg"],
        right: ["images/rooms/room4-right.jpg"],
      },
    },
  ],
  metaLines: [
    "A Personal Brand Journey",
    "Creativity · Exploration · Connection",
    "Indonesia — Jakarta — The World",
  ],
}

// --- Particle Sculpture ---

export interface ParticleConfig {
  sectionLabel: string
  title: string
  paragraphs: string[]
  quote: string
}

export const particleConfig: ParticleConfig = {
  sectionLabel: "02 / MY STORY",
  title: "The Girl Behind the Handle",
  paragraphs: [
    "Hello, I am <em>Marsella Maria Goretti Sebayang</em> — a creative soul born and raised in Indonesia, navigating life with curiosity, passion, and an eye for beauty in the everyday. Through my lens, I capture moments that tell stories and build bridges between brands and the people who love them.",
    "My journey began with a simple desire to express — through words, through images, through the careful curation of spaces and experiences. What started as personal creative exploration has evolved into a platform where authenticity meets aspiration, where I collaborate with brands that resonate with my values and vision.",
    "I believe in the power of genuine connection. In a world of fleeting digital moments, I strive to create content that lingers — content that inspires, that sparks joy, that makes someone pause and feel something real. Whether it is a sun-drenched travel diary, a carefully styled flat lay, or a candid story shared over coffee, every piece is a fragment of my truth.",
    "Based in Indonesia but endlessly inspired by the world, I am always expanding my horizons — seeking new brand partnerships, creative collaborations, and opportunities to grow. If you are looking for someone who brings heart, style, and authenticity to every project, let us create something beautiful together.",
  ],
  quote: "Authenticity is the most beautiful kind of artistry.",
}

// --- Lighthouse Video ---

export interface LighthouseVideoConfig {
  sectionLabel: string
  dataPoints: string[]
  description: string
  videoPath: string
}

export const lighthouseVideoConfig: LighthouseVideoConfig = {
  sectionLabel: "WANDERLUST",
  dataPoints: [
    "BALI RICE TERRACES · TEGALLALANG",
    "MT. BATUR SUNRISE TREK · 1,717M",
    "JAKARTA STREET MARKETS · CANDID MOMENTS",
  ],
  description: "Every journey leaves a mark on the soul. These are the places that shaped my perspective.",
  videoPath: "videos/lighthouse.mp4",
}

// --- Waves Video ---

export interface WavesVideoConfig {
  sectionLabel: string
  title: string
  ctaText: string
  videoPath: string
}

export const wavesVideoConfig: WavesVideoConfig = {
  sectionLabel: "05 / DREAMS",
  title: "Let Us Create Something Beautiful",
  ctaText: "CONNECT WITH ME",
  videoPath: "videos/waves.mp4",
}

// --- Image Gallery ---

export interface GalleryItem {
  src: string
  caption: string
  description: string
}

export interface GalleryConfig {
  sectionLabel: string
  sectionTitle: string
  items: GalleryItem[]
  lightboxCloseHint: string
}

export const galleryConfig: GalleryConfig = {
  sectionLabel: "04 / GALLERY",
  sectionTitle: "Moments & Memories",
  items: [
    {
      src: "images/gallery/item1.jpg",
      caption: "Elegant Evenings",
      description: "There is something magical about golden hour light filtering through sheer curtains, casting a warm glow on quiet moments of reflection. This captures the essence of finding beauty in stillness.",
    },
    {
      src: "images/gallery/item2.jpg",
      caption: "Morning Rituals",
      description: "Every morning begins with intention — a moment of self-care, a cup of matcha, and the promise of a new day. These small rituals ground me and set the tone for everything that follows.",
    },
    {
      src: "images/gallery/item3.jpg",
      caption: "Market Wanderings",
      description: "The vibrant energy of Indonesian markets — colorful textiles, the scent of spices, warm smiles from vendors. These are the moments that connect me to my roots and fill my heart with gratitude.",
    },
    {
      src: "images/gallery/item4.jpg",
      caption: "Café Chronicles",
      description: "Some of my best ideas are born over coffee. There is an art to slowing down, savoring a perfectly crafted latte, and letting the world unfold at its own pace.",
    },
    {
      src: "images/gallery/item5.jpg",
      caption: "Sacred Movements",
      description: "Yoga amidst the rice terraces — a practice of balance, breath, and being present. Nature is my sanctuary, and movement is my meditation.",
    },
    {
      src: "images/gallery/item6.jpg",
      caption: "Curated Spaces",
      description: "I believe the spaces we inhabit shape the lives we live. A well-styled bookshelf, soft ambient lighting, and carefully chosen objects create an environment that inspires creativity.",
    },
    {
      src: "images/gallery/item7.jpg",
      caption: "Golden Fields",
      description: "Standing in a field of wildflowers at sunset — a reminder that the simplest moments often hold the deepest beauty. This is where I feel most alive, most myself.",
    },
    {
      src: "images/gallery/item8.jpg",
      caption: "Gathering Moments",
      description: "There is an art to bringing people together. Beautiful food, warm candlelight, and meaningful conversation — these are the ingredients of memories that last a lifetime.",
    },
    {
      src: "images/gallery/item9.jpg",
      caption: "Cozy Corners",
      description: "Rainy days wrapped in a knit blanket, a good book, and a steaming cup of tea. These quiet moments of comfort are just as important as the grand adventures.",
    },
  ],
  lightboxCloseHint: "Press Esc or click outside to close",
}

// --- Footer ---

export interface FooterLinkColumn {
  heading: string
  links: string[]
}

export interface FooterConfig {
  linkColumns: FooterLinkColumn[]
  tickerWords: string[]
  copyright: string
}

export const footerConfig: FooterConfig = {
  linkColumns: [
    {
      heading: "THE ROOMS",
      links: ["The Creative Space", "The Explorer", "The Artist", "The Connector"],
    },
    {
      heading: "CONNECT",
      links: ["Instagram @fireselaa", "LinkedIn", "Collaborations", "Say Hello"],
    },
  ],
  tickerWords: [
    "CREATIVITY",
    "WANDERLUST",
    "AUTHENTIC",
    "CONNECTION",
    "INSPIRE",
    "DREAMER",
    "EXPLORE",
    "STORY",
    "BEAUTY",
    "PASSION",
  ],
  copyright: "© 2025 Marsella Maria Goretti Sebayang",
}
