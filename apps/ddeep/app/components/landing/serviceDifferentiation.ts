// app/components/landing/serviceDifferentiation.ts
export interface ServiceReview {
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface ServiceStat {
  label: string;
  value: string;
}

export interface ServiceDifferentiation {
  sectionOrder: string[];
  reviews: ServiceReview[];
  faqs: { question: string; answer: string }[];
  stats: { heading: string; items: ServiceStat[] };
}

export const serviceDifferentiation: Record<string, ServiceDifferentiation> = {
  "deep-cleaning": {
    sectionOrder: ["hero", "about", "features", "stats", "pricing", "reviews", "faq", "process", "areas", "gallery", "cta"],
    stats: {
      heading: "Manchester Deep Clean — By The Numbers",
      items: [
        { label: "Average clean time", value: "3–6 hrs" },
        { label: "Postcodes covered", value: "All M postcodes" },
        { label: "Reach from M9 base", value: "30 min" },
        { label: "Satisfaction guarantee", value: "100%" },
      ],
    },
    reviews: [
      { name: "Smith", role: "Local Guide", text: "I recently hired D Deep Cleaning Services Ltd for a full deep clean and I couldn't be happier with the results. The team was thorough, efficient, and professional.", rating: 5 },
      { name: "Haitham Mahdi", role: "Local Guide", text: "Thanks for your amazing deep cleaning. The price was so fair and the results exceeded expectations!", rating: 5 },
      { name: "Zak Headworth-Singh", role: "Homeowner", text: "Great and friendly service. Full deep steam clean - all grub and dirt gone!", rating: 5 },
    ],
    faqs: [
      { question: "How long does a Manchester deep clean take?", answer: "Most 2–3 bedroom Manchester homes take 3–5 hours; larger properties or post-renovation cleans can take a full day. We confirm the exact window when quoting." },
      { question: "Do you cover my Manchester postcode?", answer: "Yes — we cover every M postcode from our M9 base, with 30-minute reach across the city and into Salford, Stockport and Trafford." },
      { question: "What's included in a deep clean vs a regular clean?", answer: "A deep clean covers inside cupboards, appliance interiors, limescale removal, skirting boards, door frames and hard-to-reach areas. A regular clean is a maintenance visit of the same surfaces." },
    ],
  },
  "end-of-tenancy-cleaning": {
    sectionOrder: ["hero", "about", "stats", "features", "reviews", "faq", "pricing", "process", "areas", "gallery", "cta"],
    stats: {
      heading: "Manchester End of Tenancy — Guaranteed",
      items: [
        { label: "Deposit-back guarantee", value: "Free re-clean" },
        { label: "Typical turnaround", value: "Same week" },
        { label: "Agent-approved checklist", value: "Yes" },
        { label: "Coverage", value: "Mcr + Salford" },
      ],
    },
    reviews: [
      { name: "Cherry Blossom", role: "Landlord", text: "Absolutely brilliant service. After my tenants moved out, my three-floor house was in a terrible state. The team arrived and transformed the property completely.", rating: 5 },
      { name: "Barbara Walker", role: "Verified Customer", text: "Great price and outstanding quality. Exceptional cleaning service from start to finish!", rating: 5 },
      { name: "Silvana Pedro", role: "Homeowner", text: "Excellent service! The team was highly professional, careful and polite throughout. I was absolutely delighted with the service and very pleased with the final result.", rating: 5 },
    ],
    faqs: [
      { question: "Will my letting agent accept the clean?", answer: "Our end of tenancy checklist is built around Manchester letting-agent inspection standards, and we offer a free re-clean if anything is flagged on inspection." },
      { question: "How quickly can you clean after keys are handed back?", answer: "We hold same-week slots for last-minute tenancy handovers across Manchester and Salford. Book as soon as you know your move-out date." },
      { question: "Do you clean inside the oven and cupboards?", answer: "Yes — oven, hob, extractor, inside cupboards and wardrobes are all included in the standard end of tenancy package." },
    ],
  },
  "regular-cleaning": {
    sectionOrder: ["hero", "about", "features", "reviews", "stats", "faq", "pricing", "process", "areas", "gallery", "cta"],
    stats: {
      heading: "Your Manchester Regular Clean",
      items: [
        { label: "Same cleaner", value: "Every visit" },
        { label: "Frequency options", value: "Weekly / fortnightly" },
        { label: "Key-holding", value: "Available" },
        { label: "Products", value: "Eco-friendly" },
      ],
    },
    reviews: [
      { name: "Side Eye", role: "Verified Customer", text: "Their enquiries response was swift and right on time on the day of my booking! The gentleman that came to clean my bathroom did an amazing job! I will use them again and again.", rating: 5 },
      { name: "Barbara Walker", role: "Verified Customer", text: "Great price and outstanding quality. Exceptional cleaning service from start to finish!", rating: 5 },
      { name: "Silvana Pedro", role: "Homeowner", text: "Excellent service! The team was highly professional, careful and polite throughout.", rating: 5 },
    ],
    faqs: [
      { question: "Will I get the same cleaner every visit?", answer: "Yes — for weekly and fortnightly Manchester cleans we assign the same DBS-checked cleaner so your routine and preferences are respected." },
      { question: "Do I need to be home during the clean?", answer: "No. Many Manchester clients give us a spare key or access code. All cleaners are fully vetted and insured." },
      { question: "Can I change my cleaning checklist?", answer: "Absolutely — your checklist is tuned to your household and can be adjusted any time before a visit." },
    ],
  },
  "office-cleaning": {
    sectionOrder: ["hero", "about", "stats", "features", "faq", "reviews", "pricing", "process", "areas", "gallery", "cta"],
    stats: {
      heading: "Manchester Office Cleaning — Commercial Grade",
      items: [
        { label: "Out-of-hours cleans", value: "Yes" },
        { label: "Contract length", value: "Flexible" },
        { label: "DBS-checked teams", value: "100%" },
        { label: "Low-odour products", value: "Eco" },
      ],
    },
    reviews: [
      { name: "Smith", role: "Local Guide", text: "I recently hired D Deep Cleaning Services Ltd for a full deep clean and I couldn't be happier with the results. The team was thorough, efficient, and professional.", rating: 5 },
      { name: "Haitham Mahdi", role: "Local Guide", text: "Thanks for your amazing deep cleaning. The price was so fair and the results exceeded expectations!", rating: 5 },
      { name: "Zak Headworth-Singh", role: "Homeowner", text: "Great and friendly service. Full deep steam clean - all grub and dirt gone!", rating: 5 },
    ],
    faqs: [
      { question: "Do you clean outside office hours?", answer: "Yes — most Manchester office clients prefer early-morning or evening cleans so the workspace is ready before staff arrive. We work around your schedule." },
      { question: "Can you cover our Manchester City Centre office?", answer: "Yes — we cover offices in Manchester City Centre, Salford Quays, Trafford Park and across the North West." },
      { question: "What products do you use in shared workspaces?", answer: "We use eco-friendly, low-odour products that are safe for shared workspaces and client-facing areas." },
    ],
  },
  "carpet-cleaning": {
    sectionOrder: ["hero", "about", "features", "stats", "pricing", "reviews", "faq", "process", "areas", "gallery", "cta"],
    stats: {
      heading: "Manchester Carpet Cleaning — Hot Water Extraction",
      items: [
        { label: "Extraction method", value: "Hot water" },
        { label: "Drying time", value: "2–4 hrs" },
        { label: "Pet-odour treatment", value: "Included" },
        { label: "Fibre types", value: "Wool + synthetic" },
      ],
    },
    reviews: [
      { name: "Zak Headworth-Singh", role: "Homeowner", text: "Great and friendly service. Full deep steam clean - all grub and dirt gone!", rating: 5 },
      { name: "Cherry Blossom", role: "Landlord", text: "Absolutely brilliant service. After my tenants moved out, my three-floor house was in a terrible state. The team arrived and transformed the property completely.", rating: 5 },
      { name: "Haitham Mahdi", role: "Local Guide", text: "Thanks for your amazing deep cleaning. The price was so fair and the results exceeded expectations!", rating: 5 },
    ],
    faqs: [
      { question: "How long until carpets are dry?", answer: "Most Manchester carpets are dry within 2–4 hours of our hot-water extraction finish, thanks to our rapid-drying equipment." },
      { question: "Can you remove pet stains and odours?", answer: "Yes — we use enzymatic treatments for pet urine and organic stains, plus odour neutralising treatments as standard." },
      { question: "Do you clean wool and delicate carpets?", answer: "Yes — we tailor the method and solution to the fibre type, including wool and synthetics, to avoid damage." },
    ],
  },
  "student-accommodation": {
    sectionOrder: ["hero", "about", "stats", "features", "reviews", "faq", "pricing", "process", "areas", "gallery", "cta"],
    stats: {
      heading: "Manchester Student Accommodation Turnarounds",
      items: [
        { label: "Summer turnaround", value: "Same week" },
        { label: "Deposit-focused", value: "Yes" },
        { label: "Coverage", value: "Fallowfield + Withington" },
        { label: "Fixed pricing", value: "No hidden fees" },
      ],
    },
    reviews: [
      { name: "Cherry Blossom", role: "Landlord", text: "Absolutely brilliant service. After my tenants moved out, my three-floor house was in a terrible state. The team arrived and transformed the property completely.", rating: 5 },
      { name: "Side Eye", role: "Verified Customer", text: "Their enquiries response was swift and right on time on the day of my booking! The gentleman that came to clean my bathroom did an amazing job!", rating: 5 },
      { name: "Barbara Walker", role: "Verified Customer", text: "Great price and outstanding quality. Exceptional cleaning service from start to finish!", rating: 5 },
    ],
    faqs: [
      { question: "Do you cover Fallowfield and Withington student areas?", answer: "Yes — plus Salford, Manchester City Centre and the wider student belt. We hold summer turnaround slots for end-of-term cleanups." },
      { question: "Can you clean shared kitchens and bathrooms?", answer: "Yes — shared kitchens, bathrooms and communal areas are all included in our student accommodation package." },
      { question: "Is pricing fixed for student properties?", answer: "Yes — fixed pricing with no hidden fees, so you can budget for the summer turnaround in advance." },
    ],
  },
};
