import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Instagram, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { site } from "@/content/site";
import { btnPrimary, useSiteUI } from "./ui-context";

const nav = [
  { href: "#gallery", id: "gallery", label: "Studio" },
  { href: "#inside", id: "inside", label: "Reels" },
  { href: "#experiences", id: "experiences", label: "Experiences" },
  { href: "#first-visit", id: "first-visit", label: "Journey" },
  { href: "#pooja", id: "pooja", label: "Founder" },
  { href: "#visit", id: "visit", label: "Visit" },
];

/** Clean transparent-background lotus emblem (no circle or box, like a crisp PNG logo mark). */
export function BrandMonogram({ className = "h-9 w-9 text-clay" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 48 44"
      fill="none"
      className={`shrink-0 ${className}`}
    >
      {/* Center lotus petal */}
      <path
        d="M24 4C20.2 11.2 17 16.8 17 22.8C17 27.3 20.1 30.8 24 30.8C27.9 30.8 31 27.3 31 22.8C31 16.8 27.8 11.2 24 4Z"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      {/* Inner delicate stamen */}
      <path
        d="M24 13.5V27.5"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Left blooming petal */}
      <path
        d="M17.2 24.4C12.2 23 8.4 19.1 7.2 13.6C12.4 13.9 16.2 16.8 18.2 20.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Right blooming petal */}
      <path
        d="M30.8 24.4C35.8 23 39.6 19.1 40.8 13.6C35.6 13.9 31.8 16.8 29.8 20.8"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Outer delicate lower petals */}
      <path
        d="M15.4 28.4C10.8 28.8 6.8 27.2 4.5 23.8C8.4 22.8 12.2 23.8 15.2 25.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M32.6 28.4C37.2 28.8 41.2 27.2 43.5 23.8C39.6 22.8 35.8 23.8 32.8 25.8"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      {/* Balance arc / singing bowl rim beneath lotus */}
      <path
        d="M11 35.5C15.2 38.2 32.8 38.2 37 35.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.85"
      />
    </svg>
  );
}

function Wordmark({ light = false }: { light?: boolean }) {
  const logo = site.media.logo;
  if (logo) {
    return <img src={logo.src} alt={site.name} width={logo.width} height={logo.height} className="h-10 w-auto" />;
  }
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <BrandMonogram className={`h-9 w-9 transition-colors duration-300 ${light ? "text-brass-soft" : "text-clay"}`} />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.6rem] leading-none tracking-tight">{site.shortName}</span>
        <span
          className={`mt-1 text-[0.58rem] font-semibold tracking-[0.22em] uppercase transition-colors duration-300 ${
            light ? "text-primary-foreground/80" : "text-muted-foreground"
          }`}
        >
          {site.wordmarkSub}
        </span>
      </span>
    </span>
  );
}

export function Header() {
  const { openEnquiry, menuOpen, setMenuOpen } = useSiteUI();
  // Transparent over hero (logo, name, menu visible without bg); solid ivory backdrop appears smoothly on scroll.
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    for (const item of nav) {
      const el = document.getElementById(item.id);
      if (el) spy.observe(el);
    }
    return () => {
      window.removeEventListener("scroll", onScroll);
      spy.disconnect();
    };
  }, []);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,color,border-color,box-shadow] duration-300 ease-out ${
        solid
          ? "border-b border-border/80 bg-background/95 text-foreground shadow-[0_6px_24px_-16px_oklch(0.27_0.032_145/0.35)] backdrop-blur-md"
          : "border-b border-transparent bg-transparent text-primary-foreground"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <a
          href="#hero"
          aria-label={`${site.name}, back to top`}
          className="flex min-h-11 items-center"
        >
          <Wordmark light={!solid} />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "true" : undefined}
              className={`relative flex min-h-11 items-center text-[0.92rem] font-medium transition-colors after:absolute after:inset-x-0 after:bottom-2 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-200 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100 ${
                solid
                  ? "text-foreground/85 hover:text-foreground aria-[current=true]:text-foreground"
                  : "text-primary-foreground/90 hover:text-white aria-[current=true]:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className={`hidden min-h-10 items-center rounded-full px-5 text-[0.88rem] font-medium transition-colors duration-200 lg:inline-flex ${
              solid
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-brass text-espresso hover:bg-brass-soft"
            }`}
          >
            Plan Your First Session
          </button>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              aria-label="Open menu"
              className={`grid size-11 place-items-center rounded-full transition-colors lg:hidden ${
                solid
                  ? "border border-border bg-card/80 text-foreground hover:bg-oat"
                  : "border border-white/30 bg-transparent text-white hover:bg-white/10"
              }`}
            >
              <Menu className="size-5" aria-hidden />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background px-5 pt-[env(safe-area-inset-top)] pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-foreground duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden">
                <div className="flex h-[4.5rem] shrink-0 items-center justify-between border-b border-border/70">
                  <Dialog.Title asChild>
                    <span>
                      <Wordmark />
                    </span>
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="grid size-11 place-items-center rounded-full border border-border bg-card"
                  >
                    <X className="size-5" aria-hidden />
                  </Dialog.Close>
                </div>
                <Dialog.Description className="sr-only">Site navigation and contact links</Dialog.Description>
                <nav aria-label="Mobile" className="mt-4 flex flex-col">
                  {nav.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="border-b border-border py-4 font-display text-[2rem] leading-tight transition-colors hover:text-clay"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <button type="button" onClick={() => openEnquiry()} className={`${btnPrimary} mt-7 w-full`}>
                  Plan Your First Session
                </button>
                <div className="mt-6 grid grid-cols-2 gap-x-4 gap-y-1 text-[0.95rem] font-medium">
                  <a href={site.links.call} className="flex min-h-12 items-center gap-2">
                    <Phone className="size-4 text-clay" aria-hidden /> Call Studio
                  </a>
                  <a
                    href={site.links.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-2"
                  >
                    <MessageCircle className="size-4 text-leaf" aria-hidden /> WhatsApp
                  </a>
                  <a
                    href={site.links.directions}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-2"
                  >
                    Get directions <ArrowUpRight className="size-4 text-clay" aria-hidden />
                  </a>
                  <a
                    href={site.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-12 items-center gap-2"
                  >
                    <Instagram className="size-4 text-clay" aria-hidden /> Instagram
                  </a>
                </div>
                <p className="mt-auto pt-8 text-sm text-muted-foreground">
                  {site.address.line1}, {site.address.line2}, {site.address.city}
                </p>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </div>
    </header>
  );
}
