import { Github, Linkedin, Twitter, Mail } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: Github, href: "https://github.com/rajatverma7538", label: "GitHub" },
    { icon: Linkedin, href: "https://www.linkedin.com/in/rajatkverma1/", label: "LinkedIn" },
    { icon: Twitter, href: "https://x.com/RajatV7538", label: "Twitter" },
    { icon: Mail, href: "mailto:rajatverma7538@gmail.com", label: "Email" }
  ];

  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col items-center space-y-6">
          {/* Social Links */}
          <div className="flex gap-4">
            {socialLinks.map((social, index) => {
              const Icon = social.icon;
              return (
                <a
                  key={index}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-full bg-background/10 hover:bg-background/20 transition-all hover:scale-110"
                >
                  <Icon className="h-5 w-5" />
                </a>
              );
            })}
          </div>
          
          {/* Copyright */}
          <div className="text-center text-sm text-background/70">
            <p>© 2025 Rajat Kumar Verma. All rights reserved.</p>
            <p className="mt-2">Built with passion and dedication</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;