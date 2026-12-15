import * as Accordion from "@radix-ui/react-accordion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  MessageCircle,
  Pause,
  Phone,
  Play,
  Plus,
  Star,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { fullAddress, site, type Media } from "@/content/site";
import { Reveal } from "./Reveal";
import { btnLight, btnOutline, btnPrimary, textLink, useSiteUI } from "./ui-context";

const wrap = "mx-auto w-full max-w-7xl px-5 md:px-10";
const h2 = "font-display text-[2.6rem] leading-[1.02] md:text-6xl";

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

function PhotoCaption({ media }: { media: Media }) {
  if (!media.caption) return null;
  return (
    <span className="absolute top-4 left-4 rounded-full bg-card/90 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] text-foreground uppercase">
      {media.caption}
    </span>
  );
}

/** Fine circular lines, after the rim of a singing bowl. Used once, in the opening. */
function BowlRim() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 600 600"
      fill="none"
      className="rim pointer-events-none absolute -top-[6%] -right-[38%] -z-10 w-[125%] max-w-none text-brass-soft sm:-right-[20%] sm:w-[90%] lg:top-1/2 lg:-right-[8%] lg:w-[58%] lg:-translate-y-1/2"
    >
      <circle cx="300" cy="300" r="298" stroke="currentColor" strokeWidth="0.75" pathLength={1} opacity="0.55" />
      <circle cx="300" cy="300" r="238" stroke="currentColor" strokeWidth="0.75" pathLength={1} opacity="0.4" />
      <circle cx="300" cy="300" r="172" stroke="currentColor" strokeWidth="0.75" pathLength={1} opacity="0.28" />
      <circle cx="300" cy="300" r="96" stroke="currentColor" strokeWidth="0.75" pathLength={1} opacity="0.18" />
    </svg>
  );
}

const SLIDE_MS = 6000;

