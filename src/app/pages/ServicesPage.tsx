import { motion } from 'motion/react';
import { Link } from 'react-router';
import { FileText, Factory, Workflow, LayoutGrid, Award, TrendingDown, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { services } from '../../lib/supriyo-data';

const iconMap: Record<string, any> = {
  FileText,
  Factory,
  Workflow,
  LayoutGrid,
  Award,
  TrendingDown,
};

export default function ServicesPage() {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-[#1a237e] to-[#ff8f00] text-white">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Comprehensive Consulting Services
            </h1>
            <p className="text-lg md:text-xl opacity-90 mb-8">
              End-to-end solutions for rubber manufacturing ventures - from feasibility studies to operational excellence
            </p>
            <Button
              asChild
              size="lg"
              variant="secondary"
              className="bg-white text-[#1a237e] hover:bg-white/90"
            >
              <a href="#services-detail">
                Explore Services
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Detailed Services */}
      <section id="services-detail" className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="space-y-16">
            {services.map((service, index) => {
              const Icon = iconMap[service.icon];
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className={`grid lg:grid-cols-2 gap-8 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-[#1a237e] to-[#ff8f00] flex items-center justify-center">
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-bold">{service.title}</h2>
                        <div className="text-sm text-[#ff8f00]">Service #{service.id}</div>
                      </div>
                    </div>

                    <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
                      {service.description}
                    </p>

                    <div className="space-y-3">
                      <h3 className="font-semibold text-lg">Key Features:</h3>
                      <ul className="space-y-2">
                        {service.features.map((feature, i) => (
                          <li key={i} className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-[#ff8f00] flex-shrink-0 mt-0.5" />
                            <span className="text-muted-foreground">{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Visual Card */}
                  <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                    <Card className="border-2 border-[#ff8f00]/20 hover:border-[#ff8f00] transition-all hover:shadow-xl">
                      <CardContent className="p-8">
                        <div className="aspect-square rounded-xl bg-gradient-to-br from-[#1a237e]/10 to-[#ff8f00]/10 flex items-center justify-center mb-6">
                          <Icon className="w-32 h-32 text-[#ff8f00]/30" />
                        </div>
                        <div className="text-center">
                          <h3 className="font-bold text-xl mb-2">Professional Service</h3>
                          <p className="text-sm text-muted-foreground">
                            Tailored solutions with proven track record and measurable results
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Consulting Process</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-[#1a237e] to-[#ff8f00] mx-auto mb-6" />
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A structured approach to ensure project success
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'Understanding your requirements, objectives, and constraints',
              },
              {
                step: '02',
                title: 'Analysis & Planning',
                description: 'Detailed feasibility study, technical analysis, and strategic planning',
              },
              {
                step: '03',
                title: 'Implementation',
                description: 'Execute the plan with hands-on support and expert guidance',
              },
              {
                step: '04',
                title: 'Support & Optimization',
                description: 'Ongoing support, monitoring, and continuous improvement',
              },
            ].map((process, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full border-t-4 border-t-[#ff8f00]">
                  <CardContent className="pt-6">
                    <div className="text-5xl font-bold text-[#ff8f00]/20 mb-4">{process.step}</div>
                    <h3 className="font-bold text-lg mb-2">{process.title}</h3>
                    <p className="text-sm text-muted-foreground">{process.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="bg-gradient-to-br from-[#1a237e] to-[#ff8f00] text-white border-0">
              <CardContent className="p-8 md:p-12 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to Start Your Project?
                </h2>
                <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
                  Let's discuss how we can help you establish or optimize your rubber manufacturing operations
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="bg-white text-[#1a237e] hover:bg-white/90"
                  >
                    <Link to="/#contact">
                      Get Free Consultation
                      <ArrowRight className="ml-2 w-5 h-5" />
                    </Link>
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="outline"
                    className="border-white text-white hover:bg-white/10"
                  >
                    <Link to="/">View Projects</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
