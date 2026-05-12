"use client";

import Image from "next/image";

export default function CoffeeExperience() {
  return (
    <section className="relative min-h-screen bg-coffee-50 overflow-hidden py-24 flex items-center">
      <div className="container mx-auto px-20 flex flex-col md:flex-row items-center justify-between gap-1 lg:gap-20 z-10">

        {/* Coffee Visual Container - Now on the Left */}
        <div className="relative w-full max-w-[800px] flex-1 flex items-center justify-center">
          <div className="relative z-20">
            <Image
              src="/images/coffee-1.jpg"
              alt="Freshly Brewed Coffee"
              width={400}
              height={400}
              className="object-cover rounded-3xl drop-shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
              priority
            />
          </div>

          {/* Subtle atmospheric glow behind the image */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-coffee-500/15 blur-[80px] rounded-full z-10" />
        </div>

        {/* Expanded Text Content - Now on the Right */}
        <div className="text-center md:text-left max-w-2xl flex-1">
          <span className="text-coffee-500 font-bold tracking-widest uppercase text-xs md:text-sm mb-4 block">
            The Perfect Brew
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-bold text-coffee-950 mb-6 md:mb-8">
            Experience the <span className="text-coffee-600 italic">Aroma</span>
          </h2>

          <div className="text-coffee-700 text-base md:text-lg leading-relaxed space-y-4 md:space-y-6">
            <p>
              From ethically sourced beans cultivated in high-altitude volcanic soils to the final artisanal pour, discover the rich flavors and comforting warmth of our signature coffee blends.
            </p>
            <p className="hidden md:block">
              Our master roasters carefully monitor every batch to bring out the unique flavor profile of each origin.
            </p>
            <p>
              Take a moment to pause, breathe in the rich, earthy aroma, and let the first sip awaken your senses.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}