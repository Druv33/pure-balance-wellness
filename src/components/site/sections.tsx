import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Flower2,
  Heart,
  Instagram,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Plus,
  Sparkles,
  Star,
  Sun,
  Wind,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import {
  fullAddress,
  site,
  type GalleryCategory,
  type GalleryItem,
  type Media,
  type ReelItem,
} from "@/content/site";
import { BrandMonogram } from "./Header";
import { Reveal } from "./Reveal";
import { btnOutline, btnPrimary, textLink, useSiteUI } from "./ui-context";

const wrap = "mx-auto w-full max-w-7xl px-5 md:px-10";
const h2 = "font-display text-[2.5rem] leading-[1.04] md:text-[3.5rem]";

function Photo({
  media,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  media: Media;
  className?: string;
  sizes?: string;
}) {
  return (
    <img
      src={media.src}
      {...(media.srcSet ? { srcSet: media.srcSet, sizes } : {})}
      alt={media.alt}
      width={media.width}
      height={media.height}
      loading="lazy"
      style={media.focus ? { objectPosition: media.focus } : undefined}
      className={`size-full object-cover ${className}`}
    />
  );
}

const SLIDE_MS = 4800;

export function Hero() {
  const { openEnquiry } = useSiteUI();
  const slides = site.media.heroSlides;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!playing || slides.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [playing, slides.length]);

  const words = site.headline.split(" ");
  const activeSlide = slides[index];

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-espresso text-primary-foreground lg:min-h-[min(100svh,60rem)]"
    >
      {/* Continuous crossfading Ken Burns background slideshow of real Vesu studio imagery */}
      <div className="absolute inset-0 -z-20">
        {slides.map((m, i) => (
          <img
            key={m.src}
            src={m.src}
            {...(m.srcSet ? { srcSet: m.srcSet, sizes: "100vw" } : {})}
            alt={i === index ? m.alt : ""}
            aria-hidden={i === index ? undefined : true}
            width={m.width}
            height={m.height}
            fetchPriority={i === 0 ? "high" : "low"}
            data-active={i === index}
            data-playing={playing}
            style={m.focus ? { objectPosition: m.focus } : undefined}
            className="hero-slide absolute inset-0 size-full object-cover"
          />
        ))}
      </div>

      {/* Rich layered editorial scrim for razor-sharp typography legibility */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/90 via-espresso/50 to-espresso/30"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-linear-to-r from-espresso/65 via-transparent to-transparent"
      />

      <div className={`${wrap} pt-24 pb-10 md:pb-16 lg:pb-20`}>
        <p className="eyebrow hero-lift text-brass-soft" style={{ animationDelay: "120ms" }}>
          {site.locationLabel}
        </p>

        <h1 className="mt-4 max-w-[12ch] font-display text-[clamp(2.9rem,12vw,3.8rem)] leading-[0.98] md:max-w-[16ch] md:text-[clamp(4.2rem,7.2vw,6rem)]">
          {words.map((word, i) => (
            <span key={`${word}-${i}`}>
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span className="hero-word" style={{ animationDelay: `${260 + i * 110}ms` }}>
                  {word}
                </span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>

        <p
          className="hero-lift mt-5 max-w-[36ch] text-lg text-primary-foreground/90 md:text-xl"
          style={{ animationDelay: "800ms" }}
        >
          {site.subhead}
        </p>

        <div
          className="hero-lift mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7"
          style={{ animationDelay: "980ms" }}
        >
          <button
            id="hero-cta"
            type="button"
            onClick={() => openEnquiry()}
            className="inline-flex min-h-13 items-center justify-center gap-3 rounded-md bg-brass px-7 text-base font-semibold text-espresso shadow-lg transition-all duration-200 hover:bg-brass-soft"
          >
            Plan Your First Session <ArrowRight className="size-4" aria-hidden />
          </button>
          <a
            href="#experiences"
            className="inline-flex min-h-12 items-center gap-2.5 text-base font-medium text-primary-foreground/95 transition-colors hover:text-brass-soft"
          >
            Explore Experiences <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>

        {/* Interactive studio slideshow controls + caption */}
        {slides.length > 1 ? (
          <div
            className="hero-lift mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-primary-foreground/85"
            style={{ animationDelay: "1120ms" }}
          >
            <div className="flex items-center gap-3.5">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause studio slideshow" : "Play studio slideshow"}
                className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3.5 text-xs font-medium backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                {playing ? <Pause className="size-3.5" aria-hidden /> : <Play className="size-3.5" aria-hidden />}
                {playing ? "Live Gallery" : "Paused"}
              </button>
              <div className="flex items-center gap-1.5" role="tablist" aria-label="Studio background slides">
                {slides.map((m, i) => (
                  <button
                    key={m.src}
                    type="button"
                    role="tab"
                    aria-selected={i === index}
                    aria-label={`Show studio photo ${i + 1}: ${m.caption ?? m.alt}`}
                    onClick={() => setIndex(i)}
                    className="relative h-1 w-8 overflow-hidden rounded-full bg-white/25 transition-all hover:bg-white/40"
                  >
                    {i === index ? (
                      <span
                        key={`${index}-${playing ? "play" : "pause"}`}
                        className={`absolute inset-0 rounded-full bg-brass-soft ${playing ? "slide-bar-fill" : ""}`}
                      />
                    ) : null}
                  </button>
                ))}
              </div>
              {activeSlide?.caption ? (
                <span className="hidden text-xs tracking-wider text-primary-foreground/75 uppercase sm:inline">
                  {activeSlide.caption}
                </span>
              ) : null}
            </div>

            <a
              href="#intro"
              aria-label="Scroll to studio story"
              className="scroll-bob hidden items-center gap-1.5 text-xs tracking-[0.18em] text-primary-foreground/75 uppercase md:inline-flex"
            >
              Scroll <ChevronDown className="size-4" aria-hidden />
            </a>
          </div>
        ) : null}
      </div>
    </section>
  );
}

/** Editorial intro strip matching reference design (left vertical accent + serif italic headline + trust stats). */
export function Proof() {
  const { rating } = site;
  return (
    <section id="intro" aria-label="Studio philosophy" className="border-b border-border bg-background">
      <div className={`${wrap} grid gap-10 py-14 md:grid-cols-[1.35fr_1fr] md:items-end md:gap-16 md:py-22`}>
        <Reveal className="border-l-2 border-primary/35 pl-6 md:pl-8">
          <p className="eyebrow text-clay">{site.locationLabel}</p>
          <h2 className="mt-4 max-w-[16ch] font-display text-[2.45rem] leading-[1.08] text-foreground md:text-[3.5rem]">
            Creating stillness, <span className="italic">crafted for your rhythm.</span>
          </h2>
          <p className="mt-5 max-w-[52ch] text-base text-muted-foreground md:text-lg">{site.intro}</p>
        </Reveal>

        <Reveal>
          <ul className="flex flex-col divide-y divide-border border-y border-border text-base">
            <li>
              <a
                href={site.links.googleProfile}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-between gap-4 py-2 font-medium transition-colors hover:text-clay"
              >
                <span className="flex items-center gap-2.5">
                  <Star className="size-4 fill-brass text-brass" aria-hidden />
                  {rating.show ? `${rating.value} ★ (${rating.count} Google Reviews)` : "Reviews on Google"}
                </span>
                <ArrowUpRight className="size-4 shrink-0 text-clay" aria-hidden />
              </a>
            </li>
            <li className="flex min-h-14 items-center gap-2.5 py-2 text-foreground/90">
              <MapPin className="size-4 shrink-0 text-leaf" aria-hidden />
              {site.address.line1}, {site.address.landmark}
            </li>
            <li>
              <a
                href={site.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-between gap-4 py-2 font-medium transition-colors hover:text-clay"
              >
                Get Directions on Google Maps <ArrowUpRight className="size-4 shrink-0 text-clay" aria-hidden />
              </a>
            </li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/** Filterable Studio Spaces & Gallery grid matching SN Design Studio reference cards (1000222484 & 1000222486). */
export function StudioGallery() {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory>("All Spaces");
  const [lightbox, setLightbox] = useState<GalleryItem | null>(null);

  const filtered =
    selectedCategory === "All Spaces"
      ? site.galleryItems
      : site.galleryItems.filter((item) => item.category === selectedCategory);

  const featured = filtered[0];
  const rest = filtered.slice(1);

  return (
    <section id="gallery" className="scroll-mt-20 py-18 md:py-24">
      <div className={wrap}>
        <Reveal>
          <p className="eyebrow text-clay">Studio & Sanctuary</p>
          <div className="mt-3 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <h2 className={h2}>Inside the Vesu Studio.</h2>
            <p className="max-w-[44ch] text-sm text-muted-foreground md:text-base">
              Real photographs from Pure Balance Yoga & Wellness Studio — timber floors, brass singing bowls, and sunlit outdoor sessions.
            </p>
          </div>
        </Reveal>

        {/* Pill filter tabs */}
        <div
          role="tablist"
          aria-label="Filter studio gallery"
          className="mt-8 flex gap-2.5 overflow-x-auto pb-2 [scrollbar-width:none]"
        >
          {site.galleryCategories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-11 shrink-0 rounded-full px-5 text-sm font-medium transition-all duration-200 ${
                  active
                    ? "bg-espresso text-primary-foreground shadow-sm"
                    : "border border-border bg-card text-foreground/80 hover:border-foreground/40 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Featured wide card + 2-column / 3-column portrait grid */}
        {featured ? (
          <div className="mt-7 space-y-4 md:space-y-6">
            <button
              type="button"
              onClick={() => setLightbox(featured)}
              className="group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl bg-oat text-left shadow-sm md:aspect-[21/10]"
            >
              <Photo
                media={featured.media}
                sizes="100vw"
                className="transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-espresso/80 via-espresso/15 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-primary-foreground md:p-8">
                <span>
                  <span className="eyebrow block text-brass-soft">{featured.category}</span>
                  <span className="mt-1.5 block font-display text-[1.8rem] leading-tight md:text-[2.6rem]">
                    {featured.title}
                  </span>
                  <span className="mt-1 block text-sm text-primary-foreground/80">{featured.subtitle}</span>
                </span>
                <span className="hidden size-11 shrink-0 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-xs md:grid">
                  <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </span>
            </button>

            {rest.length > 0 ? (
              <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 md:gap-5">
                {rest.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setLightbox(item)}
                    className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-oat text-left shadow-sm"
                  >
                    <Photo
                      media={item.media}
                      sizes="(min-width: 768px) 33vw, 50vw"
                      className="transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span
                      aria-hidden
                      className="absolute inset-0 bg-linear-to-t from-espresso/85 via-espresso/15 to-transparent"
                    />
                    <span className="absolute inset-x-0 bottom-0 p-4 text-primary-foreground md:p-5">
                      <span className="block font-display text-[1.35rem] leading-tight md:text-[1.7rem]">
                        {item.title}
                      </span>
                      <span className="mt-1 hidden text-xs text-primary-foreground/75 sm:block">
                        {item.subtitle}
                      </span>
                    </span>
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        ) : null}
      </div>

      {/* Lightbox modal */}
      <Dialog.Root open={lightbox !== null} onOpenChange={(open) => !open && setLightbox(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/85 backdrop-blur-xs duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,44rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-espresso text-primary-foreground shadow-2xl">
            {lightbox ? (
              <>
                <div className="relative max-h-[75svh] overflow-hidden bg-black">
                  <img
                    src={lightbox.media.src}
                    alt={lightbox.media.alt}
                    className="max-h-[75svh] w-full object-contain"
                  />
                  <Dialog.Close
                    aria-label="Close photo"
                    className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-espresso/80 text-white backdrop-blur-xs hover:bg-espresso"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <div className="p-5">
                  <p className="eyebrow text-brass-soft">{lightbox.category}</p>
                  <Dialog.Title className="mt-1 font-display text-2xl">{lightbox.title}</Dialog.Title>
                  <Dialog.Description className="mt-1 text-sm text-primary-foreground/75">
                    {lightbox.subtitle}
                  </Dialog.Description>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

/** Instagram Reels & Video Highlights matching SN Design Studio reference (1000222489). */
export function Inside() {
  const rail = useRef<HTMLUListElement>(null);
  const [activeReel, setActiveReel] = useState<ReelItem | null>(null);

  function step(dir: 1 | -1) {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 280) + 18), behavior: "smooth" });
  }

  return (
    <section id="inside" className="scroll-mt-20 overflow-hidden border-y border-border/80 bg-oat/70 py-18 md:py-24">
      <div className={wrap}>
        <Reveal className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div>
            <a
              href={site.links.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-foreground/20 bg-card/85 px-5 text-sm font-medium text-foreground shadow-xs transition-colors hover:border-foreground/45 hover:bg-card"
            >
              <Instagram className="size-4 text-clay" aria-hidden />
              Follow {site.links.instagramHandle}
              <ArrowUpRight className="size-4 text-clay" aria-hidden />
            </a>
            <h2 className={`${h2} mt-5`}>Reels & Session Glimpses.</h2>
          </div>

          <div className="hidden gap-2 md:flex">
            <button
              type="button"
              aria-label="Previous reels"
              onClick={() => step(-1)}
              className="grid size-12 place-items-center rounded-full border border-foreground/25 bg-card/70 transition-colors hover:bg-card"
            >
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button
              type="button"
              aria-label="Next reels"
              onClick={() => step(1)}
              className="grid size-12 place-items-center rounded-full border border-foreground/25 bg-card/70 transition-colors hover:bg-card"
            >
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </Reveal>
      </div>

      {/* Horizontal 9:16 Reels Rail */}
      <ul
        ref={rail}
        aria-label="Pure Balance Instagram Reels and Highlights"
        className="mt-9 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:gap-5 md:scroll-px-10 md:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
      >
        {site.reels.map((reel) => (
          <li key={reel.id} className="w-[74%] shrink-0 snap-start sm:w-[290px]">
            <button
              type="button"
              onClick={() => setActiveReel(reel)}
              aria-label={`${reel.title}. Open reel preview`}
              className="group relative flex aspect-[9/16] w-full flex-col justify-between overflow-hidden rounded-2xl bg-espresso p-4 text-left text-primary-foreground shadow-md"
            >
              <Photo
                media={reel.cover}
                sizes="300px"
                className="absolute inset-0 transition-transform duration-500 group-hover:scale-105"
              />
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-espresso/90 via-espresso/20 to-espresso/40"
              />

              {/* Top row: dark category pill + white circular Instagram icon */}
              <span className="relative flex items-center justify-between gap-2">
                <span className="rounded-full bg-espresso/75 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.16em] text-primary-foreground uppercase backdrop-blur-xs">
                  {reel.setting}
                </span>
                <span className="grid size-9 place-items-center rounded-full bg-card text-foreground shadow-sm">
                  <Instagram className="size-4" aria-hidden />
                </span>
              </span>

              {/* Center frosted Play button */}
              <span className="relative mx-auto grid size-15 place-items-center rounded-full bg-card/90 text-espresso shadow-xl backdrop-blur-xs transition-transform duration-200 group-hover:scale-110">
                <Play className="ml-0.5 size-6 fill-current" aria-hidden />
              </span>

              {/* Bottom duration & serif title */}
              <span className="relative">
                <span className="block text-[0.68rem] font-semibold tracking-[0.18em] text-brass-soft uppercase">
                  {reel.duration}
                </span>
                <span className="mt-1.5 block font-display text-[1.7rem] leading-[1.08] text-white">
                  {reel.title}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <div className={`${wrap} mt-6 border-t border-border/80 pt-6`}>
        <p className="max-w-[54ch] text-sm text-muted-foreground md:text-base">
          Tap any reel to preview and watch with sound on Instagram — every video is filmed at our real Vesu studio and outdoor community sessions.
        </p>
        <a
          href={site.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-clay transition-colors hover:text-foreground"
        >
          <MessageCircle className="size-4" aria-hidden /> Ask about a similar session{" "}
          <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>

      {/* Reel Preview Modal */}
      <Dialog.Root open={activeReel !== null} onOpenChange={(open) => !open && setActiveReel(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-espresso/80 backdrop-blur-xs duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 w-[min(92vw,24rem)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-2xl border border-white/15 bg-espresso text-primary-foreground shadow-2xl">
            {activeReel ? (
              <>
                <div className="relative aspect-[9/14] w-full overflow-hidden">
                  <Photo media={activeReel.cover} sizes="400px" />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-espresso via-espresso/30 to-espresso/40"
                  />
                  <Dialog.Close
                    aria-label="Close reel preview"
                    className="absolute top-3 right-3 grid size-10 place-items-center rounded-full bg-espresso/80 text-white backdrop-blur-xs hover:bg-espresso"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="eyebrow text-brass-soft">
                      {activeReel.kind} · {activeReel.setting}
                    </p>
                    <Dialog.Title className="mt-1.5 font-display text-3xl leading-tight">
                      {activeReel.title}
                    </Dialog.Title>
                    <Dialog.Description className="mt-2 text-sm text-primary-foreground/80">
                      Open this clip on {site.links.instagramHandle} to watch full video & sound.
                    </Dialog.Description>
                    <div className="mt-5 flex flex-col gap-2.5">
                      <a
                        href={activeReel.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-brass px-5 text-sm font-semibold text-espresso transition-colors hover:bg-brass-soft"
                      >
                        <Instagram className="size-4" aria-hidden /> Watch on Instagram{" "}
                        <ArrowUpRight className="size-4" aria-hidden />
                      </a>
                      <a
                        href={site.links.whatsapp}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-xs font-medium text-primary-foreground hover:bg-white/10"
                      >
                        <MessageCircle className="size-3.5" aria-hidden /> Enquire about this session on WhatsApp
                      </a>
                    </div>
                  </div>
                </div>
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}

const experienceIcons = [Flower2, Sparkles, Wind, Sun] as const;

/** Dark luxury Services / Experiences cards matching SN Design Studio reference (1000222490). */
export function Experiences() {
  const { openEnquiry } = useSiteUI();

  return (
    <section id="experiences" className="bg-dark-grid scroll-mt-20 py-20 text-primary-foreground md:py-28">
      <div className={wrap}>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-brass-soft">Experiences</p>
            <h2 className={`${h2} mt-3 text-white`}>Practices designed for balance.</h2>
          </div>
          <a
            href="#first-visit"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-brass-soft transition-colors hover:text-white"
          >
            How your first visit works <ArrowRight className="size-4" aria-hidden />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {site.experiences.map((exp, idx) => {
            const Icon = experienceIcons[idx % experienceIcons.length] ?? Flower2;
            return (
              <Reveal key={exp.id}>
                <article className="group relative flex min-h-[24rem] flex-col justify-between overflow-hidden rounded-2xl border border-white/12 p-7 md:min-h-[26rem] md:p-9">
                  <Photo
                    media={exp.image}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="absolute inset-0 -z-20 transition-transform duration-700 group-hover:scale-105"
                  />
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 bg-linear-to-t from-espresso/95 via-espresso/75 to-espresso/60"
                  />

                  <div className="flex items-start justify-between">
                    <span className="grid size-11 place-items-center rounded-xl border border-brass/45 bg-espresso/45 text-brass-soft backdrop-blur-xs">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span className="font-display text-2xl tracking-wider text-primary-foreground/65">
                      {exp.number}
                    </span>
                  </div>

                  <div className="mt-12">
                    <h3 className="font-display text-[2.3rem] leading-[1.06] text-white md:text-[2.85rem]">
                      {exp.title}
                    </h3>
                    <p className="mt-4 max-w-[44ch] text-[0.96rem] leading-relaxed text-primary-foreground/80">
                      {exp.text}
                    </p>
                    <button
                      type="button"
                      onClick={() => openEnquiry(exp.id)}
                      className="mt-6 inline-flex min-h-10 items-center gap-2 text-xs font-semibold tracking-[0.22em] text-brass-soft uppercase transition-colors hover:text-white"
                    >
                      {exp.action} <ArrowUpRight className="size-4" aria-hidden />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/** Vertical Timeline Process section matching SN Design Studio reference (1000222493). */
export function FirstVisit() {
  const { openEnquiry } = useSiteUI();

  return (
    <section id="first-visit" className="scroll-mt-20 border-b border-border bg-background py-20 md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <p className="eyebrow text-clay">Your First Visit</p>
          <h2 className={`${h2} mt-4`}>Four calm steps to begin.</h2>
          <p className="mt-5 max-w-[42ch] text-muted-foreground">
            Whether you are stepping onto a yoga mat for the very first time or seeking deep rest through sound healing, starting at Pure Balance is simple and personal.
          </p>
          <button type="button" onClick={() => openEnquiry("help")} className={`${btnPrimary} mt-8`}>
            Plan Your First Session <ArrowRight className="size-4" aria-hidden />
          </button>
        </Reveal>

        <ol className="relative space-y-12 border-l border-brass/45 pl-8 md:pl-12 lg:col-span-7">
          {site.journeySteps.map((step) => (
            <Reveal key={step.number}>
              <li className="relative">
                {/* Concentric ring-and-dot timeline node matching reference */}
                <span
                  aria-hidden
                  className="absolute top-1.5 -left-[calc(2rem+10px)] grid size-5 place-items-center rounded-full border border-brass bg-background md:-left-[calc(3rem+10px)]"
                >
                  <span className="size-1.5 rounded-full bg-clay" />
                </span>

                <span className="font-display text-5xl leading-none text-clay md:text-6xl">{step.number}</span>
                <p className="eyebrow mt-3 text-muted-foreground">{step.tag}</p>
                <h3 className="mt-2 font-display text-[2rem] leading-tight text-foreground md:text-[2.4rem]">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-[48ch] text-muted-foreground">{step.text}</p>

                {"href" in step && step.href ? (
                  <a
                    href={step.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${textLink} mt-4 text-sm`}
                  >
                    {step.cta} <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => openEnquiry(step.experienceId)}
                    className={`${textLink} mt-4 text-sm`}
                  >
                    {step.cta} <ArrowRight className="size-4" aria-hidden />
                  </button>
                )}
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Meet the Founder section with arched portrait frame & floating studio badge matching reference (1000222494). */
export function MeetPooja() {
  const { openEnquiry } = useSiteUI();
  const portrait = site.media.pooja;

  return (
    <section id="pooja" className="scroll-mt-20 py-20 md:py-28">
      <div className={`${wrap} grid items-center gap-12 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="relative lg:col-span-5">
          {portrait ? (
            <div className="relative mx-auto max-w-[26rem]">
              <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-xl border-[6px] border-card bg-oat shadow-xl">
                <Photo media={portrait} sizes="(min-width: 1024px) 420px, 90vw" />
              </div>
              {/* Floating overlapping studio badge pill */}
              <div className="absolute -right-2 -bottom-4 flex items-center gap-3 rounded-full border border-border/90 bg-card/95 py-2.5 pr-5 pl-3 shadow-xl backdrop-blur-md sm:right-2">
                <BrandMonogram className="size-10" />
                <div className="leading-tight">
                  <p className="font-display text-lg leading-none text-foreground">{site.shortName}</p>
                  <p className="mt-1 text-[0.62rem] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                    VESU, SURAT · {site.rating.value}★ GOOGLE
                  </p>
                </div>
              </div>
            </div>
          ) : null}
        </Reveal>

        <Reveal className="pt-4 lg:col-span-7 lg:pt-0">
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brass" aria-hidden />
            <p className="eyebrow text-clay">{site.about.eyebrow}</p>
          </div>
          <h2 className="mt-4 font-display text-[3rem] leading-[1.02] md:text-[4.25rem]">
            {site.instructor}
          </h2>
          <p className="mt-2 text-xs font-semibold tracking-[0.18em] text-clay uppercase">
            {site.about.roleLine}
          </p>

          <blockquote className="mt-6 border-l-2 border-brass pl-5 font-display text-2xl leading-snug text-foreground italic md:text-3xl">
            {site.about.quote}
          </blockquote>

          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-muted-foreground md:text-lg">
            {site.about.bio}
          </p>

          <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-7">
            <button type="button" onClick={() => openEnquiry("help")} className={btnPrimary}>
              Ask Pooja Where to Begin <ArrowRight className="size-4" aria-hidden />
            </button>
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className={textLink}>
              <Instagram className="size-4 text-clay" aria-hidden /> {site.links.instagramHandle}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Studio & Community Moments grid with heart pill badges matching reference (1000222496). */
export function StudioMoments() {
  const wideCard = site.studioMoments[0];
  const pairCards = site.studioMoments.slice(1);

  return (
    <section aria-label="Studio atmosphere and community" className="pb-20 md:pb-28">
      <div className={wrap}>
        {wideCard ? (
          <Reveal>
            <figure className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-oat shadow-sm md:aspect-[21/9]">
              <Photo media={wideCard.media} sizes="100vw" />
              <span
                aria-hidden
                className="absolute inset-0 bg-linear-to-t from-espresso/80 via-transparent to-espresso/20"
              />
              <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-card/92 px-3.5 py-1.5 text-[0.68rem] font-semibold tracking-[0.16em] text-foreground uppercase shadow-xs backdrop-blur-xs">
                <Heart className="size-3 fill-clay text-clay" aria-hidden /> {wideCard.badge}
              </span>
              <figcaption className="absolute inset-x-0 bottom-0 p-5 font-display text-2xl text-white md:p-8 md:text-4xl">
                {wideCard.title}
              </figcaption>
            </figure>
          </Reveal>
        ) : null}

        {pairCards.length > 0 ? (
          <div className="mt-4 grid grid-cols-2 gap-3.5 md:mt-5 md:gap-5">
            {pairCards.map((card) => (
              <Reveal key={card.title}>
                <figure className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-oat shadow-sm md:aspect-[4/3]">
                  <Photo media={card.media} sizes="(min-width: 768px) 50vw, 50vw" />
                  <span
                    aria-hidden
                    className="absolute inset-0 bg-linear-to-t from-espresso/85 via-transparent to-espresso/20"
                  />
                  <span className="absolute top-3.5 left-3.5 inline-flex items-center gap-1.5 rounded-full bg-card/92 px-3 py-1 text-[0.65rem] font-semibold tracking-[0.14em] text-foreground uppercase shadow-xs backdrop-blur-xs">
                    <Heart className="size-3 fill-clay text-clay" aria-hidden /> {card.badge}
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 p-4 font-display text-xl leading-tight text-white md:p-6 md:text-2xl">
                    {card.title}
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function FiveStars() {
  return (
    <span className="inline-flex items-center gap-1 text-brass" aria-label="5 out of 5 stars">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="size-4 fill-current" aria-hidden />
      ))}
    </span>
  );
}

/** Featured dark review card + light 5-star review cards matching reference (1000222498). */
export function Reviews() {
  const { rating, featuredReview, reviewQuotes } = site;

  return (
    <section id="reviews" className="scroll-mt-20 border-y border-border bg-oat/55 py-20 md:py-28">
      <div className={wrap}>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-clay">Verified Google Reviews</p>
            <h2 className={`${h2} mt-3`}>Loved by Vesu’s wellness community.</h2>
          </div>
          <a
            href={site.links.googleProfile}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-foreground/20 bg-card px-5 text-sm font-medium text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            <Star className="size-4 fill-brass text-brass" aria-hidden />
            {rating.value} ★ · Read all {rating.count} Google Reviews
            <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Reveal>

        {/* Featured dark card with attached studio photo (matching 1000222498.jpg) */}
        <Reveal className="mt-10">
          <article className="overflow-hidden rounded-2xl bg-espresso text-primary-foreground shadow-xl lg:grid lg:grid-cols-12">
            <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-7">
              <div>
                <FiveStars />
                <blockquote className="mt-5 font-display text-[1.75rem] leading-snug text-white md:text-[2.35rem]">
                  “{featuredReview.quote}”
                </blockquote>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5">
                <div>
                  <p className="font-semibold text-white">{featuredReview.author}</p>
                  <p className="mt-0.5 text-[0.68rem] tracking-[0.18em] text-primary-foreground/65 uppercase">
                    {featuredReview.meta}
                  </p>
                </div>
                <FiveStars />
              </div>
            </div>
            <div className="aspect-[16/10] lg:col-span-5 lg:aspect-auto">
              <Photo media={featuredReview.photo} sizes="(min-width: 1024px) 42vw, 100vw" />
            </div>
          </article>
        </Reveal>

        {/* Light cream review cards */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {reviewQuotes.map((r) => (
            <Reveal key={r.author}>
              <article className="flex h-full flex-col justify-between rounded-2xl border border-border bg-card p-6 shadow-xs md:p-8">
                <div>
                  <FiveStars />
                  <blockquote className="mt-4 font-display text-[1.45rem] leading-snug text-foreground md:text-[1.65rem]">
                    “{r.quote}”
                  </blockquote>
                </div>
                <p className="mt-6 border-t border-border/70 pt-4 text-sm font-medium text-muted-foreground">
                  <span className="font-semibold text-foreground">{r.author}</span> · {r.tag}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

const istDate = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata",
  day: "numeric",
  month: "long",
  year: "numeric",
});

export function Events() {
  const today = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kolkata" }).format(new Date());
  const current = site.events.filter((e) => e.endsOn >= today);
  const { openEnquiry } = useSiteUI();
  if (current.length === 0) return null;
  return (
    <section id="events" className="scroll-mt-20 py-20 md:py-28">
      <div className={wrap}>
        <p className="eyebrow text-clay">Workshops & Retreats</p>
        {current.map((e) => (
          <article key={e.title} className="mt-6 grid gap-8 md:grid-cols-2 md:items-center">
            {e.image ? (
              <div className="aspect-[4/3] overflow-hidden rounded-2xl">
                <Photo media={e.image} />
              </div>
            ) : null}
            <div>
              <h2 className={h2}>{e.title}</h2>
              <p className="mt-4 font-medium">
                {istDate.format(new Date(`${e.startsOn}T12:00:00+05:30`))} to{" "}
                {istDate.format(new Date(`${e.endsOn}T12:00:00+05:30`))} · {e.location}
              </p>
              <p className="mt-3 max-w-[56ch] text-muted-foreground">{e.summary}</p>
              <button type="button" onClick={() => openEnquiry("help")} className={`${btnPrimary} mt-6`}>
                Ask About This Event
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Visit & Google Maps Platform location section with live map embed + studio entrance view toggle. */
export function Visit() {
  const [viewMode, setViewMode] = useState<"map" | "entrance">("map");
  const entrance = site.media.entrance;

  return (
    <section id="visit" className="scroll-mt-20 py-20 md:py-28">
      <div className={wrap}>
        <Reveal>
          <p className="eyebrow text-clay">Location & Timings</p>
          <h2 className={`${h2} mt-3`}>Visit Pure Balance in Vesu.</h2>
        </Reveal>

        <Reveal className="mt-10 grid overflow-hidden rounded-2xl border border-border bg-card shadow-sm lg:grid-cols-2">
          <div className="p-6 md:p-10">
            <address className="not-italic">
              <p className="font-display text-[1.9rem] leading-tight md:text-[2.2rem]">
                {site.address.line1},<br />
                {site.address.line2},<br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </p>
              <p className="mt-4 flex items-center gap-2 text-sm font-medium text-muted-foreground">
                <MapPin className="size-4 shrink-0 text-leaf" aria-hidden /> {site.address.landmark} · On-site parking available
              </p>
            </address>

            <h3 className="eyebrow mt-9 text-clay">{site.hours.label}</h3>
            <dl className="mt-3 border-t border-border">
              {site.hours.rows.map((row) => (
                <div
                  key={row.days}
                  className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border py-3.5 text-sm md:text-base"
                >
                  <dt className="font-medium">{row.days}</dt>
                  <dd className="text-right text-muted-foreground">
                    {row.times.map((t) => (
                      <span key={t} className="block">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs text-muted-foreground">
              Times in {site.hours.timezone}. {site.hours.note}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a
                href={site.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnPrimary} px-4 text-sm`}
              >
                Get Directions
              </a>
              <a href={site.links.call} className={`${btnOutline} px-4 text-sm`}>
                <Phone className="size-4" aria-hidden /> Call
              </a>
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${btnOutline} px-4 text-sm`}
              >
                <MessageCircle className="size-4 text-leaf" aria-hidden /> WhatsApp
              </a>
            </div>
          </div>

          {/* Interactive Google Maps Platform embed + Entrance photo toggle */}
          <div className="relative flex min-h-[380px] flex-col border-t border-border bg-oat lg:border-t-0 lg:border-l">
            <div className="absolute top-3.5 left-3.5 z-10 flex rounded-full border border-border/80 bg-card/95 p-1 shadow-md backdrop-blur-xs">
              <button
                type="button"
                onClick={() => setViewMode("map")}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  viewMode === "map" ? "bg-espresso text-white" : "text-foreground/75 hover:text-foreground"
                }`}
              >
                Google Map
              </button>
              {entrance ? (
                <button
                  type="button"
                  onClick={() => setViewMode("entrance")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    viewMode === "entrance" ? "bg-espresso text-white" : "text-foreground/75 hover:text-foreground"
                  }`}
                >
                  Studio Entrance
                </button>
              ) : null}
            </div>

            {viewMode === "map" ? (
              <iframe
                title="Google Map showing Pure Balance Yoga & Wellness Studio in Vesu, Surat"
                src={site.links.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[380px] w-full grow border-0"
              />
            ) : entrance ? (
              <div className="relative min-h-[380px] w-full grow">
                <Photo media={entrance} />
                <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-espresso/85 to-transparent p-5 text-white">
                  <p className="font-display text-2xl">Rajmahal Complex, UG-113A</p>
                  <p className="text-xs text-white/80">Near Hills High School, Vesu, Surat</p>
                </div>
              </div>
            ) : null}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 pb-20 md:pb-28">
      <div className={`${wrap} grid gap-8 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-4">
          <p className="eyebrow text-clay">Questions</p>
          <h2 className={`${h2} mt-3`}>Before you come.</h2>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <Accordion.Root type="single" collapsible className="border-t border-foreground/30">
            {site.faq.map((item) => (
              <Accordion.Item key={item.q} value={item.q} className="border-b border-border">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-display text-[1.5rem] leading-tight md:text-[1.8rem]">
                    {item.q}
                    <Plus
                      className="size-5 shrink-0 text-clay transition-transform duration-200 group-data-[state=open]:rotate-45"
                      aria-hidden
                    />
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Content className="pb-6 text-muted-foreground">
                  <p className="max-w-[60ch]">{item.a}</p>
                </Accordion.Content>
              </Accordion.Item>
            ))}
          </Accordion.Root>
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const { openEnquiry } = useSiteUI();
  return (
    <footer className="bg-espresso pb-[calc(5.2rem+env(safe-area-inset-bottom))] text-primary-foreground md:pb-0">
      <div className={`${wrap} py-16 md:py-24`}>
        <p className="eyebrow text-brass-soft">{site.locationLabel}</p>
        <p className="mt-4 max-w-[14ch] font-display text-[3rem] leading-[0.98] text-white md:text-[5rem]">
          {site.headline}
        </p>
        <button
          type="button"
          onClick={() => openEnquiry()}
          className="mt-8 inline-flex min-h-12 items-center gap-2.5 rounded-md bg-brass px-7 text-base font-semibold text-espresso transition-colors hover:bg-brass-soft"
        >
          Plan Your First Session <ArrowRight className="size-4" aria-hidden />
        </button>

        <div className="mt-16 grid gap-10 border-t border-white/15 pt-10 md:grid-cols-3">
          <div className="flex items-start gap-3">
            <BrandMonogram className="size-10 border-brass/50 bg-card/95" />
            <div>
              <p className="font-display text-2xl leading-none text-white">{site.shortName}</p>
              <p className="mt-1.5 text-sm text-primary-foreground/75">with {site.instructor}</p>
            </div>
          </div>
          <address className="text-sm leading-relaxed text-primary-foreground/80 not-italic">
            {fullAddress}
          </address>
          <ul className="flex flex-col text-sm">
            <li>
              <a href={site.links.call} className="inline-flex min-h-10 items-center gap-2 hover:text-brass-soft">
                <Phone className="size-4 text-brass-soft" aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={site.links.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 hover:text-brass-soft"
              >
                <MessageCircle className="size-4 text-brass-soft" aria-hidden /> WhatsApp Pure Balance
              </a>
            </li>
            <li>
              <a
                href={site.links.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 hover:text-brass-soft"
              >
                <Instagram className="size-4 text-brass-soft" aria-hidden /> {site.links.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={site.links.directions}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-2 hover:text-brass-soft"
              >
                <MapPin className="size-4 text-brass-soft" aria-hidden /> Get directions{" "}
                <ArrowUpRight className="size-3.5" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
