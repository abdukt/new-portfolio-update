import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Inventory Management",
      company: "Timmy's Tanur",
      period: "Oct 2024 – Aug 2025",
      location: "Hamilton, ON",
      description: [
        "Optimized inventory tracking systems reducing stock discrepancies by 25%",
        "Implemented data-driven forecasting models for supply chain efficiency",
        "Created automated reports using Excel and SQL for daily operations"
      ]
    },
    {
      title: "Assistant Teacher",
      company: "Riad El Saleheen School",
      period: "Jan – Jun 2024",
      location: "Hamilton, ON",
      description: [
        "Developed educational materials and assessment tools for 30+ students",
        "Utilized data analysis to track student progress and improve outcomes",
        "Collaborated with senior teachers to implement curriculum improvements"
      ]
    },
    {
      title: "Receptionist",
      company: "Emirates Ceramic Corporation",
      period: "Jul – Sept 2023",
      location: "Tripoli, Libya",
      description: [
        "Managed customer data and maintained accurate records in CRM systems",
        "Processed and analyzed customer feedback to improve service quality",
        "Coordinated with multiple departments using digital communication tools"
      ]
    }
  ];

  return (
    <section id="experience">
      <div className="section-container">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold gradient-text mb-4">Experience</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            My professional journey combining business operations with data-driven insights
          </p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-accent md:left-1/2 md:transform md:-translate-x-0.5" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 animate-fade-in ${
                  index % 2 === 0 ? "md:flex-row-reverse" : ""
                }`}
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background md:left-1/2 md:transform md:-translate-x-2 z-10" />

                {/* Content */}
                <div className={`md:w-5/12 ${index % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="portfolio-card ml-16 md:ml-0">
                    <div className="space-y-4">
                      <div>
                        <h3 className="text-xl font-bold text-primary">{exp.title}</h3>
                        <p className="text-lg font-medium">{exp.company}</p>
                        
                        <div className="flex flex-col sm:flex-row gap-2 mt-2 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {exp.period}
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="w-4 h-4" />
                            {exp.location}
                          </div>
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {exp.description.map((item, i) => (
                          <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                            <span className="w-1.5 h-1.5 bg-accent rounded-full mt-2 flex-shrink-0" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Spacer for other side */}
                <div className="hidden md:block md:w-5/12" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;