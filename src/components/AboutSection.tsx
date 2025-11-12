import { Button } from "@/components/ui/button";
import aboutImage from "@/assets/about-meeting.jpg";

const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="relative">
            <div className="absolute -left-4 top-0 w-1 h-32 bg-primary" />
            <img
              src={aboutImage}
              alt="Team collaboration"
              className="rounded-lg shadow-xl w-full"
            />
          </div>

          <div>
            <h2 className="text-4xl font-bold mb-4 text-foreground">
              About TechPoint IT Solutions
            </h2>
            <h3 className="text-xl text-primary font-semibold mb-6">
              Best-in-Class IT Human Resources
            </h3>
            <p className="text-muted-foreground mb-4 leading-relaxed">
              The most crucial element that drives Enterprises and Businesses is manpower. As an organization, 
              there needs to be the right human resource behind the right job, every time. And that is when we 
              step in. We help you hire the world's best IT talent, in the most cost-effective way.
            </p>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              You can think of us as your exclusive Consulting Services firm with an IT focus. We provide 
              individual consultants, teams, or you can outsource an entire project.
            </p>
            <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
              Read More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
