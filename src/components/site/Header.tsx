import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useState } from "react";

import { site } from "@/content/site";
import { btnPrimary, useSiteUI } from "./ui-context";

const nav = [
  { href: "#experiences", id: "experiences", label: "Experiences" },
  { href: "#first-visit", id: "first-visit", label: "Your First Visit" },
  { href: "#pooja", id: "pooja", label: "Meet Pooja" },
  { href: "#visit", id: "visit", label: "Visit" },
];

function Wordmark() {
  const logo = site.media.logo;
  if (logo) {
    return <img src={logo.src} alt={site.name} width={logo.width} height={logo.height} className="h-10 w-auto" />;
  }
  return (
    <span className="flex flex-col leading-none">
      <span className="font-display text-[1.7rem] leading-none">{site.shortName}</span>
      <span className="mt-1 text-[0.62rem] font-semibold tracking-[0.2em] uppercase opacity-80">
        {site.wordmarkSub}
      </span>
    </span>
  );
}

export function Header() {
  const { openEnquiry, menuOpen, setMenuOpen } = useSiteUI();
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (!hero) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setSolid(!entry.isIntersecting);
      },
      { rootMargin: "-72px 0px 0px 0px" },
    );
    io.observe(hero);

    const spy = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px" },
    );
    for (const item of nav) {
      const el = document.getElementById(item.id);
      if (el) spy.observe(el);
    }
    return () => {
      io.disconnect();
      spy.disconnect();
    };
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 border-b pt-[env(safe-area-inset-top)] transition-colors duration-200 ${
        solid
          ? "border-border bg-background/95 text-foreground backdrop-blur-md"
          : "border-transparent bg-transparent text-primary-foreground"
      }`}
    >
      <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-6 px-5 md:px-10">
        <a href="#hero" aria-label={`${site.name}, back to top`} className="flex min-h-11 items-center">
          <Wordmark />
        </a>

        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.id}
              href={item.href}
              aria-current={active === item.id ? "true" : undefined}
              className="relative flex min-h-11 items-center text-[0.95rem] font-medium after:absolute after:inset-x-0 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-200 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => openEnquiry()}
            className={`hidden min-h-11 items-center rounded-md px-5 text-[0.95rem] font-medium transition-colors duration-200 lg:inline-flex ${
              solid
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "bg-card text-foreground hover:bg-card/90"
            }`}
          >
            Plan Your First Session
          </button>

          <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
            <Dialog.Trigger
              aria-label="Menu"
              className="grid size-11 place-items-center rounded-full border border-current/35 lg:hidden"
            >
              <Menu className="size-5" aria-hidden />
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Content className="fixed inset-0 z-50 flex flex-col overflow-y-auto bg-background px-5 pt-[env(safe-area-inset-top)] pb-[calc(1.5rem+env(safe-area-inset-bottom))] text-foreground duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 lg:hidden">
                <div className="flex h-[4.5rem] shrink-0 items-center justify-between">
                  <Dialog.Title asChild>
                    <span>
                      <Wordmark />
                    </span>
                  </Dialog.Title>
                  <Dialog.Close
                    aria-label="Close menu"
                    className="grid size-11 place-items-center rounded-full border border-foreground/30"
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
                      className="border-b border-border py-4 font-display text-[2.1rem] leading-tight"
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
                <button type="button" onClick={() => openEnquiry()} className={`${btnPrimary} mt-7 w-full`}>
                  Plan Your First Session
                </button>
                <div className="mt-6 grid grid-cols-2 gap-x-4 text-[0.95rem] font-medium">
                  <a href={site.links.call} className="flex min-h-12 items-center gap-2">
                    <Phone className="size-4" aria-hidden /> Call
                  </a>
                  <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2">
                    <MessageCircle className="size-4" aria-hidden /> WhatsApp
                  </a>
                  <a href={site.links.directions} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2">
                    Get directions <ArrowUpRight className="size-4" aria-hidden />
                  </a>
                  <a href={site.links.instagram} target="_blank" rel="noopener noreferrer" className="flex min-h-12 items-center gap-2">
                    Instagram <ArrowUpRight className="size-4" aria-hidden />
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

/** Phone-only contact dock, shown once the hero's main action has scrolled away. */
export function MobileDock() {
  const { overlayOpen } = useSiteUI();
  const [past, setPast] = useState(false);

  useEffect(() => {
    const cta = document.getElementById("hero-cta");
    if (!cta) return;
    const io = new IntersectionObserver((entries) => {
      const e = entries[0];
      if (e) setPast(!e.isIntersecting && e.boundingClientRect.top < 0);
    });
    io.observe(cta);
    return () => io.disconnect();
  }, []);

  const shown = past && !overlayOpen;

  return (
    <div
      aria-hidden={!shown}
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_oklch(0.31_0.034_143.1/0.35)] transition-transform duration-200 md:hidden ${
        shown ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <a
        href={site.links.call}
        className="flex min-h-14 items-center justify-center gap-2 text-sm font-semibold tracking-[0.14em] uppercase"
      >
        <Phone className="size-4" aria-hidden /> Call
      </a>
      <a
        href={site.links.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-14 items-center justify-center gap-2 bg-primary text-sm font-semibold tracking-[0.14em] text-primary-foreground uppercase"
      >
        <MessageCircle className="size-4" aria-hidden /> WhatsApp
      </a>
    </div>
  );
}
