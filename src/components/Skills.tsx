import { Database, BarChart3, Globe, Code } from "lucide-react";

const Skills = () => {
  const skillCategories = [
    {
      icon: Database,
      title: "Data Analysis",
      skills: ["SQL", "Python", "Excel", "Power BI", "Tableau"],
      color: "text-blue-500"
    },
    {
      icon: BarChart3,
      title: "Data Cleaning",
      skills: ["ETL", "Data Validation", "Normalization", "Quality Assessment"],
      color: "text-green-500"
    },
    {
      icon: Globe,
      title: "Business Tools",
      skills: ["Google Workspace", "Notion", "Asana", "Trello"],
      color: "text-purple-500"
    },
    {
      icon: Code,
      title: "Web & Tech",
      skills: ["HTML/CSS", "JavaScript", "Next.js", "Git"],
      color: "text-orange-500"
    }
  ];

  return (
    <section id="skills">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Skills</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Technical expertise and tools I use to transform data into actionable insights
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="portfolio-card text-center group animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="mb-6">
                <div className="w-16 h-16 mx-auto bg-accent/20 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <category.icon className={`w-8 h-8 ${category.color}`} />
                </div>
                <h3 className="text-xl font-bold text-primary">{category.title}</h3>
              </div>

              <div className="space-y-3">
                {category.skills.map((skill, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <span className="text-sm text-foreground">{skill}</span>
                    <div className="flex space-x-1">
                      {[...Array(5)].map((_, j) => (
                        <div
                          key={j}
                          className={`w-2 h-2 rounded-full ${
                            j < 4 ? "bg-accent" : "bg-muted"
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <div className="portfolio-card max-w-4xl mx-auto">
            <h3 className="text-xl font-bold text-primary mb-6">Additional Expertise</h3>
            <div className="grid md:grid-cols-3 gap-6 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Analytics</h4>
                <p className="text-muted-foreground">Statistical Analysis, Predictive Modeling, Data Mining</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Visualization</h4>
                <p className="text-muted-foreground">Dashboard Design, Reporting, Interactive Charts</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Business Intelligence</h4>
                <p className="text-muted-foreground">KPI Development, Performance Metrics, Strategic Planning</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;