import profilePhoto from "@/assets/profile-photo.jpg";

const About = () => {
  return (
    <section id="about" className="section-padding bg-card">
      <div className="container-custom">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-5xl md:text-6xl font-light mb-8">About Me</h2>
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
              className="w-full max-w-md rounded-sm shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
