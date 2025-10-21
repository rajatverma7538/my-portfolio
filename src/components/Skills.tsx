import { Code2, Palette, Database, Cloud, Smartphone, Globe } from "lucide-react";

const Skills = () => {
  const skills = [
    {
      icon: Code2,
      title: "Frontend Development",
      items: ["React", "TypeScript", "Next.js", "Tailwind CSS"]
    },
    {
      icon: Database,
      title: "Backend Development",
      items: ["Node.js", "PostgreSQL", "MongoDB", "GraphQL"]
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      items: ["Figma", "Adobe XD", "Responsive Design", "Prototyping"]
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      items: ["AWS", "Docker", "CI/CD", "Kubernetes"]
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      items: ["React Native", "iOS", "Android", "Flutter"]
    },
    {
      icon: Globe,
      title: "Web Technologies",
      items: ["REST APIs", "WebSockets", "PWA", "SEO"]
    }
  ];

  return (
    <section id="skills" className="py-24 bg-gradient-to-b from-primary-light/30 to-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Skills & Expertise</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Technical Arsenal
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A comprehensive toolkit for building modern digital solutions
          </p>
        </div>
        
        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div 
                key={index}
                className="group p-6 rounded-2xl bg-card border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all hover:scale-[1.02] animate-fade-in-up backdrop-blur-sm bg-gradient-to-br from-card to-primary-light/5"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl group-hover:scale-110 transition-transform shadow-[var(--shadow-soft)]">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-lg mb-3">{skill.title}</h3>
                    <ul className="space-y-2">
                      {skill.items.map((item, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;