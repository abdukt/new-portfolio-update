import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary/5 border-t border-border">
      <div className="section-container py-12">
        <div className="grid md:grid-cols-3 gap-8 items-center">
          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold gradient-text">Abdullah Toumi</h3>
            <p className="text-muted-foreground text-sm mt-1">
              Data Analyst & Business Intelligence Specialist
            </p>
          </div>

          {/* Social Links */}
          <div className="flex justify-center gap-4">
            <a
              href="https://www.linkedin.com/in/abdullah-toumi-22a184306"
              className="w-10 h-10 bg-card rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110 shadow-soft"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="https://github.com/abdullah-toumi"
              className="w-10 h-10 bg-card rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110 shadow-soft"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:Abdokt2020@gmail.com"
              className="w-10 h-10 bg-card rounded-xl flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all hover:scale-110 shadow-soft"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Copyright */}
          <div className="text-center md:text-right">
            <p className="text-muted-foreground text-sm">
              © {currentYear} Abdullah Toumi. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;