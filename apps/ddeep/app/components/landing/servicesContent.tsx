// app/components/landing/servicesContent.tsx
export interface FeatureCard {
  title: string;
  items: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceData {
  heroTitle: string;
  heroSubtitle: string;
  heroButtons: { label: string; href: string; primary?: boolean }[];
  featureCards: FeatureCard[];
  ctaPrimaryText: string;
  ctaSecondaryText: string;
  faqs: FAQItem[];
  cities: string[];
  cityName?: string;
  whyChooseUs: string[]; // Unique value proposition points per service
}

// Per-city overrides for service copy, so the same service page reads differently
// in each city. Keyed by service slug, then city slug. Currently only deep-cleaning
// has a Manchester override; other services fall back to the shared copy above.
export const serviceCityOverrides: Record<
  string,
  Record<string, { heroSubtitle?: string; ctaPrimaryText?: string; ctaSecondaryText?: string; whyChooseUs?: string[]; featureCards?: FeatureCard[]; geographySection?: { heading: string; body: string } }>
> = {
  "deep-cleaning": {
    manchester: {
      heroSubtitle:
        "What's Included in a Manchester Deep Clean",
      ctaPrimaryText:
        "Based in M9 — we reach every Manchester M-postcode within 30 minutes, and every price is fixed upfront.",
      ctaSecondaryText:
        "Our deep cleaning covers the whole home from top to bottom — kitchens, bathrooms and every living area — with skirting boards, tiles and grout, appliance exteriors and internal windows all included. We serve the whole of Manchester, from the city centre to Crumpsall, Blackley, Prestwich, Chorlton, Stretford and East Manchester, all from our local M9 base.",
      geographySection: {
        heading: "Areas We Cover in Manchester",
        body: "Whether you live in a city-centre high-rise, a North Manchester family semi in Crumpsall, Blackley or Prestwich near our M9 base, a Victorian terrace in Chorlton or Stretford, or a home out east in East Manchester, our local team covers every room.",
      },
      whyChooseUs: [
        "Local M9-based team — no national-franchise subcontracting",
        "DBS-checked, fully insured cleaners on every job",
        "Fixed, upfront prices with no hidden extras",
        "Eco-friendly products safe for children and pets",
      ],
      featureCards: [
        {
          title: "Kitchen",
          items: [
            "Worktops, cupboard fronts, appliance exteriors, sink and taps, hob and extractor, splashbacks, floors — cutting through stubborn soot, grease and built-up grime",
          ],
        },
        {
          title: "Bathrooms",
          items: [
            "Tiles and grout, shower screens, bath and basin, toilet, mirrors, extractor vents, floors — plus mineral deposits and soap scum from daily use",
          ],
        },
        {
          title: "Living areas",
          items: [
            "Skirting boards, radiators, light switches, door frames, internal windows, vacuum and mop throughout",
          ],
        },
      ],
    },
  },
};

export const servicesContent: Record<string, ServiceData> = {
  "regular-cleaning": {
    heroTitle: "Reliable Regular Cleaning",
    heroSubtitle: "Keep your home or workplace consistently clean with trusted professionals on a schedule that suits you.",
    heroButtons: [
      { label: "Get a Free Quote", href: "/#contact", primary: true },
      { label: "Speak to Our Team", href: "/#contact" },
    ],
    ctaPrimaryText: "Our regular cleaning services maintain hygiene, comfort, and a