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
      { name: "Priya Kaur", role: "Homeowner", text: "Booked a full deep clean before family visited and the whole house sparkled. Skirting boards, oven, bathrooms - every corner was spotless.", rating: 5 },
      { name: "Daniel Osei", role: "Verified Customer", text: "The deep clean was worth every penny. They got years of grime off the kitchen tiles and the bathroom looks brand new.", rating: 5 },
      { name: "Rebecca Clarke", role: "Local Guide", text: "Fantastic deep clean from start to finish. Punctual, friendly and incredibly thorough - my flat has never looked better.", rating: 5 },
    ],
    faqs: []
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
      { name: "Hannah Lewis", role: "Verified Customer", text: "Weekly clean is the best money I spend. Same friendly cleaner every time, always on schedule and my home always smells fresh.", rating: 5 },
      { name: "Mark Ellison", role: "Homeowner", text: "Been using their regular service for six months and it has never slipped once. Consistent quality, easy to book, fair price.", rating: 5 },
      { name: "Nadia Hussain", role: "Working Parent", text: "Having a regular clean has given me my weekends back. The team is trustworthy, discreet and always leaves the house spotless.", rating: 5 },
      { name: "Chris Doyle", role: "Verified Customer", text: "Reliable, friendly and thorough. The fortnightly clean keeps on top of everything and they are flexible if I need to reschedule.", rating: 5 },
      { name: "Emma Fitzgerald", role: "Local Guide", text: "Great regular cleaning service. They remember exactly how I like things done and the standard never drops.", rating: 5 },
      { name: "Verified Customer", role: "Verified Customer", text: "Great service and spotless flat! Professional team which I am happy to use again in the future.", rating: 5 },
    ],
    faqs: []
  }
};
