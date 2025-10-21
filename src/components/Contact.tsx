import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState, useRef } from "react";
import { useToast } from "@/hooks/use-toast";
import emailjs from "emailjs-com";

const Contact = () => {
  const { toast } = useToast();
  const form = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    emailjs
      .sendForm(
        "service_cfxfwdn",     // 🔹 Replace with your EmailJS service ID
        "template_kb7niaj",    // 🔹 Replace with your template ID
        form.current!,
        "-R3ktPQ-WRbX189md"      // 🔹 Replace with your public key
      )
      .then(
        () => {
          toast({
            title: "✅ Message Sent!",
            description: "Thank you for reaching out. I'll get back to you soon.",
          });
          setFormData({ name: "", email: "", message: "" });
          setLoading(false);
        },
        (error) => {
          console.error("EmailJS Error:", error);
          toast({
            title: "❌ Failed to Send",
            description: "Something went wrong. Please try again.",
            variant: "destructive",
          });
          setLoading(false);
        }
      );
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      content: "rajatverma7538@gmail.com"
    },
    {
      icon: Phone,
      title: "Phone",
      content: "+91 9568486830"
    },
    {
      icon: MapPin,
      title: "Location",
      content: "Gajraula, India"
    }
  ];

  return (
    <section id="contact" className="py-24 bg-gradient-to-b from-background to-primary-light/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[var(--gradient-hero)] opacity-50" />
      
      <div className="container mx-auto px-4 relative">
        <div className="text-center mb-16 animate-fade-in-up">
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">Get In Touch</span>
          <h2 className="text-4xl md:text-5xl font-bold mt-2 mb-4">
            Let's Work Together
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's discuss how we can bring your ideas to life
          </p>
        </div>
        
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {contactInfo.map((info, index) => {
              const Icon = info.icon;
              return (
                <div 
                  key={index}
                  className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border shadow-[var(--shadow-soft)] hover:shadow-[var(--shadow-medium)] transition-all hover:scale-105 animate-fade-in-up backdrop-blur-sm"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="p-3 bg-gradient-to-br from-primary to-accent rounded-xl mb-4 shadow-[var(--shadow-soft)]">
                    <Icon className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="font-bold mb-2">{info.title}</h3>
                  <p className="text-muted-foreground">{info.content}</p>
                </div>
              );
            })}
          </div>

          {/* Contact Form */}
          <div className="bg-card p-8 md:p-12 rounded-3xl shadow-[var(--shadow-large)] border border-border animate-fade-in-up backdrop-blur-sm" style={{ animationDelay: "0.3s" }}>
            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium">Your Name</label>
                  <Input
                    id="name"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="h-12 rounded-xl border-2 focus-visible:ring-primary"
                  />
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium">Email Address</label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="h-12 rounded-xl border-2 focus-visible:ring-primary"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium">Your Message</label>
                <Textarea
                  id="message"
                  name="message"
                  placeholder="Tell me about your project..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  required
                  className="min-h-[150px] rounded-xl border-2 focus-visible:ring-primary resize-none"
                />
              </div>

              <Button 
                type="submit"
                size="lg"
                disabled={loading}
                className="w-full md:w-auto group bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-primary-foreground rounded-xl px-8 shadow-[var(--shadow-medium)] hover:shadow-[var(--shadow-large)] transition-all hover:scale-105"
              >
                {loading ? "Sending..." : "Send Message"}
                <Send className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
