import { Lightbulb, Code, Wrench, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const features = [
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We constantly look for opportunities to optimize solutions using accelerators for faster execution.",
  },
  {
    icon: Code,
    title: "Technology",
    description: "Our technology stack selection is based on industry standards and best practices.",
  },
  {
    icon: Wrench,
    title: "Services",
    description: "Industry certified professionals with extensive domain expertise and delivery excellence.",
  },
  {
    icon: Award,
    title: "Quality",
    description: "We pride ourselves in providing industry standard quality services and solutions.",
  },
];

const WhyChooseUs = () => {
  return (
    <section id="expertise" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Why Choose Us</h2>
          <div className="w-20 h-1 bg-primary mx-auto" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="text-center group hover:shadow-lg transition-all">
                <CardContent className="p-6">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4 group-hover:bg-primary group-hover:scale-110 transition-all">
                    <Icon className="w-8 h-8 text-primary group-hover:text-primary-foreground transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-foreground">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
