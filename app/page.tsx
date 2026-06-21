import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Stats from "@/components/sections/Stats";
import Programs from "@/components/sections/Programs";
import Coaches from "@/components/sections/Coaches";
import Results from "@/components/sections/Results";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/layout/Footer";
import Pricing from "@/components/sections/Pricing";

export default function Home() {
  return (
    <main>
  <Navbar />
  <Hero />
  <Stats />
  <Programs />
  <Coaches />
  <Results />
  <Pricing/>
  <CTA />
  <Footer />
  </main>
  );
}