// app/components/landing/dynamic.tsx
"use client";

import { Link } from "react-router";
import type { ServiceData } from "./servicesContent";
import { serviceCityOverrides } from "./servicesContent";
import type { CityContent } from "./cityContent";
import { useContactModal } from "../../context/ContactModalContext";
import { serviceDifferentiation } from "./serviceDifferentiation";

/* ================= HOME SECTIONS ================= */
import HomeProcess from "../home/HomeProcess";
import HomeAreas from "../home/HomeAreas";
import HomeReviews from "../home/HomeReviews";
import HomeGallery from "../home/HomeGallery"; // ✅ 1. Imported HomeGallery
import HomeCTA from "../home/HomeCTA";
import { HomeFAQ } from "../HomeFAQ";

/* ================= ICONS ================= */
import { FaShieldAlt, FaLeaf, FaCertificate, FaCheckCircle } from "react-icons/fa";
import HeroImage from "../../assets/bg.jpg";

/* ================= STORYCARD COMPONENT ================= */
interface StoryCardProps {
  children: React.ReactNode;
  bgImage?: string;
  className?: string;
  isDark?: boolean;
  isAboveFold?: boolean;
}

function StoryCard({ children, bgImage, className = "", isAboveFold = false }: StoryCardProps) {
  return (
    <section className={`relative w-full min-h-[80vh] flex flex-col items-center justify-center py-20 lg:py-32 overflow-hidden ${className}`}>
      {bgImage && (
        <div className="absolute inset-0 z-0">
          <img
            src={bgImage}
            alt=""
            loading={isAboveFold ? undefined : "lazy"}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/60" />
        </div>
      )}
      <div className="relative z-10 w-full max-w-7xl px-6 lg:px-8 flex flex-col items-center justify-center">
        {children}
      </div>
    </section>
  );
}

/* ================= HERO SECTION ================= */
function ServiceHero({ data }: { data: ServiceData & { cityName?: string; pageContent?: CityContent | null } }) {
  const { openModal } = useContactModal();
  const isManchester = (data.cityName ?? "").toLowerCase() === "manchester";
  const badges = [
    { icon: <FaShieldAlt />, text: "Fully Insured" },
    { icon: <FaLeaf />, text: "Eco-Friendly" },
    { icon: <FaCertificate />, text: "Vetted Pros" },
  ];

  // Use specific city name if available (hyper-local page), otherwise fall back to multi-city list
  // Business focus is Manchester & Greater Manchester only.
  const locationText = data.cityName
    ? `in ${data.cityName}`
    : "in Manchester & Greater Manchester";

  // Unique per-page H1 comes from cityContent when present — use it verbatim,
  // never append locationText (the per-city H1 is authored to be the full heading).
  // Otherwise heroTitle is already localized by the route ("<Service> in <City>"),
  // so only append locationText when it is not already present.
  const heading = data.pageContent?.h1
    ? data.pageContent.h1
    : locationText && !data.heroTitle.toLowerCase().includes(locationText.toLowerCase())
    ? `${data.heroTitle} ${locationText}`
    : data.heroTitle;

  return (
    <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {badges.map((b, i) => (
          <div key={i} className="flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold uppercase">
            <span className="text-green-400">{b.icon}</span> {b.text}
          </div>
        ))}
      </div>

      {/* H1 now includes dynamic location (or the unique per-city H1) */}
      <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-white mb-6 drop-shadow-md">
        {heading}{' '}
        <span className="block text-green-400 text-xl md:text-3xl mt-4 font-bold uppercase tracking-[0.2em]">
          Professional Service
        </span>
      </h1>

      <p className="text-lg md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto leading-relaxed">
        {data.heroSubtitle}
      </p>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        {data.heroButtons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.primary ? openModal : undefined}
            className={`${
              btn.primary
                ? "bg-green-500 hover:bg-green-600 text-white"
                : "bg-white/10 backdrop-blur-md border border-white/30 text-white hover:bg-white/20"
            } px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 shadow-xl`}
          >
            {btn.label}
          </button>
        ))}
      </div>
      {isManchester && (
        <p className="mt-8 text-sm text-white/70 uppercase tracking-widest">
          Manchester&apos;s trusted local cleaning team
        </p>
      )}
    </div>
  );
}

