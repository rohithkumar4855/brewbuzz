"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Coffee } from "lucide-react";
import Link from "next/link";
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
        "fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out px-6 py-4",
        isScrolled ? "bg-white/80 backdrop-blur-lg shadow-md py-3" : "bg-transparent"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-coffee-900 p-2 rounded-lg transition-transform group-hover:rotate-12">
            <Coffee className="text-white w-6 h-6" />
          </div>
          <span className={cn(
            "text-2xl font-serif font-bold tracking-tight transition-colors",
            isScrolled ? "text-coffee-900" : "text-white"
          )}>
            Brew Buzz
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-all hover:text-coffee-500 relative group",
                isScrolled ? "text-coffee-950" : "text-white/90"
              )}
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-coffee-500 transition-all group-hover:w-full" />
            </Link>
          ))}
          <button className="bg-coffee-900 text-white px-6 py-2.5 rounded-full font-medium hover:bg-coffee-800 transition-all shadow-lg hover:shadow-coffee-900/20 active:scale-95">
            Book Table
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className={isScrolled ? "text-coffee-900" : "text-white"} />
          ) : (
            <Menu className={isScrolled ? "text-coffee-900" : "text-white"} />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white shadow-2xl border-t border-coffee-100 p-8 flex flex-col gap-6 md:hidden rounded-b-[2rem]"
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
            <button className="bg-coffee-900 text-white w-full py-4 rounded-2xl font-bold mt-4 shadow-xl active:scale-95 transition-transform">
              Book Table
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