export function Hero() {
  const { openEnquiry } = useSiteUI();
  const slides = site.media.heroSlides;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || slides.length < 2) return;
    const id = setInterval(() => {
      if (!document.hidden) setIndex((i) => (i + 1) % slides.length);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, [playing, slides.length]);

  const words = site.headline.split(" ");

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-primary text-primary-foreground lg:min-h-[min(100svh,60rem)]"
    >
      {slides.length > 0 ? (
        <>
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
          <div
            aria-hidden
            className="absolute inset-0 -z-10 bg-linear-to-t from-primary via-primary/45 to-primary/40"
          />
        </>
      ) : (
        <BowlRim />
      )}

      <div className={`${wrap} pt-28 pb-10 md:pb-16 lg:pb-20`}>
        <p className="eyebrow hero-lift text-brass-soft" style={{ animationDelay: "150ms" }}>
          {site.locationLabel}
        </p>
        <h1 className="mt-4 max-w-[11ch] font-display text-[clamp(2.75rem,12.5vw,3.4rem)] leading-[0.98] md:max-w-none md:text-[clamp(4rem,7.2vw,5.75rem)]">
          {words.map((word, i) => (
            <span key={`${word}-${i}`}>
              <span className="inline-block overflow-hidden pb-[0.12em] align-bottom">
                <span className="hero-word" style={{ animationDelay: `${300 + i * 110}ms` }}>
                  {word}
                </span>
              </span>
              {i < words.length - 1 ? " " : null}
            </span>
          ))}
        </h1>
        <p
          className="hero-lift mt-5 max-w-[34ch] text-lg text-primary-foreground/90 md:text-xl"
          style={{ animationDelay: "850ms" }}
        >
          {site.subhead}
        </p>
        <div
          className="hero-lift mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-7"
          style={{ animationDelay: "1050ms" }}
        >
          <button id="hero-cta" type="button" onClick={() => openEnquiry()} className={btnLight}>
            Plan Your First Session <ArrowRight className="size-4" aria-hidden />
          </button>
          <a href="#experiences" className="inline-flex min-h-12 items-center gap-2 font-medium">
            Explore Experiences <ArrowRight className="size-4" aria-hidden />
          </a>
        </div>

        {slides.length > 1 ? (
          <div className="mt-8 flex items-center gap-4 text-primary-foreground/85">
            <button
              type="button"
              onClick={() => setPlaying((p) => !p)}
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium"
            >
              {playing ? <Pause className="size-4" aria-hidden /> : <Play className="size-4" aria-hidden />}
              {playing ? "Pause photos" : "Play photos"}
            </button>
            <div className="flex gap-1.5" aria-hidden>
              {slides.map((m, i) => (
                <span
                  key={m.src}
                  className={`h-px w-8 transition-colors duration-300 ${i === index ? "bg-primary-foreground" : "bg-primary-foreground/35"}`}
                />
              ))}
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

export function Proof() {
  const { rating } = site;
  return (
    <section aria-label="At a glance" className="border-b border-border">
      <div className={`${wrap} grid gap-8 py-12 md:grid-cols-[1.4fr_1fr] md:items-end md:gap-16 md:py-20`}>
        <p className="max-w-[26ch] font-display text-[1.9rem] leading-[1.15] md:text-[2.6rem]">
          {site.intro}
        </p>
        <ul className="flex flex-col divide-y divide-border border-y border-border text-base">
          <li>
            <a
              href={site.links.googleProfile}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-between gap-4 py-2 font-medium"
            >
              <span className="flex items-center gap-2">
                <Star className="size-4 fill-brass text-brass" aria-hidden />
                {rating.show ? `${rating.value} on Google` : "Reviews on Google"}
              </span>
              <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            </a>
          </li>
          <li className="flex min-h-14 items-center gap-2 py-2">
            <MapPin className="size-4 shrink-0 text-leaf" aria-hidden />
            {site.address.landmark}
          </li>
          <li>
            <a
              href={site.links.directions}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 items-center justify-between gap-4 py-2 font-medium"
            >
              Get directions <ArrowUpRight className="size-4 shrink-0" aria-hidden />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

export function Experiences() {
  const { openEnquiry } = useSiteUI();
  const [yoga, ...rest] = site.experiences;
  const mediaFor = { yoga: site.media.yoga, meditation: site.media.meditation, sound: site.media.sound };
  if (!yoga) return null;

  return (
    <section id="experiences" className="scroll-mt-20 py-20 md:py-28">
      <div className={wrap}>
        <Reveal className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-clay">Experiences</p>
            <h2 className={`${h2} mt-4`}>Find a practice that fits.</h2>
          </div>
          <a href="#first-visit" className={textLink}>
            First time here? <ArrowRight className="size-4" aria-hidden />
          </a>
        </Reveal>

        <div className="mt-12 grid gap-5 lg:grid-cols-12 lg:gap-6">
          <Reveal className="lg:col-span-7">
            <article className="flex h-full flex-col overflow-hidden rounded-lg bg-oat">
              {mediaFor.yoga ? (
                <div className="relative aspect-[4/3] lg:aspect-[16/11]">
                  <Photo media={mediaFor.yoga} sizes="(min-width: 1024px) 58vw, 100vw" />
                  <PhotoCaption media={mediaFor.yoga} />
                </div>
              ) : null}
              <div className="flex grow flex-col p-6 md:p-10">
                <p className="font-display text-2xl text-clay">01</p>
                <h3 className="mt-auto pt-10 font-display text-[3.2rem] leading-none md:text-[5rem]">
                  {yoga.title}
                </h3>
                <p className="mt-5 max-w-[46ch] text-muted-foreground">{yoga.text}</p>
                <button type="button" onClick={() => openEnquiry(yoga.id)} className={`${btnPrimary} mt-7 self-start`}>
                  {yoga.action} <ArrowRight className="size-4" aria-hidden />
                </button>
              </div>
            </article>
          </Reveal>

          <div className="grid gap-5 lg:col-span-5 lg:gap-6">
            {rest.map((exp, i) => {
              const media = mediaFor[exp.id];
              return (
                <Reveal key={exp.id}>
                  <article className="flex h-full flex-col overflow-hidden rounded-lg border border-border bg-card">
                    {media ? (
                      <div className="relative aspect-[16/10]">
                        <Photo media={media} sizes="(min-width: 1024px) 40vw, 100vw" />
                        <PhotoCaption media={media} />
                      </div>
                    ) : null}
                    <div className="flex grow flex-col p-6 md:p-8">
                      <p className="font-display text-2xl text-clay">0{i + 2}</p>
                      <h3 className="mt-8 font-display text-[2.3rem] leading-none md:text-[2.75rem]">{exp.title}</h3>
                      <p className="mt-4 max-w-[44ch] text-muted-foreground">{exp.text}</p>
                      <button type="button" onClick={() => openEnquiry(exp.id)} className={`${textLink} mt-4 self-start`}>
                        {exp.action} <ArrowRight className="size-4" aria-hidden />
                      </button>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

const reelTones = [
  "bg-primary text-primary-foreground",
  "bg-clay text-accent-foreground",
  "bg-leaf text-primary-foreground",
];

export function Inside() {
  const rail = useRef<HTMLUListElement>(null);
  const { gallery } = site.media;

  function step(dir: 1 | -1) {
    const el = rail.current;
    if (!el) return;
    const card = el.querySelector("li");
    el.scrollBy({ left: dir * ((card?.clientWidth ?? 300) + 20), behavior: "smooth" });
  }

  return (
    <section id="inside" className="scroll-mt-20 overflow-hidden bg-oat py-20 md:py-28">
      <div className={wrap}>
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow text-clay">Inside Pure Balance</p>
            <h2 className={`${h2} mt-4`}>Watch a session</h2>
            <p className="mt-4 max-w-[52ch] text-muted-foreground">
              Moments shared by Pooja on Instagram. Each one opens the original post, and outdoor
              clips are labelled so you can tell them from the Vesu studio.
            </p>
          </div>
          <div className="hidden gap-2 md:flex">
            <button type="button" aria-label="Previous clips" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground/5">
              <ChevronLeft className="size-5" aria-hidden />
            </button>
            <button type="button" aria-label="Next clips" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full border border-foreground/30 transition-colors hover:bg-foreground/5">
              <ChevronRight className="size-5" aria-hidden />
            </button>
          </div>
        </Reveal>

        {gallery.length > 0 ? (
          <Reveal className="mt-12 grid gap-4 sm:grid-cols-2 md:gap-6">
            {gallery.map((m) => (
              <figure key={m.src} className="relative aspect-[4/5] overflow-hidden rounded-lg">
                <Photo media={m} />
                <PhotoCaption media={m} />
              </figure>
            ))}
          </Reveal>
        ) : null}
      </div>

      <ul
        ref={rail}
        aria-label="Session clips on Instagram"
        className="mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] md:scroll-px-10 md:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
      >
        {site.reels.map((reel, i) => (
          <li key={reel.href} className="w-[78%] shrink-0 snap-start sm:w-[300px]">
            <a
              href={reel.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${reel.title}. Watch on Instagram`}
              className={`group relative flex aspect-[9/16] flex-col justify-between overflow-hidden rounded-lg p-5 ${reelTones[i % reelTones.length] ?? ""}`}
            >
              {reel.cover ? (
                <>
                  <Photo media={reel.cover} className="absolute inset-0 transition-transform duration-200 md:group-hover:scale-[1.03]" />
                  <span aria-hidden className="absolute inset-0 bg-linear-to-t from-primary/80 via-transparent to-primary/30" />
                </>
              ) : (
                <span aria-hidden className="absolute -right-1/3 -bottom-1/4 size-[120%] rounded-full border border-current opacity-20" />
              )}
              <span className="relative flex items-center justify-between gap-3">
                <span className="rounded-full border border-current/50 px-3 py-1 text-[0.7rem] font-semibold tracking-[0.14em] uppercase">
                  {reel.setting}
                </span>
                <span className="grid size-11 place-items-center rounded-full bg-card text-foreground">
                  <Play className="size-4 fill-current" aria-hidden />
                </span>
              </span>
              <span className="relative">
                <span className="eyebrow block opacity-80">{reel.kind}</span>
                <span className="mt-2 block font-display text-[2rem] leading-[1.05]">{reel.title}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium underline decoration-1 underline-offset-4">
                  Watch on Instagram <ArrowUpRight className="size-4" aria-hidden />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>

      <div className={`${wrap} mt-6`}>
        <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className={textLink}>
          Follow {site.links.instagramHandle} <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  );
}

export function MeetPooja() {
  const { openEnquiry } = useSiteUI();
  const portrait = site.media.pooja;
  return (
    <section id="pooja" className="scroll-mt-20 py-20 md:py-28">
      <div className={`${wrap} grid gap-10 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-5">
          {portrait ? (
            <div className="aspect-[4/5] overflow-hidden rounded-t-full rounded-b-lg">
              <Photo media={portrait} />
            </div>
          ) : (
            <p className="border-l border-brass pl-6 font-display text-[2.4rem] leading-[1.08] text-clay italic md:text-[3.25rem]">
              {site.about.roles}
            </p>
          )}
        </Reveal>
        <Reveal className="lg:col-span-7">
          <p className="eyebrow text-clay">Your teacher</p>
          <h2 className={`${h2} mt-4`}>Meet Pooja Garg</h2>
          <p className="mt-6 max-w-[58ch] text-lg">{site.about.bio}</p>
          {portrait ? <p className="mt-4 text-muted-foreground">{site.about.roles}</p> : null}
          <div className="mt-8 flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:gap-7">
            <button type="button" onClick={() => openEnquiry("help")} className={btnPrimary}>
              Ask Pooja where to begin
            </button>
            <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className={textLink}>
              {site.links.instagramHandle} <ArrowUpRight className="size-4" aria-hidden />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function FirstVisit() {
  const { openEnquiry } = useSiteUI();
  const entrance = site.media.entrance;
  return (
    <section id="first-visit" className="scroll-mt-20 border-y border-border bg-card py-20 md:py-28">
      <div className={wrap}>
        <Reveal>
          <p className="eyebrow text-clay">Your first visit</p>
          <h2 className={`${h2} mt-4`}>Three steps to your first session.</h2>
        </Reveal>
        <ol className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          <Reveal>
            <li className="flex h-full flex-col border-t border-foreground pt-6">
              <span className="font-display text-5xl text-clay">01</span>
              <h3 className="mt-5 font-display text-[1.9rem] leading-tight">Choose what you’re curious about.</h3>
              <p className="mt-3 text-muted-foreground">Yoga, meditation or sound healing. Not sure yet? That’s fine.</p>
              <button type="button" onClick={() => openEnquiry("help")} className={`${textLink} mt-auto self-start pt-3`}>
                Help me choose <ArrowRight className="size-4" aria-hidden />
              </button>
            </li>
          </Reveal>
          <Reveal>
            <li className="flex h-full flex-col border-t border-foreground pt-6">
              <span className="font-display text-5xl text-clay">02</span>
              <h3 className="mt-5 font-display text-[1.9rem] leading-tight">Ask about an available session.</h3>
              <p className="mt-3 text-muted-foreground">
                Pick a weekday time you prefer and continue to WhatsApp. The studio explains fees,
                batch options and what to bring.
              </p>
              <button type="button" onClick={() => openEnquiry()} className={`${textLink} mt-auto self-start pt-3`}>
                Ask about a session <ArrowRight className="size-4" aria-hidden />
              </button>
            </li>
          </Reveal>
          <Reveal>
            <li className="flex h-full flex-col border-t border-foreground pt-6">
              <span className="font-display text-5xl text-clay">03</span>
              <h3 className="mt-5 font-display text-[1.9rem] leading-tight">Find the entrance.</h3>
              <p className="mt-3 text-muted-foreground">
                Go to {site.address.line1}, near Hills High School, Vesu.
              </p>
              {entrance ? (
                <div className="mt-4 aspect-[4/3] overflow-hidden rounded-lg">
                  <Photo media={entrance} />
                </div>
              ) : null}
              <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-auto self-start pt-3`}>
                Get directions <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
          </Reveal>
        </ol>
      </div>
    </section>
  );
}

export function Reviews() {
  const { rating, reviewQuotes, reviewThemes } = site;
  return (
    <section id="reviews" className="scroll-mt-20 bg-primary py-20 text-primary-foreground md:py-28">
      <div className={`${wrap} grid gap-12 lg:grid-cols-12 lg:gap-16`}>
        <Reveal className="lg:col-span-5">
          <p className="eyebrow text-brass-soft">Google reviews</p>
          {rating.show ? (
            <>
              <p className="mt-4 font-display text-[6.5rem] leading-none md:text-[9rem]">{rating.value}</p>
              <p className="mt-2 text-primary-foreground/85">
                out of 5, from {rating.count} reviews on Google. Seen on {rating.observedOn}.
              </p>
            </>
          ) : (
            <h2 className={`${h2} mt-4`}>What students say on Google</h2>
          )}
          <a href={site.links.googleProfile} target="_blank" rel="noopener noreferrer" className={`${btnLight} mt-8`}>
            Read reviews on Google <ArrowUpRight className="size-4" aria-hidden />
          </a>
        </Reveal>
        <Reveal className="lg:col-span-7">
          {reviewQuotes.length > 0 ? (
            <ul className="grid gap-8">
              {reviewQuotes.map((r) => (
                <li key={r.author} className="border-t border-primary-foreground/25 pt-6">
                  <blockquote className="font-display text-3xl leading-tight">“{r.quote}”</blockquote>
                  <p className="mt-3 text-sm text-primary-foreground/80">{r.author} · Google review</p>
                </li>
              ))}
            </ul>
          ) : (
            <>
              <h2 className="font-display text-[2.2rem] leading-tight md:text-[2.75rem]">What students mention</h2>
              <ul className="mt-6">
                {reviewThemes.map((t) => (
                  <li key={t.title} className="border-t border-primary-foreground/25 py-5">
                    <span className="font-display text-2xl">{t.title}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 border-t border-primary-foreground/25 pt-5 text-sm text-primary-foreground/75">
                A summary of themes in the studio’s public Google reviews, not direct quotes.
              </p>
            </>
          )}
        </Reveal>
      </div>
    </section>
  );
}

const istDate = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", day: "numeric", month: "long", year: "numeric" });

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
              <div className="aspect-[4/3] overflow-hidden rounded-lg">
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

export function Visit() {
  const [mapLoaded, setMapLoaded] = useState(false);
  const entrance = site.media.entrance;
  return (
    <section id="visit" className="scroll-mt-20 py-20 md:py-28">
      <div className={wrap}>
        <Reveal>
          <p className="eyebrow text-clay">Visit</p>
          <h2 className={`${h2} mt-4`}>Visit Pure Balance in Vesu</h2>
        </Reveal>
        <Reveal className="mt-12 grid overflow-hidden rounded-lg border border-border bg-card lg:grid-cols-2">
          <div className="p-6 md:p-10">
            <address className="not-italic">
              <p className="font-display text-[1.9rem] leading-tight">
                {site.address.line1},<br />
                {site.address.line2},<br />
                {site.address.city}, {site.address.region} {site.address.postalCode}
              </p>
              <p className="mt-4 flex items-center gap-2 font-medium">
                <MapPin className="size-4 shrink-0 text-leaf" aria-hidden /> {site.address.landmark}
              </p>
            </address>

            <h3 className="eyebrow mt-10 text-clay">{site.hours.label}</h3>
            <dl className="mt-3 border-t border-border">
              {site.hours.rows.map((row) => (
                <div key={row.days} className="grid grid-cols-[minmax(0,1fr)_auto] gap-4 border-b border-border py-3.5">
                  <dt className="font-medium">{row.days}</dt>
                  <dd className="text-right">
                    {row.times.map((t) => (
                      <span key={t} className="block">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-sm text-muted-foreground">
              Times in {site.hours.timezone}. {site.hours.note}
            </p>

            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className={`${btnPrimary} px-4`}>
                Get Directions
              </a>
              <a href={site.links.call} className={`${btnOutline} px-4`}>
                <Phone className="size-4" aria-hidden /> Call
              </a>
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className={`${btnOutline} px-4`}>
                <MessageCircle className="size-4" aria-hidden /> WhatsApp
              </a>
            </div>
          </div>

          <div className="flex min-h-[340px] flex-col border-t border-border bg-oat lg:border-t-0 lg:border-l">
            {entrance && !mapLoaded ? (
              <div className="aspect-[16/10]">
                <Photo media={entrance} />
              </div>
            ) : null}
            {mapLoaded ? (
              <iframe
                title="Map showing Pure Balance Yoga & Wellness Studio in Vesu, Surat"
                src={site.links.mapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="min-h-[340px] w-full grow border-0"
              />
            ) : (
              <div className="flex grow flex-col items-start justify-end gap-3 p-6 md:p-10">
                <MapPin className="size-7 text-clay" aria-hidden />
                <p className="font-display text-[1.9rem] leading-tight">Rajmahal Complex, Vesu</p>
                <p className="max-w-[40ch] text-muted-foreground">
                  The map loads from Google only when you ask for it.
                </p>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                  <button type="button" onClick={() => setMapLoaded(true)} className={btnOutline}>
                    Show map
                  </button>
                  <a href={site.links.googleProfile} target="_blank" rel="noopener noreferrer" className={textLink}>
                    Open in Google Maps <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                </div>
              </div>
            )}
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
          <h2 className={`${h2} mt-4`}>Before you come</h2>
        </Reveal>
        <Reveal className="lg:col-span-8">
          <Accordion.Root type="single" collapsible className="border-t border-foreground">
            {site.faq.map((item) => (
              <Accordion.Item key={item.q} value={item.q} className="border-b border-border">
                <Accordion.Header>
                  <Accordion.Trigger className="group flex min-h-16 w-full items-center justify-between gap-6 py-4 text-left font-display text-[1.6rem] leading-tight md:text-[1.9rem]">
                    {item.q}
                    <Plus className="size-5 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-45" aria-hidden />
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
    <footer className="bg-primary pb-[calc(5rem+env(safe-area-inset-bottom))] text-primary-foreground md:pb-0">
      <div className={`${wrap} py-16 md:py-24`}>
        <p className="eyebrow text-brass-soft">{site.locationLabel}</p>
        <p className="mt-4 max-w-[14ch] font-display text-[3rem] leading-[0.98] md:text-[5rem]">{site.headline}</p>
        <button type="button" onClick={() => openEnquiry()} className={`${btnLight} mt-8`}>
          Plan Your First Session <ArrowRight className="size-4" aria-hidden />
        </button>

        <div className="mt-16 grid gap-10 border-t border-primary-foreground/25 pt-10 md:grid-cols-3">
          <div>
            <p className="font-display text-2xl">{site.name}</p>
            <p className="mt-2 text-primary-foreground/80">with {site.instructor}</p>
          </div>
          <address className="text-primary-foreground/85 not-italic">{fullAddress}</address>
          <ul className="flex flex-col">
            <li>
              <a href={site.links.call} className="inline-flex min-h-11 items-center gap-2">
                <Phone className="size-4" aria-hidden /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2">
                <MessageCircle className="size-4" aria-hidden /> WhatsApp Pure Balance
              </a>
            </li>
            <li>
              <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2">
                Instagram {site.links.instagramHandle} <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
            <li>
              <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2">
                Get directions <ArrowUpRight className="size-4" aria-hidden />
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
