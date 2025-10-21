import { Briefcase, GraduationCap } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      type: "work",
      title: "Let’s Play with Python Programming",
      organization: "Teerthanker Mahaveer University, Moradabad",
      period: "2024",
      description: "Explored Python libraries for data analysis and visualization. (June 2024 – July 2024)"
    },
    {
      type: "work",
      title: "AI & Cloud Intern",
      organization: "Edunet Foundation",
      period: "2024",
      description: "Worked on IBM Cloud and AI technologies using Watson Assistant. (July 2024 – August 2024)"
    },
    {
      type: "education",
      title: "Bachelor of Computer Science",
      organization: "Terrthanker Mahaveer University",
      period: "2023 - 2026",
      description: "Specialized in software engineering and artificial intelligence. Graduated with honors."
    },
    {
      type: "education",
      title: "Bachelor of Science",
      organization: "MJPRU",
      period: "2020 - 2023",
      description: "Focused on exploring the principles of chemical science, laboratory techniques, and real-world applications of chemistry in everyday life."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-gradient-to-b from-background to-primary-light/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Experience</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
              My Journey
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A timeline of my professional growth and achievements
            </p>
          </div>
          
          {/* Timeline */}
          <div className="relative">
            {/* Center Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-primary via-accent to-primary hidden md:block" />
            
            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div 
                  key={index}
                  className="relative animate-fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className={`md:flex items-center ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                    {/* Content Card */}
                    <div className="md:w-1/2 px-4">
                      <div className="bg-card p-6 rounded-2xl shadow-[var(--shadow-medium)] border border-border hover:shadow-[var(--shadow-large)] transition-all hover:scale-[1.02] backdrop-blur-sm bg-gradient-to-br from-card to-primary-light/10">
                        <div className="flex items-center gap-3 mb-3">
                          {exp.type === "work" ? (
                            <Briefcase className="h-5 w-5 text-primary" />
                          ) : (
                            <GraduationCap className="h-5 w-5 text-accent" />
                          )}
                          <span className="text-sm font-medium text-primary">{exp.period}</span>
                        </div>
                        <h3 className="text-xl font-bold mb-1">{exp.title}</h3>
                        <p className="text-muted-foreground font-medium mb-3">{exp.organization}</p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{exp.description}</p>
                      </div>
                    </div>
                    
                    {/* Center Dot */}
                    <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 w-4 h-4">
                      <div className="w-4 h-4 rounded-full bg-primary border-4 border-background shadow-[var(--shadow-soft)]" />
                    </div>
                    
                    {/* Empty Space */}
                    <div className="hidden md:block md:w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;