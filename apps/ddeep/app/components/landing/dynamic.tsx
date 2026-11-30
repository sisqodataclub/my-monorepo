// app/components/landing/dynamic.tsx
"use client";

import { Link } from "react-router";
import type { ServiceData } from "./servicesContent";
import { serviceCityOverrides } from "./servicesContent";
import type { CityContent } from "./cityContent";
import { useContactModal } from "../../context/ContactModalContext";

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
  const locationText = data.cityName
    ? `in ${data.cityName}`
    : data.cities?.length
    ? `in ${data.cities.slice(0, 3).join(", ")} & North West`
    : "";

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
        {heading}
        <span className="block text-green-400 text-xl md:text-3xl mt-4 font-bold uppercase tracking-[0.2em]">
          Professional Service
        </span>
      </h1>

      <p className="text-lg md:text-xl text-slate-100 max-w-2xl mb-4 font-medium">
        {data.pageContent?.intro ?? data.heroSubtitle}
      </p>

      {/* City availability line - only render on generic pages, hide on hyper-local pages */}
      {!data.cityName && data.cities && data.cities.length > 0 && (
        <p className="text-slate-300 text-sm mb-6">
          Available in {data.cities.join(", ")}
        </p>
      )}

      <div className="flex flex-col sm:flex-row gap-4">
        {isManchester ? (
          <button
            onClick={openModal}
            className="group relative inline-flex items-center justify-center gap-3 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white px-12 py-5 rounded-full font-black text-lg md:text-xl shadow-[0_10px_40px_-10px_rgba(16,185,129,0.8)] transition-all hover:-translate-y-1 hover:shadow-[0_15px_50px_-10px_rgba(16,185,129,1)] active:scale-95 ring-2 ring-white/20"
          >
            <span>{data.heroButtons.find((b) => b.primary)?.text ?? data.heroButtons[0]?.text ?? "Get a Free Quote"}</span>
            <span className="text-2xl transition-transform group-hover:translate-x-1">→</span>
          </button>
        ) : (
          data.heroButtons.map((btn, i) =>
            btn.primary ? (
              <button
                key={i}
                onClick={openModal}
                className="bg-green-600 hover:bg-green-500 text-white px-10 py-4 rounded-full font-bold text-lg shadow-2xl transition-all hover:-translate-y-1 active:scale-95"
              >
                {btn.text}
              </button>
            ) : (
              <button
                key={i}
                onClick={openModal}
                className="bg-white/10 backdrop-blur-md border border-white/30 text-white px-10 py-4 rounded-full font-bold text-lg hover:bg-white/20 transition-all"
              >
                {btn.text}
              </button>
            )
          )
        )}
      </div>
    </div>
  );
}

