import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Services from "@/components/Services";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import Pricing from "@/components/Pricing";
import Careers from "@/components/Careers";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import KolamDivider from "@/components/KolamDivider";

export default function Home() {
  return (
    <main className="bg-ink min-h-screen">
      <Navbar />
      <Hero />
      <KolamDivider />
      <About />
      <Services />
      <KolamDivider />
      <WhyChooseUs />
      <Testimonials />
      <KolamDivider />
      <Pricing />
      <Careers />
      <Contact />
      <Footer />
    </main>
  );
}
