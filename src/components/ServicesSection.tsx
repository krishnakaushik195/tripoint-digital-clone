import { Card, CardContent } from "@/components/ui/card";
import consultingImg from "@/assets/service-consulting.jpg";
import trainingImg from "@/assets/service-training.jpg";
import webImg from "@/assets/service-web.jpg";

const services = [
  {
    title: "IT Consulting Services",
    image: consultingImg,
    description: "Expert consultants providing technical solutions tailored to your business needs.",
  },
  {
    title: "IT Training & Internship",
    image: trainingImg,
    description: "Comprehensive training programs to develop skilled IT professionals.",
  },
  {
    title: "Website Design & Hosting",
    image: webImg,
    description: "Beautiful, functional websites with reliable hosting solutions.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-20 bg-muted">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 text-foreground">Our Services</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our consultants work as your personal technical solutions providers. They understand your 
            requisites and help you track down the most suitable solutions for the project on hand.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-secondary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