/* ================= FEATURES SECTION ================= */
function ServiceFeatures({ data }: { data: ServiceData }) {
  return (
    <div className="flex flex-col items-center text-center w-full">
      <div className="mb-16">
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">What’s Included</h2>
        <div className="w-24 h-1.5 bg-green-500 mx-auto rounded-full mb-6" />
        <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto">{data.ctaPrimaryText}</p>
      </div>

      {/* Unique "Why Choose Us" Section */}
      {data.whyChooseUs && data.whyChooseUs.length > 0 && (
        <div className="mb-16 max-w-4xl mx-auto bg-white border border-slate-100 rounded-3xl p-8 shadow-sm w-full text-left">
          <h3 className="text-2xl font-black text-slate-900 mb-6 text-center">Why Choose Our Service</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.whyChooseUs.map((point, index) => (
              <li key={index} className="flex items-start gap-3 text-slate-700 text-sm font-medium">
                <span className="w-2 h-2 bg-green-600 rounded-full mt-2 shrink-0" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full">
        {data.featureCards.map((card, idx) => (
          <div key={idx} className="p-8 rounded-3xl bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all">
            <div className="w-12 h-12 bg-green-50 rounded-2xl flex items-center justify-center mb-6">
              <FaCheckCircle className="text-green-600 text-xl" />
            </div>

            <h3 className="text-xl font-bold text-slate-900 mb-4">{card.title}</h3>

            <ul className="space-y-3">
              {card.items.map((item, i) => (
                <li key={i} className="flex gap-3 text-slate-600 text-sm">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2" /> {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <p className="mt-16 text-green-700 font-bold bg-green-50 px-8 py-3 rounded-full border">{data.ctaSecondaryText}</p>
    </div>
  );
}

/* ================= UNIQUE PER-CITY CONTENT SECTION ================= */
function CityContentSection({ content }: { content: CityContent }) {
  // Some CityContent entries (e.g. manchester) do not define primaryKeyword /
  // serviceDetail / localProof. Guard against undefined so the service-in-city
  // prerender does not crash. Fall back to city name for the heading.
  const keyword = content.primaryKeyword ?? content.name ?? "";
  const heading = keyword ? keyword.replace(/\b\w/g, (c) => c.toUpperCase()) : "";

  return (
    <section className="w-full max-w-4xl mx-auto px-6 lg:px-8 py-16 text-left">
      {heading && (
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4">
          {heading}
        </h2>
      )}
      {content.serviceDetail && (
        <p className="text-slate-700 leading-relaxed mb-6">{content.serviceDetail}</p>
      )}
      {content.localProof && (
        <p className="text-slate-700 leading-relaxed mb-6">{content.localProof}</p>
      )}

    </section>
  );
}

/* ================= PRICING SECTION ================= */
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
        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Deep Cleaning Prices</h2>
        <div className="w-24 h-1.5 bg-green-500 mx-auto rounded-full mb-6" />
        <p className="text-slate-500 text-lg md:text-xl max-w-3xl mx-auto">
          Transparent, fixed-price deep cleans{cityName ? ` in ${cityName}` : ""} — starting from £100. Final price confirmed after a short walkthrough or video survey.
        </p>
      </div>

      <div className="overflow-hidden rounded-3xl border border-slate-100 shadow-sm bg-white">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50">
              <th className="px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-700">Property size</th>
              <th className="px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-700">Typical coverage</th>
              <th className="px-6 py-4 text-sm font-black uppercase tracking-wide text-slate-700 text-right">Deep clean</th>
            </tr>
          </thead>
          <tbody>
            {PRICING_TIERS.map((tier, i) => (
              <tr key={i} className="border-t border-slate-100 hover:bg-green-50/40 transition-colors">
                <td className="px-6 py-5 font-bold text-slate-900">{tier.size}</td>
                <td className="px-6 py-5 text-slate-600 text-sm">{tier.detail}</td>
                <td className="px-6 py-5 text-right font-black text-green-700">{tier.price}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="mt-8 text-center text-slate-500 text-sm">
        Prices are a starting guide and depend on condition, add-ons (oven, carpets, inside cupboards) and access. Get a firm quote before you book.
      </p>
    </section>
  );
}

/* ================= MAIN DYNAMIC PAGE ================= */
export default function DynamicServicePage({
  data,
}: {
  data: ServiceData & { cityName?: string; pageContent?: CityContent | null };
}) {
  return (
    <main className="w-full">
      <StoryCard bgImage={HeroImage} isAboveFold>
        <ServiceHero data={data} />
      </StoryCard>

      {/* Manchester-only About Us section */}
      {(() => {
        const cityKey = (data.cityName ?? "").toLowerCase();
        const aboutText =
          cityKey === "manchester"
            ? serviceCityOverrides["deep-cleaning"]?.[cityKey]?.about
            : undefined;
        if (!aboutText) return null;
        return (
          <StoryCard className="bg-slate-50">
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
      })()}

      {/* Manchester-only geography section */}
      {(data.cityName ?? "").toLowerCase() === "manchester" &&
        (data as any).geographySection && (
          <StoryCard className="bg-white">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">
                {(data as any).geographySection.heading}
              </h2>
              <div className="w-24 h-1.5 bg-green-500 mx-auto rounded mb-8" />
              <p className="text-slate-600 text-lg md:text-xl leading-relaxed">
                {(data as any).geographySection.body}
              </p>
            </div>
          </StoryCard>
        )}

      {/* Unique per-city body copy — only rendered when cityContent exists. */}
      {data.pageContent && <CityContentSection content={data.pageContent} />}

      {/* What’s Included & Why Choose Us */}
      <StoryCard className="bg-slate-50">
        <ServiceFeatures data={data} />
      </StoryCard>

      <PricingSection cityName={data.cityName} />

      <HomeProcess />
      <HomeAreas />
      <HomeReviews />
      <HomeGallery />

      {/* Dynamic city FAQs — rendered AFTER the Recent Transactions (reviews/gallery) block. */}
      <HomeFAQ faqs={data.pageContent?.faqs ?? data.faqs} />

      <HomeCTA />
    </main>
  );
}
