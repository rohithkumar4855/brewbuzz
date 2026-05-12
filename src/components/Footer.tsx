import { Coffee } from "lucide-react";
import Link from "next/link";

const FacebookIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const InstagramIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const TwitterIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
);

export default function Footer() {
  return (
    <footer className="bg-coffee-950 text-white py-20 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="bg-coffee-500 p-2 rounded-lg">
                <Coffee className="text-white w-6 h-6" />
              </div>
              <span className="text-2xl font-serif font-bold">Brew Buzz</span>
            </div>
            <p className="text-coffee-300 text-sm leading-relaxed mb-6">
              "Serving Taste, Not Just Meal" — Kovur's most premium dining destination for authentic Indian flavors and modern cafe experience.
            </p>
            <div className="flex gap-4">
              <FacebookIcon />
              <InstagramIcon />
              <TwitterIcon />
            </div>
          </div>


          <div>
            <h4 className="font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 text-coffee-300 text-sm">
              <li><Link href="#home" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="#menu" className="hover:text-white transition-colors">Menu</Link></li>
              <li><Link href="#about" className="hover:text-white transition-colors">About Us</Link></li>
              <li><Link href="#special-meals" className="hover:text-white transition-colors">Special Meals</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Menu Highlights</h4>
            <ul className="space-y-4 text-coffee-300 text-sm">
              <li>South Indian Meals</li>
              <li>Nellore Biryani</li>
              <li>Filter Coffee</li>
              <li>Tandoori Specialties</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 text-lg">Newsletter</h4>
            <p className="text-coffee-300 text-sm mb-6">Subscribe to get special offers and menu updates.</p>
            <div className="flex bg-white/5 border border-white/10 rounded-full p-1 pl-4">
              <input 
                type="email" 
                placeholder="Your email" 
                className="bg-transparent border-none outline-none text-sm w-full py-2"
              />
              <button className="bg-coffee-500 text-white px-6 py-2 rounded-full text-sm font-bold hover:bg-coffee-600 transition-all">
                Join
              </button>
            </div>
          </div>
        </div>

        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-coffee-500 text-xs uppercase tracking-widest">
          <p>© 2026 Brew Buzz Kovur. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-white cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
