import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect } from "react";
import heroBg from "@/assets/hero-bg.jpg";

const slides = [
  {
    title: "TechPoint IT Solutions",
    subtitle: "Best-in-Class IT Human Resources",
  },
  {
    title: "Consulting Services",
    subtitle: "Future Ready IT Solutions for Smarter Businesses",
  },
  {
    title: "Digital Transformation",
    subtitle: "Empowering Your Business with Technology",
  },
];

const HeroSection = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);

  return (
    <section id="home" className="relative h-[600px] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-secondary/90" />
      
      <div className="relative z-10 container mx-auto px-4 text-center text-secondary-foreground">
        <div className="max-w-3xl mx-auto">
          <div className="w-1 h-20 bg-primary mx-auto mb-6" />
          <h2 className="text-5xl md:text-6xl font-bold mb-4 animate-fade-in">
            {slides[currentSlide].title}
          </h2>
          <p className="text-xl md:text-2xl mb-8 text-secondary-foreground/90">
            {slides[currentSlide].subtitle}
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              Contact Us
            </Button>
            <Button size="lg" variant="outline" className="border-secondary-foreground text-secondary-foreground hover:bg-secondary-foreground/10">
              View More
            </Button>
          </div>
        </div>
      </div>

      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-secondary-foreground/20 hover:bg-secondary-foreground/30 transition-colors"
      >
        <ChevronLeft className="w-6 h-6 text-secondary-foreground" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-secondary-foreground/20 hover:bg-secondary-foreground/30 transition-colors"
      >
        <ChevronRight className="w-6 h-6 text-secondary-foreground" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentSlide ? "bg-primary w-8" : "bg-secondary-foreground/50"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default HeroSection;
