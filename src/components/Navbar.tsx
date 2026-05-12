"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "About", href: "#about" },
  { name: "Special Meals", href: "#special-meals" },
  { name: "Gallery", href: "#gallery" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6",
        isScrolled
          ? "bg-white/80 backdrop-blur-xl shadow-lg py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center gap-3 group">
          
          {/* Logo Image Wrapper - Added rounding, overflow hiding, and a subtle ring to frame the black background */}
          <div className={cn(
            "relative w-12 h-12 md:w-14 md:h-14 transition-all duration-500 group-hover:scale-110 overflow-hidden  ",
            isScrolled ? "shadow-coffee-900/10" : "shadow-black/40"
          )}>
            <Image
              src="/images/logo1.png"
              alt="Brew Buzz Logo"
              fill
              priority
              className="object-cover" 
            />
          </div>

          {/* Brand Text */}
          <div className="flex flex-col leading-none">
            <span
              className={cn(
                "text-2xl md:text-3xl font-serif font-bold tracking-tight transition-colors duration-300",
                isScrolled ? "text-coffee-950" : "text-white"
              )}
            >
              Brew <span className="text-coffee-500">Buzz</span>
            </span>

           
          </div>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all duration-300 relative group",
                isScrolled
                  ? "text-coffee-950 hover:text-coffee-600"
                  : "text-white/90 hover:text-coffee-300"
              )}
            >
              {link.name}

              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-coffee-500 transition-all duration-300 group-hover:w-full" />
            </Link>
          ))}

          {/* CTA Button */}
          <button className="bg-coffee-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-coffee-800 transition-all duration-300 shadow-lg hover:shadow-coffee-900/20 hover:scale-105 active:scale-95">
            Book Table
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 rounded-lg transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X
              className={cn(
                "w-7 h-7 transition-colors",
                isScrolled ? "text-coffee-900" : "text-white"
              )}
            />
          ) : (
            <Menu
              className={cn(
                "w-7 h-7 transition-colors",
                isScrolled ? "text-coffee-900" : "text-white"
              )}
            />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -25 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -25 }}
            transition={{ duration: 0.3 }}
            className="absolute top-full left-0 right-0 bg-white/95 backdrop-blur-xl shadow-2xl border-t border-coffee-100 p-8 flex flex-col gap-6 md:hidden rounded-b-[2rem]"
          >
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-coffee-900 text-xl font-serif font-bold hover:text-coffee-600 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}

            <button className="bg-coffee-900 text-white w-full py-4 rounded-2xl font-bold mt-4 shadow-xl hover:bg-coffee-800 transition-all duration-300 active:scale-95">
              Book Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}