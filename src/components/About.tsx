const About = () => {
  return <section id="about" className="bg-card/50">
      <div className="section-container">
        <div className="grid lg:grid-cols-3 gap-12 items-center">
          {/* Profile Image */}
          <div className="lg:col-span-1 flex justify-center animate-slide-in">
            <div className="w-64 h-64 rounded-2xl overflow-hidden border-2 border-accent/30 shadow-soft">
              <img src="/lovable-uploads/c9049cad-a6d2-4570-bafa-fc0efbddb6a6.png" alt="Abdullah Toumi" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Content */}
          <div className="lg:col-span-2 space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold gradient-text">About Me</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                I'm a dedicated Data Science student at McMaster University, 
                with a strong foundation from my B.Tech Analytics & Data Management at Mohawk College. My passion lies in 
                transforming raw data into actionable insights that drive business decisions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="portfolio-card">
                <h3 className="font-semibold text-primary mb-3">Education</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">McMaster University</p>
                    <p className="text-sm text-muted-foreground">Data Science</p>
                  </div>
                  <div>
                    <p className="font-medium">Mohawk College</p>
                    <p className="text-sm text-muted-foreground">B.Tech Analytics & Data Management</p>
                    <p className="text-sm text-muted-foreground">Diploma of Business General</p>
                  </div>
                </div>
              </div>

              <div className="portfolio-card">
                <h3 className="font-semibold text-primary mb-3">Involvement</h3>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">The Data Club</p>
                    <p className="text-sm text-muted-foreground">Active member at the MSA data club</p>
                  </div>
                  <div>
                    <p className="font-medium">Data Analytics Enthusiast</p>
                    <p className="text-sm text-muted-foreground">Continuously learning new tools and techniques</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;