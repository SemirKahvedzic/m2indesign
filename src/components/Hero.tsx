import { useState, useEffect } from "react";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const fullText = "INTERIOR DESIGN SARAJEVO";

  useEffect(() => {
    let currentIndex = 0;
    const typingInterval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayedText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setShowCursor(false);
        setShowSubtitle(true);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center section-padding overflow-hidden" aria-label="Hero section">
      {/* Video Background */}
      <div className={`absolute inset-0 w-full h-full overflow-hidden transition-opacity duration-1000 ${videoLoaded ? 'opacity-100' : 'opacity-0'}`}>
        <video
          autoPlay
          loop
          muted
          playsInline
          onLoadedData={() => setVideoLoaded(true)}
          className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto -translate-x-1/2 -translate-y-1/2 object-cover"
          aria-hidden="true"
        >
          <source src="/hero-video.mp4" type="video/mp4" />
        </video>
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-background/70" />
      </div>

      {/* Architectural Grid Background */}
      <div className="absolute inset-0 opacity-[0.08] pointer-events-none z-10" aria-hidden="true">
        {/* Main Grid */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground) / 0.1) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground) / 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px'
          }}
        />
        
        {/* Fine Grid Overlay */}
        <div 
          className="absolute inset-0" 
          style={{
            backgroundImage: `
              linear-gradient(to right, hsl(var(--foreground) / 0.05) 1px, transparent 1px),
              linear-gradient(to bottom, hsl(var(--foreground) / 0.05) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />

        {/* Measurement Marks - Top */}
        <div className="absolute top-0 left-0 right-0 h-8 flex justify-between items-end px-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={`top-${i}`} className="flex flex-col items-center">
              <div className="w-px h-3 bg-foreground/20" />
              {i % 3 === 0 && <div className="w-px h-5 bg-foreground/30 -mt-3" />}
            </div>
          ))}
        </div>

        {/* Measurement Marks - Left */}
        <div className="absolute left-0 top-0 bottom-0 w-8 flex flex-col justify-between items-end py-8">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={`left-${i}`} className="flex items-center">
              {i % 2 === 0 && <div className="h-px w-5 bg-foreground/30 mr-1" />}
              <div className="h-px w-3 bg-foreground/20" />
            </div>
          ))}
        </div>

        {/* Corner Reference Marks */}
        <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-foreground/20" />
        <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-foreground/20" />
        <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-foreground/20" />
        <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-foreground/20" />
      </div>

      <div className="container-custom text-center px-4 relative z-20">
        <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-light tracking-tight mb-6 min-h-[1.2em] break-words">
          {displayedText}
          {showCursor && (
            <span className="inline-block w-1 h-[0.9em] bg-foreground ml-2 animate-pulse" aria-hidden="true" />
          )}
        </h1>
        <p className={`text-lg sm:text-xl md:text-2xl text-muted-foreground font-light tracking-wide transition-opacity duration-700 ${showSubtitle ? 'opacity-100' : 'opacity-0'}`}>
          Professional Interior Design & Architecture in Sarajevo, Bosnia
        </p>
        {/* SEO-friendly hidden text for search engines */}
        <span className="sr-only">
          m²indesign offers professional interior design services in Sarajevo, Bosnia and Herzegovina. 
          Specializing in residential apartments, commercial hospitality spaces, restaurants, cafes, 
          and Montessori playrooms. Expert space planning and modern design solutions by interior designer Merima Ćišić.
        </span>
      </div>
    </section>
  );
};

export default Hero;
