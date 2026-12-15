import { ArrowUpRight, Phone, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { site } from "@/content/site";
import { buildCustomWhatsAppUrl, quickQuestions } from "@/lib/enquiry";
import { BrandMonogram } from "./Header";
import { useSiteUI } from "./ui-context";

/** Official-style WhatsApp glyph (speech bubble with phone handset). */
export function WhatsAppIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" fill="currentColor" className={className}>
      <path d="M16.01 3.2C8.94 3.2 3.2 8.93 3.2 16c0 2.26.59 4.46 1.71 6.4L3.1 28.9l6.68-1.75a12.75 12.75 0 0 0 6.23 1.62h.01c7.06 0 12.8-5.73 12.8-12.78 0-3.42-1.33-6.63-3.75-9.04a12.7 12.7 0 0 0-9.06-3.75Zm0 23.4h-.01a10.6 10.6 0 0 1-5.41-1.48l-.39-.23-3.96 1.04 1.06-3.86-.25-.4a10.56 10.56 0 0 1-1.63-5.67c0-5.85 4.76-10.6 10.61-10.6 2.83 0 5.49 1.1 7.49 3.11a10.53 10.53 0 0 1 3.1 7.5c0 5.85-4.76 10.59-10.61 10.59Zm5.82-7.94c-.32-.16-1.88-.93-2.17-1.03-.29-.11-.5-.16-.72.16-.21.32-.82 1.03-1.01 1.24-.19.22-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.58-.95-.85-1.59-1.89-1.78-2.21-.19-.32-.02-.49.14-.65.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.22.05-.4-.03-.56-.08-.16-.72-1.73-.98-2.37-.26-.62-.52-.54-.72-.55h-.61c-.21 0-.56.08-.85.4-.29.32-1.12 1.09-1.12 2.66s1.14 3.09 1.3 3.3c.16.21 2.25 3.44 5.45 4.82.76.33 1.36.53 1.82.67.76.24 1.46.21 2.01.13.61-.09 1.88-.77 2.15-1.51.27-.74.27-1.38.19-1.51-.08-.13-.29-.21-.61-.37Z" />
    </svg>
  );
}

/** Official-style Instagram glyph (rounded camera frame, lens ring & flash dot). */
export function InstagramIcon({ className = "size-6" }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" className={className}>
      <rect x="2.75" y="2.75" width="18.5" height="18.5" rx="5.25" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4.25" stroke="currentColor" strokeWidth="2" />
      <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor" />
    </svg>
  );
}

type ChatMessage = {
  id: string;
  sender: "bot" | "user";
  text: string;
  whatsappUrl?: string;
  showInstagram?: boolean;
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    sender: "bot",
    text: "Namaste 🙏 Welcome to Pure Balance in Vesu! Ask me about Yoga, Sound Healing, batch timings, or studio location — or tap a topic below.",
  },
];

