import { useEffect, useRef, useState } from "react";

interface DimensionLineProps {
  orientation?: "horizontal" | "vertical";
  position?: "top" | "bottom" | "left" | "right";
  length?: string;
  label?: string;
  delay?: number;
}

const DimensionLine = ({ 
  orientation = "horizontal", 
  position = "top",
  length = "200px",
  label,
  delay = 0
}: DimensionLineProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setTimeout(() => {
              setIsVisible(true);
            }, delay);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (lineRef.current) {
      observer.observe(lineRef.current);
    }

    return () => {
      if (lineRef.current) {
        observer.unobserve(lineRef.current);
      }
    };
  }, [delay]);

  const getPositionClasses = () => {
    const positions = {
      top: "top-0",
      bottom: "bottom-0",
      left: "left-0",
      right: "right-0"
    };
    return positions[position];
  };

  const getOrientationStyles = () => {
    if (orientation === "horizontal") {
      return {
        width: isVisible ? length : "0",
        height: "1px",
      };
    } else {
      return {
        width: "1px",
        height: isVisible ? length : "0",
      };
    }
  };

  return (
    <div
      ref={lineRef}
      className={`absolute ${getPositionClasses()} pointer-events-none`}
    >
      <div className="relative">
        {/* Main Line */}
        <div
          className="bg-foreground/30 transition-all duration-1000 ease-out"
          style={getOrientationStyles()}
        />
        
        {/* End Caps */}
        <div
          className={`absolute bg-foreground/30 transition-opacity duration-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          } ${
            orientation === "horizontal"
              ? "w-px h-3 -top-1"
              : "h-px w-3 -left-1"
          }`}
          style={{
            transitionDelay: "1000ms",
            [orientation === "horizontal" ? "left" : "top"]: "0"
          }}
        />
        <div
          className={`absolute bg-foreground/30 transition-opacity duration-500 ${
            isVisible ? "opacity-100" : "opacity-0"
          } ${
            orientation === "horizontal"
              ? "w-px h-3 -top-1"
              : "h-px w-3 -left-1"
          }`}
          style={{
            transitionDelay: "1000ms",
            [orientation === "horizontal" ? "right" : "bottom"]: "0"
          }}
        />

        {/* Label */}
        {label && (
          <div
            className={`absolute text-[10px] tracking-wider text-foreground/40 font-light transition-opacity duration-500 ${
              isVisible ? "opacity-100" : "opacity-0"
            } ${
              orientation === "horizontal"
                ? "-top-5 left-1/2 -translate-x-1/2"
                : "-left-8 top-1/2 -translate-y-1/2 -rotate-90"
            }`}
            style={{ transitionDelay: "1200ms" }}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
};

export default DimensionLine;
