import { Link } from "react-router";
import {
  FaBroom, FaBoxOpen, FaHome, FaBuilding, FaLayerGroup, FaSnowflake, FaArrowRight, FaMapMarkerAlt
} from "react-icons/fa";

const manchesterServices = [
  {
    title: "Deep Cleaning in Manchester",
    description: "Top-to-bottom deep cleans across every M postcode from our M9 base. Fixed, upfront pricing.",
    href: "/services/deep-cleaning/in/manchester/",
    icon: FaBroom,
  },
  {
    title: "End of Tenancy Cleaning in Manchester",
    description: "Deposit-back guaranteed move-out cleans built around Manchester letting-agent standards.",
    href: "/services/end-of-tenancy-cleaning/in/manchester/",
    icon: FaBoxOpen,
  },
  {
    title: "Regular Cleaning in Manchester",
    description: "Weekly or fortnightly domestic cleaning from a vetted, insured local team.",
    href: "/services/regular-cleaning/in/manchester/",
    icon: FaHome,
  },
  {
    title: "Office Cleaning in Manchester",
    description: "Commercial office cleaning for city-centre and Greater Manchester workplaces.",
    href: "/services/office-cleaning/in/manchester/",
    icon: FaBuilding,
  },
  {
    title: "Carpet Cleaning in Manchester",
    description: "Hot water extraction carpet cleaning with deep stain removal and allergen neutralisation.",
    href: "/services/carpet-cleaning/in/manchester/",
    icon: FaLayerGroup,
  },
  {
    title: "Appliance Cleaning in Manchester",
    description: "Specialist oven, hob and fridge cleaning with professional degreasing.",
    href: "/services/appliances-cleaning/in/manchester/",
    icon: FaSnowflake,
  },
];

export default function ManchesterServices() {
  return (
    <section id="manchester-services" className="relative w-full py-20 lg:py-32 bg-gradient-to-b from-green-50/60 via-white to-teal-50/40 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="mb-12 md:mb-16 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
            <span className="h-0.5 w-6 bg-green-500 rounded-full"></span>
            <span className="text-green-600 font-bold tracking-widest text-xs uppercase">
              Manchester Services
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-green-950 tracking-tight leading-tight">
            Cleaning Services <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-500">
              in Manchester.
            </span>
          </h2>
          <p className="mt-6 text-slate-600 max-w-2xl text-lg font-light">
            Local M9-based team, DBS-checked and fully insured. Fixed pricing with 30-minute reach across M postcodes — choose a service to see exactly what's included in Manchester.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {manchesterServices.map((service) => (
            <Link
              key={service.href}
              to={service.href}
              className="group flex flex-col h-full bg-white border border-green-100 rounded-3xl p-8 shadow-sm transition-all duration-300 hover:shadow-xl hover:shadow-green-900/5 hover:-translate-y-2 hover:border-green-200"
            >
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
                View Manchester Page <FaArrowRight className="text-green-400" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center md:justify-start gap-2 text-sm text-slate-500">
          <FaMapMarkerAlt className="text-green-500" />
          <span>Serving Manchester from our M9 base — 48a Gill Street, Manchester M9 4FZ</span>
        </div>
      </div>
    </section>
  );
}
