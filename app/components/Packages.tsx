"use client";
import { motion } from "framer-motion";
import { CheckCircle, Star } from "lucide-react";

const packages = [
  {
    name: "Garden Ceremony",
    sub: "Intimate & elegant",
    price: "From $85 pp",
    guests: "20–80 guests",
    desc: "Perfect for intimate garden or winery weddings. Grazing tables, canapés on arrival, and a seated 2-course dinner. BYO bar or beverage package available.",
    includes: ["Arrival grazing table", "3 canapé varieties", "2-course seated dinner", "Staff (1:20 ratio)", "All crockery & linens", "Setup & pack-down"],
    popular: false,
    color: "border-rose-200 bg-rose-50",
    btn: "bg-rose-100 text-rose-700 hover:bg-rose-200",
  },
  {
    name: "Signature Wedding",
    sub: "Our most popular package",
    price: "From $145 pp",
    guests: "80–200 guests",
    desc: "Our signature package for the wedding you have always dreamed of. Grazing stations, canapés, 3-course dinner with alternate drop, and a dedicated event manager.",
    includes: ["Grazing stations on arrival", "5 canapé varieties", "3-course alternate-drop dinner", "Dedicated event manager", "Staff (1:15 ratio)", "Premium crockery & florals", "Cake cutting & service", "Full setup & teardown"],
    popular: true,
    color: "border-rose-500 bg-white",
    btn: "bg-rose-700 text-white hover:bg-rose-600",
  },
  {
    name: "Grand Celebration",
    sub: "Ultimate luxury experience",
    price: "From $210 pp",
    guests: "200–500+ guests",
    desc: "For the couple who wants nothing less than perfection. Multiple food stations, a 4-course banquet, premium beverage package, and our most experienced team.",
    includes: ["Premium grazing & food stations", "8 canapé varieties", "4-course banquet dinner", "Premium beverage package 5hrs", "Senior event manager", "Staff (1:10 ratio)", "Floral table centrepieces", "Champagne tower service", "Full luxury styling"],
    popular: false,
    color: "border-pink-200 bg-pink-50",
    btn: "bg-pink-100 text-pink-700 hover:bg-pink-200",
  },
];

export default function Packages() {
  return (
    <section id="packages" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Catering Packages</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Choose Your Experience</h2>
          <p className="text-slate-500 text-lg max-w-2xl mx-auto">Every package is a starting point — we customise every menu and service to reflect your vision, your tastes, and your budget.</p>
        </motion.div>
        <div className="grid lg:grid-cols-3 gap-6">
          {packages.map(({ name, sub, price, guests, desc, includes, popular, color, btn }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: "easeOut" as const }}
              className={`relative border-2 rounded-3xl p-7 ${color} ${popular ? "shadow-2xl shadow-rose-200/60 scale-[1.02]" : ""}`}>
              {popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="flex items-center gap-1 bg-rose-700 text-white text-xs font-black px-4 py-1.5 rounded-full shadow-lg">
                    <Star className="w-3 h-3 fill-white" /> Most Popular
                  </span>
                </div>
              )}
              <div className="mb-6">
                <p className="text-rose-500 text-xs font-bold uppercase tracking-widest mb-1">{sub}</p>
                <h3 className="text-slate-900 font-black text-2xl mb-1" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                <p className="text-slate-400 text-sm">{guests}</p>
              </div>
              <div className="mb-5">
                <p className="text-4xl font-black text-slate-900 mb-1" style={{ fontFamily: "var(--font-display)" }}>{price}</p>
                <p className="text-slate-400 text-xs">Minimum spend applies. GST included. Final pricing quoted after consultation.</p>
              </div>
              <p className="text-slate-500 text-sm leading-relaxed mb-6">{desc}</p>
              <div className="space-y-2 mb-7">
                {includes.map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
                    <p className="text-slate-600 text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <a href="#enquire" className={`block w-full text-center py-3.5 rounded-xl font-bold text-sm transition-all ${btn}`}>
                Get a Quote for This Package
              </a>
            </motion.div>
          ))}
        </div>
        <p className="text-center text-slate-400 text-sm mt-8">All packages include a complimentary tasting session for 2. Fully customisable menus. Corporate events, birthdays, and milestone celebrations also catered.</p>
      </div>
    </section>
  );
}
