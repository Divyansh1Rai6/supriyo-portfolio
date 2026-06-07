import { motion } from "motion/react";
import { FileText, Factory, Settings, Layout, Award, TrendingDown, ArrowRight, CheckCircle } from "lucide-react";
import { Link } from "react-router";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { services } from "../../lib/supriyo-data";

const iconMap: Record<string, any> = {
  FileText,
  Factory,
  Settings,
  Layout,
  Award,
  TrendingDown,
};

export function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-[#1a237e] via-[#283593] to-[#1a237e] dark:from-[#0d1425] dark:via-[#1a237e] dark:to-[#0d1425]">
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0l25.98 15v30L30 60 4.02 45V15z' fill='none' stroke='%23ffffff' stroke-width='0.5'/%3E%3C/svg%3E")`,
              backgroundSize: "60px 60px",
            }}
          />
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Comprehensive Rubber Manufacturing Consulting Services
            </h1>
            <p className="text-xl text-gray-200 mb-8">
              From feasibility studies to factory commissioning – complete support for your rubber manufacturing journey
            </p>
            <Button
              asChild
              size="lg"
              className="bg-[#ff8f00] hover:bg-[#f57c00] text-white"
            >
              <Link to="/contact">
                Request Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              const isEven = index % 2 === 0;

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="max-w-6xl mx-auto"
                >
                  <div className={`grid md:grid-cols-2 gap-8 items-center ${!isEven ? "md:flex-row-reverse" : ""}`}>
                    {/* Icon & Title */}
                    <div className={`${!isEven ? "md:order-2" : ""}`}>
                      <div className="bg-gradient-to-br from-[#1a237e]/10 to-[#ff8f00]/10 dark:from-[#ff8f00]/10 dark:to-[#1a237e]/10 w-20 h-20 rounded-2xl flex items-center justify-center mb-6">
                        <Icon className="h-10 w-10 text-[#1a237e] dark:text-[#ff8f00]" />
                      </div>
                      <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                      <p className="text-lg text-muted-foreground mb-6">
                        {service.description}
                      </p>
                      <Button asChild variant="outline">
                        <Link to="/contact">
                          Get Started
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                      </Button>
                    </div>

                    {/* Features */}
                    <div className={`${!isEven ? "md:order-1" : ""}`}>
                      <Card className="border-2 border-border hover:border-[#ff8f00]/50 transition-colors">
                        <CardHeader>
                          <CardTitle>Key Deliverables</CardTitle>
                          <CardDescription>What you get with this service</CardDescription>
                        </CardHeader>
                        <CardContent>
                          <ul className="space-y-3">
                            {service.features.map((feature, i) => (
                              <li key={i} className="flex items-start">
                                <CheckCircle className="h-5 w-5 text-[#ff8f00] mr-3 mt-0.5 flex-shrink-0" />
                                <span className="text-muted-foreground">{feature}</span>
                              </li>
                            ))}
                          </ul>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">How I Work</h2>
            <div className="w-20 h-1 bg-[#ff8f00] mx-auto mb-4" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A proven 4-step process for successful project delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {[
              {
                step: "01",
                title: "Discovery & Analysis",
                description: "Understanding your requirements, market analysis, and feasibility assessment",
              },
              {
                step: "02",
                title: "Planning & Design",
                description: "Detailed planning, process design, and comprehensive documentation",
              },
              {
                step: "03",
                title: "Implementation",
                description: "Setup execution, vendor coordination, and quality system deployment",
              },
              {
                step: "04",
                title: "Support & Optimization",
                description: "Ongoing support, performance monitoring, and continuous improvement",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="h-full text-center border-border hover:border-[#ff8f00]/50 transition-colors">
                  <CardHeader>
                    <div className="text-5xl font-bold text-[#ff8f00]/20 mb-4">{item.step}</div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#1a237e] to-[#283593] dark:from-[#0d1425] dark:to-[#1a237e]">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Ready to Start Your Rubber Manufacturing Project?
            </h2>
            <p className="text-xl text-gray-200 mb-8">
              Let's discuss how my expertise can help turn your vision into a profitable reality
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#ff8f00] hover:bg-[#f57c00] text-white"
              >
                <Link to="/contact">Schedule Free Consultation</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="border-white text-white hover:bg-white/10"
              >
                <Link to="/projects">View Case Studies</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
