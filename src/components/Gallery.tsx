"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const images = [
  { src: "/images/banana-leaf.png" }, // Banana leaf meal
  { src: "/images/coffee-assets.png" }, // Coffee
  { src: "/images/meal-items.png" }, // Meal items
  { src: "/images/wood-texture.png" }, // Wood texture
  { src: "/images/rice.png" }, // Rice
  { src: "/images/dal.png" }, // Dal
  { src: "/images/foam.png" }, // Foam
  { src: "/images/papad-pickle.png" }, // Papad/Pickle
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-coffee-50 relative z-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-4 tracking-tight">Glimpses of Brew Buzz</h2>
          <p className="text-coffee-600 max-w-xl">Captured moments of taste, ambience, and joy from our restaurant in Kovur.</p>
        </div>

        <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative overflow-hidden rounded-3xl bg-coffee-200 group break-inside-avoid"
            >
              <Image
                src={img.src}
                alt="Gallery Image"
                width={500}
                height={500}
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-coffee-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px] cursor-pointer">
                <span className="text-white font-medium tracking-widest uppercase text-xs border-b border-white pb-1">View</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
