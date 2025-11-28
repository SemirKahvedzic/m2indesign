import profilePhoto from "@/assets/profile.png";
import { GraduationCap, Briefcase } from "lucide-react";
import DimensionLine from "./DimensionLine";

const About = () => {
  const experience = [
    {
      role: "Senior Interior Architect",
      company: "m2indesign",
      period: "2018 - Present",
      description: "Leading residential and commercial interior design projects, specializing in modern minimalist aesthetics",
    },
    {
      role: "Interior Designer",
      company: "Design Studio",
      period: "2015 - 2018",
      description: "Worked on diverse projects ranging from luxury apartments to boutique hotels",
    },
  ];

  const education = [
    {
      degree: "Master of Architecture",
      institution: "University of Architecture",
      year: "2015",
    },
    {
      degree: "Bachelor of Interior Design",
      institution: "School of Design",
      year: "2013",
    },
  ];

  return (
    <section id="about" className="relative section-padding bg-card">
      {/* Architectural Dimension Lines */}
      <DimensionLine orientation="horizontal" position="top" length="30%" label="PROFILE" delay={200} />
      <DimensionLine orientation="vertical" position="left" length="40%" delay={400} />
      <DimensionLine orientation="horizontal" position="bottom" length="25%" delay={600} />
      
      <div className="container-custom">
        <h2 className="text-5xl md:text-6xl font-light mb-16 text-center">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12 items-start mb-16">
          <div>
            <p className="text-lg text-muted-foreground leading-relaxed mb-6">
              With years of experience in interior architecture, I specialize in creating
              spaces that blend aesthetic beauty with practical functionality. Every
              project is approached with careful attention to detail, understanding of
              spatial relationships, and a commitment to bringing your vision to life.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My design philosophy centers on creating timeless, elegant interiors that
              reflect the unique personality and needs of each client while maintaining
              harmony with the surrounding environment.
            </p>
          </div>
          <div className="flex justify-center">
            <img
              src={profilePhoto}
              alt="Interior Architect Portrait"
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
