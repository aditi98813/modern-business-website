import { useEffect } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import DigitalCapabilities from "../components/DigitalCapabilities";
import AboutCompany from "../components/AboutCompany";
import FeatureHighlights from "../components/FeatureHighlights";
import WhyPartner from "../components/WhyPartner";
import Difference from "../components/Difference";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

function Home() {
  useEffect(() => {
    const goToContact = () => {
      if (window.location.hash === "#contact") {
        document.getElementById("contact")?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    };

    goToContact();

    window.addEventListener("hashchange", goToContact);

    return () => {
      window.removeEventListener("hashchange", goToContact);
    };
  }, []);

  return (
    <>
      <Navbar />
      <Hero />
      <DigitalCapabilities />
      <AboutCompany />
      <FeatureHighlights />
      <WhyPartner />
      <Difference />
      <Contact />
      <Footer />
    </>
  );
}

export default Home;