import { FileText, ChevronDown } from "lucide-react";

const Hero = () => {
  const scrollToAbout = () => {
    const aboutSection = document.getElementById("about");
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="min-h-screen flex items-center justify-center relative">
      <div className="section-container">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold">
                <span className="gradient-text">Abdullah</span>
                <br />
                <span className="text-foreground">Toumi</span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-md">
                Analytics & Data Management Student | Data Scientist
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => window.open('https://drive.google.com/uc?export=download&id=1Iq7wfB_50NgqOgMEPAzL_iTigHO4KSIT', '_blank')}
                className="hero-button group"
              >
                <FileText className="w-5 h-5 mr-2 inline group-hover:rotate-12 transition-transform" />
                Download Resume
              </button>
              <button
                onClick={scrollToAbout}
                className="bg-transparent border-2 border-primary text-primary px-8 py-4 rounded-full font-medium hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              >
                Learn More
              </button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="flex justify-center lg:justify-end animate-scale-in">
            <div className="relative">
              <div className="w-80 h-80 rounded-full overflow-hidden border-4 border-accent shadow-glow animate-float">
                <img
                  src="/lovable-uploads/07de5f68-49be-468a-99ac-a750dda597ed.png"
                  alt="Abdullah Toumi"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -inset-4 bg-accent/20 rounded-full blur-xl -z-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToAbout}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-muted-foreground hover:text-primary transition-colors animate-bounce"
      >
        <ChevronDown className="w-6 h-6" />
      </button>
    </section>
  );
};

export default Hero;