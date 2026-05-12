import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Categories from "@/components/Categories";
import MealAssembly from "@/components/MealAssembly";
import SignatureDishes from "@/components/SignatureDishes";
import WhyUs from "@/components/WhyUs";
import Reviews from "@/components/Reviews";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <Categories />
      <SignatureDishes />
      <MealAssembly />

      <WhyUs />
      <Reviews />
      <Gallery />
      <Contact />
      <Footer />
    </main>
  );
}
