import { Helmet } from "react-helmet-async";
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "m2indesign | Homepage";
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
        <title>m2indesign | Homepage</title>
        <meta 
          name="description" 
          content="Professional interior design in Sarajevo by Merima Ćišić. Residential apartments, restaurants, cafes, and commercial spaces. Expert space planning since 2021." 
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
        <meta property="og:image" content="https://m2indesign.com/og-image.jpg" />
        <meta property="og:site_name" content="m²indesign" />
        <meta property="og:locale" content="en_US" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content="https://m2indesign.com/" />
        <meta name="twitter:title" content="m²indesign | Interior Design Sarajevo" />
        <meta name="twitter:description" content="Professional interior design by Merima Ćišić. Residential, commercial, and hospitality projects in Bosnia." />
        <meta name="twitter:image" content="https://m2indesign.com/og-image.jpg" />
        
        {/* Additional SEO */}
        <meta name="robots" content="index, follow" />
        <meta name="geo.region" content="BA" />
        <meta name="geo.placename" content="Sarajevo" />

        {/* JSON-LD Structured Data - LocalBusiness */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ProfessionalService",
            "name": "m²indesign",
            "description": "Professional interior design services in Sarajevo, Bosnia and Herzegovina. Specializing in residential apartments, commercial hospitality spaces, restaurants, cafes, and Montessori playrooms.",
            "url": "https://m2indesign.com",
            "image": "https://m2indesign.com/og-image.jpg",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Sarajevo",
              "addressCountry": "BA"
            },
            "geo": {
              "@type": "GeoCoordinates",
              "latitude": "43.8563",
              "longitude": "18.4131"
            },
            "founder": {
              "@type": "Person",
              "name": "Merima Ćišić",
              "jobTitle": "Interior Designer",
              "url": "https://m2indesign.com",
              "sameAs": [
                "https://www.instagram.com/m2indesign/",
                "https://www.linkedin.com/in/cisicmerima/"
              ]
            },
            "sameAs": [
              "https://www.instagram.com/m2indesign/",
              "https://www.linkedin.com/in/cisicmerima/"
            ],
            "areaServed": {
              "@type": "Country",
              "name": "Bosnia and Herzegovina"
            },
            "serviceType": ["Interior Design", "Space Planning", "3D Visualization", "Residential Design", "Hospitality Design", "Restaurant Design", "Cafe Design"]
          })}
        </script>
      </Helmet>
      <div className="min-h-screen overflow-x-hidden">
        <Navigation />
        <Hero />
        <About />
        <Projects />
        <FAQ />
        <Contact />
        <Footer />
      </div>
    </>
  );
};

export default Index;
