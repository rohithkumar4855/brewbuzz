"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { SectionDivider } from "./Decorations";

const dishes = [
  {
    name: "Special Nellore Biryani",
    desc: "Slow-cooked aromatic rice with tender meat and secret spices.",
    image: "/images/biriyani.jpg"
  },
  {
    name: "Classic Filter Coffee",
    desc: "A frothy blend of premium beans, traditional and strong.",
    image: "/images/tea.jpg"
  },
  {
    name: "Tandoori Platter",
    desc: "Assorted kebabs grilled to perfection in our clay oven.",
    image: "/images/lollipop-1.jpg"
  }
];

export default function SignatureDishes() {
  return (
    <section id="special-meals" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center md:items-end justify-between mb-16 gap-6 text-center md:text-left">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-4 tracking-tight">
              Signature Creations
            </h2>
            <p className="text-coffee-600 text-lg">
              Hand-picked by our chef, these dishes define the Brew Buzz experience.
            </p>
          </div>
          <button className="text-coffee-900 font-bold border-b-2 border-coffee-900 pb-1 hover:text-coffee-600 hover:border-coffee-600 transition-all">
            View Full Menu
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {dishes.map((dish, i) => (
            <motion.div
              key={dish.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="group"
            >
              <div className="relative h-[400px] rounded-[2rem] overflow-hidden mb-6 shadow-2xl">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-coffee-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-6 left-6 right-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white text-sm mb-2">{dish.desc}</p>
                  <span className="text-white font-bold text-xl">{dish.price}</span>
                </div>
              </div>
              <h3 className="text-2xl font-serif font-bold text-coffee-900 mb-2">{dish.name}</h3>
              <div className="w-12 h-1 bg-coffee-200 group-hover:w-full transition-all duration-500" />
            </motion.div>
          ))}
        </div>
        {/* 
        <SectionDivider /> */}
      </div>

      {/* Decorative background element */}
      <div className="absolute -right-20 top-40 w-96 h-96 bg-coffee-100 rounded-full blur-3xl opacity-30 -z-10" />
    </section>
  );
}
