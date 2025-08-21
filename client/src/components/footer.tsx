import { ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const navHeight = 64;
      const targetPosition = section.offsetTop - navHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  };

  const quickLinks = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "education", label: "Education" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const technologies = [
    "React",
    "JavaScript",
    "Python",
    "Tailwind",
    "Node.js",
    "Figma",
  ];

  return (
    <footer className="bg-background dark:bg-slate-900 border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center mb-4">
              <span className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
                Prashanth Chittimalla
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Computer Science Engineering student specializing in Data Science, passionate about creating innovative web solutions and data-driven applications.
            </p>
          </div>
          
          <div>
            <h4 className="text-foreground font-semibold mb-4">Quick Links</h4>
            <nav className="space-y-2">
              {quickLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className="block text-muted-foreground hover:text-foreground text-sm transition-colors duration-300 text-left"
                  data-testid={`footer-link-${link.id}`}
                >
                  {link.label}
                </button>
              ))}
            </nav>
          </div>
          
          <div>
            <h4 className="text-foreground font-semibold mb-4">Technologies</h4>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-purple-500/20 text-purple-300 rounded text-xs"
                  data-testid={`tech-tag-${index}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center">
          <p className="text-muted-foreground text-sm" data-testid="text-copyright">
            &copy; 2024 Prashanth Chittimalla. All rights reserved.
          </p>
          <div className="flex gap-4 mt-4 md:mt-0 items-center">
            <button
              onClick={scrollToTop}
              className="text-muted-foreground hover:text-foreground text-sm transition-colors duration-300 flex items-center gap-1"
              data-testid="button-scroll-top"
            >
              <ArrowUp className="h-4 w-4" />
              Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
