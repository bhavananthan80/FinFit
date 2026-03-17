import Navbar from "../components/sections/Navbar.jsx";
import Hero from "../components/sections/Hero.jsx";
import HowItWorks from "../components/sections/HowItWorks.jsx";
import Features from "../components/sections/Features.jsx";
import WhyFinFit from "../components/sections/WhyFinFit.jsx";
import Footer from "../components/sections/Footer.jsx";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-hero-radial">
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <Features />
        <WhyFinFit />
      </main>
      <Footer />
    </div>
  );
}

