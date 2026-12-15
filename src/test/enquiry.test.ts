import { describe, expect, it } from "vitest";
import { buildEnquiryMessage, buildWhatsAppUrl } from "@/lib/enquiry";

describe("WhatsApp enquiry message", () => {
  it("includes the experience and the preferred time window", () => {
    expect(buildEnquiryMessage("sound", "morning")).toBe(
      "Hi Pooja, I’d like to plan my first visit to Pure Balance in Vesu. I’m interested in sound healing. My preferred time is weekday mornings. Could you share the next available session, the fee, and what I should bring?",
    );
  });

  it("omits the preferred-time sentence when there is no preference", () => {
    expect(buildEnquiryMessage("yoga", "none")).not.toContain("preferred time");
  });

  it("sends to the studio's public number with the message URL-encoded", () => {
    const url = buildWhatsAppUrl("yoga", "evening");
    expect(url.startsWith("https://api.whatsapp.com/send?phone=919173542689&text=")).toBe(true);
    expect(url).not.toContain(" ");
    expect(decodeURIComponent(url.split("text=")[1] ?? "")).toBe(buildEnquiryMessage("yoga", "evening"));
  });
});
