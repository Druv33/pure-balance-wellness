// Single editable source for Pure Balance content.
// Facts and studio photos were verified from Google Business Profile & Instagram (@purebalance_withpooja) on 15 December 2026.

import entranceSign from "@/assets/entrance-sign-1400.webp.asset.json";
import entranceSignSm from "@/assets/entrance-sign-720.webp.asset.json";
import entranceWall from "@/assets/entrance-wall-1400.webp.asset.json";
import entranceWallSm from "@/assets/entrance-wall-720.webp.asset.json";
import outdoorYoga from "@/assets/outdoor-yoga-1400.webp.asset.json";
import outdoorYogaSm from "@/assets/outdoor-yoga-720.webp.asset.json";
import soundBowls from "@/assets/sound-bowls-1400.webp.asset.json";
import soundBowlsSm from "@/assets/sound-bowls-720.webp.asset.json";
import soundSession from "@/assets/sound-session-1400.webp.asset.json";
import soundSessionSm from "@/assets/sound-session-720.webp.asset.json";
import studioClass from "@/assets/studio-class-1400.webp.asset.json";
import studioClassSm from "@/assets/studio-class-720.webp.asset.json";

export type Media = {
  src: string;
  alt: string;
  width: number;
  height: number;
  srcSet?: string;
  /** CSS object-position for tight crops, e.g. "50% 30%". */
  focus?: string;
  /** Short visible label, e.g. the setting. */
  caption?: string;
};

type Asset = { url: string };
function photo(
  large: Asset,
  small: Asset,
  width: number,
  height: number,
  alt: string,
  extra: Partial<Media> = {},
): Media {
  return { src: large.url, srcSet: `${small.url} 720w, ${large.url} 1400w`, width, height, alt, ...extra };
}

// Verified photos published by Pure Balance Yoga & Wellness Studio on Google Business Profile.
export const photos = {
  studioClass: photo(
    studioClass,
    studioClassSm,
    1400,
    1866,
    "Students seated in guided meditation on mats on the warm timber floor of Pure Balance studio in Vesu",
    { focus: "50% 58%", caption: "Vesu Studio" },
  ),
  soundBowls: photo(
    soundBowls,
    soundBowlsSm,
    1400,
    1866,
    "Pooja Garg seated with Himalayan brass singing bowls arranged around a woven mat at Pure Balance",
    { focus: "50% 35%", caption: "Sound Healing" },
  ),
  soundSession: photo(
    soundSession,
    soundSessionSm,
    1400,
    1866,
    "A group seated on mats around singing bowls during an evening sound healing session in Vesu",
    { focus: "50% 52%", caption: "Group Sound Bath" },
  ),
  outdoorYoga: photo(
    outdoorYoga,
    outdoorYogaSm,
    1400,
    1050,
    "Two practitioners performing a partner yoga flow outdoors on a sunlit lawn",
    { focus: "50% 45%", caption: "Outdoor Yoga" },
  ),
  entranceWall: photo(
    entranceWall,
    entranceWallSm,
    1400,
    1866,
    "Pure Balance Yoga & Wellness Studio shopfront at night, warmly lit with floor lamps",
    { focus: "50% 50%", caption: "Studio Front" },
  ),
  entranceSign: photo(
    entranceSign,
    entranceSignSm,
    1400,
    1866,
    "Glass-front entrance of Pure Balance with Pooja at Rajmahal Complex, Vesu, decorated with marigolds",
    { focus: "50% 32%", caption: "Rajmahal Complex" },
  ),
};

export type StudioEvent = {
  title: string;
  /** ISO dates (YYYY-MM-DD), read as Asia/Kolkata. */
  startsOn: string;
  endsOn: string;
  location: string;
  summary: string;
  image: Media | null;
};

export type GalleryCategory = "All Spaces" | "Sound Healing" | "Yoga & Meditation" | "Studio & Outdoor";

export type GalleryItem = {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<GalleryCategory, "All Spaces">;
  featured?: boolean;
  media: Media;
};

export type ReelItem = {
  id: string;
  title: string;
  setting: string;
  kind: string;
  duration: string;
  href: string;
  cover: Media;
};

const phoneE164 = "+919173542689";
const placeId = "ChIJb2dMaUJT4DsRIKA_0w4Ma2o";

