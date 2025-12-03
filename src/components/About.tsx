import profilePhoto from "@/assets/profile.jpg";
import { GraduationCap, Briefcase } from "lucide-react";

const About = () => {
  const experience = [
    {
      role: "Interior Designer",
      company: "Four Lines",
      period: "Jan 2024 - Jun 2025",
      description: "Creating innovative interior design solutions for residential and commercial spaces in Sarajevo",
    },
    {
      role: "Interior Designer",
      company: "Projektni biro Arhitekt",
      period: "Nov 2021 - Apr 2023",
      description: "Worked on diverse architectural and interior design projects across Bosnia and Herzegovina",
    },
  ];

  const education = [
    {
      degree: "Bachelor of Interior Design",
      institution: "University Džemal Bijedić Mostar",
      year: "2017 - 2021",
    },
  ];

  return (
    <section id="about" className="relative section-padding bg-card">
      <div className="container-custom">
        <h2 className="text-5xl md:text-6xl font-light mb-16 text-center">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              I'm Merima Ćišić, an interior designer based in Sarajevo, Bosnia and Herzegovina. 
              Since graduating from the University Džemal Bijedić Mostar with a Bachelor's degree 
              in Interior Design in 2021, I've dedicated myself to transforming spaces into beautiful, 
              functional environments that reflect the unique character of each client.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              My professional journey has taken me through diverse projects across Bosnia and Herzegovina, 
              from residential apartments to commercial hospitality spaces and educational environments. 
              Currently working at Four Lines, I focus on creating innovative interior design solutions 
              that blend aesthetic sophistication with practical functionality, always maintaining a 
              careful attention to detail and spatial harmony.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My design philosophy centers on creating timeless, elegant interiors that honor both 
              the client's vision and the space's architectural identity. Each project is an opportunity 
              to craft environments that inspire, comfort, and endure.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src={profilePhoto}
              alt="Merima Ćišić - Interior Designer professional portrait"
              width={768}
              height={1024}
              className="w-full max-w-md rounded-sm shadow-lg"
            />
          </div>
        </div>

        {/* Experience & Education */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Experience */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <Briefcase className="w-6 h-6 text-primary" />
              <h3 className="text-3xl font-light">Experience</h3>
            </div>
            <div className="space-y-8">
              {experience.map((job, index) => (
                <div key={index} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                  <h4 className="text-xl font-light mb-1">{job.role}</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {job.company} • {job.period}
                  </p>
                  <p className="text-muted-foreground">{job.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div className="flex items-center gap-3 mb-8">
              <GraduationCap className="w-6 h-6 text-primary" />
              <h3 className="text-3xl font-light">Education</h3>
            </div>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <div key={index} className="relative pl-6 border-l-2 border-border">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-primary" />
                  <h4 className="text-xl font-light mb-1">{edu.degree}</h4>
                  <p className="text-sm text-muted-foreground mb-2">
                    {edu.institution}
                  </p>
                  <p className="text-muted-foreground">{edu.year}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
