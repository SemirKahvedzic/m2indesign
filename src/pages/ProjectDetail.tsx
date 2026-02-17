import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { projects } from "@/data/projects";
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { useState, useEffect, useMemo } from "react";

const ProjectDetail = () => {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Get sorted projects for navigation (same order as gallery)
  const sortedProjects = useMemo(() => 
    [...projects].sort((a, b) => a.title.localeCompare(b.title)), 
    []
  );
  
  const currentIndex = sortedProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? sortedProjects[currentIndex - 1] : null;
  const nextProject = currentIndex < sortedProjects.length - 1 ? sortedProjects[currentIndex + 1] : null;

  const siteUrl = "https://m2indesign.com";
  const pageUrl = `${siteUrl}/project/${slug}`;
  const pageTitle = project ? `${project.title} | ${project.category} Interior Design | m²indesign` : "Project | m²indesign";
  const fullDescription = project?.description || "Interior design project by Merima Ćišić";
  const pageDescription = fullDescription.length > 155 
    ? fullDescription.substring(0, 152) + "..." 
    : fullDescription;
  const ogImage = project?.image || "";

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-light mb-4">Project not found</h1>
          <Link to="/" className="text-primary hover:text-muted-foreground transition-colors">
            Return to Home
          </Link>
        </div>
      </div>
    );
  }

  const images = project.images || [project.image];
  const imageAlts = project.imageAlts || [];

  const getImageAlt = (index: number) => {
    if (imageAlts[index]) {
      return imageAlts[index];
    }
    return `${project.title} - ${project.category} interior design project view ${index + 1} by Merima Ćišić in Sarajevo`;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };

  const toggleFullscreen = () => {
    setIsFullscreen(!isFullscreen);
  };

  // Scroll to top on page load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  // Handle keyboard navigation in fullscreen
  useEffect(() => {
    if (!isFullscreen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsFullscreen(false);
      } else if (e.key === "ArrowRight") {
        nextImage();
      } else if (e.key === "ArrowLeft") {
        prevImage();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  return (
    <>
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <link rel="canonical" href={pageUrl} />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="article" />
        <meta property="og:url" content={pageUrl} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
        <meta property="og:image" content={ogImage} />
        <meta property="og:site_name" content="m²indesign" />
        
        {/* Twitter */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:url" content={pageUrl} />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={pageDescription} />
        <meta name="twitter:image" content={ogImage} />
        
        {/* Additional SEO */}
        <meta name="author" content="Merima Ćišić" />
        <meta name="keywords" content={`interior design, ${project.category.toLowerCase()} design, ${project.title}, interior architecture, Sarajevo, Bosnia, space planning, modern interiors`} />

        {/* JSON-LD BreadcrumbList */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
              {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://m2indesign.com/"
              },
              {
                "@type": "ListItem",
                "position": 2,
                "name": "Projects",
                "item": "https://m2indesign.com/#projects"
              },
              {
                "@type": "ListItem",
                "position": 3,
                "name": project.title,
                "item": pageUrl
              }
            ]
          })}
        </script>
      </Helmet>
      <div className="min-h-screen bg-background">
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm shadow-sm">
        <div className="container-custom px-6 md:px-12 lg:px-24">
          <div className="flex items-center justify-between h-20">
            <Link
              to="/"
              className="relative text-lg md:text-2xl font-light tracking-[0.2em] hover:opacity-70 transition-all duration-300 group"
            >
              <span className="relative z-10">m²indesign</span>
              <span className="absolute inset-x-0 -bottom-1 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </Link>
            <Link
              to="/#projects"
              className="flex items-center gap-2 text-sm tracking-wide hover:text-muted-foreground transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Projects
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="pt-32 pb-20 section-padding">
        <article className="container-custom">
          {/* Project Header */}
          <header className="mb-12">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-sm tracking-wide text-muted-foreground">
                {project.category}
              </span>
              {project.featured && (
                <span className="px-3 py-1 text-xs tracking-wide bg-primary text-primary-foreground rounded-sm">
                  Featured
                </span>
              )}
            </div>
            <h1 className="text-5xl md:text-6xl font-light mb-6">{project.title}</h1>
            <p className="text-xl text-muted-foreground max-w-3xl leading-relaxed">
              {project.description}
            </p>
          </header>

          {/* Image Gallery */}
          <section className="space-y-8" aria-label="Project image gallery">
            {/* Main Image with Navigation */}
            {images.length > 1 ? (
              <div className="relative group">
                <figure className="relative aspect-[16/10] overflow-hidden rounded-sm bg-muted">
                  <img
                    src={images[currentImageIndex]}
                    alt={getImageAlt(currentImageIndex)}
                    width={1600}
                    height={1000}
                    loading="lazy"
                    className="w-full h-full object-cover cursor-pointer"
                    onClick={toggleFullscreen}
                  />
                  
                  {/* Fullscreen Button */}
                  <button
                    onClick={toggleFullscreen}
                    className="absolute top-4 right-4 bg-background/90 hover:bg-background p-2.5 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                    aria-label="View fullscreen"
                  >
                    <Maximize2 className="w-5 h-5" />
                  </button>
                </figure>

                {/* Navigation Arrows */}
                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-6 h-6" />
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background p-3 rounded-full transition-all opacity-0 group-hover:opacity-100"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-6 h-6" />
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute bottom-4 right-4 bg-background/90 px-4 py-2 rounded-sm text-sm">
                  {currentImageIndex + 1} / {images.length}
                </div>
              </div>
            ) : (
              <figure className="relative group aspect-[16/10] overflow-hidden rounded-sm bg-muted">
                <img
                  src={project.image}
                  alt={getImageAlt(0)}
                  width={1600}
                  height={1000}
                  loading="lazy"
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={toggleFullscreen}
                />
                
                {/* Fullscreen Button */}
                <button
                  onClick={toggleFullscreen}
                  className="absolute top-4 right-4 bg-background/90 hover:bg-background p-2.5 rounded-full transition-all opacity-0 group-hover:opacity-100 z-10"
                  aria-label="View fullscreen"
                >
                  <Maximize2 className="w-5 h-5" />
                </button>
              </figure>
            )}

            {/* Thumbnail Navigation */}
            {images.length > 1 && (
              <nav className="grid grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4" aria-label="Image thumbnails">
                {images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentImageIndex(index)}
                    className={`aspect-square overflow-hidden rounded-sm transition-all ${
                      currentImageIndex === index
                        ? "ring-2 ring-primary opacity-100"
                        : "opacity-60 hover:opacity-100"
                    }`}
                    aria-label={`View image ${index + 1} of ${images.length}`}
                    aria-current={currentImageIndex === index ? "true" : "false"}
                  >
                    <img
                      src={img}
                      alt={`${project.title} thumbnail ${index + 1}`}
                      width={200}
                      height={200}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </nav>
            )}
          </section>

          {/* Project Navigation */}
          <nav className="mt-16 pt-8 border-t border-border" aria-label="Project navigation">
            <div className="flex justify-between items-center gap-4">
              {prevProject ? (
                <Link
                  to={`/project/${prevProject.slug}`}
                  className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ChevronLeft className="w-5 h-5 transition-transform group-hover:-translate-x-1" />
                  <div className="text-left">
                    <span className="text-xs uppercase tracking-wide block">Previous</span>
                    <span className="text-sm md:text-base font-light">{prevProject.title}</span>
                  </div>
                </Link>
              ) : (
                <div />
              )}
              
              {nextProject ? (
                <Link
                  to={`/project/${nextProject.slug}`}
                  className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors text-right"
                >
                  <div>
                    <span className="text-xs uppercase tracking-wide block">Next</span>
                    <span className="text-sm md:text-base font-light">{nextProject.title}</span>
                  </div>
                  <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Link>
              ) : (
                <div />
              )}
            </div>
          </nav>
        </article>
      </main>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-sm animate-fade-in" role="dialog" aria-modal="true" aria-label="Fullscreen image viewer">
          {/* Close Button */}
          <button
            onClick={toggleFullscreen}
            className="absolute top-6 right-6 z-50 bg-background/90 hover:bg-background p-3 rounded-full transition-all"
            aria-label="Close fullscreen"
          >
            <X className="w-6 h-6" />
          </button>

          {/* Image Counter */}
          {images.length > 1 && (
            <div className="absolute top-6 left-6 z-50 bg-background/90 px-4 py-2 rounded-sm text-sm">
              {currentImageIndex + 1} / {images.length}
            </div>
          )}

          {/* Fullscreen Image Container */}
          <div className="relative w-full h-full flex items-center justify-center p-4 md:p-8">
            <img
              src={images[currentImageIndex]}
              alt={getImageAlt(currentImageIndex)}
              className="max-w-full max-h-full object-contain"
            />

            {/* Navigation Arrows for Multiple Images */}
            {images.length > 1 && (
              <>
                <button
                  onClick={prevImage}
                  className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background p-4 rounded-full transition-all"
                  aria-label="Previous image"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={nextImage}
                  className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 bg-background/90 hover:bg-background p-4 rounded-full transition-all"
                  aria-label="Next image"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </>
            )}
          </div>

          {/* Thumbnail Navigation */}
          {images.length > 1 && (
            <nav className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background/95 to-transparent" aria-label="Fullscreen thumbnails">
              <div className="container-custom max-w-5xl mx-auto">
                <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 overflow-hidden rounded-sm transition-all ${
                        currentImageIndex === index
                          ? "ring-2 ring-primary opacity-100"
                          : "opacity-50 hover:opacity-100"
                      }`}
                      aria-label={`View image ${index + 1}`}
                    >
                      <img
                        src={img}
                        alt={`${project.title} thumbnail ${index + 1}`}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </nav>
          )}
        </div>
      )}
      </div>
    </>
  );
};

export default ProjectDetail;
