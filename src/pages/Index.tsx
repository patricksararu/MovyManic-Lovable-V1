import { Navigation } from "@/components/Navigation";
import { SummoningCircle } from "@/components/SummoningCircle";
import { Footer } from "@/components/Footer";
import { Film, Zap, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

const Index = () => {
  const features = [
    {
      icon: Film,
      title: "Vast Archives",
      description: "Access your entire media collection through an enchanted interface",
    },
    {
      icon: Zap,
      title: "Instant Summoning",
      description: "Search and retrieve content at lightning speed with mystical precision",
    },
    {
      icon: Shield,
      title: "Secured Sanctuary",
      description: "Your media protected within an impenetrable digital fortress",
    },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      {/* Hero Section with background image */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        {/* Background with overlay */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBg})` }}
        >
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8 animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-cinzel font-bold text-glow leading-tight">
              Welcome to Your
              <br />
              <span className="text-primary">Digital Sanctuary</span>
            </h1>
            
            <p className="text-lg md:text-xl text-muted-foreground font-inter max-w-2xl mx-auto">
              Step into MovyManic, where media meets mysticism. 
              Summon your favorite content from The Archives with elegance and power.
            </p>

            {/* The Summoning Circle */}
            <div className="pt-8">
              <SummoningCircle />
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-6">
              <Button size="lg" className="font-inter font-semibold glow hover:scale-105 transition-transform">
                Explore The Archives
              </Button>
              <Button size="lg" variant="outline" className="font-inter font-semibold hover:bg-card/50">
                Learn More
              </Button>
            </div>
          </div>
        </div>

        {/* Decorative glow effect at bottom */}
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full h-32 bg-gradient-to-t from-primary/10 to-transparent blur-3xl"></div>
      </section>

      {/* Features Section */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-center mb-16 text-glow">
            Powers of the Sanctuary
          </h2>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {features.map((feature, index) => (
              <div
                key={feature.title}
                className="glass rounded-xl p-8 hover:scale-105 transition-all duration-300 hover:glow animate-fade-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="inline-flex p-3 rounded-lg bg-primary/10 mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-cinzel font-semibold mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground font-inter">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="glass rounded-2xl p-12 max-w-3xl mx-auto text-center space-y-6 glow">
            <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-glow">
              Begin Your Journey
            </h2>
            <p className="text-lg text-muted-foreground font-inter">
              Transform the way you experience media. Join the curators who've discovered 
              the power of MovyManic's mystical interface.
            </p>
            <Button size="lg" className="font-inter font-semibold hover:scale-105 transition-transform">
              Enter The Discovery Zone
            </Button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
