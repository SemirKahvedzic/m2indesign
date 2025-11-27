import { useState, useEffect } from "react";

const Hero = () => {
  const [displayedText, setDisplayedText] = useState("");
  const [showCursor, setShowCursor] = useState(true);
  const [showSubtitle, setShowSubtitle] = useState(false);
  const fullText = "INTERIOR ARCHITECT & DESIGN";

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
    <section id="home" className="min-h-screen flex items-center justify-center section-padding">
      <div className="container-custom text-center">
        <h1 className="text-6xl md:text-8xl font-light tracking-tight mb-6 min-h-[1.2em]">
          {displayedText}
          {showCursor && (
            <span className="inline-block w-1 h-[0.9em] bg-foreground ml-2 animate-pulse" />
          )}
        </h1>
        <p className={`text-xl md:text-2xl text-muted-foreground font-light tracking-wide transition-opacity duration-700 ${showSubtitle ? 'opacity-100' : 'opacity-0'}`}>
          Creating beautiful and functional spaces
        </p>
      </div>
    </section>
  );
};

export default Hero;