/* ================= FEATURES ================= */
function ServiceFeatures({ data }: { data: ServiceData }) {
  return (
    <div className="w-full">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-4">
          What&apos;s Included
        </h2>
        <div className="w-24 h-1.5 bg-green-500 mx-auto rounded" />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {data.featureCards.map((card, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 border border-slate-100"
          >
            <div className="w-14 h-14 bg-green-100 rounded-xl flex items-center justify-center mb-6">
              <FaCheckCircle className="text-green-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-4">{card.title}</h3>
            <ul className="space-y-2">
              {card.items.map((item, i) => (
                <li key={i} className="text-slate-600 text-sm flex items-start gap-2">
                  <span className="text-green-500 mt-1">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ================= PRICING ================= */
const PRICING_TIERS = [
  { size: "1 Bedroom", price: "from £100", detail: "Studio / 1-bed flat or apartment" },
  { size: "2 Bedrooms", price: "from £140", detail: "2-bed house or apartment" },
  { size: "3 Bedrooms", price: "from £180", detail: "3-bed house or larger flat" },
  { size: "4+ Bedrooms", price: "from £230", detail: "4-bed+ house, HMO or large property" },
];

function PricingSection({ cityName }: { cityName?: string }) {
  return (
    <section id="pricing" className="w-full max-w-5xl mx-auto px-6 py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
          Simple, Transparent Pricing{cityName ? ` in ${cityName}` : ""}
        </h2>
        <div className="w-24 h-1.5 bg-green-500 mx-auto rounded-full mb-6" />
        <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto">
          Fixed, upfront prices{cityName ? ` for ${cityName}` : ""} — starting from £100. Final price confirmed after a short walkthrough or video survey.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-100 shadow-sm bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-700">Property size</th>
              <th className="px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-700">Typical coverage</th>
              <th className="px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-700 text-right">Price</th>
            </tr>
          </thead>
          <tbody>
            {PRICING_TIERS.map((tier, i) => (
              <tr key={i} className="border-t border-slate-100 hover:bg-green-50/40 transition-colors">
                <td className="px-6 py-5 font-bold text-slate-900"><h3 className="m-0 text-base font-bold text-slate-900">{tier.size}</h3></td>
                <td className="px-6 py-5 text-slate-600 text-sm">{tier.detail}</td>
                <td className="px-6 py-5 text-right font-black text-green-700">{tier.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-center text-slate-500 text-sm">
        Prices are a starting guide and depend on condition, add-ons and access. Get a firm quote before you book.
      </p>
    </section>
  );
}

/* ================= CITY CONTENT SECTION ================= */
function CityContentSection({ content }: { content: CityContent }) {
  return (
    <section className="w-full max-w-4xl mx-auto px-6 py-16">
      {content.intro && (
        <p className="text-slate-600 text-lg leading-relaxed mb-8">{content.intro}</p>
      )}
    </section>
  );
}

/* ================= PER-SERVICE STATS BLOCK ================= */
function ServiceStats({ heading, items }: { heading: string; items: { label: string; value: string }[] }) {
  return (
    <section className="w-full bg-slate-900 py-20">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">{heading}</h2>
          <div className="w-24 h-1.5 bg-green-500 mx-auto rounded" />
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {items.map((item, idx) => (
            <div key={idx} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-green-400 mb-2">{item.value}</div>
              <div className="text-sm text-white/70 uppercase tracking-wider">{item.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ================= MAIN DYNAMIC PAGE ================= */
export default function DynamicServicePage({
  data,
  serviceSlug,
}: {
  data: ServiceData & { cityName?: string; pageContent?: CityContent | null };
  serviceSlug?: string;
}) {
  const cityKey = (data.cityName ?? "").toLowerCase();
  const diff = serviceSlug ? serviceDifferentiation[serviceSlug] : undefined;

  // Safe fallback: if no differentiation entry exists for this service, render the
  // original default order and pass through the page-level reviews/FAQs.
  const defaultOrder = ["hero", "about", "features", "pricing", "process", "areas", "reviews", "gallery", "faq", "cta"];
  const order = diff?.sectionOrder ?? defaultOrder;

  const reviewsForSection = diff?.reviews;
  const faqsForSection = diff?.faqs && diff.faqs.length > 0 ? diff.faqs : (data.pageContent?.faqs ?? data.faqs);

  const renderSection = (key: string) => {
    switch (key) {
      case "hero":
        return (
          <StoryCard key="hero" bgImage={HeroImage} isAboveFold>
            <ServiceHero data={data} />
          </StoryCard>
        );
      case "about": {
        const override = serviceSlug
          ? serviceCityOverrides[serviceSlug]?.[cityKey]
          : undefined;
        const aboutText =
          cityKey === "manchester"
            ? override?.about ??
              (override
                ? `${override.heroSubtitle ?? data.heroSubtitle} ${override.whyChooseUs?.[0] ?? ""}`.trim()
                : undefined)
            : undefined;
        if (!aboutText) return null;
        return (
          <StoryCard key="about" className="bg-slate-50">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
                About Our Manchester Service
              </h2>
              <div className="w-24 h-1.5 bg-green-500 mx-auto rounded mb-8" />
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
                {aboutText}
              </p>
            </div>
          </StoryCard>
        );
      }
      case "cityContent":
        return data.pageContent ? (
          <CityContentSection key="cityContent" content={data.pageContent} />
        ) : null;
      case "features":
        return (
          <StoryCard key="features" className="bg-slate-50">
            <ServiceFeatures data={data} />
          </StoryCard>
        );
      case "stats":
        return diff ? (
          <ServiceStats key="stats" heading={diff.stats.heading} items={diff.stats.items} />
        ) : null;
      case "pricing":
        return <PricingSection key="pricing" cityName={data.cityName} />;
      case "process":
        return <HomeProcess key="process" />;
      case "areas":
        return <HomeAreas key="areas" />;
      case "reviews":
        return <HomeReviews key="reviews" reviews={reviewsForSection} />;
      case "gallery":
        return <HomeGallery key="gallery" />;
      case "faq":
        return <HomeFAQ key="faq" faqs={faqsForSection} />;
      case "cta":
        return <HomeCTA key="cta" />;
      default:
        return null;
    }
  };

  return (
    <main className="w-full">
      {order.map((sectionKey) => renderSection(sectionKey))}
      {/* Always render city content when present, even if not in the order */}
      {data.pageContent && !order.includes("cityContent") && (
        <CityContentSection content={data.pageContent} />
      )}
    </main>
  );
}