export const site = {
  name: "Pure Balance Yoga & Wellness Studio",
  shortName: "Pure Balance",
  wordmarkSub: "Yoga & Wellness · Vesu",
  instructor: "Pooja Garg",
  locationLabel: "Yoga & Wellness · Vesu, Surat",
  headline: "Make space for balance.",
  subhead: "Guided yoga, meditation and sound healing with Pooja Garg.",
  introHeading: "Creating stillness, crafted for your rhythm.",
  intro:
    "A peaceful, women-owned sanctuary in Vesu for authentic yoga, pranayama, meditation and singing-bowl sound healing — led personally by Pooja Garg at Rajmahal Complex, near Hills High School.",

  phoneE164,
  phoneDisplay: "+91 91735 42689",
  whatsappNumber: "919173542689",

  address: {
    line1: "UG-113A, Rajmahal Complex",
    line2: "near Hills High School, Vesu",
    city: "Surat",
    region: "Gujarat",
    postalCode: "395007",
    landmark: "Near Hills High School, Vesu",
  },

  links: {
    call: `tel:${phoneE164}`,
    whatsapp:
      "https://api.whatsapp.com/send?phone=919173542689&text=Hi%20Pooja%2C%20I%27d%20like%20to%20know%20more%20about%20sessions%20at%20Pure%20Balance%20in%20Vesu.",
    instagram: "https://www.instagram.com/purebalance_withpooja/",
    instagramHandle: "@purebalance_withpooja",
    googleProfile: "https://maps.google.com/maps?cid=7668236048341639200",
    directions: `https://www.google.com/maps/dir/?api=1&destination=Pure+Balance+Yoga+%26+Wellness+Studio%2C+Vesu%2C+Surat&destination_place_id=${placeId}`,
    mapEmbed:
      "https://www.google.com/maps?q=Pure+Balance+Yoga+%26+Wellness+Studio%2C+Rajmahal+Complex%2C+Vesu%2C+Surat&output=embed",
  },

  hours: {
    label: "Studio opening hours",
    rows: [
      { days: "Monday to Friday", times: ["7:00 – 9:00 AM", "2:00 – 8:00 PM"] },
      { days: "Saturday and Sunday", times: ["Closed"] },
    ],
    timezone: "IST",
    note: "Appointment & batch confirmation via WhatsApp.",
  },

  rating: { show: true, value: "4.9", count: 52, observedOn: "15 December 2026" },

  reviewThemes: [
    { title: "Patient instruction" },
    { title: "Personal attention" },
    { title: "A welcoming atmosphere" },
  ],

  featuredReview: {
    quote:
      "I started my yoga journey with Pooja ma'am as a beginner — this is the best decision ever. Clean facility, caring guidance and truly authentic yoga in Vesu. Highly recommend!",
    author: "Rishi Garg",
    meta: "YOGA & WELLNESS · GOOGLE REVIEW · 2026",
    photo: photos.studioClass,
  },

  reviewQuotes: [
    {
      quote:
        "She is the best motivator and makes sure we reach our goals with a family-like environment that creates positivity and power.",
      author: "Ruchi Doshi",
      tag: "Regular Member · Google Review",
    },
    {
      quote:
        "Pure Balance Yoga & Wellness Studio changed my mind about yoga for stress relief with their caring approach and clean facility. Truly grateful for the experience.",
      author: "Chitra",
      tag: "4th Month Member · Google Review",
    },
    {
      quote:
        "The trainers are very knowledgeable and help everyone feel welcome. It feels like a warm community — I always leave feeling relaxed and happy.",
      author: "Pal",
      tag: "Verified Student · 5.0 Rating",
    },
    {
      quote:
        "I feel proud and happy to be a part of Pure Balance. One of the best yoga and sound healing studios in Vesu, Surat.",
      author: "Saurabh Jain",
      tag: "Studio Member · Google Review",
    },
  ],

  galleryCategories: [
    "All Spaces",
    "Sound Healing",
    "Yoga & Meditation",
    "Studio & Outdoor",
  ] as readonly GalleryCategory[],

  galleryItems: [
    {
      id: "timber-hall",
      title: "Timber-Floor Meditation Sanctuary",
      subtitle: "Calm morning & evening batches in Vesu",
      category: "Yoga & Meditation",
      featured: true,
      media: photos.studioClass,
    },
    {
      id: "singing-bowls",
      title: "Himalayan Singing Bowl Setup",
      subtitle: "Acoustic resonance & nervous-system rest",
      category: "Sound Healing",
      media: photos.soundBowls,
    },
    {
      id: "sound-circle",
      title: "Group Sound Bath Circle",
      subtitle: "Deep meditative listening sessions",
      category: "Sound Healing",
      media: photos.soundSession,
    },
    {
      id: "outdoor-flow",
      title: "Outdoor Partner Yoga Flow",
      subtitle: "Morning lawn practice & community sessions",
      category: "Studio & Outdoor",
      media: photos.outdoorYoga,
    },
    {
      id: "studio-front",
      title: "Evening Lamp-Lit Studio Front",
      subtitle: "Peaceful atmosphere at Rajmahal Complex",
      category: "Studio & Outdoor",
      media: photos.entranceWall,
    },
    {
      id: "marigold-entrance",
      title: "Pure Balance Entrance, Vesu",
      subtitle: "UG-113A, near Hills High School",
      category: "Studio & Outdoor",
      media: photos.entranceSign,
    },
  ] as GalleryItem[],

  experiences: [
    {
      id: "yoga" as const,
      number: "01",
      title: "Guided Yoga Classes",
      text: "Hatha, Vinyasa, women's special batches, posture correction and weight-toning flows — tailored for both complete beginners and regular practitioners.",
      action: "ENQUIRE",
      image: photos.studioClass,
    },
    {
      id: "sound" as const,
      number: "02",
      title: "Sound Healing & Singing Bowls",
      text: "Settle comfortably on a mat while Pooja plays handcrafted brass singing bowls to release emotional clutter, deep tension and mental fatigue.",
      action: "ENQUIRE",
      image: photos.soundBowls,
    },
    {
      id: "meditation" as const,
      number: "03",
      title: "Meditation & Breathwork",
      text: "Structured pranayama, guided mindfulness and stress-relief breathing techniques that restore mental clarity and everyday emotional balance.",
      action: "ENQUIRE",
      image: photos.soundSession,
    },
    {
      id: "help" as const,
      number: "04",
      title: "Holistic Wellness & Outdoor Flows",
      text: "Personalised nutrition guidance, restorative mobility and refreshing outdoor group yoga sessions designed around your lifestyle goals.",
      action: "ENQUIRE",
      image: photos.outdoorYoga,
    },
  ],

  journeySteps: [
    {
      number: "01",
      tag: "STEP 01 · DISCOVER",
      title: "Choose Your Practice",
      text: "Pick yoga, meditation, sound healing — or simply tell Pooja how you want to feel and she will guide you to the ideal starting batch.",
      cta: "Help me choose",
      experienceId: "help" as const,
    },
    {
      number: "02",
      tag: "STEP 02 · CONNECT",
      title: "Confirm Timing on WhatsApp",
      text: "Choose a preferred weekday morning (7–9 AM) or afternoon/evening (2–8 PM) window. The studio shares batch availability, fees and what to bring.",
      cta: "Check batch slots",
      experienceId: "yoga" as const,
    },
    {
      number: "03",
      tag: "STEP 03 · ARRIVE",
      title: "Step Into the Vesu Studio",
      text: "Visit UG-113A, Rajmahal Complex, near Hills High School, Vesu. Mats and props are available at the studio, with easy on-site parking.",
      cta: "Open directions",
      href: `https://www.google.com/maps/dir/?api=1&destination=Pure+Balance+Yoga+%26+Wellness+Studio%2C+Vesu%2C+Surat&destination_place_id=${placeId}`,
    },
    {
      number: "04",
      tag: "STEP 04 · PRACTICE",
      title: "Build Your Weekly Rhythm",
      text: "Experience patient, personal attention in small batches that help you build strength, flexibility and calm — week after week.",
      cta: "Plan your first session",
      experienceId: "sound" as const,
    },
  ],

  about: {
    eyebrow: "MEET THE FOUNDER",
    roleLine: "FOUNDER · YOGA, NUTRITION & SOUND HEALING COACH",
    quote: "“True wellness isn't rushed — it begins the moment you make space to breathe.”",
    roles: "Yoga, nutrition and wellness coach. Sound healer.",
    bio: "Pooja Garg leads every yoga, pranayama and sound-healing session at Pure Balance in Vesu with warmth and personal attention. Blending traditional yogic alignment, acoustic sound therapy and practical nutrition coaching, she helps beginners and seasoned practitioners alike feel grounded, stronger and deeply restored.",
  },

  studioMoments: [
    {
      badge: "STUDIO SPACE",
      title: "Inside Our Calm Timber-Floor Studio",
      media: photos.soundSession,
      wide: true,
    },
    {
      badge: "VESU ENTRANCE",
      title: "Welcome to Rajmahal Complex",
      media: photos.entranceSign,
      wide: false,
    },
    {
      badge: "COMMUNITY",
      title: "Evening Glow at Pure Balance",
      media: photos.entranceWall,
      wide: false,
    },
  ],

  // Instagram Reels & Story Highlights — every card paired with verified studio imagery + original Instagram link.
  reels: [
    {
      id: "vesu-studio",
      title: "Inside the Vesu Studio",
      setting: "VESU STUDIO",
      kind: "STORY HIGHLIGHT",
      duration: "0:18 · STUDIO TOUR",
      href: "https://www.instagram.com/stories/highlights/17923466310188229/",
      cover: photos.studioClass,
    },
    {
      id: "sound-healing",
      title: "Singing Bowl Sound Healing",
      setting: "SOUND HEALING",
      kind: "STORY HIGHLIGHT",
      duration: "0:24 · SOUND BATH",
      href: "https://www.instagram.com/stories/highlights/17989090931692862/",
      cover: photos.soundBowls,
    },
    {
      id: "outdoor-practice",
      title: "Yoga Practice, Outdoors",
      setting: "OUTDOOR REEL",
      kind: "INSTAGRAM REEL",
      duration: "0:15 · VIDEO REEL",
      href: "https://www.instagram.com/purebalance_withpooja/reel/DgrJmzptorg/",
      cover: photos.outdoorYoga,
    },
    {
      id: "outdoor-flow",
      title: "Mindful Yoga Flow, Outdoors",
      setting: "YOGA FLOW",
      kind: "INSTAGRAM REEL",
      duration: "0:21 · VIDEO REEL",
      href: "https://www.instagram.com/purebalance_withpooja/reel/DgmCTo2sulc/",
      cover: photos.soundSession,
    },
    {
      id: "workshops",
      title: "Workshops & Gatherings",
      setting: "COMMUNITY",
      kind: "STORY HIGHLIGHT",
      duration: "0:16 · HIGHLIGHTS",
      href: "https://www.instagram.com/stories/highlights/17895272022336950/",
      cover: photos.entranceSign,
    },
  ] as ReelItem[],

  // Only current, confirmed events. The block hides itself when this is empty or expired.
  events: [] as StudioEvent[],

  faq: [
    {
      q: "I’m completely new to yoga. Where should I start?",
      a: "No prior experience is needed. Tell Pooja what you’re looking for and she will recommend the right beginner batch or sound-healing session. Tap Plan Your First Session and choose “Help me choose” if you’re unsure.",
    },
    {
      q: "How can I check fees and batch timings?",
      a: "Fees and batch slots depend on the program you choose, so the studio shares them directly on WhatsApp or call (+91 91735 42689). We are open Monday to Friday, 7:00–9:00 AM and 2:00–8:00 PM IST.",
    },
    {
      q: "Do I need to bring my own yoga mat?",
      a: "The studio provides clean mats and props, though you are always welcome to bring your own mat and a water bottle for comfort.",
    },
    {
      q: "Where is the studio entrance located?",
      a: "Pure Balance is at UG-113A, Rajmahal Complex, near Hills High School, Vesu, Surat 395007. Use Get Directions in the Visit section to open the exact Google Maps pin.",
    },
  ],

  media: {
    logo: null as Media | null,
    // Full-bleed studio photos that smoothly crossfade behind the opening hero text.
    heroSlides: [
      photos.soundBowls,
      photos.studioClass,
      photos.soundSession,
      photos.outdoorYoga,
      photos.entranceWall,
    ] as Media[],
    yoga: photos.outdoorYoga as Media | null,
    meditation: photos.studioClass as Media | null,
    sound: photos.soundBowls as Media | null,
    gallery: [photos.soundSession, photos.entranceWall] as Media[],
    pooja: photos.soundBowls as Media | null,
    entrance: photos.entranceSign as Media | null,
  },

  seo: {
    title: "Yoga & Sound Healing in Vesu, Surat | Pure Balance with Pooja Garg",
    description:
      "Guided yoga, meditation and singing-bowl sound healing with Pooja Garg at Pure Balance Yoga & Wellness Studio in Vesu, Surat. View studio photos, Instagram reels, timings and WhatsApp booking.",
  },
};

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
