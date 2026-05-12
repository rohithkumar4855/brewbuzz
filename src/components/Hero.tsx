"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { CoffeeSteam, FloatingParticles, LeafDecoration } from "./Decorations";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-coffee-950 overflow-hidden flex items-center justify-center pt-28 lg:pt-0">
      <FloatingParticles/>

      {/* Background Texture */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <Image
          src="/images/wood-texture.png"
          alt="Wood Texture"
          fill
          sizes="100vw"
          priority
          className="object-cover"
        />
      </div>
{/* 
      <div className="absolute top-20 right-20 text-coffee-300/20 w-40 h-40 hidden lg:block">
        <CoffeeSteam className="w-full h-full" />
      </div>
      <div className="absolute bottom-20 left-20 text-coffee-300/20 w-40 h-40 hidden lg:block rotate-180">
        <CoffeeSteam className="w-full h-full" />
      </div> */}

      {/* Decorative Leaves */}
      <LeafDecoration className="absolute top-10 left-10 w-32 h-32 text-coffee-400 opacity-20 rotate-45 hidden lg:block" />
      <LeafDecoration className="absolute bottom-10 right-10 w-48 h-48 text-coffee-300 opacity-10 -rotate-12 hidden lg:block" />

      {/* Main Content Wrapper */}
      <div className="max-w-7xl w-full mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Text Section */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex flex-col justify-center text-center lg:text-left"
        >
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}       
            transition={{ delay: 0.2 }}
            className="text-coffee-300 font-medium tracking-[0.3em] uppercase text-xs md:text-sm mb-4 block"
          >
            Premium Dining in Kovur
          </motion.span>
          
          <motion.h1
            className="text-5xl md:text-6xl lg:text-8xl font-serif text-white font-bold leading-tight"
          >
            Brew <span className="text-coffee-400">Buzz</span>
          </motion.h1>
          
          <motion.p
            className="text-coffee-100/80 text-lg md:text-xl mt-6 max-w-xl mx-auto lg:mx-0 font-light leading-relaxed"
          >
            "Where Food Meets Vibe" — Experience the perfect blend of traditional South Indian flavors and modern cafe culture.
          </motion.p>
          
          <motion.div
            className="flex flex-col sm:flex-row gap-4 mt-10 justify-center lg:justify-start"
          >
            <button className="bg-coffee-500 hover:bg-coffee-600 text-white px-10 py-4 rounded-full font-bold text-lg transition-all shadow-2xl hover:scale-105 active:scale-95 w-full sm:w-auto">
              Explore Menu
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 px-10 py-4 rounded-full font-bold text-lg transition-all hover:scale-105 active:scale-95 w-full sm:w-auto">
              Book Table
            </button>
          </motion.div>
        </motion.div>

        {/* Image Section */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="relative block pb-16 lg:pb-0"
        >
          <div className="relative w-full aspect-square max-w-[300px] md:max-w-[500px] mx-auto group">
            {/* Decorative Glow */}
            <div className="absolute inset-0 bg-coffee-500/20 blur-[60px] md:blur-[100px] rounded-full group-hover:bg-coffee-500/30 transition-colors duration-700" />

            <Image
              src="/images/paneer.jpg"
              alt="Signature Roti and Paneer Platter"
              fill
              priority
              className="object-contain drop-shadow-[0_20px_30px_rgba(0,0,0,0.4)] md:drop-shadow-[0_50px_60px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-700"
            />
          </div>
        </motion.div>
      </div>

    </section>
  );
}