import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Safety from "./components/Safety";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[var(--bg-app)]">
      <Navbar />
      <Hero />
      <Services />
      <Safety />
      <Pricing />
      <Testimonials />
      <Footer />
    </main>
  );
}
