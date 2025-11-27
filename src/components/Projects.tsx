import livingRoom from "@/assets/project-living-room.jpg";
import kitchen from "@/assets/project-kitchen.jpg";
import bedroom from "@/assets/project-bedroom.jpg";
import office from "@/assets/project-office.jpg";

const projects = [
  {
    id: 1,
    title: "Living Room",
    image: livingRoom,
    description: "Modern minimalist living space",
  },
  {
    id: 2,
    title: "Kitchen",
    image: kitchen,
    description: "Contemporary kitchen design",
  },
  {
    id: 3,
    title: "Bedroom",
    image: bedroom,
    description: "Serene bedroom retreat",
  },
  {
    id: 4,
    title: "Home Office",
    image: office,
    description: "Functional workspace design",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="section-padding">
      <div className="container-custom">
        <h2 className="text-5xl md:text-6xl font-light text-center mb-16">Projects</h2>
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group cursor-pointer overflow-hidden rounded-sm"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <div className="mt-4">
                <h3 className="text-2xl font-light mb-2">{project.title}</h3>
                <p className="text-muted-foreground">{project.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
