// Manchester city-page overrides for five core services.
// Keyed by service slug; each entry contains ONLY the city-override fields.
// Brand rules applied: 5-star, DBS-checked, insured, eco-friendly;
// Manchester / Liverpool / Salford / North West coverage.

export interface CityServiceOverride {
  heroTitle: string;
  heroSubtitle: string;
  ctaPrimaryText: string;
  whyChooseUs: string[];
  featureCards: { title: string; items: string[] }[];
}

export const manchesterFiveServiceOverrides: Record<string, CityServiceOverride> = {
  "end-of-tenancy-cleaning": {
    heroTitle: "Manchester End of Tenancy Cleaning That Gets Your Deposit Back",
    heroSubtitle:
      "DBS-checked, fully insured cleaners delivering 5-star end of tenancy cleans across Manchester, Salford and the North West — with a re-clean guarantee for landlords and letting agents.",
    ctaPrimaryText:
      "Book a Manchester end of tenancy clean today and hand back the keys with confidence.",
    whyChooseUs: [
      "Deposit-back focused checklist built around Manchester letting-agent inspection standards",
      "DBS-checked, fully insured cleaners with a 5-star track record across Salford and Manchester",
      "Eco-friendly products that are safe for carpets, hardwood floors and newly painted walls",
      "Free re-clean guarantee if your landlord or agent flags anything on inspection",
    ],
    featureCards: [
      {
        title: "Move-Out Deep Clean",
        items: [
          "Oven, hob and extractor degreased inside and out",
          "Inside cupboards, wardrobes and drawers wiped",
          "Skirting boards, door frames and light switches cleaned",
          "Limescale removed from taps, tiles and shower screens",
        ],
      },
      {
        title: "Kitchen & Appliances",
        items: [
          "Fridge and freezer emptied, cleaned and deodorised",
          "Washing machine drum and seal sanitised",
          "Worktops, splashbacks and sink traps scrubbed",
          "Cupboard interiors and exteriors polished",
        ],
      },
      {
        title: "Bathrooms & Floors",
        items: [
          "Toilets, baths, showers and basins disinfected",
          "Grout and sealant treated for mould and limescale",
          "Carpets vacuumed and hard floors mopped",
          "Mirrors and chrome polished streak-free",
        ],
      },
      {
        title: "Manchester Coverage",
        items: [
          "Manchester City Centre, Salford Quays and Trafford Park",
          "Didsbury, Chorlton, Withington and Fallowfield",
          "Stockport, Bolton, Oldham and surrounding North West areas",
          "Same-week slots for last-minute tenancy handovers",
        ],
      },
    ],
  },

  "regular-cleaning": {
    heroTitle: "Dependable Regular Cleaning Across Manchester",
    heroSubtitle:
      "Weekly or fortnightly home cleaning from DBS-checked, insured cleaners who know Manchester homes — 5-star service, eco-friendly products and a cleaner you can actually trust.",
    ctaPrimaryText:
      "Set up your Manchester regular clean and keep your home spotless week after week.",
    whyChooseUs: [
      "Same DBS-checked cleaner every visit so your routine and preferences are always respected",
      "Flexible weekly, fortnightly or monthly slots across Manchester and Salford",
      "5-star rated service with fully insured cleaners and a satisfaction guarantee",
      "Eco-friendly products safe for children, pets and Manchester's period and new-build homes alike",
    ],
    featureCards: [
      {
        title: "Weekly Home Refresh",
        items: [
          "Dusting of all reachable surfaces and shelves",
          "Vacuuming of carpets, rugs and stairs",
          "Mopping of hard floors and tiled areas",
          "Bins emptied and liners replaced",
        ],
      },
      {
        title: "Kitchen Routine",
        items: [
          "Worktops and splashbacks sanitised",
          "Sink, taps and draining board scrubbed",
          "Appliance exteriors wiped down",
          "High-touch handles and switches disinfected",
        ],
      },
      {
        title: "Bathroom Care",
        items: [
          "Toilets, basins and baths disinfected",
          "Shower screens and tiles cleaned",
          "Mirrors polished and chrome buffed",
          "Bathroom floors mopped and disinfected",
        ],
      },
      {
        title: "Built Around You",
        items: [
          "Custom checklist tuned to your household",
          "Key-holding and alarm-code options available",
          "DBS-checked, insured, 5-star rated cleaners",
          "Eco-friendly product range on request",
        ],
      },
    ],
  },

  "office-cleaning": {
    heroTitle: "Commercial Office Cleaning for Manchester Businesses",
    heroSubtitle:
      "Out-of-hours office cleaning for Manchester, Salford and the North West — DBS-checked, fully insured teams delivering 5-star standards with eco-friendly products.",
    ctaPrimaryText:
      "Request a tailored Manchester office cleaning quote for your workplace today.",
    whyChooseUs: [
      "Out-of-hours and early-morning cleans so your Manchester office is ready before staff arrive",
      "DBS-checked, fully insured commercial cleaners with 5-star client feedback",
      "Eco-friendly, low-odour products safe for shared workspaces and client-facing areas",
      "Flexible contracts for offices in Manchester City Centre, Salford Quays and Trafford Park",
    ],
    featureCards: [
      {
        title: "Workspace Cleaning",
        items: [
          "Desks, monitors and keyboards sanitised",
          "Meeting rooms reset and wiped down",
          "Bins emptied and recycling separated",
          "High-touch points disinfected daily",
        ],
      },
      {
        title: "Kitchens & Breakout Areas",
        items: [
          "Worktops, sinks and taps sanitised",
          "Microwaves, kettles and fridges cleaned",
          "Communal tables and chairs wiped",
          "Floors swept and mopped",
        ],
      },
      {
        title: "Washrooms & Reception",
        items: [
          "Toilets, basins and cubicles disinfected",
          "Soap, paper and hygiene supplies restocked",
          "Reception and glass surfaces polished",
          "Entrance mats and floors cleaned",
        ],
      },
      {
        title: "Commercial Standards",
        items: [
          "Fully insured, DBS-checked cleaning teams",
          "5-star rated commercial service",
          "Eco-friendly, low-odour product range",
          "Coverage across Manchester, Salford and the North West",
        ],
      },
    ],
  },

  "carpet-cleaning": {
    heroTitle: "Professional Carpet Cleaning in Manchester",
    heroSubtitle:
      "Hot-water extraction carpet cleaning for Manchester homes and offices — DBS-checked, insured technicians, 5-star results and eco-friendly solutions that lift stains and odours.",
    ctaPrimaryText:
      "Book your Manchester carpet clean and refresh your floors in a single visit.",
    whyChooseUs: [
      "Hot-water extraction deep-cleans fibres and lifts embedded Manchester grime and traffic marks",
      "DBS-checked, fully insured technicians with a 5-star satisfaction record",
      "Eco-friendly, child- and pet-safe solutions with fast-drying finishes",
      "Stain, pet-odour and high-traffic treatments for homes and offices across Salford and the North West",
    ],
    featureCards: [
      {
        title: "Deep Extraction Cleaning",
        items: [
          "Hot-water extraction of embedded dirt",
          "Traffic-lane and doorway pre-treatment",
          "Pet-odour neutralising treatment",
          "Fast-drying finish for same-day use",
        ],
      },
      {
        title: "Stain & Spot Removal",
        items: [
          "Food, drink and ink stain treatment",
          "Pet accident and odour treatment",
          "Gum and adhesive spot removal",
          "Delicate-fibre care for wool and synthetics",
        ],
      },
      {
        title: "Upholstery & Rugs",
        items: [
          "Sofas, armchairs and dining chairs cleaned",
          "Rugs and runners deep cleaned",
          "Mattress sanitising available",
          "Fabric-safe eco-friendly solutions",
        ],
      },
      {
        title: "Manchester Coverage",
        items: [
          "Manchester City Centre, Didsbury and Chorlton",
          "Salford, Trafford and Stockport",
          "Bolton, Oldham and North West areas",
          "DBS-checked, insured, 5-star rated technicians",
        ],
      },
    ],
  },

  "student-accommodation": {
    heroTitle: "Student Accommodation Cleaning in Manchester",
    heroSubtitle:
      "End-of-term and summer turnaround cleaning for Manchester student halls and flats — DBS-checked, insured cleaners, 5-star standards and eco-friendly products.",
    ctaPrimaryText:
      "Get a fixed-price student accommodation clean in Manchester and protect your deposit.",
    whyChooseUs: [
      "Deposit-focused checklists built for Manchester student landlords and letting agents",
      "DBS-checked, fully insured cleaners with 5-star reviews from student tenants",
      "Eco-friendly products safe for shared kitchens, bedrooms and communal areas",
      "Summer turnaround and end-of-term slots across Fallowfield, Withington and Salford",
    ],
    featureCards: [
      {
        title: "Bedroom Turnaround",
        items: [
          "Beds stripped, frames wiped and under-bed cleaned",
          "Wardrobes and drawers emptied and wiped",
          "Desks, shelves and skirting boards cleaned",
          "Carpets vacuumed and hard floors mopped",
        ],
      },
      {
        title: "Shared Kitchens",
        items: [
          "Ovens, hobs and extractors degreased",
          "Fridges, freezers and cupboards cleaned",
          "Worktops and splashbacks sanitised",
          "Sinks, taps and bin areas disinfected",
        ],
      },
      {
        title: "Bathrooms & Communal Areas",
        items: [
          "Showers, toilets and basins disinfected",
          "Limescale and mould treatment applied",
          "Hallways, stairs and communal floors cleaned",
          "Mirrors and chrome polished",
        ],
      },
      {
        title: "Student-Friendly Service",
        items: [
          "Fixed pricing with no hidden fees",
          "DBS-checked, insured, 5-star rated cleaners",
          "Eco-friendly products throughout",
          "Fallowfield, Withington, Salford and Manchester City Centre coverage",
        ],
      },
    ],
  },
};
