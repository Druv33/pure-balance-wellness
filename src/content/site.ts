// Single editable source for Pure Balance content.
// Facts were observed on the studio's Google profile and Instagram on 15 December 2026.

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
function photo(large: Asset, small: Asset, width: number, height: number, alt: string, extra: Partial<Media> = {}): Media {
  return { src: large.url, srcSet: `${small.url} 720w, ${large.url} 1400w`, width, height, alt, ...extra };
}

// Photos published by the studio on its own Google Business Profile, fetched 15 December 2026.
const photos = {
  studioClass: photo(studioClass, studioClassSm, 1400, 1866, "Five students seated in meditation on mats on the timber floor of the Pure Balance studio in Vesu", { focus: "50% 62%" }),
  soundBowls: photo(soundBowls, soundBowlsSm, 1400, 1866, "A sound healing set-up at Pure Balance: brass singing bowls arranged around a woven mat, with the teacher seated playing a bowl", { focus: "50% 40%" }),
  soundSession: photo(soundSession, soundSessionSm, 1400, 1866, "A group seated on mats around singing bowls during a sound session in the Pure Balance studio", { focus: "50% 55%" }),
  outdoorYoga: photo(outdoorYoga, outdoorYogaSm, 1400, 1050, "Two people practising a partner plank on yoga mats on a lawn", { caption: "Outdoor session" }),
  entranceWall: photo(entranceWall, entranceWallSm, 1400, 1866, "The Pure Balance shopfront at night, with posters about the studio's practices and lamps along the floor"),
  entranceSign: photo(entranceSign, entranceSignSm, 1400, 1866, "The glass-front entrance of the studio under the Pure Balance with Pooja sign, decorated with marigold garlands", { focus: "50% 32%" }),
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

const phoneE164 = "+919173542689";
const placeId = "ChIJb2dMaUJT4DsRIKA_0w4Ma2o";

export const site = {
  name: "Pure Balance Yoga & Wellness Studio",
  shortName: "Pure Balance",
  wordmarkSub: "with Pooja Garg",
  instructor: "Pooja Garg",
  locationLabel: "Yoga & Wellness · Vesu, Surat",
  headline: "Make space for balance.",
  subhead: "Guided yoga, meditation and sound healing with Pooja Garg.",
  intro:
    "A studio in Vesu for guided yoga, meditation and sound healing, led by Pooja Garg at Rajmahal Complex, near Hills High School.",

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
    whatsapp: "https://wa.me/919173542689",
    instagram: "https://www.instagram.com/purebalance_withpooja/",
    instagramHandle: "@purebalance_withpooja",
    googleProfile: "https://maps.app.goo.gl/FWw7jek7MmfC8bbd6",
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
    note: "Ask us for current class timings and availability.",
  },

  // Set `show` to false if the figures cannot be refreshed before launch.
  rating: { show: true, value: "4.9", count: 52, observedOn: "15 December 2026" },

  reviewThemes: [
    { title: "Patient instruction" },
    { title: "Personal attention" },
    { title: "A welcoming atmosphere" },
  ],
  // Add approved, accurately attributed excerpts here: { quote, author }.
  // Verbatim excerpts from public Google reviews, read on 15 December 2026.
  reviewQuotes: [
    {
      quote: "I started my yoga journey with Pooja ma'am as a beginner - this is the best decision ever.",
      author: "Rishi Garg",
    },
    {
      quote: "She is being the best motivator and makes sure we reach the goal with a family like environment that creates positivity and power.",
      author: "Ruchi Doshi",
    },
    {
      quote: "I feel proud and happy to be a part of Pure Balance.",
      author: "Saurabh jain",
    },
  ] as { quote: string; author: string }[],

  experiences: [
    {
      id: "yoga" as const,
      title: "Yoga Classes",
      text: "Guided movement, postures and breath in the Vesu studio. New to yoga? Ask Pooja which class fits your starting point.",
      action: "Ask About Yoga",
    },
    {
      id: "meditation" as const,
      title: "Meditation & Breathwork",
      text: "A guided practice with attention to breathing and quiet focus. The studio can tell you which sessions include it.",
      action: "Ask About Meditation",
    },
    {
      id: "sound" as const,
      title: "Sound Healing",
      text: "A guided listening session. You settle on a mat while Pooja plays singing bowls, and you simply listen.",
      action: "Ask About Sound Healing",
    },
  ],

  about: {
    roles: "Yoga, nutrition and wellness coach. Sound healer.",
    bio: "Pooja Garg guides yoga and sound-healing sessions at Pure Balance in Vesu. Her work also includes nutrition and wellness coaching. If you’re new to yoga, tell her what you’re looking for and ask where to begin.",
  },

  // Instagram-only items: each card links to the original post.
  reels: [
    {
      title: "Inside the Vesu studio",
      setting: "Vesu studio",
      kind: "Story highlight",
      href: "https://www.instagram.com/stories/highlights/17923466310188229/",
      cover: null as Media | null,
    },
    {
      title: "Sound healing with singing bowls",
      setting: "Sound healing",
      kind: "Story highlight",
      href: "https://www.instagram.com/stories/highlights/17989090931692862/",
      cover: null as Media | null,
    },
    {
      title: "Yoga practice, outdoors",
      setting: "Outdoor setting",
      kind: "Reel",
      href: "https://www.instagram.com/purebalance_withpooja/reel/DgrJmzptorg/",
      cover: null as Media | null,
    },
    {
      title: "Yoga flow, outdoors",
      setting: "Outdoor setting",
      kind: "Reel",
      href: "https://www.instagram.com/purebalance_withpooja/reel/DgmCTo2sulc/",
      cover: null as Media | null,
    },
    {
      title: "Workshops and gatherings",
      setting: "Workshops",
      kind: "Story highlight",
      href: "https://www.instagram.com/stories/highlights/17895272022336950/",
      cover: null as Media | null,
    },
  ],

  // Only current, confirmed events. The block hides itself when this is empty or expired.
  events: [] as StudioEvent[],

  faq: [
    {
      q: "I’m new. Where should I start?",
      a: "Tell Pooja what you’re looking for and she will suggest where to begin. Tap Plan Your First Session and pick “Help me choose” if you’re unsure.",
    },
    {
      q: "How can I check fees and class timings?",
      a: "Fees and class timings vary by session, so the studio shares them directly. Send a WhatsApp enquiry or call +91 91735 42689. The studio is open Monday to Friday, 7:00–9:00 AM and 2:00–8:00 PM IST.",
    },
    {
      q: "What should I bring?",
      a: "It depends on the session. Ask when you enquire and the studio will tell you what to bring for your first visit.",
    },
    {
      q: "Where is the studio entrance?",
      a: "Pure Balance is at UG-113A, Rajmahal Complex, near Hills High School, Vesu, Surat 395007. Use Get Directions to open the exact location in Google Maps.",
    },
  ],

  // Real, studio-approved files only. Leave a slot null and its photo block stays hidden.
  media: {
    logo: null as Media | null,
    // Photos that fade through behind the opening headline.
    heroSlides: [photos.soundBowls, photos.studioClass, photos.soundSession] as Media[],
    yoga: photos.outdoorYoga as Media | null,
    meditation: photos.studioClass as Media | null,
    sound: photos.soundBowls as Media | null,
    gallery: [photos.soundSession, photos.entranceWall] as Media[],
    pooja: null as Media | null,
    entrance: photos.entranceSign as Media | null,
  },

  seo: {
    title: "Yoga & Sound Healing in Vesu, Surat | Pure Balance",
    description:
      "Explore yoga, meditation and sound healing with Pooja Garg at Pure Balance in Vesu, Surat. Find studio hours, directions and WhatsApp enquiries.",
  },
};

export const fullAddress = `${site.address.line1}, ${site.address.line2}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`;
