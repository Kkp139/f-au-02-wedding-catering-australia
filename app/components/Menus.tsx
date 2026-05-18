"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

const categories = ["Canapés", "Entrées", "Mains", "Desserts"];

const menuItems: Record<string, { name: string; desc: string; tags?: string[] }[]> = {
  "Canapés": [
    { name: "Truffle Arancini", desc: "Wild mushroom, Parmigiano, truffle oil, fresh herbs", tags: ["V", "GF"] },
    { name: "Seared Scallop", desc: "Pea purée, prosciutto crisp, lemon zest", tags: ["GF"] },
    { name: "Wagyu Beef Crostini", desc: "Horseradish cream, caramelised shallots, chives" },
    { name: "Burrata Bruschetta", desc: "Heritage tomato, basil oil, aged balsamic, sourdough", tags: ["V"] },
    { name: "Kingfish Tartare", desc: "Cucumber, avocado, finger lime, sesame tuile", tags: ["GF", "DF"] },
    { name: "Mini Lobster Roll", desc: "Brioche, tarragon mayo, chervil, lemon" },
  ],
  "Entrées": [
    { name: "Burrata & Heirloom Tomato", desc: "Aged balsamic, basil oil, wild rocket, toasted pine nuts", tags: ["V", "GF"] },
    { name: "Seared Tuna Nicoise", desc: "Green beans, olives, quail egg, salsa verde", tags: ["GF"] },
    { name: "Roasted Pumpkin Soup", desc: "Pepitas, crème fraîche, chilli oil, sourdough", tags: ["V", "GF available"] },
    { name: "Crispy Duck Liver Parfait", desc: "Toasted brioche, cornichons, onion marmalade" },
  ],
  "Mains": [
    { name: "Slow-Roasted Beef Tenderloin", desc: "Truffle potato gratin, asparagus, red wine jus", tags: ["GF"] },
    { name: "Pan-Seared Barramundi", desc: "Lemon caper butter, broccolini, cherry tomato salsa", tags: ["GF", "DF"] },
    { name: "Free-Range Chicken Supreme", desc: "Mushroom ragout, wilted spinach, tarragon jus", tags: ["GF"] },
    { name: "Roasted Pumpkin & Feta Wellington", desc: "Spinach, pine nuts, puff pastry, tomato coulis", tags: ["V"] },
  ],
  "Desserts": [
    { name: "Classic Wedding Cake Service", desc: "Your cake cut, plated, and served with Chantilly cream", tags: ["GF option"] },
    { name: "Chocolate Fondant", desc: "Salted caramel ice cream, praline, raspberry coulis" },
    { name: "Seasonal Berry Pavlova", desc: "Passionfruit curd, Chantilly cream, fresh mint", tags: ["V", "GF"] },
    { name: "Cheese & Accompaniments Board", desc: "Three Australian artisan cheeses, quince paste, lavosh, grapes" },
  ],
};

export default function Menus() {
  const [active, setActive] = useState("Canapés");
  return (
    <section id="menus" className="py-24 bg-rose-50">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }} className="text-center mb-14">
          <span className="inline-block bg-rose-100 border border-rose-200 text-rose-700 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4">Sample Menus</span>
          <h2 className="text-4xl sm:text-5xl font-black text-slate-900 mb-4" style={{ fontFamily: "var(--font-display)" }}>Food That Wows</h2>
          <p className="text-slate-500 text-lg max-w-xl mx-auto">Sample selections from our seasonal menu. We build every menu from scratch around your tastes, dietary requirements, and vision.</p>
        </motion.div>
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button key={cat} onClick={() => setActive(cat)}
              className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${active === cat ? "bg-rose-700 text-white shadow-lg shadow-rose-700/20" : "bg-white text-slate-600 border border-rose-200 hover:bg-rose-100"}`}>
              {cat}
            </button>
          ))}
        </div>
        <motion.div key={active} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}
          className="bg-white rounded-2xl border border-rose-200 overflow-hidden divide-y divide-rose-100">
          {menuItems[active].map(({ name, desc, tags }) => (
            <div key={name} className="flex items-start justify-between gap-4 px-6 py-5">
              <div>
                <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                  <h3 className="text-slate-900 font-bold text-base" style={{ fontFamily: "var(--font-display)" }}>{name}</h3>
                  {tags?.map((t) => (
                    <span key={t} className="flex items-center gap-0.5 text-[10px] font-bold text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
                      {t === "V" && <Leaf className="w-2.5 h-2.5" />} {t}
                    </span>
                  ))}
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </motion.div>
        <p className="text-center text-slate-400 text-xs mt-6">V = Vegetarian · GF = Gluten Free · DF = Dairy Free · All menus are fully customisable. Tasting sessions available for 2 guests complimentary.</p>
      </div>
    </section>
  );
}
