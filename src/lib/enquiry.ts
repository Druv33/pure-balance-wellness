import { site } from "@/content/site";

export const experienceOptions = [
  { id: "yoga", label: "Yoga Classes", phrase: "yoga classes" },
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

export function buildCustomWhatsAppUrl(message: string): string {
  return `https://api.whatsapp.com/send?phone=${site.whatsappNumber}&text=${encodeURIComponent(message)}`;
}

export function buildWhatsAppUrl(experience: ExperienceId, time: TimeId): string {
  return buildCustomWhatsAppUrl(buildEnquiryMessage(experience, time));
}

/** Quick questions offered in the floating WhatsApp & Instagram concierge chatbot. */
export const quickQuestions = [
  {
    id: "yoga",
    label: "Yoga classes",
    reply:
      "We run guided Hatha, Vinyasa, women's special, weight-toning and beginner-friendly yoga batches at our Vesu studio. Pooja personalizes postures for every level.",
    url: buildWhatsAppUrl("yoga", "none"),
  },
  {
    id: "sound",
    label: "Sound healing",
    reply:
      "In sound healing, you rest comfortably on a mat while Pooja plays Himalayan & brass singing bowls to ease stress, emotional clutter, and deep tension.",
    url: buildWhatsAppUrl("sound", "none"),
  },
  {
    id: "meditation",
    label: "Meditation & breathwork",
    reply:
      "Our guided pranayama and meditation sessions focus on breath awareness, nervous-system calm, and stress relief — ideal even if you have never meditated before.",
    url: buildWhatsAppUrl("meditation", "none"),
  },
  {
    id: "timings",
    label: "Class timings & fees",
    reply:
      "The studio is open Monday to Friday, 7:00 – 9:00 AM and 2:00 – 8:00 PM IST (Saturday & Sunday closed). Tap below to get current batch slots and fees directly on WhatsApp.",
    url: buildCustomWhatsAppUrl(
      "Hi Pooja, could you share the current class timings and fees at Pure Balance in Vesu?",
    ),
  },
  {
    id: "location",
    label: "Studio location",
    reply:
      "Find us at UG-113A, Rajmahal Complex, near Hills High School, Vesu, Surat 395007. Free & on-site parking is available.",
    url: buildCustomWhatsAppUrl(
      "Hi Pooja, I'd like to visit Pure Balance Studio at Rajmahal Complex, Vesu. Could you share the best time to drop by?",
    ),
  },
] as const;
