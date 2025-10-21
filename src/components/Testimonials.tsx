import { Star, Quote } from "lucide-react";

const Testimonials = () => {
  const testimonials = [
    {
      name: "Getting Started with Enterprise Data Science",
      role: "IBM SkillBuild",
      content: "Completed a foundational module on the principles, processes, and tools used to successfully deploy and manage data science projects at an enterprise level. This certification has enhanced my understanding of data-driven decision-making in business contexts.",
      rating: 5
    },
    {
      name: "Python for Data Science",
      role: "Infosys Springboard",
      content: "Acquired foundational skills in Python programming, data analysis, and the use of core libraries for data manipulation and visualization, like Pandas and Matplotlib. This experience has significantly enhanced my ability to work with data-driven projects.",
      rating: 5
    },
    {
      name: "Completion of Java Training",
      role: "IIT Bombay",
      content: "Successfully completed a comprehensive training program covering core Java concepts, object-oriented programming, and practical application development. This training has equipped me with the skills needed to contribute effectively to Java-based projects.",
      rating: 5
    }
  ];

  return (
    <section id="testimonials" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Testimonials</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            My Certifications
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A showcase of my professional development and validated skills.
          </p>
        </div>
        
        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="relative p-8 rounded-2xl bg-card border border-border shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all hover:scale-[1.02] animate-fade-in-up backdrop-blur-sm bg-gradient-to-br from-card to-primary-light/5"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center shadow-[var(--shadow-soft)]">
                <Quote className="h-6 w-6 text-primary-foreground" />
              </div>
              
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-primary text-primary" />
                ))}
              </div>
              
              {/* Content */}
              <p className="text-muted-foreground mb-6 leading-relaxed italic">
                "{testimonial.content}"
              </p>
              
              {/* Author */}
              <div className="pt-4 border-t border-border">
                <p className="font-bold">{testimonial.name}</p>
                <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;