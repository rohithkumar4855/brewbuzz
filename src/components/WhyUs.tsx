"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Heart, Star, Users, MapPin } from "lucide-react";
import { LeafDecoration } from "./Decorations";

const features = [
  {
    title: "Unmatched Taste",
    desc: "Authentic recipes passed down through generations, made with fresh local ingredients.",
    icon: <Star className="w-6 h-6" />
  },
  {
    title: "Premium Ambience",
    desc: "A blend of modern cafe vibes and traditional comfort for a perfect dining experience.",
    icon: <Heart className="w-6 h-6" />
  },
  {
    title: "Family First",
    desc: "Spacious seating and a welcoming atmosphere designed for families and large groups.",
    icon: <Users className="w-6 h-6" />
  },
  {
    title: "Ideal Highway Stop",
    desc: "Located on NH16, Kovur, we are the perfect destination for travelers seeking quality food.",
    icon: <MapPin className="w-6 h-6" />
  }
];

export default function WhyUs() {
  return (
    <section id="about" className="py-24 bg-coffee-950 text-white overflow-hidden relative">
      <LeafDecoration className="absolute top-10 -right-20 w-96 h-96 text-white opacity-[0.03] rotate-12 pointer-events-none" />
      <LeafDecoration className="absolute -bottom-20 -left-20 w-80 h-80 text-white opacity-[0.03] -rotate-45 pointer-events-none" />

      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10 pointer-events-none grayscale">
        <Image 
          src="/images/wood-texture.png" 
          alt="Wood Texture Background" 
          fill 
          className="object-cover" 
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-coffee-400 font-bold tracking-widest uppercase text-sm mb-4 block">The Brew Buzz Story</span>
            <h2 className="text-4xl md:text-6xl font-serif font-bold mb-8 leading-tight">
              Crafting Memorable <br />
              <span className="text-coffee-500 italic">Vibes & Flavors</span>
            </h2>
            <p className="text-coffee-200/80 text-lg mb-10 leading-relaxed">
              At Brew Buzz, we believe that food is not just about sustenance; it's about the connection it creates. Located in the heart of Kovur, we bring together the best of traditional Indian cuisine and modern cafe culture.
            </p>
            <div className="grid grid-cols-2 sm:flex sm:gap-8 border-t border-white/10 pt-10 gap-y-8">
              <div className="text-center sm:text-left">
                <span className="text-3xl md:text-4xl font-serif font-bold block mb-1">15k+</span>
                <span className="text-coffee-400 text-xs md:text-sm uppercase tracking-wider">Happy Guests</span>
              </div>
              <div className="text-center sm:text-left border-l border-white/10 sm:border-none pl-4 sm:pl-0">
                <span className="text-3xl md:text-4xl font-serif font-bold block mb-1">50+</span>
                <span className="text-coffee-400 text-xs md:text-sm uppercase tracking-wider">Unique Dishes</span>
              </div>
              <div className="text-center sm:text-left col-span-2 sm:col-span-1 pt-4 sm:pt-0 border-t border-white/10 sm:border-none">
                <span className="text-3xl md:text-4xl font-serif font-bold block mb-1">4.8</span>
                <span className="text-coffee-400 text-xs md:text-sm uppercase tracking-wider">Average Rating</span>
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-xl p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors"
              >
                <div className="bg-coffee-500 w-12 h-12 rounded-xl flex items-center justify-center mb-6 shadow-lg">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold mb-3">{f.title}</h3>
                <p className="text-coffee-200/60 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
