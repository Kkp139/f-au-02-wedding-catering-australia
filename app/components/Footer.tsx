import { Flower2, Phone, Mail, MapPin, AtSign } from "lucide-react";

const links = {
  "Services": ["Wedding Catering", "Corporate Events", "Milestone Birthdays", "Engagement Parties", "Gala Dinners", "Private Celebrations"],
  "Packages": ["Garden Ceremony", "Signature Wedding", "Grand Celebration", "Custom Quote"],
  "Company": ["About Us", "Our Team", "Gallery", "Careers", "Blog", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-[#0e0608] text-white">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand col */}
          <div className="lg:col-span-2">
            <a href="#" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-xl bg-rose-700 flex items-center justify-center shadow-lg shadow-rose-700/30">
                <Flower2 className="w-5 h-5 text-pink-200" />
              </div>
              <span className="text-white font-black text-lg" style={{ fontFamily: "var(--font-display)" }}>
                Petal <span className="text-rose-300">&amp;</span> Platter
              </span>
            </a>
            <p className="text-rose-200/50 text-sm leading-relaxed mb-6 max-w-xs">
              Sydney&apos;s most awarded wedding caterers. Bespoke menus and flawless service for the most important day of your life.
            </p>
            <div className="space-y-3">
              <a href="tel:0291234567" className="flex items-center gap-2.5 text-rose-200/60 hover:text-rose-300 transition-colors text-sm">
                <Phone className="w-4 h-4 text-rose-500 flex-shrink-0" /> (02) 9123 4567
              </a>
              <a href="mailto:hello@petalandplatter.com.au" className="flex items-center gap-2.5 text-rose-200/60 hover:text-rose-300 transition-colors text-sm">
                <Mail className="w-4 h-4 text-rose-500 flex-shrink-0" /> hello@petalandplatter.com.au
              </a>
              <div className="flex items-center gap-2.5 text-rose-200/60 text-sm">
                <MapPin className="w-4 h-4 text-rose-500 flex-shrink-0" /> Sydney CBD, NSW — Servicing all of NSW
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              {[AtSign, Phone].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 rounded-xl bg-white/8 hover:bg-rose-700/30 border border-white/10 flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4 text-rose-400" />
                </a>
              ))}
            </div>
          </div>

          {/* Link cols */}
          {Object.entries(links).map(([heading, items]) => (
            <div key={heading}>
              <p className="text-white font-black text-sm mb-4 uppercase tracking-wider" style={{ fontFamily: "var(--font-display)" }}>{heading}</p>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-rose-200/50 hover:text-rose-300 text-sm transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Awards strip */}
        <div className="border-t border-white/8 pt-8 mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {["🏆 Catering NSW — Best Wedding Caterer 2023", "⭐ 4.9 · 320+ Google Reviews", "🌿 Locally Sourced Produce", "✓ RSA Certified Staff", "📍 Servicing All NSW"].map((item) => (
              <span key={item} className="text-xs font-bold text-rose-300/60 bg-white/5 border border-white/8 px-3 py-1.5 rounded-full">{item}</span>
            ))}
          </div>
        </div>

        <div className="border-t border-white/8 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-rose-200/30">
          <p>© {new Date().getFullYear()} Petal &amp; Platter Catering Pty Ltd. ABN 00 000 000 000. All rights reserved.</p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
              <a key={l} href="#" className="hover:text-rose-300 transition-colors">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
