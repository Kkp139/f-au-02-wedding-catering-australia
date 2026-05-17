"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send, Heart, Calendar } from "lucide-react";

export default function EnquireForm() {
  const [sent, setSent] = useState(false);
  const handleSubmit = (e: React.FormEvent) => { e.preventDefault(); setSent(true); };
  return (
    <section id="enquire" className="py-24 bg-[#140a0e]">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Start Planning</span>
          <h2 className="text-4xl sm:text-5xl font-black text-white mb-4" style={{ fontFamily: "var(--font-display)" }}>Let&apos;s Create Your Day</h2>
          <p className="text-rose-200/60 text-lg max-w-xl mx-auto">Tell us about your dream wedding. We will respond within 24 hours with a personalised proposal and available dates.</p>
        </motion.div>
        <div className="grid lg:grid-cols-5 gap-10">
          {/* Left contact info */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, ease: "easeOut" as const }} className="lg:col-span-2 flex flex-col gap-6">
            <div>
              <p className="text-rose-300/60 text-xs font-bold uppercase tracking-widest mb-4">Get in Touch</p>
              <div className="space-y-4">
                {[
                  { icon: Phone, label: "Call Us", value: "(02) 9123 4567", href: "tel:0291234567" },
                  { icon: Mail, label: "Email Us", value: "hello@petalandplatter.com.au", href: "mailto:hello@petalandplatter.com.au" },
                  { icon: MapPin, label: "Based In", value: "Sydney CBD, servicing all NSW", href: null },
                  { icon: Calendar, label: "Open For Enquiries", value: "Mon–Fri 9 am – 6 pm AEST", href: null },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-xl bg-rose-500/15 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-4 h-4 text-rose-400" />
                    </div>
                    <div>
                      <p className="text-rose-300/50 text-xs font-bold uppercase tracking-wide">{label}</p>
                      {href
                        ? <a href={href} className="text-white font-medium text-sm hover:text-rose-300 transition-colors">{value}</a>
                        : <p className="text-white font-medium text-sm">{value}</p>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-5">
              <Heart className="w-5 h-5 text-rose-400 mb-3" />
              <p className="text-white font-bold text-sm mb-1">Complimentary Tasting Included</p>
              <p className="text-rose-200/50 text-xs leading-relaxed">Every booking includes a tasting session for 2 guests at our Sydney kitchen — so you can taste before you commit.</p>
            </div>
            <div className="bg-white/5 border border-white/8 rounded-2xl p-5">
              <p className="text-rose-200/50 text-xs font-bold uppercase tracking-widest mb-2">Also Available For</p>
              <div className="flex flex-wrap gap-2">
                {["Corporate Events", "Milestone Birthdays", "Engagement Parties", "Gala Dinners", "Private Celebrations"].map((t) => (
                  <span key={t} className="text-[11px] font-bold bg-white/8 border border-white/10 text-rose-200/70 px-3 py-1 rounded-full">{t}</span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right form */}
          <motion.div initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" as const }} className="lg:col-span-3">
            {sent ? (
              <div className="bg-rose-500/10 border border-rose-500/20 rounded-3xl p-12 text-center h-full flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-rose-400 fill-rose-400" />
                </div>
                <h3 className="text-white font-black text-2xl" style={{ fontFamily: "var(--font-display)" }}>Enquiry Received!</h3>
                <p className="text-rose-200/60 text-sm max-w-xs">Thank you for reaching out. Our team will be in touch within 24 hours to discuss your wedding vision.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white/5 border border-white/8 rounded-3xl p-7 space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  {[
                    { id: "name1", label: "Your Name", placeholder: "e.g. Sophie", required: true },
                    { id: "name2", label: "Partner's Name", placeholder: "e.g. James", required: true },
                  ].map(({ id, label, placeholder, required }) => (
                    <div key={id}>
                      <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">{label}</label>
                      <input type="text" placeholder={placeholder} required={required}
                        className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-rose-500/50 transition-colors" />
                    </div>
                  ))}
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Email Address</label>
                    <input type="email" placeholder="your@email.com" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-rose-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Phone Number</label>
                    <input type="tel" placeholder="04XX XXX XXX" required
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-rose-500/50 transition-colors" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Wedding Date</label>
                    <input type="date"
                      className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white/70 text-sm focus:outline-none focus:border-rose-500/50 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Approximate Guest Count</label>
                    <select className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-rose-500/50 transition-colors">
                      <option value="" className="bg-[#140a0e]">Select range</option>
                      {["20–50 guests", "50–80 guests", "80–120 guests", "120–200 guests", "200–350 guests", "350+ guests"].map((o) => (
                        <option key={o} value={o} className="bg-[#140a0e]">{o}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Package Interest</label>
                  <select className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-rose-500/50 transition-colors">
                    <option value="" className="bg-[#140a0e]">Select a package</option>
                    {["Garden Ceremony (from $85pp)", "Signature Wedding (from $145pp)", "Grand Celebration (from $210pp)", "Not sure yet — help me choose"].map((o) => (
                      <option key={o} value={o} className="bg-[#140a0e]">{o}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-rose-200/60 text-xs font-bold uppercase tracking-wide mb-1.5">Venue & Additional Details</label>
                  <textarea rows={3} placeholder="Venue name, location, any dietary requirements, or anything else you would like us to know..."
                    className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-white placeholder-white/25 text-sm focus:outline-none focus:border-rose-500/50 transition-colors resize-none" />
                </div>
                <button type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-rose-700 hover:bg-rose-600 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-xl shadow-rose-700/25 hover:-translate-y-0.5">
                  <Send className="w-4 h-4" /> Send My Enquiry
                </button>
                <p className="text-center text-rose-200/30 text-xs">We respond within 24 hours · No spam, ever</p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
