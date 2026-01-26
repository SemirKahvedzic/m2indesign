import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>("home");
  const location = useLocation();
  const navigate = useNavigate();
  
  // Check if we're on the home page
  const isHomePage = location.pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Only track active section on home page
      if (!isHomePage) {
        setActiveSection(null);
        return;
      }

      // Determine active section based on scroll position
      const sections = ["home", "about", "projects", "contact"];
      const scrollPosition = window.scrollY + 200; // Check from top of viewport with offset

      // Start from the end and find the first section we've scrolled past
      let currentSection = "home";
      for (const sectionId of sections) {
        const section = document.getElementById(sectionId);
        if (section) {
          const sectionTop = section.offsetTop - 150; // Account for fixed nav
          if (scrollPosition >= sectionTop) {
            currentSection = sectionId;
          }
        }
      }
      setActiveSection(currentSection);
    };
    handleScroll(); // Call once on mount
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isHomePage]);
  const handleNavClick = (id: string) => {
    setIsMobileMenuOpen(false);
    
    if (!isHomePage) {
      // Navigate to homepage with hash, Index.tsx handles the scroll
      if (id === "home") {
        navigate("/");
      } else {
        navigate(`/#${id}`);
      }
    } else {
      // On homepage, just scroll to section
      const element = document.getElementById(id);
      if (element) {
        if (id === "home") {
          window.history.pushState(null, "", "/");
        } else {
          window.history.pushState(null, "", `#${id}`);
        }
        element.scrollIntoView({
          behavior: "smooth"
        });
      }
    }
  };
  const menuItems = [{
    id: "home",
    label: "Home"
  }, {
    id: "about",
    label: "About"
  }, {
    id: "projects",
    label: "Projects"
  }, {
    id: "contact",
    label: "Contact"
  }];
  return <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? "bg-background/98 backdrop-blur-md shadow-lg border-b border-border/50" : "bg-gradient-to-b from-background/80 to-transparent backdrop-blur-sm"}`}>
        <div className="container-custom md:px-12 lg:px-24 px-4">
          <div className="flex items-center justify-between h-16 md:h-24">
            <button onClick={() => {
              if (!isHomePage) {
                navigate("/");
                window.scrollTo({ top: 0, behavior: "smooth" });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }} className="relative text-lg md:text-2xl font-light tracking-[0.2em] hover:opacity-70 transition-all duration-300 group">
              <span className="relative z-10">m²indesign</span>
              <span className="absolute inset-x-0 -bottom-1 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex gap-10">
              {menuItems.map(item => <button key={item.id} onClick={() => handleNavClick(item.id)} className={`relative text-sm font-light tracking-widest uppercase transition-colors duration-300 group ${activeSection === item.id ? "text-primary" : "hover:text-primary"}`}>
                  {item.label}
                  <span className={`absolute inset-x-0 -bottom-1 h-px bg-primary transition-transform duration-300 origin-left ${activeSection === item.id ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} />
                </button>)}
            </div>

            {/* Mobile Hamburger Button */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden p-2 hover:bg-accent rounded-sm transition-colors" aria-label="Toggle menu">
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && <div className="fixed inset-0 bg-background/95 backdrop-blur-md z-40 md:hidden" onClick={() => setIsMobileMenuOpen(false)}>
          <div className="flex flex-col items-center justify-center min-h-screen gap-8 px-6">
            {menuItems.map(item => <button key={item.id} onClick={() => handleNavClick(item.id)} className={`relative text-3xl font-light tracking-widest uppercase transition-colors duration-300 ${activeSection === item.id ? "text-primary" : "hover:text-primary"}`}>
                {item.label}
                {activeSection === item.id && (
                  <span className="absolute inset-x-0 -bottom-2 h-0.5 bg-primary" />
                )}
              </button>)}
          </div>
        </div>}
    </>;
};
export default Navigation;