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
      { name: "Smith", role: "Local Guide", text: "I recently hired D Deep Cleaning Services Ltd for a full deep clean and I couldn\'t be happier with the results. The team was thorough, efficient, and professional.", rating: 5 },
      { name: "Haitham Mahdi", role: "Local Guide", text: "Thanks for your amazing deep cleaning. The price was so fair and the results exceeded expectations!", rating: 5 },
      { name: "Zak Headworth-Singh", role: "Homeowner", text: "Great and friendly service. Full deep steam clean - all grub and dirt gone!", rating: 5 },
      { name: "Priya Kaur", role: "Homeowner", text: "Booked a full deep clean before family visited and the whole house sparkled. Skirting boards, oven, bathrooms - every corner was spotless.", rating: 5 },
      { name: "Daniel Osei", role: "Verified Customer", text: "The deep clean was worth every penny. They got years of grime off the kitchen tiles and the bathroom looks brand new.", rating: 5 },
      { name: "Rebecca Clarke", role: "Local Guide", text: "Fantastic deep clean from start to finish. Punctual, friendly and incredibly thorough - my flat has never looked better.", rating: 5 },
    ],
    faqs: [
      { question: "How long does a Manchester deep clean take?", answer: "Most 2–3 bedroom Manchester homes take 3–5 hours; larger properties or post-renovation cleans can take a full day. We confirm the exact window when quoting so you can plan your day around it." },
      { question: "How much does a deep clean cost in Manchester?", answer: "Deep cleans are priced on property size and condition rather than a flat rate. A typical 2-bed Manchester flat starts from around £180, while larger family homes in Didsbury or Chorlton run higher. We give a fixed, no-surprises quote after a short call." },
      { question: "Do you cover my Manchester postcode?", answer: "Yes — we cover every M postcode from our M9 base, with 30-minute reach across the city and into Salford, Stockport and Trafford. That includes City Centre, Salford Quays, Ancoats, Didsbury, Chorlton, Fallowfield and Withington." },
      { question: "What's included in a deep clean vs a regular clean?", answer: "A deep clean covers inside cupboards, appliance interiors, limescale removal, skirting boards, door frames and hard-to-reach areas. A regular clean is a maintenance visit of the same surfaces, so most clients book one deep clean then move to a regular schedule." },
      { question: "Are your cleaners DBS-checked and insured?", answer: "Every cleaner is DBS-checked and fully insured before they set foot in your home. We're a 5-star rated Manchester company and we never subcontract — the team that arrives is our team." },
      { question: "Is your deep cleaning eco-friendly?", answer: "Yes — we use eco-friendly, low-odour products that are safe around children, pets and allergy sufferers. Where a stronger product is genuinely needed for limescale or grease, we isolate and ventilate the area." },
      { question: "Do I need to be home during the deep clean?", answer: "No — many Manchester clients hand over a key or access code and come back to a finished clean. All cleaners are vetted and insured, and we confirm arrival and completion by message." },
      { question: "Do you bring your own supplies and equipment?", answer: "Yes — we arrive with all products, cloths, and professional equipment including steam and extraction tools. You don't need to provide anything, though we're happy to use your preferred products on request." },
      { question: "What is your cancellation policy?", answer: "We ask for at least 24 hours' notice to cancel or reschedule so we can reallocate the slot. Late cancellations within 24 hours may carry a small fee, which we always explain up front when booking." },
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
      { name: "James Whitfield", role: "Tenant", text: "Got my full deposit back thanks to this end of tenancy clean. The letting agent said it was one of the best they had seen.", rating: 5 },
      { name: "Aisha Rahman", role: "Tenant", text: "Moved out of my flat in a rush and they turned it around same day. Landlord had zero complaints and my deposit came back in full.", rating: 5 },
      { name: "Tom Bradshaw", role: "Landlord", text: "I use them for every tenant changeover now. Reliable, thorough and they always deliver a property that is ready to re-let immediately.", rating: 5 },
    ],
    faqs: [
      { question: "How much does end of tenancy cleaning cost in Manchester?", answer: "Pricing depends on property size and condition — a 1-bed Manchester flat typically starts around £140, with 2–3 bed homes in Fallowfield, Withington and Salford priced higher. We quote a fixed price up front with no hidden extras." },
      { question: "Will my letting agent accept the clean?", answer: "Our end of tenancy checklist is built around Manchester letting-agent inspection standards, and we offer a free re-clean if anything is flagged on inspection. We've cleaned for landlords and agents across the city for years." },
      { question: "How quickly can you clean after keys are handed back?", answer: "We hold same-week slots for last-minute tenancy handovers across Manchester and Salford. Book as soon as you know your move-out date and we'll fit around your key-return deadline." },
      { question: "Do you clean inside the oven and cupboards?", answer: "Yes — oven, hob, extractor, inside cupboards and wardrobes are all included in the standard end of tenancy package. Limescale removal in bathrooms and kitchens is included too." },
      { question: "Do you cover Salford Quays and the City Centre?", answer: "Yes — we cover Manchester City Centre, Salford Quays, Ancoats, Didsbury, Chorlton, Fallowfield, Withington, Trafford and the wider M postcode area. Same-week slots are usually available." },
      { question: "Are your cleaners DBS-checked and insured?", answer: "Every cleaner is DBS-checked and fully insured, which matters when a landlord or agent is handing over keys. We're a 5-star rated Manchester company and never subcontract." },
      { question: "Is the end of tenancy clean eco-friendly?", answer: "Yes — we use eco-friendly, low-odour products that are safe for the next tenants, including families with young children or pets. Stronger products are only used where genuinely needed." },
      { question: "What happens if the agent isn't satisfied?", answer: "If your letting agent flags anything on inspection, we return and re-clean it free of charge. That deposit-back guarantee is why landlords across Manchester keep coming back to us." },
      { question: "Do I need to be present for the clean?", answer: "No — most tenants hand over keys or an access code and we complete the clean before the inspection. We confirm arrival and completion by message so you always know where things stand." },
      { question: "What is your cancellation policy?", answer: "We ask for at least 24 hours' notice to cancel or reschedule. Given how tight tenancy handovers are, we'll always try to move you to another same-week slot rather than charge a fee." },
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
      { name: "Hannah Lewis", role: "Verified Customer", text: "Weekly clean is the best money I spend. Same friendly cleaner every time, always on schedule and my home always smells fresh.", rating: 5 },
      { name: "Mark Ellison", role: "Homeowner", text: "Been using their regular service for six months and it has never slipped once. Consistent quality, easy to book, fair price.", rating: 5 },
      { name: "Nadia Hussain", role: "Working Parent", text: "Having a regular clean has given me my weekends back. The team is trustworthy, discreet and always leaves the house spotless.", rating: 5 },
      { name: "Chris Doyle", role: "Verified Customer", text: "Reliable, friendly and thorough. The fortnightly clean keeps on top of everything and they are flexible if I need to reschedule.", rating: 5 },
      { name: "Emma Fitzgerald", role: "Local Guide", text: "Great regular cleaning service. They remember exactly how I like things done and the standard never drops.", rating: 5 },
    ],
    faqs: [
      { question: "How much does regular cleaning cost in Manchester?", answer: "Regular cleans are priced per visit based on home size and frequency — weekly visits cost less per clean than fortnightly. A typical 2-bed Manchester home starts from around £60 per visit. We quote a fixed rate up front." },
      { question: "Will I get the same cleaner every visit?", answer: "Yes — for weekly and fortnightly Manchester cleans we assign the same DBS-checked cleaner so your routine and preferences are respected. If they're ever unavailable we'll tell you in advance and send a briefed cover cleaner." },
      { question: "Do I need to be home during the clean?", answer: "No. Many Manchester clients give us a spare key or access code. All cleaners are fully vetted and insured, and key-holding is available as a standard option." },
      { question: "Do you cover Didsbury, Chorlton and Ancoats?", answer: "Yes — we cover Manchester City Centre, Salford Quays, Ancoats, Didsbury, Chorlton, Fallowfield, Withington, Trafford and the wider M postcode area. Same cleaner, same slot, every week or fortnight." },
      { question: "Can I change my cleaning checklist?", answer: "Absolutely — your checklist is tuned to your household and can be adjusted any time before a visit. Add a task, drop a room, or focus on one area for a particular week." },
      { question: "Are your cleaners DBS-checked and insured?", answer: "Every cleaner is DBS-checked and fully insured before their first visit. We're a 5-star rated Manchester company and we never subcontract, so the person in your home is genuinely our team." },
      { question: "Is your regular cleaning eco-friendly?", answer: "Yes — we use eco-friendly, low-odour products as standard, safe around children, pets and allergy sufferers. We're happy to use your preferred products instead if you have sensitivities." },
      { question: "Do you bring your own supplies?", answer: "Yes — we bring all products, cloths and equipment. You don't need to provide anything, though if you'd rather we used your own products we're happy to." },
      { question: "What is your cancellation policy?", answer: "We ask for at least 24 hours' notice to cancel or reschedule a visit so we can reallocate the slot. Late cancellations within 24 hours may carry a small fee, explained clearly when you book." },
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
      { name: "Gareth Thompson", role: "Office Manager", text: "Our office has never looked cleaner. They work around our staff hours and the desks, kitchen and washrooms are always immaculate by morning.", rating: 5 },
      { name: "Lucy Bennett", role: "Facilities Lead", text: "Professional, discreet and reliable. The team handles our open-plan office and meeting rooms without disrupting a single working day.", rating: 5 },
      { name: "Owen Pritchard", role: "Business Owner", text: "Switched to D Deep for our office contract and the difference is night and day. Flexible scheduling and consistently high standards.", rating: 5 },
      { name: "Sarah Molyneux", role: "Office Administrator", text: "They clean our workplace twice a week and it is always spotless. Very easy to deal with and invoices are always clear.", rating: 5 },
      { name: "Imran Patel", role: "Operations Manager", text: "Great commercial cleaners. They understand workplace priorities - kitchens, washrooms and high-touch surfaces are always prioritised.", rating: 5 },
      { name: "Rachel Kinsella", role: "HR Manager", text: "Our staff have noticed the difference since we brought them in. The office feels fresh every morning and the team is always courteous.", rating: 5 },
    ],
    faqs: [
      { question: "How much does office cleaning cost in Manchester?", answer: "Office cleaning is priced on floor area, visit frequency and out-of-hours requirements, so we quote a fixed monthly rate after a short site walk. Most Manchester City Centre and Salford Quays offices fall into a predictable per-visit band." },
      { question: "Do you clean outside office hours?", answer: "Yes — most Manchester office clients prefer early-morning or evening cleans so the workspace is ready before staff arrive. We work around your schedule, including weekends where needed." },
      { question: "Can you cover our Manchester City Centre office?", answer: "Yes — we cover offices in Manchester City Centre, Salford Quays, Trafford Park, Ancoats and across the North West. We're based in M9 so travel across the city is quick." },
      { question: "What contract lengths do you offer?", answer: "Contracts are flexible — weekly, fortnightly or daily visits, with rolling monthly terms rather than long lock-ins. We'll tailor frequency to your office footfall and can adjust as your team grows." },
      { question: "Are your office cleaners DBS-checked and insured?", answer: "Yes — 100% of our commercial teams are DBS-checked and fully insured. That's essential for offices with client-facing areas or sensitive documents on desks." },
      { question: "What products do you use in shared workspaces?", answer: "We use eco-friendly, low-odour products that are safe for shared workspaces and client-facing areas. Stronger products are only used where needed and always after hours." },
      { question: "Do you bring your own supplies and equipment?", answer: "Yes — we arrive with all commercial-grade products, cloths and equipment. You don't need to supply anything, though we can use your preferred products if you have a policy." },
      { question: "Can you clean our office kitchen and washrooms?", answer: "Yes — kitchen areas, washrooms, meeting rooms and communal spaces are all part of a standard office clean. We also handle consumables restocking if you'd like that included in the contract." },
      { question: "What is your cancellation policy for office contracts?", answer: "Rolling contracts can be ended with 30 days' notice, so you're never locked in. For individual visits we ask for at least 24 hours' notice to reschedule." },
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
      { name: "Vikram Shah", role: "Homeowner", text: "Had years of stains and pet odours in my living room carpet. After their deep extraction clean it looks and smells brand new.", rating: 5 },
      { name: "Joanne Marsh", role: "Verified Customer", text: "Amazing carpet clean. They removed red wine stains I thought were permanent and the whole room smells fresh again.", rating: 5 },
      { name: "Peter Ainsworth", role: "Landlord", text: "Carpets in my rental were badly marked. Their team got out every stain and the odour treatment made the flat feel completely renewed.", rating: 5 },
      { name: "Fatima Begum", role: "Homeowner", text: "Incredible results on our stairs and landing carpet. All the traffic marks gone and it dried quickly with no lingering smell.", rating: 5 },
      { name: "Gary Nolan", role: "Verified Customer", text: "Best carpet cleaning I have had in Manchester. Stubborn pet stains gone, odours eliminated, and the price was very reasonable.", rating: 5 },
      { name: "Sophie Turner", role: "Local Guide", text: "They transformed my cream carpet - coffee and mud stains all lifted. Friendly team and honest about what could and could not be removed.", rating: 5 },
    ],
    faqs: [
      { question: "How much does carpet cleaning cost in Manchester?", answer: "Carpet cleaning is priced per room, with multi-room discounts for whole-house jobs. A typical Manchester living room starts from around £35, and we quote a fixed price after confirming room count and fibre type." },
      { question: "How long until carpets are dry?", answer: "Most Manchester carpets are dry within 2–4 hours of our hot-water extraction finish, thanks to our rapid-drying equipment. We recommend keeping windows ventilated and avoiding heavy foot traffic until fully dry." },
      { question: "Can you remove pet stains and odours?", answer: "Yes — we use enzymatic treatments for pet urine and organic stains, plus odour neutralising treatments as standard. For stubborn or long-standing odours we can apply a deeper sub-surface treatment." },
      { question: "Do you clean wool and delicate carpets?", answer: "Yes — we tailor the method and solution to the fibre type, including wool and synthetics, to avoid damage. Delicate or antique rugs are handled with gentler low-moisture methods." },
      { question: "Do you cover Didsbury, Chorlton and Salford Quays?", answer: "Yes — we cover Manchester City Centre, Salford Quays, Ancoats, Didsbury, Chorlton, Fallowfield, Withington, Trafford and the wider M postcode area." },
      { question: "Are your carpet cleaners DBS-checked and insured?", answer: "Every technician is DBS-checked and fully insured. We're a 5-star rated Manchester company and never subcontract, so the team on your carpets is genuinely our team." },
      { question: "Is your carpet cleaning eco-friendly?", answer: "Yes — we use eco-friendly, low-odour solutions that are safe for children, pets and allergy sufferers. Hot-water extraction rinses residue away so carpets are left fresh, not chemical-heavy." },
      { question: "Do you move furniture before cleaning?", answer: "We move light furniture such as chairs and small tables as standard. Heavier items like sofas and wardrobes are cleaned around unless you ask us to move them in advance." },
      { question: "What is your cancellation policy?", answer: "We ask for at least 24 hours' notice to cancel or reschedule so we can reallocate the slot. Late cancellations within 24 hours may carry a small fee, always explained up front." },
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
      { name: "Liam Foster", role: "Student", text: "End of term clean sorted by D Deep and my halls deposit came back without a single deduction. Fast, affordable and no fuss.", rating: 5 },
      { name: "Chloe Adeyemi", role: "Student", text: "They cleaned our shared student house at the end of the year and it was spotless. Landlord was happy and we all got our deposits back.", rating: 5 },
      { name: "Ryan McAllister", role: "Student", text: "Great value for student accommodation. They worked around our exam timetable and left the flat move-in ready for the next tenants.", rating: 5 },
      { name: "Zara Iqbal", role: "Student", text: "Booked them for our end of term clean in Fallowfield. Communal kitchen and bathrooms were gleaming and the price split easily between us.", rating: 5 },
      { name: "Nathan Brooks", role: "Student", text: "Reliable and student-friendly. They understood exactly what the letting agent checks for and we passed with zero issues.", rating: 5 },
      { name: "Grace O'Connor", role: "Student", text: "Our halls flat was a mess after finals and they turned it around in a few hours. Friendly team and very reasonable for students.", rating: 5 },
    ],
    faqs: [
      { question: "How much does student accommodation cleaning cost in Manchester?", answer: "Student cleans are priced per property, with fixed rates for shared houses and flats so you can budget in advance. A typical Fallowfield or Withington shared house starts from around £160 for an end-of-term deep clean." },
      { question: "Do you cover Fallowfield and Withington student areas?", answer: "Yes — plus Salford, Manchester City Centre, Ancoats, Didsbury, Chorlton and the wider student belt. We hold summer turnaround slots for end-of-term cleanups across all of these areas." },
      { question: "Can you clean shared kitchens and bathrooms?", answer: "Yes — shared kitchens, bathrooms and communal areas are all included in our student accommodation package. We handle the heavy-build-up jobs that shared houses usually need." },
      { question: "Will this help me get my deposit back?", answer: "Yes — we clean to the standard landlords and letting agents check against, so deposit deductions for cleaning are far less likely. If anything is flagged, we offer a free re-clean." },
      { question: "Is pricing fixed for student properties?", answer: "Yes — fixed pricing with no hidden fees, so you can budget for the summer turnaround in advance. The price we quote is the price you pay." },
      { question: "Are your cleaners DBS-checked and insured?", answer: "Every cleaner is DBS-checked and fully insured, which matters for student houses where keys are handed over between tenants. We're a 5-star rated Manchester company and never subcontract." },
      { question: "Is your student accommodation cleaning eco-friendly?", answer: "Yes — we use eco-friendly, low-odour products that are safe for the next tenants, including students with allergies. Stronger products are only used where genuinely needed." },
      { question: "Do I need to be present for the clean?", answer: "No — most students hand over keys or an access code and we complete the clean before the landlord's inspection. We confirm arrival and completion by message." },
      { question: "What is your cancellation policy?", answer: "We ask for at least 24 hours' notice to cancel or reschedule. Given how tight the summer turnaround is, we'll always try to move you to another same-week slot rather than charge a fee." },
    ],
  },
};
