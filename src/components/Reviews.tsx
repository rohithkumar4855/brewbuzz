"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { FloatingParticles } from "./Decorations";

const reviews = [
  {
    name: "Rajesh Kumar",
    role: "Regular Customer",
    text: "The banana leaf meal here is simply authentic. It reminds me of home-cooked food. The service is exceptional!",
    rating: 5
  },
  {
    name: "Sneha Reddy",
    role: "Food Blogger",
    text: "Brew Buzz has the perfect vibe for a weekend brunch. Their filter coffee is easily the best in Nellore.",
    rating: 5
  },
  {
    name: "Vikram Singh",
    role: "Traveler",
    text: "Stopped here while traveling on NH16. Pleasantly surprised by the cleanliness and the quality of the Biryani.",
    rating: 4
  },
  {
    name: "Ananya Rao",
    role: "Local Resident",
    text: "My family loves coming here for dinner. The tandoori chicken is perfectly spiced and very tender.",
    rating: 5
  },
  {
    name: "Arjun Dev",
    role: "Coffee Enthusiast",
    text: "The cafe section is so modern and clean. Great place to catch up with friends over a cold brew.",
    rating: 5
  }
];

export default function Reviews() {
  return (
    <section id="reviews" className="py-32 bg-white overflow-hidden relative z-10">
      <FloatingParticles />
      <div className="max-w-7xl mx-auto px-6 mb-20 text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-4 tracking-tight">What Our Guests Say</h2>
        <p className="text-coffee-600 max-w-xl mx-auto">Rated 4.8/5 on Google Reviews based on 1000+ guest experiences.</p>
      </div>

      <div className="flex relative z-10">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
          className="flex gap-8 whitespace-nowrap"
        >
          {[...reviews, ...reviews].map((review, i) => (
            <div 
              key={i}
              className="w-[300px] md:w-[400px] shrink-0 bg-coffee-50/50 backdrop-blur-sm p-8 md:p-10 rounded-[2.5rem] md:rounded-[3rem] border border-coffee-100 relative group"
            >
              <div className="absolute top-8 right-8 text-coffee-200 group-hover:text-coffee-400 transition-colors">
                <Quote size={40} />
              </div>
              <div className="flex gap-1 mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <Star key={i} size={16} className="fill-coffee-500 text-coffee-500" />
                ))}
              </div>
              <p className="text-coffee-900 text-lg whitespace-normal leading-relaxed mb-8 italic font-medium">
                "{review.text}"
              </p>
              <div>
                <h4 className="font-bold text-coffee-950">{review.name}</h4>
                <span className="text-sm text-coffee-500">{review.role}</span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