function buildSmartReply(input: string): { text: string; whatsappUrl: string; showInstagram?: boolean } {
  const lower = input.toLowerCase();
  if (
    lower.includes("time") ||
    lower.includes("timing") ||
    lower.includes("hour") ||
    lower.includes("fee") ||
    lower.includes("price") ||
    lower.includes("batch")
  ) {
    return {
      text: "We are open Monday to Friday, 7:00 – 9:00 AM and 2:00 – 8:00 PM IST (Sat & Sun closed). Tap below to get exact batch timings & fee details directly from Pooja on WhatsApp.",
      whatsappUrl: buildCustomWhatsAppUrl(`Hi Pooja, ${input}`),
    };
  }
  if (lower.includes("sound") || lower.includes("bowl") || lower.includes("heal")) {
    return {
      text: "Our Sound Healing sessions use Himalayan & brass singing bowls to release stress, anxiety and emotional fatigue. No prior experience needed — just come and rest on a mat.",
      whatsappUrl: buildCustomWhatsAppUrl(`Hi Pooja, I'd like to enquire about Sound Healing. ${input}`),
    };
  }
  if (
    lower.includes("locat") ||
    lower.includes("address") ||
    lower.includes("where") ||
    lower.includes("map") ||
    lower.includes("vesu")
  ) {
    return {
      text: "We're located at UG-113A, Rajmahal Complex, near Hills High School, Vesu, Surat 395007. Easy parking is available right at the complex.",
      whatsappUrl: buildCustomWhatsAppUrl(`Hi Pooja, I'd like directions / visit details for the Vesu studio. ${input}`),
    };
  }
  if (lower.includes("insta") || lower.includes("reel") || lower.includes("video")) {
    return {
      text: "You can watch real studio sessions, singing bowl clips and outdoor flows on @purebalance_withpooja on Instagram!",
      whatsappUrl: buildCustomWhatsAppUrl(`Hi Pooja, ${input}`),
      showInstagram: true,
    };
  }
  return {
    text: "Thank you for reaching out! Tap below to send this directly to Pooja on WhatsApp for a quick personal reply, or message us on Instagram.",
    whatsappUrl: buildCustomWhatsAppUrl(`Hi Pooja, ${input}`),
    showInstagram: true,
  };
}

