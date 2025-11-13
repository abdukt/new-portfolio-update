import { ExternalLink, Github } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Small Business Sales Dashboard",
      description: "Interactive Power BI dashboard analyzing sales performance, customer segments, and revenue trends for local businesses.",
      tech: ["Power BI", "SQL", "Excel"],
      image: "/api/placeholder/400/300"
    },
    {
      title: "Customer Churn Prediction Model",
      description: "Machine learning model using Python to predict customer churn with 85% accuracy, helping businesses retain customers.",
      tech: ["Python", "Scikit-learn", "Pandas"],
      image: "/api/placeholder/400/300"
    },
    {
      title: "Market Analysis for E-commerce",
      description: "Comprehensive market research and competitor analysis using data visualization to guide expansion strategies.",
      tech: ["Tableau", "SQL", "Python"],
      image: "/api/placeholder/400/300"
    }
  ];

  return (
    <section id="projects" className="bg-card/30">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Projects</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Data-driven solutions that showcase my analytical skills and business acumen
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="portfolio-card group cursor-pointer animate-scale-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Project Image */}
              <div className="relative overflow-hidden rounded-xl mb-6">
                <div className="aspect-video bg-gradient-to-br from-accent/20 to-primary/20 flex items-center justify-center">
                  <div className="text-6xl opacity-20">📊</div>
                </div>
                <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                  <button className="p-3 bg-background rounded-full hover:scale-110 transition-transform">
                    <ExternalLink className="w-5 h-5" />
                  </button>
                  <button className="p-3 bg-background rounded-full hover:scale-110 transition-transform">
                    <Github className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {project.description}
                </p>
                
                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;