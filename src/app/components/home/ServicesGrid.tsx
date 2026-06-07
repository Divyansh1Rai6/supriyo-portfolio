import { motion } from "motion/react";
import { FileText, Factory, Settings, Layout, Award, TrendingDown } from "lucide-react";
import { Link } from "react-router";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/card";
import { Button } from "../ui/button";
import { services } from "../../../lib/supriyo-data";

const iconMap: Record<string, any> = {
  FileText,
  Factory,
  Settings,
  Layout,
  Award,
  TrendingDown,
};

export function ServicesGrid() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Services Offered</h2>
          <div className="w-20 h-1 bg-[#ff8f00] mx-auto mb-4" />
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Comprehensive rubber manufacturing consulting services tailored to your needs
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow border-border bg-card group hover:border-[#ff8f00]/50">
                  <CardHeader>
                    <div className="bg-[#1a237e]/10 dark:bg-[#ff8f00]/10 w-12 h-12 rounded-lg flex items-center justify-center mb-4 group-hover:bg-[#ff8f00] transition-colors">
                      <Icon className="h-6 w-6 text-[#1a237e] dark:text-[#ff8f00] group-hover:text-white transition-colors" />
                    </div>
                    <CardTitle className="text-xl">{service.title}</CardTitle>
                    <CardDescription className="text-sm">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {service.features.slice(0, 3).map((feature, i) => (
                        <li key={i} className="text-sm text-muted-foreground flex items-start">
                          <span className="text-[#ff8f00] mr-2">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Button asChild size="lg" className="bg-[#1a237e] hover:bg-[#283593] dark:bg-[#ff8f00] dark:hover:bg-[#f57c00]">
            <Link to="/services">
              View All Services Details
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
