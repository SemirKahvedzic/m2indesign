import profilePhoto from "@/assets/profile.jpg";
import { GraduationCap, Briefcase } from "lucide-react";

const About = () => {
  const experience = [{
    role: "Interior Designer",
    company: "Four Lines",
    period: "Jan 2024 - Jun 2025",
    description: "Creating innovative interior design solutions for residential apartments and commercial spaces in Sarajevo, specializing in space planning and modern aesthetics"
  }, {
    role: "Interior Designer",
    company: "Projektni biro Arhitekt",
    period: "Nov 2021 - Apr 2023",
    description: "Creating innovative interior design solutions for residential apartments and commercial spaces in Sarajevo, specializing in space planning and modern aesthetics."
  }];
  
  const education = [{
    degree: "Bachelor of Interior Design",
    institution: "University Džemal Bijedić Mostar",
    year: "2017 - 2021"
  }];
  
  return (
    <section id="about" className="relative section-padding bg-card" aria-labelledby="about-heading">
      <div className="container-custom">
        <h2 id="about-heading" className="text-5xl md:text-6xl font-light mb-16 text-center">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm Merima Ćišić, a professional interior designer based in Sarajevo, Bosnia and Herzegovina. 
              Since graduating from the University Džemal Bijedić Mostar with a Bachelor's degree 
              in Interior Design in 2021, I've dedicated myself to transforming spaces into beautiful, 
              functional environments that reflect the unique character of each client.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              My professional journey has taken me through diverse interior design projects across Bosnia and Herzegovina, 
              from luxury residential apartments and modern bedrooms to commercial hospitality spaces including restaurants, 
              cafes, and educational environments like Montessori playrooms. My focus is on creating innovative design solutions 
              that blend aesthetic sophistication with practical functionality, always maintaining careful attention to spatial 
              planning, lighting design, and material selection.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My design philosophy centers on creating timeless, elegant interiors that honor both 
              the client's vision and the space's architectural identity. Each project is an opportunity 
              to craft environments that inspire daily living, enhance comfort, and stand the test of time 
              through thoughtful space planning and quality craftsmanship.
            </p>
          </div>
          <figure className="flex justify-center">
            <img 
              src={profilePhoto} 
              alt="Merima Ćišić - Professional Interior Designer in Sarajevo, Bosnia specializing in residential and commercial spaces" 
              width={768} 
              height={1024} 
              loading="lazy" 
              className="w-full max-w-md rounded-sm shadow-lg" 
            />
          </figure>
        </div>

        {/* Open for Opportunities Badge */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-500/15 border border-emerald-500/40 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.4),0_0_40px_rgba(16,185,129,0.2)] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(16,185,129,0.6),0_0_60px_rgba(16,185,129,0.3)] hover:bg-emerald-500/25 hover:border-emerald-500/60">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></span>
            </span>
            <span className="text-sm font-medium text-emerald-600 dark:text-emerald-400 tracking-wide">
              Currently Available for Interior Design Projects
            </span>
          </div>
        </div>

        {/* Experience & Education */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="text-3xl font-light">Experience</h3>
            </div>
            <div className="space-y-8">
              {experience.map((job, index) => (
                <article key={index} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" aria-hidden="true" />
                  <h4 className="text-xl font-light mb-1">{job.role}</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {job.company} • {job.period}
                  </p>
                  <p className="text-muted-foreground">{job.description}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-primary" aria-hidden="true" />
              <h3 className="text-3xl font-light">Education</h3>
            </div>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <article key={index} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" aria-hidden="true" />
                  <h4 className="text-xl font-light mb-1">{edu.degree}</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-muted-foreground">{edu.year}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
