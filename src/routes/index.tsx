import { createFileRoute } from "@tanstack/react-router";

import { Concierge } from "@/components/site/Concierge";
import { Header } from "@/components/site/Header";
import {
  Events,
  Experiences,
  Faq,
  FirstVisit,
  Footer,
  Hero,
  Inside,
  MeetPooja,
  Proof,
  Reviews,
  StudioGallery,
  StudioMoments,
  Visit,
} from "@/components/site/sections";
import { SiteUIProvider } from "@/components/site/ui-context";
import { site } from "@/content/site";

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: site.name,
  alternateName: "Pure Balance with Pooja",
  telephone: site.phoneE164,
  address: {
    "@type": "PostalAddress",
    streetAddress: `${site.address.line1}, ${site.address.line2}`,
    addressLocality: site.address.city,
    addressRegion: site.address.region,
    postalCode: site.address.postalCode,
    addressCountry: "IN",
  },
  openingHoursSpecification: [
    { opens: "07:00", closes: "09:00" },
    { opens: "14:00", closes: "20:00" },
  ].map((h) => ({
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    ...h,
  })),
  hasMap: site.links.googleProfile,
  sameAs: [site.links.instagram],
};

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: site.seo.title },
      { name: "description", content: site.seo.description },
      { property: "og:title", content: site.seo.title },
      { property: "og:description", content: site.seo.description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(localBusiness) }],
  }),
});

function Index() {
  return (
    <SiteUIProvider>
      <a
        href="#experiences"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-card focus:px-4 focus:py-3"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Proof />
        <StudioGallery />
        <Inside />
        <Experiences />
        <FirstVisit />
        <MeetPooja />
        <StudioMoments />
        <Reviews />
        <Events />
        <Visit />
        <Faq />
      </main>
      <Footer />
      <Concierge />
    </SiteUIProvider>
  );
}
