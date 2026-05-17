"use client";
import { motion } from "framer-motion";
import { Star, Heart } from "lucide-react";

const testimonials = [
  {
    name: "Sophie & James Hartley",
    occasion: "Garden Wedding · Hunter Valley",
    guests: "95 guests",
    quote: "Petal & Platter transformed our wedding into something we could never have imagined. Every single canapé was perfection, and the grazing table had guests raving all night. Our event manager Emma was worth her weight in gold.",
    rating: 5,
    initials: "SJ",
  },
  {
    name: "Mia & Luca Romano",
    occasion: "Ballroom Reception · Sydney CBD",
    guests: "180 guests",
    quote: "From the tasting session to the last dessert plate, everything was flawless. The Wagyu tenderloin was honestly the best piece of beef I have ever eaten. Half our guests have already asked for Petal & Platter's contact details.",
    rating: 5,
    initials: "ML",
  },
  {
    name: "Charlotte & Will Anderson",
    occasion: "Winery Ceremony · Barossa Valley",
    guests: "60 guests",
    quote: "We had quite a few guests with dietary requirements and P&P handled every single one without a fuss. The vegetarian Wellington was so good, our meat-eating guests were sneaking extra servings. Absolutely stunning experience.",
    rating: 5,
    initials: "CW",
  },
  {
    name: "Priya & Daniel O'Brien",
    occasion: "Multicultural Wedding · Parramatta",
    guests: "220 guests",
    quote: "We needed a caterer who could blend Indian and Australian flavours for our fusion wedding. Petal & Platter went above and beyond — they created a custom menu that honoured both cultures beautifully. Extraordinary team.",
    rating: 5,
    initials: "PD",
  },
  {
    name: "Tara & Ben Fletcher",
    occasion: "Beachside Reception · Northern Beaches",
    guests: "120 guests",
    quote: "The seafood spread was divine — freshest kingfish tartare and lobster rolls we have ever tasted. The team set up and packed down without us noticing a thing. So professional, so calm. Highly, highly recommend.",
    rating: 5,
    initials: "TB",
  },
  {
    name: "Isabella & Rhys Morgan",
    occasion: "Heritage Estate Wedding · Blue Mountains",
    guests: "75 guests",
    quote: "The Signature package was worth every cent. Our dedicated event manager coordinated everything seamlessly. Guests are still messaging us three months later about the pavlova and the cheese board. Simply exquisite.",
    rating: 5,
    initials: "IR",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-16">
          <span className="inline-block bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Real Couples</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Stories That Move Us</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">4.9 stars across 320+ Google reviews. Here are just a few of the couples we have had the privilege to feed.</p>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map(({ name, occasion, guests, quote, rating, initials }, i) => (
            <motion.div key={name} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5, ease: "easeOut" as const }}
              className="bg-rose-50 border border-rose-100 rounded-3xl p-6 flex flex-col gap-4">
              <div className="flex gap-0.5">
                {[...Array(rating)].map((_, j) => <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-slate-700 text-sm leading-relaxed flex-1">&ldquo;{quote}&rdquo;</p>
              <div className="flex items-center gap-3 pt-2 border-t border-rose-200">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white text-xs font-black flex-shrink-0" style={{ fontFamily: "var(--font-display)" }}>
                  {initials}
                </div>
                <div>
                  <p className="text-slate-900 font-bold text-sm">{name}</p>
                  <p className="text-slate-400 text-xs">{occasion} · {guests}</p>
                </div>
                <Heart className="w-4 h-4 text-rose-300 ml-auto flex-shrink-0" />
              </div>
            </motion.div>
          ))}
        </div>
        <motion.div initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.5, ease: "easeOut" as const }} className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-rose-50 border border-rose-200 rounded-2xl px-6 py-4">
            <div className="flex -space-x-2">
              {["S","M","C","P","T"].map((c, i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gradient-to-br from-rose-400 to-rose-600 flex items-center justify-center text-white text-[10px] font-black">{c}</div>
              ))}
            </div>
            <div className="text-left">
              <div className="flex gap-0.5 mb-0.5">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />)}</div>
              <p className="text-slate-700 font-bold text-sm">4.9 · 320+ verified Google reviews</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
