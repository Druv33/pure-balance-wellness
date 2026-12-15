import { ArrowUpRight, Instagram, MessageCircle, Phone, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import { site } from "@/content/site";
import { buildCustomWhatsAppUrl, quickQuestions } from "@/lib/enquiry";
import { BrandMonogram } from "./Header";
import { useSiteUI } from "./ui-context";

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
  if (lower.includes("time") || lower.includes("timing") || lower.includes("hour") || lower.includes("fee") || lower.includes("price") || lower.includes("batch")) {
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
  if (lower.includes("locat") || lower.includes("address") || lower.includes("where") || lower.includes("map") || lower.includes("vesu")) {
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

/** Floating Instagram & WhatsApp buttons, interactive WhatsApp/Instagram concierge chatbot, and mobile Call/WhatsApp bar. */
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
              <div className="flex items-center gap-3">
                <div className="relative">
                  <BrandMonogram className="size-9 border-brass/50 bg-card/95" />
                  <span className="absolute right-0 bottom-0 size-2.5 rounded-full bg-emerald-400 ring-2 ring-espresso" />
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
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-leaf px-3.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-leaf/90"
                      >
                        <MessageCircle className="size-3.5" aria-hidden /> Continue on WhatsApp{" "}
                        <ArrowUpRight className="size-3" aria-hidden />
                      </a>
                      {m.showInstagram ? (
                        <a
                          href={site.links.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground transition-colors hover:bg-oat"
                        >
                          <Instagram className="size-3.5 text-clay" aria-hidden /> Instagram DM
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

        {/* Floating circular Instagram + WhatsApp Chatbot buttons (matching reference design) */}
        <a
          href={site.links.instagram}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Instagram ${site.links.instagramHandle}`}
          className="grid size-13 place-items-center rounded-full bg-espresso text-primary-foreground shadow-lg ring-1 ring-white/15 transition-transform duration-200 hover:scale-105"
        >
          <Instagram className="size-5" aria-hidden />
        </a>
        <button
          ref={toggleRef}
          type="button"
          aria-label={chatOpen ? "Close studio concierge" : "Open WhatsApp & Instagram chat"}
          aria-expanded={chatOpen}
          aria-controls="whatsapp-chat"
          onClick={() => setChatOpen((o) => !o)}
          className="relative grid size-14 place-items-center rounded-full bg-leaf text-primary-foreground shadow-xl ring-2 ring-card/70 transition-transform duration-200 hover:scale-105"
        >
          {!chatOpen ? (
            <span
              aria-hidden
              className="absolute top-0.5 right-0.5 size-3 rounded-full bg-brass ring-2 ring-card"
            />
          ) : null}
          {chatOpen ? <X className="size-6" aria-hidden /> : <MessageCircle className="size-6" aria-hidden />}
        </button>
      </div>

      {/* Mobile sticky bottom Call | WhatsApp split bar (matching reference screenshot) */}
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
          <MessageCircle className="size-4" aria-hidden /> WhatsApp
        </a>
      </div>
    </>
  );
}
