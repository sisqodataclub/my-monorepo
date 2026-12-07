import { Link } from "react-router";
import {
  FaBroom, FaHome, FaBoxOpen, FaSnowflake, FaLayerGroup,
  FaBuilding, FaHardHat, FaUtensils, FaGraduationCap, FaArrowRight, FaHospitalSymbol
} from "react-icons/fa";

const services = [
  {
    title: "Deep Cleaning",
    price: "From £120",
    description: "Top-to-bottom deep cleaning across Greater Manchester. We clean bedrooms, living rooms, bathrooms, toilets, kitchens, floors, and skirting boards—removing built-up dirt, limescale, and grease. Rated 4.7★ across 92 Google reviews—vetted, insured teams with all supplies included.",
    slug: "/services/deep-cleaning/",
    icon: FaBroom
  },
  {
    title: "End of Tenancy Cleaning",
    price: "From £100",
    description: "Agency-approved end of tenancy cleaning across Greater Manchester. We deep clean kitchens, ovens, bathrooms, cupboards, floors, and skirting boards to UK inventory standards. Rated 4.7★ across 92 Google reviews—vetted, insured teams bring all supplies 7 days a week.",
    slug: "/services/end-of-tenancy-cleaning/",
    icon: FaBoxOpen
  },
  {
    title: "Regular Cleaning",
    price: "From £50",
    description: "Reliable weekly and fortnightly domestic cleaning across Greater Manchester. We dust, vacuum, mop, and sanitise bathrooms, kitchens, bedrooms, and living rooms to keep your home spotless. Same vetted, insured cleaner every visit with flexible scheduling—get an instant quote.",
    slug: "/services/regular-cleaning/",
    icon: FaHome
  },
  {
    title: "Carpet Cleaning",
    price: "From £30",
    description: "Lift deep-seated dirt, traffic lanes, and pet odours from carpets across Greater Manchester homes, rentals, and offices. Eco-safe hot-water extraction and stain pre-treatment remove allergens and stubborn spills—leaving fibres fresh and touch-dry in hours for kids and pets.",
    slug: "/services/carpet-cleaning/",
    icon: FaLayerGroup
  },
  {
    title: "Appliance Cleaning",
    price: "From £50",
    description: "Specialist oven, hob, extractor hood, fridge, freezer, microwave, dishwasher, and washing machine cleaning across Greater Manchester. Non-toxic degreasing removes burnt-on carbon, grease, and limescale for homes and commercial kitchens. Vetted, insured teams—get an instant quote.",
    slug: "/services/appliances-cleaning/",
    icon: FaSnowflake
  },
  {
    title: "After Builders Cleaning",
    price: "From £100",
    description: "Turn a dusty renovation site into a move-in-ready Greater Manchester property. Multi-stage HEPA filtration extracts fine plaster dust, paint specks, and builders’ residue from surfaces, vents, and floors—ideal for domestic extensions and site handovers.",
    slug: "/services/post-construction/",
    icon: FaHardHat
  },
  {
    title: "Office Cleaning",
    price: "From £50",
    description: "Maintain a spotless, healthy workplace across Greater Manchester’s offices, studios, and shared workspaces without disrupting your team. Vetted, insured cleaners sanitise desks, touchpoints, meeting rooms, kitchens, and washrooms out of hours—with keyholding and consumable restocks.",
    slug: "/services/office-cleaning/",
    icon: FaBuilding
  },
  {
    title: "Hospitality Hygiene",
    price: "From £100",
    description: "Protect your food-hygiene rating across Greater Manchester’s restaurants, bars, pubs, cafes, hotels, and catering kitchens. Overnight deep cleans use food-safe degreasers on extraction canopies, cooklines, cold rooms, floors, and front-of-house areas to meet EHO inspection standards.",
    slug: "/services/bars-restaurants/",
    icon: FaUtensils
  },
  {
    title: "Student Accommodation Cleaning",
    price: "From £100",
    description: "Fast, reliable turnaround cleaning for student halls, shared houses, and HMOs across Greater Manchester. We deep clean shared kitchens, bathrooms, mattresses, and bedrooms between tenancies—helping students keep deposits and landlords re-let on time.",
    slug: "/services/student-accommodation/",
    icon: FaGraduationCap
  },
  {
    title: "Healthcare & Clinical Cleaning",
    price: "From £100",
    description: "Clinical-grade hygiene for care homes, nursing homes, GP surgeries, dental practices, and medical clinics across Greater Manchester. DBS-checked teams follow CQC infection-control protocols, colour-coded sanitisation, and audited checklists on flexible schedules for full compliance.",
    slug: "/services/healthcare-cleaning/",
    icon: FaHospitalSymbol
  },
];

