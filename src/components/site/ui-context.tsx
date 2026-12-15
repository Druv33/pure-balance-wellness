import * as Dialog from "@radix-ui/react-dialog";
import { ArrowUpRight, Check, Copy, Phone, X } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";

import { site } from "@/content/site";
import {
  buildEnquiryMessage,
  buildWhatsAppUrl,
  experienceOptions,
  timeOptions,
  type ExperienceId,
  type TimeId,
} from "@/lib/enquiry";

type SiteUI = {
  openEnquiry: (experience?: ExperienceId) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  overlayOpen: boolean;
};

const SiteUIContext = createContext<SiteUI | null>(null);

export function useSiteUI(): SiteUI {
  const ctx = useContext(SiteUIContext);
  if (!ctx) throw new Error("useSiteUI must be used inside SiteUIProvider");
  return ctx;
}

export const btnPrimary =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-colors duration-200 hover:bg-primary/90";
export const btnLight =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-card px-6 text-base font-medium text-foreground transition-colors duration-200 hover:bg-card/90";
export const btnOutline =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-foreground/30 px-6 text-base font-medium text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground/5";
export const textLink =
  "inline-flex min-h-11 items-center gap-1.5 font-medium underline decoration-brass decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-current";

const pill =
  "flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-border bg-background px-4 text-center text-[0.95rem] font-medium transition-colors duration-200 hover:border-foreground/50 has-[:checked]:border-primary has-[:checked]:bg-primary has-[:checked]:text-primary-foreground has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-leaf";

export function SiteUIProvider({ children }: { children: ReactNode }) {
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [experience, setExperience] = useState<ExperienceId>("help");
  const [time, setTime] = useState<TimeId>("none");
  const [copied, setCopied] = useState(false);

  const openEnquiry = useCallback((exp?: ExperienceId) => {
    if (exp) setExperience(exp);
    setCopied(false);
    setMenuOpen(false);
    setEnquiryOpen(true);
  }, []);

  const value = useMemo(
    () => ({ openEnquiry, menuOpen, setMenuOpen, overlayOpen: enquiryOpen || menuOpen }),
    [openEnquiry, menuOpen, enquiryOpen],
  );

  const message = buildEnquiryMessage(experience, time);

  async function copyMessage() {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <SiteUIContext.Provider value={value}>
      {children}
      <Dialog.Root open={enquiryOpen} onOpenChange={setEnquiryOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-foreground/55 duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content className="fixed inset-x-0 bottom-0 z-50 max-h-[92svh] overflow-y-auto rounded-t-2xl bg-card p-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] text-foreground shadow-2xl duration-200 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-6 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:w-[calc(100%-2.5rem)] sm:max-w-lg sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="eyebrow text-clay">First visit</p>
                <Dialog.Title className="mt-2 font-display text-4xl leading-none">
                  Plan your first session
                </Dialog.Title>
              </div>
              <Dialog.Close
                aria-label="Close enquiry"
                className="-mt-1 -mr-1 grid size-11 shrink-0 place-items-center rounded-full border border-border transition-colors hover:bg-oat"
              >
                <X className="size-5" aria-hidden />
              </Dialog.Close>
            </div>
            <Dialog.Description className="mt-3 text-[0.95rem] text-muted-foreground">
              Two quick choices, then your message opens in WhatsApp.
            </Dialog.Description>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">I’m interested in</legend>
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                {experienceOptions.map((o) => (
                  <label key={o.id} className={pill}>
                    <input
                      type="radio"
                      name="experience"
                      className="sr-only"
                      checked={experience === o.id}
                      onChange={() => {
                        setExperience(o.id);
                        setCopied(false);
                      }}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset className="mt-5">
              <legend className="text-sm font-semibold">
                Preferred time{" "}
                <span className="font-normal text-muted-foreground">
                  (a preference; the studio shares exact batches)
                </span>
              </legend>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                {timeOptions.map((o) => (
                  <label key={o.id} className={pill}>
                    <input
                      type="radio"
                      name="time"
                      className="sr-only"
                      checked={time === o.id}
                      onChange={() => {
                        setTime(o.id);
                        setCopied(false);
                      }}
                    />
                    {o.label}
                  </label>
                ))}
              </div>
            </fieldset>

            <p
              data-testid="enquiry-message"
              className="mt-5 rounded-md border-l-2 border-brass bg-background px-4 py-3 text-[0.95rem] leading-relaxed"
            >
              {message}
            </p>

            <a
              href={buildWhatsAppUrl(experience, time)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${btnPrimary} mt-5 w-full`}
            >
              Continue to WhatsApp <ArrowUpRight className="size-4" aria-hidden />
            </a>
            <p className="mt-3 text-sm text-muted-foreground">
              WhatsApp opens with your message ready to review. Pure Balance will confirm
              availability.
            </p>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 border-t border-border pt-3">
              <button type="button" onClick={copyMessage} className={textLink}>
                {copied ? (
                  <Check className="size-4" aria-hidden />
                ) : (
                  <Copy className="size-4" aria-hidden />
                )}
                <span aria-live="polite">{copied ? "Message copied" : "Copy Message"}</span>
              </button>
              <a href={site.links.call} className={textLink}>
                <Phone className="size-4" aria-hidden /> Call Instead
              </a>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </SiteUIContext.Provider>
  );
}
