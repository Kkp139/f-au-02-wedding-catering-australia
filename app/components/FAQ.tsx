"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
  {
    q: "How far in advance should we book our wedding catering?",
    a: "We recommend booking at least 9–12 months in advance for peak season dates (September–April). Popular Saturdays can book out 12–18 months ahead. We do occasionally have last-minute availability, so it is always worth enquiring. Early booking also gives us more time to craft and refine your bespoke menu.",
  },
  {
    q: "Do you offer a tasting session before we finalise our menu?",
    a: "Yes — every package includes a complimentary tasting session for 2 guests. You will visit our kitchen and taste through proposed dishes, provide feedback, and work with our head chef to finalise your menu. Additional guests can join the tasting for a small fee. Tasting sessions are offered Tuesday through Thursday.",
  },
  {
    q: "Can you cater for guests with dietary requirements?",
    a: "Absolutely. We routinely handle gluten-free, dairy-free, vegan, vegetarian, nut-free, Halal, Kosher, and other dietary needs. Please provide guest dietary information at least 4 weeks before your event. We ensure dietary guests receive equally beautiful, restaurant-quality meals — never a sad side salad.",
  },
  {
    q: "What areas of NSW do you service?",
    a: "We are based in Sydney CBD and service the Greater Sydney region, Hunter Valley, Blue Mountains, Central Coast, Wollongong, and the Southern Highlands. For venues beyond 100 km from Sydney CBD, a travel and accommodation fee applies. We have catered at over 120 unique venues across NSW.",
  },
  {
    q: "Do you handle the bar and beverages as well?",
    a: "Our Grand Celebration package includes a premium beverage package. For other packages, we can arrange a separate beverage package, work with a licensed bar provider of your choice, or assist with BYO arrangements. We hold our own RSA-certified staff for all beverage service.",
  },
  {
    q: "How many staff will be at our wedding?",
    a: "Staffing ratios are: Garden Ceremony (1:20), Signature Wedding (1:15), Grand Celebration (1:10). All staff are professionally trained and wear our signature uniform. The Signature and Grand packages include a dedicated event manager who is your single point of contact from arrival through to teardown.",
  },
  {
    q: "Can we customise the package to suit our budget?",
    a: "Every package is a starting point — not a rigid menu. We will work within your budget to create the best possible experience. We can adjust course counts, canapé quantities, staffing levels, and equipment. Our enquiry form asks for your approximate budget so we can tailor our proposal accordingly.",
  },
  {
    q: "What is your payment and cancellation policy?",
    a: "We require a 25% non-refundable deposit to hold your date, with 50% due 90 days before the event and the final balance due 14 days prior. Cancellations within 90 days forfeit 50% of total; within 30 days forfeit 100%. We strongly recommend wedding insurance to cover unforeseen circumstances.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 bg-rose-50">
      <div className="max-w-3xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">FAQs</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Questions Answered</h2>
          <p className="text-slate-500 text-lg">Everything you need to know before booking your wedding catering.</p>
        </motion.div>
        <div className="space-y-3">
          {faqs.map(({ q, a }, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ delay: i * 0.06, duration: 0.4, ease: "easeOut" as const }}
              className="bg-white border border-rose-200 rounded-2xl overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                <span className="text-slate-900 font-bold text-sm leading-snug">{q}</span>
                {open === i
                  ? <Minus className="w-4 h-4 text-rose-600 flex-shrink-0" />
                  : <Plus className="w-4 h-4 text-rose-400 flex-shrink-0" />}
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: "easeOut" as const }}>
                    <p className="px-6 pb-5 text-slate-500 text-sm leading-relaxed">{a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
