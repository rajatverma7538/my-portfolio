import profileImage from "@/assets/profile.png";
import { Code2, Palette, Rocket } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code2,
      title: "Clean Code",
      description: "Writing maintainable, scalable solutions"
    },
    {
      icon: Palette,
      title: "Design First",
      description: "Creating beautiful, intuitive interfaces"
    },
    {
      icon: Rocket,
      title: "Fast Delivery",
      description: "Meeting deadlines without compromise"
    }
  ];

  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative animate-fade-in-up group">
            <div className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-large)] transition-all group-hover:shadow-[0_30px_60px_-15px] group-hover:shadow-primary/20">
              <img 
                src={profileImage} 
                alt="Professional profile" 
                className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-br from-primary to-accent rounded-2xl -z-10 group-hover:scale-110 transition-transform" />
            <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-full -z-10 opacity-50 group-hover:scale-110 transition-transform" />
          </div>
          
          {/* Content */}
          <div className="space-y-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <div className="inline-block">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">About Me</span>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-bold">
              Passionate About
              <br />
              <span className="text-primary">Innovating with Technology</span>
            </h2>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              I’m Rajat Verma, a B.Tech (AI–MLDL) student at Teerthanker Mahaveer University, with hands-on experience in developing intelligent and efficient software solutions. I enjoy building real-world projects that blend creativity with technical precision — from web applications to AI-based systems.
            </p>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              My goal is to create impactful digital experiences that combine design, data, and development to solve meaningful problems and push the boundaries of innovation.
            </p>
            
            {/* Highlights */}
            <div className="grid grid-cols-1 gap-4 pt-6">
              {highlights.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div 
                    key={index}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gradient-to-r from-primary-light to-transparent border border-border/50 hover:border-primary/30 transition-all hover:shadow-[var(--shadow-soft)]"
                  >
                    <div className="p-2 bg-primary rounded-lg">
                      <Icon className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.title}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;