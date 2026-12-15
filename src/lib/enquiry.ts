import { site } from "@/content/site";

export const experienceOptions = [
  { id: "yoga", label: "Yoga", phrase: "yoga classes" },
  { id: "meditation", label: "Meditation", phrase: "meditation and breathwork" },
  { id: "sound", label: "Sound Healing", phrase: "sound healing" },
  { id: "help", label: "Help me choose", phrase: "" },
] as const;

export const timeOptions = [
  { id: "morning", label: "Weekday morning", phrase: "weekday mornings" },
  { id: "evening", label: "Weekday afternoon/evening", phrase: "weekday afternoons or evenings" },
  { id: "none", label: "No preference", phrase: "" },
] as const;

export type ExperienceId = (typeof experienceOptions)[number]["id"];
export type TimeId = (typeof timeOptions)[number]["id"];

export function buildEnquiryMessage(experience: ExperienceId, time: TimeId): string {
  const exp = experienceOptions.find((o) => o.id === experience);
  const win = timeOptions.find((o) => o.id === time);
  const parts = ["Hi Pooja, I’d like to plan my first visit to Pure Balance in Vesu."];
  parts.push(
    exp && exp.phrase
      ? `I’m interested in ${exp.phrase}.`
      : "I’d like help choosing between yoga, meditation and sound healing.",
  );
  if (win && win.phrase) parts.push(`My preferred time is ${win.phrase}.`);
  parts.push("Could you share the next available session, the fee, and what I should bring?");
  return parts.join(" ");
}

export function buildWhatsAppUrl(experience: ExperienceId, time: TimeId): string {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(buildEnquiryMessage(experience, time))}`;
}

/** Quick questions offered in the floating WhatsApp chat. */
export const quickQuestions = [
  { label: "Yoga classes", url: buildWhatsAppUrl("yoga", "none") },
  { label: "Meditation & breathwork", url: buildWhatsAppUrl("meditation", "none") },
  { label: "Sound healing", url: buildWhatsAppUrl("sound", "none") },
  {
    label: "Class timings & fees",
    url: `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
      "Hi Pooja, could you share the current class timings and fees at Pure Balance in Vesu?",
    )}`,
  },
];
