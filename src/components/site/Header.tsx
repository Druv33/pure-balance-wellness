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

export function BrandMonogram({ className = "size-10" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-full border border-brass/45 bg-card text-clay shadow-xs ${className}`}
    >
      <svg viewBox="0 0 40 40" fill="none" className="size-6">
        <path
          d="M20 7C17 12.5 14 16.5 14 21.5C14 25.1 16.7 28 20 28C23.3 28 26 25.1 26 21.5C26 16.5 23 12.5 20 7Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M14.2 22.5C10.8 21.5 8.5 18.8 8 15.2C11.4 15.4 14 17.4 15.2 20"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M25.8 22.5C29.2 21.5 31.5 18.8 32 15.2C28.6 15.4 26 17.4 24.8 20"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path d="M11 31.5H29" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
      </svg>
    </span>
  );
}

function Wordmark() {
  const logo = site.media.logo;
  if (logo) {
    return <img src={logo.src} alt={site.name} width={logo.width} height={logo.height} className="h-10 w-auto" />;
  }
  return (
    <span className="flex items-center gap-3 leading-none">
      <BrandMonogram />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.55rem] leading-none tracking-tight">{site.shortName}</span>
        <span className="mt-1 text-[0.6rem] font-semibold tracking-[0.22em] text-muted-foreground uppercase">
          {site.wordmarkSub}
        </span>
      </span>
    </span>
  );
}

export function Header() {
  const { openEnquiry, menuOpen, setMenuOpen } = useSiteUI();
  // Header stays hidden at the top of the hero and smoothly appears only once the user scrolls down.
  const [visible, setVisible] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 80);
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

  const isShown = visible || menuOpen;

  return (
    <header
      aria-hidden={!isShown}
      className={`fixed inset-x-0 top-0 z-40 border-b border-border/80 bg-background/95 pt-[env(safe-area-inset-top)] text-foreground shadow-[0_6px_24px_-16px_oklch(0.27_0.032_145/0.35)] backdrop-blur-md transition-[transform,opacity] duration-300 ease-out focus-within:translate-y-0 focus-within:opacity-100 ${
        isShown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <a
          href="#hero"
          tabIndex={isShown ? 0 : -1}
          aria-label={`${site.name}, back to top`}
          className="flex min-h-11 items-center"
        >
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              tabIndex={isShown ? 0 : -1}
              aria-current={active === item.id ? "true" : undefined}
              className="relative flex min-h-11 items-center text-[0.92rem] font-medium text-foreground/85 transition-colors hover:text-foreground after:absolute after:inset-x-0 after:bottom-2 after:h-[1.5px] after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-200 hover:after:scale-x-100 aria-[current=true]:text-foreground aria-[current=true]:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            tabIndex={isShown ? 0 : -1}
            onClick={() => openEnquiry()}
            className="hidden min-h-10 items-center rounded-full bg-primary px-5 text-[0.88rem] font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90 lg:inline-flex"
          >
            Plan Your First Session
          </button>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              aria-label="Open menu"
              tabIndex={isShown ? 0 : -1}
              className="grid size-11 place-items-center rounded-full border border-border bg-card/80 text-foreground transition-colors hover:bg-oat lg:hidden"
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
