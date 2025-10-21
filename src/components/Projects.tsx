import project1 from "@/assets/project1.jpg";
import project2 from "@/assets/project2.jpg";
import project3 from "@/assets/project3.jpg";
import project4 from "@/assets/project4.jpg";
import project5 from "@/assets/project5.jpg";
import { ExternalLink } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Vehicle Speed Detection",
      category: "AI & Computer Vision",
      image: project1,
      description: "Real-time vehicle speed detection system using Python and OpenCV."
    },
    {
      title: "Creative Portfolio",
      category: "Photography",
      image: project2,
      description: "Stunning visual storytelling"
    },
    {
      title: "Grocery Management System",
      category: "Web Application",
      image: project3,
      description: "Efficient system for managing grocery store operations using Python and database management."
    },
    {
      title: "People Counting System",
      category: "AI & Computer Vision",
      image: project4,
      description: "Automated system to count people using OpenCV and Python for crowd analysis."
    },
    {
      title: "AI Medical Voice Agent",
      category: "AI & Healthcare",
      image: project5,
      description: "Voice-based assistant to provide medical guidance and patient interaction using AI."
    }
  ];

  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Recent Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A selection of my latest work across various domains
          </p>
        </div>
        
        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <div 
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-[var(--shadow-medium)] hover:shadow-[0_30px_60px_-15px] hover:shadow-primary/20 transition-all hover:scale-[1.03] hover:-translate-y-2 animate-fade-in-up bg-card cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Image */}
              <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-6 text-background w-full">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm font-medium text-primary-light mb-1">{project.category}</p>
                      <h3 className="text-xl font-bold mb-2">{project.title}</h3>
                      <p className="text-sm text-background/80">{project.description}</p>
                    </div>
                    <ExternalLink className="h-5 w-5 flex-shrink-0" />
                  </div>
                </div>
              </div>
              
              {/* Bottom Card Info */}
              <div className="p-6 bg-gradient-to-r from-card to-primary-light/5">
                <p className="text-sm font-medium text-primary mb-1">{project.category}</p>
                <h3 className="text-lg font-bold">{project.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;