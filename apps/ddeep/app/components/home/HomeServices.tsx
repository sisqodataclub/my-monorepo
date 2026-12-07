import { Link } from "react-router";
import {
  FaBroom, FaHome, FaBoxOpen, FaSnowflake, FaLayerGroup,
  FaBuilding, FaHardHat, FaUtensils, FaGraduationCap, FaArrowRight, FaHospital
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
    icon: FaHospital
  },
];

export default function HomeServices() {
  return (
    <section id="services" className="relative w-full py-20 lg:py-32 bg-white overflow-hidden">
      {/* Background Accents */}
      <div className="absolute inset-0 bg-gradient-to-b from-green-50/50 via-white to-teal-50/30 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        {/* Header Section */}
        <div className="mb-12 md:mb-20 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <span className="h-0.5 w-6 bg-green-500 rounded-full"></span>
            <span className="text-green-600 font-bold tracking-widest text-xs uppercase">
              Our Services
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-green-950 tracking-tight leading-tight">
            Professional <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500">
              Cleaning Services.
            </span>
          </h2>
          <p className="mt-6 text-slate-600 max-w-2xl text-lg font-light">
            Comprehensive cleaning solutions tailored for residential and commercial spaces across Manchester and Liverpool.
          </p>
        </div>

        {/* Services Grid – No animations, loads instantly */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="relative group"
            >
              <Link
                to={service.slug}
                className="flex flex-col h-full bg-white border border-green-100 rounded-3xl p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-green-900/5 hover:-translate-y-2 hover:border-green-200 overflow-hidden"
              >
                {/* Number Accent */}
                <span className="absolute -right-4 -top-6 text-7xl font-bold text-slate-50 opacity-50 group-hover:text-green-50 transition-colors pointer-events-none select-none z-0">
                  {String(index + 1).padStart(2, '0')}
                </span>

                <div className="relative z-10 flex flex-col h-full">
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-50 to-teal-50 text-green-600 flex items-center justify-center mb-6 text-2xl shadow-inner group-hover:scale-110 transition-transform duration-300">
                    <service.icon />
                  </div>

                  <h3 className="text-2xl font-bold text-green-950 mb-3 group-hover:text-green-700 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-500 leading-relaxed mb-8">
                    {service.description}
                  </p>

                  <div className="mt-auto flex items-center gap-2 text-sm font-bold text-green-700 uppercase tracking-widest group-hover:gap-4 transition-all">
                    Explore Service <FaArrowRight className="text-green-400" />
                  </div>
                </div>

                {/* Bottom Border Accent */}
                <div className="absolute bottom-0 left-0 w-0 h-1.5 bg-gradient-to-r from-green-500 to-teal-500 group-hover:w-full transition-all duration-500" />
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