/** Floating equal-size real Instagram & WhatsApp buttons, interactive concierge chatbot, and mobile Call/WhatsApp bar. */
export function Concierge() {
  const { overlayOpen, openEnquiry } = useSiteUI();
  const [past, setPast] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = useState("");
  const [typing, setTyping] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing, chatOpen]);

  function pushQuickQuestion(q: (typeof quickQuestions)[number]) {
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: q.label,
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    window.setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text: q.reply,
          whatsappUrl: q.url,
          showInstagram: true,
        },
      ]);
    }, 450);
  }

  function handleSend(e: FormEvent) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    setDraft("");
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setTyping(true);
    window.setTimeout(() => {
      const reply = buildSmartReply(trimmed);
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: "bot",
          text: reply.text,
          whatsappUrl: reply.whatsappUrl,
          ...(reply.showInstagram ? { showInstagram: true } : {}),
        },
      ]);
    }, 520);
  }

  const dockShown = past && !overlayOpen;

  return (
    <>
      <div
        inert={overlayOpen}
        className={`fixed right-4 z-30 flex flex-col items-end gap-3 transition-[bottom,opacity] duration-300 md:right-6 md:bottom-6 ${
          dockShown
            ? "bottom-[calc(4.6rem+env(safe-area-inset-bottom))]"
            : "bottom-[calc(1rem+env(safe-area-inset-bottom))]"
        } ${overlayOpen ? "pointer-events-none opacity-0" : "opacity-100"}`}
      >
        {chatOpen ? (
          <div
            id="whatsapp-chat"
            role="dialog"
            aria-label="Pure Balance WhatsApp & Instagram Concierge"
            className="flex w-[min(22.5rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card text-foreground shadow-2xl duration-200 animate-in fade-in-0 slide-in-from-bottom-4"
          >
            {/* Chatbot header */}
            <div className="flex items-center justify-between gap-3 bg-espresso px-4 py-3.5 text-primary-foreground">
              <div className="flex items-center gap-2.5">
                <div className="relative">
                  <BrandMonogram className="h-8 w-8 text-brass-soft" />
                  <span className="absolute -right-0.5 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-espresso" />
                </div>
                <div>
                  <p className="font-display text-lg leading-none">Pure Balance Concierge</p>
                  <p className="mt-1 flex items-center gap-1.5 text-[0.7rem] text-brass-soft">
                    <Sparkles className="size-3" aria-hidden /> WhatsApp & Instagram Assistant
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close concierge chat"
                onClick={() => {
                  setChatOpen(false);
                  toggleRef.current?.focus();
                }}
                className="grid size-9 place-items-center rounded-full text-primary-foreground/80 transition-colors hover:bg-white/10 hover:text-primary-foreground"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            {/* Message thread */}
            <div className="flex max-h-[20rem] flex-col gap-3 overflow-y-auto bg-background/95 p-3.5">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === "user" ? "items-end" : "items-start"}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[0.88rem] leading-relaxed shadow-xs ${
                      m.sender === "user"
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-tl-sm border border-border/70 bg-card text-foreground"
                    }`}
                  >
                    {m.text}
                  </div>
                  {m.whatsappUrl ? (
                    <div className="mt-2 flex flex-wrap gap-2">
                      <a
                        href={m.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        <WhatsAppIcon className="size-4" /> Continue on WhatsApp{" "}
                        <ArrowUpRight className="size-3" aria-hidden />
                      </a>
                      {m.showInstagram ? (
                        <a
                          href={site.links.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-oat"
                        >
                          <InstagramIcon className="size-3.5 text-[#E1306C]" /> Instagram DM
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}

              {typing ? (
                <div className="flex items-center gap-1.5 self-start rounded-2xl rounded-tl-sm border border-border/70 bg-card px-3.5 py-2.5">
                  <span className="typing-dot size-1.5 rounded-full bg-clay" />
                  <span className="typing-dot size-1.5 rounded-full bg-clay" style={{ animationDelay: "150ms" }} />
                  <span className="typing-dot size-1.5 rounded-full bg-clay" style={{ animationDelay: "300ms" }} />
                </div>
              ) : null}

              {/* Quick topic chips */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {quickQuestions.map((q) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => pushQuickQuestion(q)}
                    className="inline-flex min-h-8 items-center rounded-full border border-primary/25 bg-card px-3 text-xs font-medium text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    {q.label}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => openEnquiry()}
                  className="inline-flex min-h-8 items-center rounded-full bg-brass px-3 text-xs font-semibold text-espresso transition-opacity hover:opacity-90"
                >
                  Plan First Session
                </button>
              </div>
              <div ref={scrollEndRef} />
            </div>

            {/* Live input bar */}
            <form onSubmit={handleSend} className="flex items-center gap-2 border-t border-border bg-card p-2.5">
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Ask about yoga, timings, fees..."
                aria-label="Type your message"
                className="min-h-10 grow rounded-full border border-border bg-background px-3.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-leaf focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <Send className="size-4" aria-hidden />
              </button>
            </form>
          </div>
        ) : null}

        {/* Identical size & rounded floating authentic Instagram + WhatsApp buttons */}
        <a
          href={site.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${site.links.instagramHandle}`}
          className="grid size-[52px] place-items-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white shadow-lg ring-2 ring-white/80 transition-transform duration-200 hover:scale-105"
        >
          <InstagramIcon className="size-6" />
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-label={chatOpen ? "Close studio concierge" : "Open WhatsApp & Instagram chat"}
          aria-expanded={chatOpen}
          aria-controls="whatsapp-chat"
          onClick={() => setChatOpen((o) => !o)}
          className="grid size-[52px] place-items-center rounded-full bg-[#25D366] text-white shadow-lg ring-2 ring-white/80 transition-transform duration-200 hover:scale-105"
        >
          {chatOpen ? <X className="size-6" aria-hidden /> : <WhatsAppIcon className="size-7" />}
        </button>
      </div>

      {/* Mobile sticky bottom Call | WhatsApp split bar */}
      <div
        aria-hidden={!dockShown}
        inert={!dockShown}
        className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-2 border-t border-border bg-card pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_28px_-12px_oklch(0.19_0.012_65/0.35)] transition-transform duration-300 md:hidden ${
          dockShown ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <a
          href={site.links.call}
          className="flex min-h-14 items-center justify-center gap-2 text-xs font-semibold tracking-[0.18em] text-foreground uppercase"
        >
          <Phone className="size-4 text-clay" aria-hidden /> Call
        </a>
        <a
          href={site.links.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-14 items-center justify-center gap-2 bg-brass text-xs font-semibold tracking-[0.18em] text-espresso uppercase"
        >
          <WhatsAppIcon className="size-4" /> WhatsApp
        </a>
      </div>
    </>
  );
}
