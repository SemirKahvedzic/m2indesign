import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "m²indesign | Interior Design Sarajevo | Merima Ćišić";
  }, []);

  // Handle hash navigation on page load and browser back/forward
  useEffect(() => {
    const handleHashScroll = () => {
      const hash = window.location.hash.slice(1); // Remove the '#'
      if (hash) {
        // Small delay to ensure DOM is ready
        setTimeout(() => {
          const element = document.getElementById(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
            // Clear the hash after scrolling
            setTimeout(() => {
              window.history.replaceState(null, "", "/");
            }, 600);
          }
        }, 100);
      }
    };

    // Handle on initial load
    handleHashScroll();

    // Handle on hash change (browser back/forward)
    window.addEventListener("hashchange", handleHashScroll);
    
    return () => {
      window.removeEventListener("hashchange", handleHashScroll);
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>m²indesign | Interior Design & Architecture | Sarajevo, Bosnia</title>
        <meta 
          name="description" 
          content="Professional interior design services in Sarajevo, Bosnia by Merima Ćišić. Specializing in residential apartments, commercial hospitality spaces, restaurants, cafes, and Montessori playrooms. Expert space planning, modern design solutions, and timeless interiors." 
        />
        <meta 
          name="keywords" 
          content="interior design Sarajevo, interior designer Bosnia, residential interior design, commercial interior design, restaurant design, cafe design, apartment interior, space planning, Merima Ćišić, m2indesign, hospitality design, modern interiors, Montessori playroom design" 
        />
        <meta name="author" content="Merima Ćišić" />
        <link rel="canonical" href="https://m2indesign.com/" />
        
        {/* Open Graph */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://m2indesign.com/" />
        <meta property="og:title" content="m²indesign | Interior Design & Architecture | Sarajevo" />
        <meta property="og:description" content="Professional interior design services in Sarajevo, Bosnia. Residential apartments, commercial spaces, restaurants, and cafes. Creating beautiful, functional spaces." />
        <meta property="og:image" content="/og-image.jpg" />
        <meta property="og:site_name" content="m²indesign" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://m2indesign.com/" />
        <meta name="twitter:title" content="m²indesign | Interior Design Sarajevo" />
        <meta name="twitter:description" content="Professional interior design by Merima Ćišić. Residential, commercial, and hospitality projects in Bosnia." />
        <meta name="twitter:image" content="/og-image.jpg" />
        
        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="BA" />
        <meta name="geo.placename" content="Sarajevo" />
      </Helmet>
      <div className="min-h-screen overflow-x-hidden">
        <Navigation />
        <Hero />
        <About />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default Index;
