"use client";

import { motion } from "framer-motion";
import { Coffee, Utensils, Flame, Soup, Sunrise } from "lucide-react";
import { LeafDecoration } from "./Decorations";

const categories = [
  { name: "Breakfast", icon: <Sunrise className="w-8 h-8" />, desc: "Fresh South Indian tiffins" },
  { name: "Meals", icon: <Utensils className="w-8 h-8" />, desc: "Traditional banana leaf meals" },
  { name: "Biryani", icon: <Flame className="w-8 h-8" />, desc: "Aromatic Hyderabadi flavors" },
  { name: "Tandoori", icon: <Flame className="w-8 h-8" />, desc: "Charred perfection" },
  { name: "Chinese", icon: <Soup className="w-8 h-8" />, desc: "Wok-fired specialties" },
  { name: "Coffee", icon: <Coffee className="w-8 h-8" />, desc: "Premium filter & cafe blends" },
];

export default function Categories() {
  return (
    <section id="menu" className="py-24 bg-coffee-50 relative z-10 overflow-hidden">
      {/* Decorative Leaves */}
      <LeafDecoration className="absolute -top-20 -left-20 w-80 h-80 text-coffee-200 rotate-45 pointer-events-none opacity-40" />
      <LeafDecoration className="absolute -bottom-20 -right-20 w-80 h-80 text-coffee-200 -rotate-135 pointer-events-none opacity-40" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-serif font-bold text-coffee-900 mb-4"
          >
            Explore Our Menu
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-coffee-600 max-w-2xl mx-auto"
          >
            From sunrise to starlight, we serve a curated selection of dishes that celebrate the rich culinary heritage of India.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all text-center border border-coffee-100 group cursor-pointer"
            >
              <div className="bg-coffee-50 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 text-coffee-600 group-hover:bg-coffee-900 group-hover:text-white transition-colors">
                {cat.icon}
              </div>
              <h3 className="text-lg font-bold text-coffee-900 mb-2">{cat.name}</h3>
              <p className="text-sm text-coffee-500 leading-tight">{cat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
