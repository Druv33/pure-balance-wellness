import { ArrowUpRight, Instagram, MessageCircle, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { site } from "@/content/site";
import { quickQuestions } from "@/lib/enquiry";
import { useSiteUI } from "./ui-context";

/** Floating Instagram and WhatsApp buttons, a small WhatsApp chat panel, and the phone contact bar. */
export function Concierge() {
  const { overlayOpen, openEnquiry } = useSiteUI();
  const [past, setPast] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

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

  useEffect(() => {
    if (!chatOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setChatOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [chatOpen]);

  useEffect(() => {
    if (overlayOpen) setChatOpen(false);
  }, [overlayOpen]);

  const dockShown = past && !overlayOpen;

  return (
    <>
      <div
        inert={overlayOpen}
        className={`fixed right-4 z-30 flex flex-col items-end gap-3 transition-[bottom,opacity] duration-200 md:right-6 md:bottom-6 ${
          dockShown
            ? "bottom-[calc(4.5rem+env(safe-area-inset-bottom))]"
            : "bottom-[calc(1rem+env(safe-area-inset-bottom))]"
        } ${overlayOpen ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        {chatOpen ? (
          <div
            id="whatsapp-chat"
            role="dialog"
            aria-label="Chat with Pure Balance on WhatsApp"
            className="w-[min(21rem,calc(100vw-2rem))] overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-2xl duration-200 animate-in fade-in-0 slide-in-from-bottom-3"
          >
            <div className="flex items-center justify-between gap-3 bg-primary px-4 py-3 text-primary-foreground">
              <div>
                <p className="font-display text-xl leading-none">Pure Balance with Pooja</p>
                <p className="mt-1 text-xs text-primary-foreground/80">Chat on WhatsApp</p>
              </div>
              <button
                type="button"
                aria-label="Close chat"
                onClick={() => {
                  setChatOpen(false);
                  toggleRef.current?.focus();
                }}
                className="grid size-11 place-items-center rounded-full"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="bg-oat/60 p-4">
              <p className="max-w-[17rem] rounded-lg rounded-tl-none bg-card px-3.5 py-2.5 text-[0.95rem] shadow-sm">
                Namaste. What would you like to ask about? Pick one and WhatsApp opens with your
                message ready.
              </p>
              <ul className="mt-3 flex flex-col items-end gap-2">
                {quickQuestions.map((q) => (
                  <li key={q.label}>
                    <a
                      href={q.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-primary/40 bg-card px-4 text-sm font-medium transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      {q.label} <ArrowUpRight className="size-3.5" aria-hidden />
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    onClick={() => openEnquiry()}
                    className="inline-flex min-h-11 items-center rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground"
                  >
                    Plan my first session
                  </button>
                </li>
              </ul>
            </div>
          </div>
        ) : null}

        <a
          href={site.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${site.links.instagramHandle}`}
          className="grid size-13 place-items-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform duration-200 md:hover:scale-105"
        >
          <Instagram className="size-5" aria-hidden />
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-label={chatOpen ? "Close WhatsApp chat" : "Open WhatsApp chat"}
          aria-expanded={chatOpen}
          aria-controls="whatsapp-chat"
          onClick={() => setChatOpen((o) => !o)}
          className="grid size-14 place-items-center rounded-full bg-leaf text-primary-foreground shadow-lg transition-transform duration-200 md:hover:scale-105"
        >
          {chatOpen ? <X className="size-6" aria-hidden /> : <MessageCircle className="size-6" aria-hidden />}
        </button>
      </div>

      <div
        aria-hidden={!dockShown}
        inert={!dockShown}
        className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_24px_-12px_oklch(0.31_0.034_143.1/0.35)] transition-transform duration-200 md:hidden ${
          dockShown ? "translate-y-0" : "translate-y-full"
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
    </>
  );
}
