"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Mail } from "lucide-react";

const InstagramIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-serif font-bold text-coffee-950 mb-8"
            >
              Get In Touch
            </motion.h2>
            
            <div className="space-y-8">
              <div className="flex gap-6 items-start">
                <div className="bg-coffee-100 p-4 rounded-2xl text-coffee-900">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 mb-1">Our Location</h4>
                  <p className="text-coffee-600">NH16, Kovur, Nellore, <br />Andhra Pradesh 524137</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-coffee-100 p-4 rounded-2xl text-coffee-900">
                  <Clock size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 mb-1">Opening Hours</h4>
                  <p className="text-coffee-600">Mon - Sun: 7:00 AM - 11:00 PM</p>
                </div>
              </div>

              <div className="flex gap-6 items-start">
                <div className="bg-coffee-100 p-4 rounded-2xl text-coffee-900">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-coffee-900 mb-1">Phone</h4>
                  <p className="text-coffee-600">+91 98765 43210</p>
                </div>
              </div>

              <div className="pt-6 flex gap-4">
                <a href="#" className="bg-coffee-900 text-white p-4 rounded-full hover:bg-coffee-800 transition-all hover:scale-110">
                  <InstagramIcon />
                </a>
                <a href="#" className="bg-coffee-900 text-white p-4 rounded-full hover:bg-coffee-800 transition-all hover:scale-110">
                  <Mail size={24} />
                </a>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="h-[500px] bg-coffee-100 rounded-[3rem] overflow-hidden shadow-2xl relative"
          >
             {/* Map Placeholder */}
             <div className="absolute inset-0 bg-coffee-200 flex flex-col items-center justify-center text-coffee-500 p-10 text-center">
                <MapPin size={48} className="mb-4 opacity-20" />
                <p className="text-lg font-serif">Google Maps Integration</p>
                <p className="text-sm">NH16, Kovur, Nellore</p>
                <div className="mt-6 bg-coffee-900 text-white px-6 py-3 rounded-full text-sm font-bold">Open in Maps</div>
             </div>
             {/* In a real scenario, use an iframe here */}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
